import { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder } from 'discord.js';

export default {
    category: 'Admin',
    developerOnly: true,
    data: new SlashCommandBuilder()
        .setName('reload')
        .setDescription('Ouvre l\'explorateur de fichiers NEOS pour Hot-Reload.'),

    async run(client, interaction) {
        const embed = new EmbedBuilder()
            .setTitle('📂 Explorateur NEOS')
            .setDescription('Choisissez un fichier spécifique à hot reload dans le cœur du système.')
            .setColor('#2F3136');

        const cmdOptions = Array.from(client.commands.keys()).slice(0, 25).map(name => ({
            label: `/${name}`,
            description: `Recharger la commande ${name}`,
            value: name 
        }));

        const eventOptions = Array.from(client.events.keys()).slice(0, 25).map(name => ({
            label: `Event: ${name}`,
            description: `Réinitialiser l'écouteur ${name}`,
            value: name 
        }));

        const rowCmd = new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
                .setCustomId('neos_reload_cmd') 
                .setPlaceholder('Sélectionner une commande...')
                .addOptions(cmdOptions)
        );

        const rowEvt = new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
                .setCustomId('neos_reload_evt') 
                .setPlaceholder('Sélectionner un événement...')
                .addOptions(eventOptions)
        );

        await interaction.reply({ embeds: [embed], components: [rowCmd, rowEvt], flags: [64] });
    }
};