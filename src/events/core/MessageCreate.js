export default {
    name: 'messageCreate',
    async run(client, message) {
        if (message.author.bot || !message.guild) return;

        const prefix = '!'; 
        if (!message.content.startsWith(prefix)) return;

        const args = message.content.slice(prefix.length).trim().split(/ +/);
        const commandName = args.shift().toLowerCase();

        const command = client.commands.get(commandName);

        if (command && command.messageRun) {
            try {
                await command.messageRun(client, message, args);
            } catch (error) {
                client.logger.error(`Erreur Prefix [${commandName}] : ${error.message}`);
            }
        }
    }
};