import { Collection } from 'discord.js';

export default {
    name: 'interactionCreate',
    once: false,
    async run(client, interaction) {
        if (interaction.isChatInputCommand() || interaction.isContextMenuCommand()) {
            const command = client.commands.get(interaction.commandName);
            if (!command) return;

            if (!client.cooldowns.has(command.data.name)) {
                client.cooldowns.set(command.data.name, new Collection());
            }
            const now = Date.now();
            const timestamps = client.cooldowns.get(command.data.name);
            const cooldownAmount = (command.cooldown || 3) * 1000;

            if (timestamps.has(interaction.user.id)) {
                const expirationTime = timestamps.get(interaction.user.id) + cooldownAmount;
                if (now < expirationTime) {
                    return interaction.reply({
                        content: `⚠️ Cooldown : ${((expirationTime - now) / 1000).toFixed(1)}s`,
                        flags: [64]
                    });
                }
            }
            timestamps.set(interaction.user.id, now);
            setTimeout(() => timestamps.delete(interaction.user.id), cooldownAmount);

            const canExecute = await client.middleware.runAll(interaction, command);
            if (!canExecute) return;

            try {
                await command.run(client, interaction);
            } catch (error) {
                client.logger.error(`Erreur /${command.data.name} : ${error.stack}`);
                const msg = { content: "⚠️ Erreur interne.", flags: [64] };
                interaction.replied || interaction.deferred ? await interaction.editReply(msg) : await interaction.reply(msg);
            }
        }

        if (interaction.isButton() || interaction.isStringSelectMenu() || interaction.isModalSubmit()) {
            let component;
            if (interaction.isButton()) component = client.buttons.get(interaction.customId);
            if (interaction.isStringSelectMenu()) component = client.selectMenus.get(interaction.customId);
            if (interaction.isModalSubmit()) component = client.modals.get(interaction.customId);

            if (!component) return;

            try {
                if (interaction.isStringSelectMenu() && !interaction.deferred) await interaction.deferUpdate();
                
                await component.run(client, interaction);
            } catch (error) {
                client.logger.error(`Erreur Composant ${interaction.customId}: ${error.stack}`);
            }
        }
    }
};