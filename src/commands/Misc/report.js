const
  {
    ApplicationCommandType,
    PermissionFlagsBits,
    TextInputBuilder,
    TextInputStyle,
    ModalBuilder,
    ButtonBuilder,
    ActionRowBuilder,
    ButtonStyle,
    PermissionsBitField
  } = require("discord.js"),
  response = require("../../functions/response"),
  embed = require("../../storage/embed");

module.exports = {
  data: {
    name: "report",
    description: "گزارش خرابی و باگ ربات یا وبسایت",
    type: ApplicationCommandType.ChatInput,
    default_member_permissions: new PermissionsBitField([PermissionFlagsBits.SendMessages]),
    default_bot_permissions: new PermissionsBitField([
      PermissionFlagsBits.SendMessages,
      PermissionFlagsBits.EmbedLinks
    ]),
    dm_permission: true,
    nsfw: false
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
    if (interaction.user) {
      const modal = new ModalBuilder()
        .setTitle("گزارش")
        .setCustomId("reportModal")
        .addComponents(
          new ActionRowBuilder()
            .addComponents(
              new TextInputBuilder()
                .setCustomId("reportModalMessage")
                .setLabel("چه چیزی را می‌خواهید گزارش کنید؟")
                .setPlaceholder("مثال: سلام، در سایت پست ها در موبایل قابل رویت نیستند.")
                .setStyle(TextInputStyle.Paragraph)
            )
        );

      return await interaction.showModal(modal);
    }
    else {
      return await response(interaction, {
        content: " ",
        components: [
          new ActionRowBuilder()
            .addComponents(
              new ButtonBuilder()
                .setStyle(ButtonStyle.Secondary)
                .setEmoji(embed.emotes.default.report)
                .setLabel("ارسال گزارش")
                .setCustomId("reportButton")
            )
        ]
      })
    }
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