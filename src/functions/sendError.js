const
  { EmbedBuilder } = require("discord.js"),
  error = require("./error"),
  embed = require("../storage/embed");

/**
 *
 * @param {{interaction: import("discord.js").CommandInteraction, data: import("discord.js").BaseMessageOptions, log: string, isUpdateNeed: boolean, message: import("discord.js").Message}} param0
 * @returns {import("discord.js").InteractionResponse}
 */
module.exports = async function ({
  interaction,
  data = null,
  log = null,
  isUpdateNeed = false,
  message = null
}) {
  try {
    if (data === null)
      data = {
        embeds: [
          new EmbedBuilder()
            .setColor(embed.color.red)
            .setTitle("متاسفانه خطایی رخ داده است.")
            .setDescription(log)
        ]
      };

    if (interaction.user) {
      data.ephemeral = true;
      data.fetchReply = true;
      if (isUpdateNeed)
        return await interaction.editReply(data);

      else return await interaction.reply(data);
    }

    else {
      if (isUpdateNeed && message) return await message.edit(data);

      else return await interaction.reply(data);
    }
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