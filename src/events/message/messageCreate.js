const
  {
    ChannelType
  } = require("discord.js"),
  error = require("../../functions/error"),
  database = require("../../functions/database"),
  config = require("../../../config"),
  checkCmdPerms = require("../../functions/checkCmdPerms"),
  checkCmdCooldown = require("../../functions/checkCmdCooldown");

/**
 *
 * @param {import("discord.js").Client} client
 * @param {import("discord.js").Message} message
 * @returns {void}
 */
module.exports = async (client, message) => {
  try {
    const
      db = new database(client.db),
      databaseNames = {
        prefix: `prefix.${message.guildId}`
      };

    // Filter all guilds
    if (config.source.one_guild && message.guild.id !== config.discord.support.id)
      return;

    // Command Prefix & args
    const
      stringPrefix = (await db.has(databaseNames.prefix)) ?
        await db.get(databaseNames.prefix) : `${config.discord.prefix}`,

      prefixRegex = new RegExp(
        `^(<@!?${client.user.id}>|${stringPrefix.toString().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})\\s*`
      );

    // Send prefix to channel
    if (message.guild && message.content === client.user.toString())
      return await message.reply({
        content: `پیشوند من در این سرور \`${stringPrefix}\` است.`
      });

    if (!prefixRegex.test(message.content.toLowerCase()))
      return;

    const [prefix] = message.content.toLowerCase().match(prefixRegex);
    if (message.content.toLowerCase().indexOf(prefix) !== 0)
      return;

    const
      args = message.content.slice(prefix.length).trim().split(/ +/g),
      commandName = args.shift().toLowerCase();

    if (!commandName)
      return;

    const command =
      client.commands.get(commandName) ||
      client.commands.find(
        a => a.aliases && a.aliases.includes(commandName)
      );

    // Command Handler
    if (command && command.only_message) {

      // Filter Owners Commands
      if (command.only_owner)
        if (!config.discord.support.owners.includes(message.author.id)) return;

      // Start to Typing
      await message.channel.sendTyping();

      // Check Perms
      if (message.guild)
        if (await checkCmdPerms(message, command, stringPrefix, args))
          return;

      // Cooldown
      if (await checkCmdCooldown(message, command, stringPrefix, args))
        return;

      // Command Handler
      await db.add("totalCommandsUsed", 1);
      return await command.run(client, message, args);
    }
  } catch (e) {
    error(e)
  }
}
/**
 * @copyright
 * Coded by Sobhan-SRZA (mr.sinre) | https://github.com/Sobhan-SRZA
 * @copyright
 * Work for Persian Caesar | https://dsc.gg/persian-caesar
 * @copyright
 * Please Mention Us "Persian Caesar", When Have Problem With Using This Code!
 * @copyright
 */