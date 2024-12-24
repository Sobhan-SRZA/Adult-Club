const
  {
    PermissionFlagsBits,
    PermissionsBitField,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
  } = require("discord.js"),
  error = require("../../functions/error"),
  sendError = require("../../functions/sendError"),
  copyRight = require("../../storage/embed"),
  deleteResponse = require("../../functions/deleteResponse"),
  editResponse = require("../../functions/editResponse"),
  response = require("../../functions/response"),
  createORgetInvite = require("../../functions/createORgetInvite");

module.exports = {
  data: {
    name: "guilds",
    description: "نمایش لیست سرور های ربات.",
    default_member_permissions: new PermissionsBitField([PermissionFlagsBits.SendMessages]),
    default_bot_permissions: new PermissionsBitField([PermissionFlagsBits.SendMessages]),
    dm_permission: true,
    nsfw: false
  },
  category: "owner",
  cooldown: 5,
  usage: "[id]",
  only_owner: true,
  only_slash: false,
  only_message: true,

  /**
   *
   * @param {import("discord.js").Client} client
   * @param {import("discord.js").Message} message
   * @param {Array<string>} args
   * @returns {void}
   */
  run: async (client, message, args) => {
    try {
      let
        page = 1,
        currentIndex = 0;

      const
        guildId = args[0],
        timeout = 2 * 60 * 1000,
        backId = "ownerGuildsEmbedBack",
        forwardId = "ownerGuildsEmbedForward",
        backButton = new ButtonBuilder({
          style: ButtonStyle.Secondary,
          emoji: copyRight.emotes.default.arrow_left,
          customId: backId
        }),

        forwardButton = new ButtonBuilder({
          style: ButtonStyle.Secondary,
          emoji: copyRight.emotes.default.arrow_right,
          customId: forwardId
        }),

        guilds = [...client.guilds.cache.values()];


      if (guildId) {
        const guild = client.guilds.cache.get(guildId);
        if (!guild || !guild.id)
          return await sendError({
            interaction: message,
            isUpdateNeed: true,
            log: "این آیدی یافت نشد."
          });

        const
          invite = await createORgetInvite(guild),
          guildOwner = await guild.fetchOwner(),
          joinedAt = (await guild.members.fetchMe({ cache: true })).joinedAt,
          embed = new EmbedBuilder()
            .setThumbnail(guild.iconURL({ forceStatic: true }))
            .setColor(copyRight.color.theme)
            .setTimestamp()
            .setAuthor(
              {
                name: guildOwner.user.tag,
                iconURL: guildOwner.user.displayAvatarURL({ forceStatic: true })
              }
            )
            .setTitle(`${guild.name}`)
            .setFields(
              [
                {
                  name: "Guild:",
                  value: `${guild.name} (${guild.id}) | \`${guild.memberCount.toLocaleString()}\` Members`
                },
                {
                  name: "Owner:",
                  value: `${guildOwner} (${guildOwner.id})`
                },
                {
                  name: "Dates:",
                  value: `Created at <t:${Date.parse(guild.createdAt) / 1000}:D>(<t:${Date.parse(guild.createdAt) / 1000}:R>) | Joinned at <t:${Date.parse(joinedAt) / 1000}:D>(<t:${Date.parse(joinedAt) / 1000}:R>)`
                }
              ]
            )

        if (guild.banner)
          embed.setImage(guild.bannerURL({ forceStatic: true }));

        if (invite || invite.url)
          embed.setURL(invite.url);

        return await response(message, {
          embeds: [embed],
          components: [
            new ActionRowBuilder()
              .addComponents(
                new ButtonBuilder()
                  .setEmoji(copyRight.emotes.default.server)
                  .setLabel(`جوین شدن به ${guild.name}`)
                  .setURL(invite.url)
                  .setStyle(ButtonStyle.Link)
              )
          ]
        });
      }

      const
        generateEmbed = async start => {
          const current = guilds.sort((a, b) => b.memberCount - a.memberCount).slice(start, start + 12);
          return new EmbedBuilder()
            .setTitle(`Page - ${page}/${Math.ceil(client.guilds.cache.size / 12)} | All Guilds: ${(guilds.length).toLocaleString()}`)
            .setFields(current
              .sort((a, b) => b.memberCount - a.memberCount)
              .map(async guild => (
                {
                  name: `${guild.name} (${guild.id}) | \`${(guild.memberCount).toLocaleString()}\` Members`,
                  value: `**Owner: \`${(await guild.fetchOwner()).user.tag}\`(\`${guild.ownerId}\`)\nDates: Created at <t:${Date.parse(guild.createdAt) / 1000}:D>(<t:${Date.parse(guild.createdAt) / 1000}:R>) | Joinned at <t:${Date.parse((await guild.members.fetchMe({ cache: true })).joinedAt) / 1000}:D>(<t:${Date.parse((await guild.members.fetchMe({ cache: true })).joinedAt) / 1000}:R>)**`
                }
              ))
            )
            .setColor(copyRight.color.theme);
        },
        canFitOnOnePage = guilds.length <= 12,
        msg = await response(message, {
          embeds: [await generateEmbed(0)],
          components: canFitOnOnePage ? [] : [new ActionRowBuilder({ components: [forwardButton] })]
        });

      if (canFitOnOnePage)
        return;

      const collector = msg.createMessageComponentCollector({
        time: timeout
      });

      collector.on("collect", async interaction => {
        interaction.customId === backId ? (currentIndex -= 12) : (currentIndex += 12)
        interaction.customId === backId ? (page -= 1) : (page += 1)
        return await editResponse({
          interaction: message,
          message: msg,
          data: {
            embeds: [await generateEmbed(currentIndex)],
            components: [new ActionRowBuilder({ components: [...(currentIndex ? [backButton] : []), ...(currentIndex + 12 < guilds.length ? [forwardButton] : [])] })]
          }
        })
      })
      collector.on("end", async () => {
        return deleteResponse({
          interactioneraction: message,
          message: msg
        })
      });
    } catch (e) {
      error(e)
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