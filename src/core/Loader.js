import { glob } from 'glob';
import { pathToFileURL } from 'url';
import { SlashCommandBuilder } from 'discord.js';
import { table } from 'table';
import chalk from 'chalk';
import { CommandSchema, EventSchema, ComponentSchema } from '../utils/ValidationSchema.js';

export class Loader {
    constructor(client) {
        this.client = client;
    }

    async loadEvents() {
        const files = await glob('src/events/**/*.js');
        const stats = [['Event', 'Status', 'Details']];

        for (const file of files) {
            try {
                const module = await import(pathToFileURL(file).href + `?v=${Date.now()}`);
                const event = module.default;

                EventSchema.parse(event);
                this.client.events.set(event.name, event);

                if (event.once) {
                    this.client.once(event.name, (...args) => event.run(this.client, ...args));
                } else {
                    this.client.on(event.name, (...args) => event.run(this.client, ...args));
                }

                stats.push([event.name, chalk.green('✔'), file]);
            } catch (err) {
                stats.push([file, chalk.red('✘'), err.message]);
            }
        }
        console.log(chalk.cyan('\n--- ÉVÉNEMENTS ---'));
        console.log(table(stats));
    }

    async loadCommands() {
        const files = await glob('src/commands/**/*.js');
        const stats = [['Command', 'Status', 'Type']];
        const cmdMap = new Map();

        for (const file of files) {
            try {
                const parts = file.replace(/\\/g, '/').split('/');
                const isSub = parts.length > 3;
                const rootName = isSub ? parts[2] : parts[2].replace('.js', '');

                const module = await import(pathToFileURL(file).href + `?v=${Date.now()}`);
                
                const cmdData = CommandSchema.parse(module.default);
                cmdData.filePath = file;

                const commandName = cmdData.data.name || cmdData.data.toJSON?.().name;

                if (!isSub) {
                    this.client.commands.set(commandName, cmdData);
                    stats.push([commandName, chalk.green('✔'), 'Simple']);
                } else {
                    if (!cmdMap.has(rootName)) {
                        cmdMap.set(rootName, {
                            data: new SlashCommandBuilder()
                                .setName(rootName)
                                .setDescription(`Groupe de commandes : ${rootName}`),
                            subcommands: new Map(),
                            category: 'Groupe'
                        });
                    }
                    
                    const parent = cmdMap.get(rootName);
                    
                    if (cmdData.data.description) {
                        parent.data.addSubcommand(sub => 
                            sub.setName(commandName)
                               .setDescription(cmdData.data.description)
                        );
                        parent.subcommands.set(commandName, cmdData);
                    } else {
                        this.client.commands.set(commandName, cmdData);
                        stats.push([commandName, chalk.green('✔'), 'Context']);
                    }
                }
            } catch (err) {
                stats.push([file, chalk.red('✘'), err.message]);
            }
        }

        for (const [name, parent] of cmdMap) {
            if (parent.subcommands.size > 0) {
                this.client.commands.set(name, {
                    data: parent.data,
                    category: parent.category,
                    run: async (client, interaction) => {
                        const subName = interaction.options.getSubcommand();
                        const sub = parent.subcommands.get(subName);
                        if (sub) await sub.run(client, interaction);
                    }
                });
                stats.push([name, chalk.green('✔'), 'Groupée']);
            }
        }

        console.log(chalk.magenta('--- COMMANDES ---'));
        console.log(table(stats));
    }

    async loadComponents() {
        const files = await glob('src/interactions/**/*.js');
        for (const file of files) {
            try {
                const module = await import(pathToFileURL(file).href + `?v=${Date.now()}`);
                const comp = module.default;
                ComponentSchema.parse(comp);

                if (file.includes('buttons')) this.client.buttons.set(comp.customId, comp);
                if (file.includes('selects')) this.client.selectMenus.set(comp.customId, comp);
                if (file.includes('modals')) this.client.modals.set(comp.customId, comp);
            } catch (err) {
                this.client.logger.error(`Erreur composant [${file}]: ${err.message}`);
            }
        }
    }
}