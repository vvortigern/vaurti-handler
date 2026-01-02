import { SlashCommandBuilder } from 'discord.js';

export default {
    category: 'Utilitaire',
    data: new SlashCommandBuilder()
        .setName('i18n-test')
        .setDescription('i18n-test'),

    async run(client, interaction) {
        const lang = interaction.locale.split('-')[0];

        const message = client.t('I18NTEST', lang, {
            user: interaction.user.username
        });

        await interaction.reply({ content: message });
    },

};