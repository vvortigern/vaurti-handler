import { EmbedBuilder, WebhookClient } from 'discord.js';
import chalk from 'chalk';

export class ErrorHandler {
    constructor(client) {
        this.client = client;
        this.webhook = process.env.ERROR_LOGS_WEBHOOK ? new WebhookClient({ url: process.env.ERROR_LOGS_WEBHOOK }) : null;
    }

    async report(error, context = 'Inconnu', interaction = null) {
        this.client.logger.error(`[${context}] ${error.stack || error}`);

        if (!this.webhook) return;

        const embed = new EmbedBuilder()
            .setTitle('⚠️ Erreur Détectée')
            .setColor('Red')
            .setTimestamp()
            .addFields(
                { name: '📍 Contexte', value: `\`${context}\``, inline: true },
                { name: '👤 Utilisateur', value: interaction ? `${interaction.user.tag} (${interaction.user.id})` : 'Système', inline: true },
                { name: '📄 Erreur', value: `\`\`\`js\n${(error.message || error).slice(0, 1000)}\n\`\`\`` }
            );

        try {
            await this.webhook.send({ embeds: [embed] });
        } catch (err) {
            console.error(chalk.red('Impossible d\'envoyer le rapport d\'erreur via Webhook.'));
        }
    }
}