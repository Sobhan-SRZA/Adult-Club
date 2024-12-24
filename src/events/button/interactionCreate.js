const
  {
    EmbedBuilder,
    AttachmentBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
  } = require("discord.js"),
  config = require("../../../config"),
  sendError = require("../../functions/sendError"),
  database = require("../../functions/database"),
  { color } = require("../../storage/embed"),
  error = require("../../functions/error");

/**
 * 
 * @param {import("discord.js").Client} client 
 * @param {import("discord.js").ButtonInteraction} interaction 
 * @returns {void}
 */
module.exports = async (client, interaction) => {
  try {
    const
      customId = interaction.customId,
      db = new database(client.db),
      databaseNames = {
        prefix: `prefix.${interaction.guildId}`,
        verifaction: `verifaction.${interaction.guildId}`
      };

    if (interaction.isButton()) {
      if (customId.startsWith("owner"))
        if (!config.discord.support.owners.includes(interaction.user.id))
          return await sendError({
            interaction,
            log: "```diff\n- حوصله‌ات سر رفته؟ این دستور برای تو نیست! دست نزن!```"
          });

      if (customId === "verifaction") {
        const
          verifaction = await db.get(databaseNames.verifaction),
          queueChannel = interaction.guild.channels.cache.get(verifaction.queue);

        await interaction.deferReply(
          {
            ephemeral: true,
            fetchReply: true
          }
        )
        if (!interaction.member.roles.cache.get(verifaction.role))
          return await interaction.editReply(
            {
              content: "شما در حال حاضر احراز هویت موفقیت آمیزی داشته اید."
            }
          );

        if (queueChannel.messages.cache.find(a => a?.embeds[0]?.description === `**${interaction.user} | ${interaction.user.tag} | ${interaction.user.id}**`))
          return await interaction.editReply(
            {
              content: "درخواست قبلی شما پیگیری نشده است لطفا صبر کنید ادمین ها پیگیری کنند."
            }
          );

        await interaction.editReply(
          {
            content: "برای شما پیامی ارسال لطفا دی ام خود را چک کنید."
          }
        );
        try {
          const message = await interaction.user.send(
            {
              content: "به سیستم احراز هویت خوش آمدید.\nلطفا یک مدرک تصویری را ارسال کنید که اثبات کند شما 18 سال تمام سن دارید."
            }
          );
          const collector = await message.channel.createMessageCollector(
            {
              filter: (a) => a.author.id === interaction.user.id,
              time: 2 * 60 * 1000
            }
          );
          collector.on("collect", async (collected) => {
            if (collected.attachments.size === 0 && collected.embeds.length === 0)
              return await collected.reply(
                {
                  content: "متاسفانه شما هیچ تصویری را ارسال نکردید لطفا دوباره تلاش کنید."
                }
              );

            const image = collected.attachments[0]?.url || collected.embeds?.filter(a => ["image", "video"].includes(a?.data?.type))[0]?.url;
            await queueChannel.send(
              {
                embeds: [
                  new EmbedBuilder()
                    .setColor(color.none)
                    .setDescription(`**${interaction.user} | ${interaction.user.tag} | ${interaction.user.id}**`)
                    .setImage("attachment://birthCard.png")
                    .setThumbnail(interaction.user.displayAvatarURL({ forceStatic: true }))
                    .setFooter(
                      {
                        text: `درخواست شده توسط ${interaction.user.tag}`
                      }
                    )
                ],
                files: [
                  new AttachmentBuilder(image, {
                    name: "birthCard.png"
                  })
                ],
                components: [
                  new ActionRowBuilder()
                    .setComponents(
                      new ButtonBuilder()
                        .setCustomId("verifactionReject-" + interaction.user.id)
                        .setLabel("Reject | رد صلاحیت")
                        .setEmoji("❌")
                        .setStyle(ButtonStyle.Danger),

                      new ButtonBuilder()
                        .setCustomId("verifactionAccept-" + interaction.user.id)
                        .setLabel("Accept | تایید")
                        .setEmoji("✅")
                        .setStyle(ButtonStyle.Success)
                    )
                ]
              }
            );
            await collected.reply(
              {
                content: "تصویر شما با موفقیت ارسال شد."
              }
            );
            return collector.stop();
          });

          collector.on("end", async () => {
            return await message.reply(
              {
                content: "زمان شما به اتمام رسید دوباره تلاش کنید."
              }
            );
          });
        } catch {
          return await interaction.editReply(
            {
              content: "متاسفانه پیغام برای شما ارسال نشد.\nلطفا با استفاده از لینک زیر دی ام خود را برای ربات آزاد کنید و دوباره امتحان کنید:\nhttps://discord.com/oauth2/authorize?client_id=1197506286519074926\n-# **حتما روی User Install کلیک کنید تا ربات بتواند به شما پیغام بفرستد.**"
            }
          );
        }
      }

      if (customId.startsWith("verifactionReject")) {
        const
          userId = customId.split("-")[1],
          verifaction = await db.get(databaseNames.verifaction),
          rejectChannel = interaction.guild.channels.cache.get(verifaction.reject),
          user = interaction.guild.members.cache.get(userId);

        await interaction.deferReply(
          {
            ephemeral: true,
            fetchReply: true
          }
        );
        if (!user)
          return await sendError(
            {
              interaction,
              isUpdateNeed: true,
              log: "یوزر یافت نشد."
            }
          );

        await rejectChannel.send(
          {
            content: `یوزر ${user} توسط ${interaction.user} رد صلاحیت شد.`
          }
        );
        try {
          await user.send(
            {
              content: `شما توسط ${interaction.user} رد صلاحیت شدید.`
            }
          );
        } catch {
        }
        await interaction.message.delete().catch(e => e);
        return await interaction.editReply(
          {
            content: `یوزر ${user} با موفقیت رد صلاحیت شد.`
          }
        )
      }

      if (customId.startsWith("verifactionAccept")) {
        const
          userId = customId.split("-")[1],
          verifaction = await db.get(databaseNames.verifaction),
          acceptChannel = interaction.guild.channels.cache.get(verifaction.accept),
          user = interaction.guild.members.cache.get(userId);
        await interaction.deferReply(
          {
            ephemeral: true,
            fetchReply: true
          }
        );
        if (!user)
          return await sendError(
            {
              interaction,
              isUpdateNeed: true,
              log: "یوزر یافت نشد."
            }
          );

        await acceptChannel.send(
          {
            content: `یوزر ${user} توسط ${interaction.user} تایید شد.`
          }
        );
        try {
          await user.roles.remove(verifaction.role);
        } catch {
          return await sendError(
            {
              interaction,
              isUpdateNeed: true,
              log: "رولی که در دیتابیس ثبت شده یافت نشد لطفا دوباره ستاپ کنید."
            }
          );
        }
        try {
          await user.send(
            {
              content: `شما توسط ${interaction.user} تایید شدید.`
            }
          );
        } catch {
        }
        await interaction.message.delete().catch(e => e);
        return await interaction.editReply(
          {
            content: `یوزر ${user} با موفقیت تایید شد.`
          }
        )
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