import { REST, Routes } from 'discord.js';
import chalk from 'chalk';

export class Deployer {
    constructor(client) {
        this.client = client;
        this.rest = new REST({ version: '10' }).setToken(process.env.TOKEN);
    }

    async deploy() {
        try {
            const commands = [];
            
            this.client.commands.forEach(cmd => {
                const data = cmd.data.toJSON ? cmd.data.toJSON() : cmd.data;
                commands.push(data);
            });

            await this.rest.put(
                Routes.applicationCommands(this.client.user.id),
                { body: commands }
            );

            this.client.logger.info(chalk.green('Vaurti-Handler : Slash & Context Commands synchronisées !'));
        } catch (error) {
            this.client.logger.error(`Vaurti-Handler : Échec du déploiement : ${error.message}`);
        }
    }
}