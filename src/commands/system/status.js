export default {
    data: { 
        name: 'status', 
        description: 'Affiche l\'état de santé de Vaurti-Handler' 
    },
    async run(client, interaction) {
        await interaction.reply({
            content: `🖥️ **Vaurti-Handler v1.0**\n📡 Latence: \`${client.ws.ping}ms\`\n📂 Commandes: \`${client.commands.size}\``
        });
    }
};