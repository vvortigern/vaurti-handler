export default {
    data: { 
        name: 'echo', 
        description: 'Répète un message (Test de modification)' 
    },
    async run(client, interaction) {
        await interaction.reply("Version originale de la commande !");
    }
};