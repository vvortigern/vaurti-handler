import { Client, Collection, GatewayIntentBits, Partials } from 'discord.js';
import { logger } from '../utils/Logger.js';
import { Loader } from './Loader.js';
import { Middleware } from './Middleware.js';
import { ErrorHandler } from '../utils/ErrorHandler.js';
import { I18n } from './I18n.js';
import { pathToFileURL } from 'url';
import { Deployer } from './Deployer.js';
import { glob } from 'glob';

export class VaurtiClient extends Client {
    constructor() {
        super({
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildMessages,
                GatewayIntentBits.MessageContent,
                GatewayIntentBits.GuildMembers,
                GatewayIntentBits.GuildPresences
            ],
            partials: [Partials.Message, Partials.Channel, Partials.Reaction],
        });

        this.commands = new Collection();
        this.events = new Collection();
        this.buttons = new Collection();
        this.selectMenus = new Collection();
        this.modals = new Collection();
        this.cooldowns = new Collection();
        this.deployer = new Deployer(this);

        this.logger = logger;
        this.middleware = new Middleware(this);
        this.errorHandler = new ErrorHandler(this);
        this.i18n = new I18n(this);
        this.loader = new Loader(this);

        this.registerDefaultMiddlewares();
    }

    registerDefaultMiddlewares() {
        this.middleware.use(async (interaction, command) => {
            if (command.developerOnly && interaction.user.id !== process.env.DEV_ID) {
                await interaction.reply({
                    content: "❌ Ce module est restreint à l'administrateur du système.",
                    flags: [64] 
                });
                return false;
            }
            return true;
        });

        this.middleware.use(async (interaction, command) => {
            this.logger.info(`[EXEC] ${interaction.user.tag} -> /${command.data.name}`);
            return true;
        });
    }

    async init() {
        await this.i18n.loadLocales();
        await this.loader.loadEvents();
        await this.loader.loadCommands();
        await this.loader.loadComponents();
        await this.login(process.env.TOKEN);
        await this.deployer.deploy();
    }

    t(key, lang, placeholders) {
        return this.i18n.translate(key, lang, placeholders);
    }

    async reloadCommand(commandName) {
        const command = this.commands.get(commandName);
        if (!command) return { success: false, message: "Commande introuvable." };

        try {
            if (command.subcommands || !command.filePath) {
                await this.loader.loadCommands();
                return { success: true };
            }

            const fileUrl = `${pathToFileURL(command.filePath).href}?v=${Date.now()}`;
            const module = await import(fileUrl);
            const { CommandSchema } = await import(`../utils/ValidationSchema.js?v=${Date.now()}`);
            const newCmd = CommandSchema.parse(module.default);
            newCmd.filePath = command.filePath;

            this.commands.set(newCmd.data.name, newCmd);
            this.logger.warn(`[HOT-RELOAD] Vaurti-Handler : Commande /${commandName} mise à jour.`);
            return { success: true };
        } catch (error) {
            this.logger.error(`[RELOAD-ERROR] /${commandName} : ${error.message}`);
            return { success: false, message: error.message };
        }
    }

    async reloadEvent(eventName) {
        const event = this.events.get(eventName);
        if (!event) return { success: false, message: "Événement introuvable." };

        try {
            const files = await glob(`src/events/**/${eventName}.js`);
            const filePath = files[0];
            
            if (!filePath) return { success: false, message: "Fichier source introuvable." };

            const fileUrl = `${pathToFileURL(filePath).href}?v=${Date.now()}`;
            const module = await import(fileUrl);
            const newEvent = module.default;

            this.removeAllListeners(eventName);

            this.events.set(newEvent.name, newEvent);
            if (newEvent.once) {
                this.once(newEvent.name, (...args) => newEvent.run(this, ...args));
            } else {
                this.on(newEvent.name, (...args) => newEvent.run(this, ...args));
            }

            this.logger.warn(`[HOT-RELOAD] Vaurti-Handler : Événement [${eventName}] réinitialisé.`);
            return { success: true };
        } catch (error) {
            this.logger.error(`[RELOAD-ERROR] Event ${eventName} : ${error.message}`);
            return { success: false, message: error.message };
        }
    }

    async getGlobalStats() {
        if (!this.shard) return { guilds: this.guilds.cache.size, users: 'N/A', memory: 0 };
        const results = await this.shard.broadcastEval(client => {
            return {
                guilds: client.guilds.cache.size,
                users: client.guilds.cache.reduce((acc, guild) => acc + guild.memberCount, 0),
                memory: process.memoryUsage().heapUsed / 1024 / 1024
            };
        });
        return results.reduce((acc, res) => {
            acc.guilds += res.guilds;
            acc.users += res.users;
            acc.memory += res.memory;
            return acc;
        }, { guilds: 0, users: 0, memory: 0 });
    }
}