export default {
    customId: 'neos_reload_cmd',
    async run(client, interaction) {
        const name = interaction.values[0];

        try {
            const result = await client.reloadCommand(name);
            if (!result.success) throw new Error(result.message);
            
            await interaction.followUp({ 
                content: `✅ **NEOS** : La commande \`/${name}\` a été injectée.`, 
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