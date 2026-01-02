import { SlashCommandBuilder } from 'discord.js';

export default {
    category: 'Utilitaire',
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Test de latence'),

    // Exécution via Slash Command (/)
    async run(client, interaction) {
        await interaction.reply(`🏓 Pong (Slash) ! \`${client.ws.ping}ms\``);
    },

    // Exécution via Prefix (!)
    async messageRun(client, message, args) {
        await message.reply(`🏓 Pong (Prefix) ! \`${client.ws.ping}ms\``);
    }
};