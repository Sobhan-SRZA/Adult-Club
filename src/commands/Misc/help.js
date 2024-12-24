const
  {
    EmbedBuilder,
    ApplicationCommandType,
    ActionRowBuilder,
    ButtonStyle,
    ButtonBuilder,
    ApplicationCommandOptionType,
    PermissionFlagsBits,
    PermissionsBitField
  } = require("discord.js"),
  config = require("../../../config"),
  data = require("../../storage/embed"),
  response = require("../../functions/response"),
  database = require("../../functions/database");

module.exports = {
  data: {
    name: "help",
    description: "نمایش دستورات ربات",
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
  aliases: ["h", "commands"],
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
    let description = `به ربات **${client.user.displayName}** خوش آمدید.\nاین ربات به تجربه ی شما در سرور کمک میکند و میتوانید در صورت نیاز احراز هویت خودت را انجام دهید.\nاین ربات فقط برای افراد بالای 18 سال هست.`;
    const
      db = new database(client.db),
      databaseNames = {
        prefix: `prefix.${interaction.guildId}`
      },
      author = interaction.guild?.members?.cache?.get(interaction?.member?.id).user || client.users.cache.get(interaction?.member?.id || interaction?.user?.id || interaction?.author?.id),
      prefix = (await db.has(databaseNames.prefix)) ?
        await db.get(databaseNames.prefix) : `${config.discord.prefix}`,

      embed = new EmbedBuilder()
        .setAuthor(
          {
            name: `لیست دستورات ${client.user.displayName}`,
            iconURL: client.user.displayAvatarURL(
              {
                forceStatic: true
              }
            )
          }
        )
        .setColor(data.color.theme)
        .setFooter(
          {
            text: `درخواست شده توسط ${author.displayName}`
          }
        ),

      components = [
        new ActionRowBuilder()
          .addComponents(
            new ButtonBuilder()
              .setLabel("لینک دعوت پیشنهادی")
              .setEmoji(data.emotes.default.invite)
              .setURL(config.discord.default_invite.replace("{clientId}", client.user.id))
              .setStyle(ButtonStyle.Link),

            new ButtonBuilder()
              .setLabel("پشتیبانی")
              .setEmoji(data.emotes.default.support)
              .setURL(config.discord.support.invite)
              .setStyle(ButtonStyle.Link)
          ),
      ];

    /**
     * 
     * @param {Map<string, import("../Admin/setup")>} cmds 
     * @returns {string} 
     */
    async function getCommandDataString(cmds) {
      const description = [];
      await cmds.forEach(async (command) => {
        const
          string = `**${command.only_slash ?
            `</${command.data.name}:${command.data?.id}>` : ""
            }${command.only_slash && command.only_message ?
              " | " : ""
            }${command.only_message ?
              `\`${prefix}${command.data.name} ${command.usage ? command.usage : ""}\`` : ""
            }**\n- ${command.data.description}`;

        if (command.data.options && command.data.options.some(a => a.type === 1))
          await command.data.options
            .forEach((option) => {
              const string = `**${command.only_slash ?
                `</${command.data.name} ${option.name}:${command.data.id}>` : ""
                }${command.only_slash && command.only_message ?
                  " | " : ""
                }${command.only_message ?
                  `\`${prefix}${command.data.name} ${option.name} ${option.usage ? option.usage : ""}\`` : ""
                }**\n- ${command.data.description}`;

              description.push(string);
            });

        else description.push(string);
      });
      return description.join("\n")
    }
    const
      adminCommands = await getCommandDataString(
        client.commands
          .filter(a =>
            a.category === "admin"
          )
      ),
      memberCommands = await getCommandDataString(
        client.commands
          .filter(a =>
            a.category !== "admin" && a.category !== "owner"
          )
      ),
      ownerCommands = await getCommandDataString(
        client.commands
          .filter(a =>
            a.category == "owner"
          )
      );

    if (config.discord.support.owners.includes(author.id))
      description += `\n### لیست کامند های دولوپر ها:\n${ownerCommands}`;

    if (interaction?.member?.permissions?.has([PermissionFlagsBits.ManageChannels], true))
      description += `\n### لیست کامند های ادمین ها:\n${adminCommands}`;

    description += `\n### لیست کامند های ممبر ها:\n${memberCommands}`;
    embed.setDescription(description);
    return await response(interaction, {
      embeds: [embed],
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