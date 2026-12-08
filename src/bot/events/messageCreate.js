// «@Meditea DJ» → ayuda. Sin MessageContent Discord sí entrega el texto de los mensajes que mencionan al bot.
module.exports = {
    name: 'messageCreate',
    async execute(message, client) {
        if (message.author.bot || !new RegExp(`<@!?${client.user.id}>`).test(message.content)) return;
        const lista = [...client.commands.keys()].map(n => `\`/${n}\``).join(', ');
        message.reply(`Escribe \`/\` en el chat para ver todos mis comandos.\nComandos: ${lista}`).catch(() => {});
    }
};
