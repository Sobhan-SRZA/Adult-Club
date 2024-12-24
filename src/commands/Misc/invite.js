const
  {
    EmbedBuilder,
    ApplicationCommandType,
    ApplicationCommandOptionType,
    PermissionFlagsBits,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    PermissionsBitField
  } = require("discord.js"),
  response = require("../../functions/response"),
  config = require("../../../config"),
  data = require("../../storage/embed");

module.exports = {
  data: {
    name: "invite",
    description: "دریافت لینک دعوت برای ربات.",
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
  aliases: ["in"],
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
      embeds = [
        new EmbedBuilder()
          .setColor(data.color.theme)
          .setTitle(`${client.user.displayName} را به سرور خود دعوت کنید!`)
          .setDescription("یکی از لینک‌های دعوت زیر را بر اساس ترجیحات خود انتخاب کنید:")
          .setTimestamp()
          .setFooter(
            {
              text: `درخواست شده توسط ${author.displayName}`
            }
          )
      ],

      components = [
        new ActionRowBuilder()
          .addComponents(
            new ButtonBuilder()
              .setLabel("لینک دعوت پیشنهادی")
              .setEmoji(data.emotes.default.invite)
              .setURL(config.discord.default_invite.replace("{clientId}", client.user.id))
              .setStyle(ButtonStyle.Link),

            new ButtonBuilder()
              .setLabel("لینک دعوت بدون نقش")
              .setEmoji(data.emotes.default.close)
              .setURL(config.discord.noperms_invite.replace("{clientId}", client.user.id))
              .setStyle(ButtonStyle.Link),

            new ButtonBuilder()
              .setLabel("وبسایت")
              .setEmoji(data.emotes.default.website)
              .setURL(config.source.dashboard.host)
              .setStyle(ButtonStyle.Link)
          )
      ];

    return await response(interaction, {
      embeds,
      components
    });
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