const
  {
    Collection
  } = require("discord.js"),
  error = require("./error"),
  config = require("../../config"),
  sendError = require("./sendError");

/**
 *
 * @param {import("discord.js").CommandInteraction} interaction
 * @param {import("../commands/Misc/help")} command
 * @param {string} prefix
 * @param {Array<string>} args
 * @returns {import("discord.js").InteractionResponse}
 */
module.exports = async function (interaction, command, prefix = null, args = null) {
  try {
    const
      userId = interaction?.member?.id || interaction?.user?.id || interaction?.author?.id,
      client = interaction.client,
      mentionCommand = prefix ?
        `\`${prefix + command.data.name}${await command.data?.options?.some(a => a.type === 1 && a.name === args[0]) ?
          ` ${await command.data?.options?.find(a => a.name === args[0]).name}` : ""}\`` : `</${command.data.name}${await interaction.options.data.some(a => a.type === 1) ?
            ` ${await interaction.options.data.find(a => a.type === 1).name}` : ""}:${command.data.id}>`;

    if (!client.cooldowns.has(command.data.name))
      await client.cooldowns.set(command.data.name, new Collection());

    const
      timestamps = await client.cooldowns.get(command.data.name),
      defaultCooldownDuration = 3,
      cooldownAmount = (command.data.cooldown ?? defaultCooldownDuration) * 1000;

    if (timestamps.has(userId)) {
      const expirationTime = timestamps.get(userId) + cooldownAmount;
      if (Date.now() < expirationTime) {
        const expiredTimestamp = Math.round(expirationTime / 1000);
        await sendError({
          interaction: interaction,
          log: `-# **به دلیل استفاده بیش از حد، شما موقتا از دستور ${mentionCommand} محروم شده‌اید. دوباره پس از <t:${expiredTimestamp}:R> می‌توانید از آن استفاده کنید.**`
        });

        return true;
      };
    };

    timestamps.set(userId, Date.now());
    setTimeout(() => timestamps.delete(userId), cooldownAmount);

    return false;
  } catch (e) {
    error(e);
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