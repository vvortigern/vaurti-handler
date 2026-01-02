import { Events, Routes } from 'discord.js';
import chalk from 'chalk';
import { displaySystemStatus } from '../../utils/StatusDisplay.js';

export default {
    name: Events.ClientReady,
    once: true,
    async run(client) {
        client.logger.info(`${chalk.green('Connecté !')} Session : ${client.user.tag}`);

        const commandsData = client.commands.map(cmd => cmd.data);
        
        try {
            client.logger.info("Mise à jour des commandes (/) en cours...");
            await client.rest.put(
                Routes.applicationCommands(client.user.id),
                { body: commandsData }
            );
            client.logger.info(chalk.green("Commandes (/) enregistrées avec succès."));
        } catch (error) {
            client.logger.error(`Erreur déploiement commandes : ${error}`);
        }

        displaySystemStatus(client);
    }
};