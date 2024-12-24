const
  {
    PermissionFlagsBits,
    PermissionsBitField
  } = require("discord.js"),
  error = require("../../functions/error"),
  response = require("../../functions/response"),
  categories = require("fs")
    .readdirSync("./src/storage/porn")
    .map(a => a.replace(".json", ""));

module.exports = {
  data: {
    name: "upload",
    description: "آپلود ویدیو های پورن.",
    default_member_permissions: new PermissionsBitField([PermissionFlagsBits.SendMessages]),
    default_bot_permissions: new PermissionsBitField([PermissionFlagsBits.SendMessages]),
    dm_permission: true,
    nsfw: false
  },
  category: "owner",
  aliases: ["up"],
  cooldown: 5,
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
      const
        channel = message.mentions.channels.first() || message.guild.channels.cache.find(a => a.id === args[0] || a.name === args[0]),
        cat = args[1];

      if (!channel)
        return await response(message, {
          content: "چنل منشن نکردی!"
        });

      if (!cat || !categories.includes(cat))
        return await response(message, {
          content: `لطفا از بین کتگوری های زیر یکی را وارد کنید:\n${categories}`
        });


      const file = require(`../../storage/porn/${cat}.json`);
      file.forEach((url, index) => {
        setTimeout(async () => {
          await channel.send(url);
        }, 100 * index);
      });

      return await response(message, {
        content: `با موفقیت لینک های فایل ${cat}.json در چنل ${channel} ارسال شد.\nممکن است کمی طول بکشد پس صبر کنید.`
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