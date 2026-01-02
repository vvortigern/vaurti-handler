import { ContextMenuCommandBuilder, ApplicationCommandType, EmbedBuilder } from 'discord.js';

export default {
    category: 'Utilitaire',
    data: new ContextMenuCommandBuilder()
        .setName('user-info')
        .setType(ApplicationCommandType.User),

    async run(client, interaction) {
        const target = interaction.targetUser;
        const embed = new EmbedBuilder()
            .setTitle(`Profil de ${target.username}`)
            .setThumbnail(target.displayAvatarURL())
            .addFields({ name: 'ID', value: target.id });

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }
};