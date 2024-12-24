const
  {
    EmbedBuilder,
    ApplicationCommandType,
    ApplicationCommandOptionType,
    PermissionFlagsBits,
    PermissionsBitField
  } = require("discord.js"),
  response = require("../../functions/response"),
  error = require("../../functions/error"),
  editResponse = require("../../functions/editResponse"),
  embed = require("../../storage/embed");

module.exports = {
  data: {
    name: "ping",
    description: "نمایش پینگ ربات",
    type: ApplicationCommandType.ChatInput,
    default_member_permissions: new PermissionsBitField([PermissionFlagsBits.SendMessages]),
    default_bot_permissions: new PermissionsBitField([
      PermissionFlagsBits.SendMessages,
      PermissionFlagsBits.EmbedLinks
    ]),
    dm_permission: true,
    nsfw: false,
    options: [
      {
        name: "ephemeral",
        description: "آیا می‌خواهید این پیام مخفی بماند؟",
        type: ApplicationCommandOptionType.String,
        choices: [
          {
            name: "بله",
            value: "true"
          },
          {
            name: "خیر",
            value: "false"
          }
        ],
        required: false
      }
    ]
  },
  category: "misc",
  cooldown: 5,
  only_owner: false,
  only_slash: true,
  only_message: true,

  /**
   * 
   * @param {import("discord.js").Client} client 
   * @param {import("discord.js").CommandInteraction} interaction 
   * @param {Array} args 
   * @returns {void}
   */
  run: async (client, interaction, args) => {
    const
      author = interaction.guild?.members?.cache?.get(interaction?.member?.id).user || client.users.cache.get(interaction?.member?.id || interaction?.user?.id || interaction?.author?.id),
      embed1 = new EmbedBuilder()
        .setColor(embed.color.theme)
        .setDescription("در حال پردازش..."),

      message = await response(interaction, { ephemeral: true, embeds: [embed1] }).catch(error),

      embed2 = new EmbedBuilder()
        .setColor(embed.color.theme)
        .setDescription(`${embed.emotes.default.heartBeat}| سرعت هاست: \`${Math.round(client.ws.ping)} ms\`\n${embed.emotes.default.timer}| زمان پاسخ API: \`${Date.now() - interaction.createdTimestamp} ms\`\n${embed.emotes.default.uptime}| مدت زمان فعالیت: <t:${Math.round(client.readyTimestamp / 1000)}:D> | <t:${Math.round(client.readyTimestamp / 1000)}:R>`)
        .setFooter(
          {
            text: `درخواست شده توسط ${author.displayName}`
          }
        );

    return await editResponse({ interaction, message, data: { embeds: [embed2] } });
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