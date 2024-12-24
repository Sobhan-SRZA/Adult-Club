const createORgetInvite = require("../../functions/createORgetInvite");

const
  {
    EmbedBuilder,
    ModalBuilder,
    TextInputStyle,
    TextInputBuilder,
    ActionRowBuilder,
    WebhookClient
  } = require("discord.js"),
  error = require("../../functions/error"),
  copyRight = require("../../storage/embed"),
  config = require("../../../config");

/**
 * 
 * @param {import("discord.js").Client} client 
 * @param {import("discord.js").Interaction} interaction 
 * @returns {void}
 */
module.exports = async (client, interaction) => {
  try {
    if (interaction.isButton()) {
      if (interaction.customId === "reportButton") {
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
      };

    }

    else if (interaction.isModalSubmit()) {
      if (interaction.customId === "reportModal") {
        await interaction.deferReply({ ephemeral: true });
        const
          webhook = new WebhookClient({ url: config.discord.support.webhook.url }),
          message = interaction.fields.getTextInputValue("reportModalMessage");

        if (interaction.guild) {
          const
            invite = await createORgetInvite(interaction.guild);

          let owner;
          try {
            owner = await (await interaction.guild.fetchOwner()).user ||
              await client.users.cache.get(interaction.guild.ownerId);
          } catch { }
          const embed = new EmbedBuilder()
            .setAuthor(
              {
                name: interaction.user.tag,
                iconURL: interaction.user.displayAvatarURL({ forceStatic: true })
              }
            )
            .setColor(copyRight.color.theme)
            .setDescription(
              `**گزارش:**\n${message.toString().length < 3900 ?
                message.toString() : message.toString().slice(0, 3900) + " and more..."
              }\n\n-# **از طرف ${interaction.user} | \`${interaction.user?.tag}\` | \`${interaction.user?.id}\`**`
            )
            .addFields(
              [
                {
                  name: `${copyRight.emotes.default.owner}| مالک سرور:`,
                  value: `${copyRight.emotes.default.reply} **${owner} | \`${owner?.tag}\` | \`${owner?.id}\`**`,
                  inline: false
                },
                {
                  name: `${copyRight.emotes.default.server}| سرور:`,
                  value: `${copyRight.emotes.default.reply} **${invite ? `[${interaction.guild.name}](${invite.url})` : `${interaction.guild.name}`} | \`${interaction.guild.id}\` | \`${interaction.guild.memberCount}\` Members**`,
                  inline: false
                },
                {
                  name: `${copyRight.emotes.default.date}| ایجاد شده در:`,
                  value: `${copyRight.emotes.default.reply} **<t:${Date.parse(interaction.guild.createdAt) / 1000}:D> | <t:${Date.parse(interaction.guild.createdAt) / 1000}:R>**`,
                  inline: false
                }
              ]
            )
            .setThumbnail(interaction.guild.iconURL({ forceStatic: true }))
            .setTimestamp();

          await webhook.send({
            embeds: [embed],
            username: interaction.user.displayName,
            avatarURL: interaction.user.displayAvatarURL({ forceStatic: true }),
            threadId: config.discord.support.webhook.threads.report
          });
        } else {
          const embed = new EmbedBuilder()
            .setColor(copyRight.color.theme)
            .setDescription(
              `**گزارش:**\n${message.toString().length < 3900 ?
                message.toString() : message.toString().slice(0, 3900) + " and more..."
              }\n\n-# **از طرف ${interaction.user} | \`${interaction.user?.tag}\` | \`${interaction.user?.id}\`**`
            )
            .setThumbnail(interaction.user.displayAvatarURL({ forceStatic: true }))
            .setTimestamp();

          await webhook.send({
            embeds: [embed],
            username: interaction.user.displayName,
            avatarURL: interaction.user.displayAvatarURL({ forceStatic: true }),
            threadId: config.discord.support.webhook.threads.report
          });
        }
        return await interaction.editReply({
          content: "```diff\n+ گزارش شما با موفقیت به توسعه‌دهندگان ارسال شد و طی چند روز آینده بررسی می‌شود.```"
        });
      }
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