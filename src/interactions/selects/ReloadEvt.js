export default {
    customId: 'neos_reload_evt',
    async run(client, interaction) {
        const name = interaction.values[0];

        try {
            const result = await client.reloadEvent(name);
            if (!result.success) throw new Error(result.message);
            
            await interaction.followUp({ 
                content: `📡 **NEOS** : L'événement \`${name}\` a été rafraîchi.`, 
                flags: [64] 
            });
        } catch (error) {
            await interaction.followUp({ 
                content: `❌ **Erreur** : ${error.message}`, 
                flags: [64] 
            });
        }
    }
};