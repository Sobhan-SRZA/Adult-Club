const
    {
        ApplicationCommandType,
        ApplicationCommandOptionType,
        EmbedBuilder,
        ActionRowBuilder,
        ButtonBuilder,
        ButtonStyle,
        ComponentType,
        PermissionFlagsBits,
        PermissionsBitField,
        ChannelType
    } = require("discord.js"),
    error = require("../../functions/error"),
    deleteResponse = require("../../functions/deleteResponse"),
    response = require("../../functions/response"),
    sendError = require("../../functions/sendError"),
    copyRight = require("../../storage/embed"),
    config = require("../../../config"),
    database = require("../../functions/database");

module.exports = {
    data: {
        name: "setup",
        description: "ثبت تنظیمات سرور در پایگاه داده.",
        type: ApplicationCommandType.ChatInput,
        default_member_permissions: new PermissionsBitField([
            PermissionFlagsBits.ManageChannels,
            PermissionFlagsBits.ManageGuild,
            PermissionFlagsBits.SendMessages
        ]),
        default_bot_permissions: new PermissionsBitField([
            PermissionFlagsBits.SendMessages,
            PermissionFlagsBits.EmbedLinks
        ]),
        dm_permission: false,
        nsfw: false,
        options: [
            {
                name: "prefix",
                description: "تنظیم پیشوند دلخواه برای دستورات ربات.",
                type: ApplicationCommandOptionType.Subcommand,
                usage: "[string]",
                options: [
                    {
                        name: "input",
                        description: "پیشوند مورد نظر خود را وارد کنید.",
                        type: ApplicationCommandOptionType.String,
                        required: false
                    },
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
            {
                name: "verifaction",
                description: "تنظیم سیستم احراز هویت در سرور.",
                type: ApplicationCommandOptionType.Subcommand,
                usage: "[unverified-role | id] [queue-channel | id] [reject-channel | id] [accept-channel | id]",
                options: [
                    {
                        name: "unverified-role",
                        description: "یک رول انتخاب کنید.",
                        type: ApplicationCommandOptionType.Role,
                        required: false
                    },
                    {
                        name: "queue-channel",
                        description: "یک چنل انتخاب کنید.",
                        type: ApplicationCommandOptionType.Channel,
                        channel_type: [ChannelType.GuildText],
                        required: false
                    },
                    {
                        name: "reject-channel",
                        description: "یک چنل انتخاب کنید.",
                        type: ApplicationCommandOptionType.Channel,
                        channel_type: [ChannelType.GuildText],
                        required: false
                    },
                    {
                        name: "accept-channel",
                        description: "یک چنل انتخاب کنید.",
                        type: ApplicationCommandOptionType.Channel,
                        channel_type: [ChannelType.GuildText],
                        required: false
                    },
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
            {
                name: "verifaction-message",
                description: "ارسال متن در چنل مشخ برای احراز هویت.",
                type: ApplicationCommandOptionType.Subcommand,
                options: [
                    {
                        name: "button-lable",
                        description: "متن داخل دکمه را وارد کنید.",
                        type: ApplicationCommandOptionType.String,
                        required: false
                    },
                    {
                        name: "button-emote",
                        description: "ایموجی دکمه را وارد کنید.",
                        type: ApplicationCommandOptionType.String,
                        required: false
                    },
                    {
                        name: "button-color",
                        description: "رنگ دکمه را انتخاب کنید.",
                        type: ApplicationCommandOptionType.String,
                        choices: [
                            {
                                name: "قرمز",
                                value: "Danger"
                            },
                            {
                                name: "آبی",
                                value: "Primary"
                            },
                            {
                                name: "سبز",
                                value: "Success"
                            },
                            {
                                name: "خاکستری",
                                value: "Secondary"
                            }
                        ],
                        required: false
                    },
                    {
                        name: "channel",
                        description: "یک چنل انتخاب کنید.",
                        type: ApplicationCommandOptionType.Channel,
                        channel_type: [ChannelType.GuildText],
                        required: false
                    },
                    {
                        name: "content",
                        type: ApplicationCommandOptionType.String,
                        description: "اگر میخواید یه مسیج بنویسید اینجا پر کنید.",
                        required: false
                    },
                    {
                        name: "file",
                        description: "یک فایل آپلود کنید.",
                        type: ApplicationCommandOptionType.Attachment,
                        required: false,
                    },
                    {
                        name: "thumbnail",
                        type: ApplicationCommandOptionType.Attachment,
                        description: "فقط عکس یا گیف میتوانید آپلود کنید.",
                        required: false
                    },
                    {
                        name: "image",
                        type: ApplicationCommandOptionType.Attachment,
                        description: "فقط عکس یا گیف میتوانید آپلود کنید..",
                        required: false
                    },
                    {
                        name: "description",
                        type: ApplicationCommandOptionType.String,
                        description: "بخش description امبد را پر کنید.",
                        required: false
                    },
                    {
                        name: "footer_text",
                        type: ApplicationCommandOptionType.String,
                        description: "بخش فوتر را پر کنید.",
                        required: false
                    },
                    {
                        name: "footer_icon",
                        type: ApplicationCommandOptionType.Attachment,
                        description: "برای بخش فوتیر عکس یا گیف آپلود کنید.",
                        required: false
                    },
                    {
                        name: "author_text",
                        type: ApplicationCommandOptionType.String,
                        description: "پخش بالای امبد را پر کنید.",
                        required: false
                    },
                    {
                        name: "author_icon",
                        type: ApplicationCommandOptionType.Attachment,
                        description: "برای بخش بالای امبد عکس یا گیف آپلود کنید.",
                        required: false
                    },
                    {
                        name: "title",
                        type: ApplicationCommandOptionType.String,
                        description: "تایتل را پر کنید.",
                        required: false
                    },
                    {
                        name: "timestamp",
                        type: ApplicationCommandOptionType.Boolean,
                        description: "آیا میخواهید تاریخ روز را در زیر امبد نشان دهد؟",
                        required: false
                    },
                    {
                        name: "color",
                        type: ApplicationCommandOptionType.String,
                        description: "رنگ امبد را لطفا با قرار دادن هکس کد تعیین کنید.",
                        required: false
                    },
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
            }
        ]
    },
    category: "admin",
    aliases: ["set", "st"],
    cooldown: 10,
    only_owner: false,
    only_slash: true,
    only_message: true,


    /**
     * 
     * @param {import("discord.js").Client} client 
     * @param {import("discord.js").CommandInteraction} interaction 
     * @param {Array<string>} args 
     * @returns {void}
     */
    run: async (client, interaction, args) => {
        try {
            const
                db = new database(client.db),
                databaseNames = {
                    prefix: `prefix.${interaction.guildId}`,
                    verifaction: `verifaction.${interaction.guildId}`
                },
                prefix = (await db.has(databaseNames.prefix)) ? await db.get(databaseNames.prefix) : `${config.discord.prefix}`;

            switch (interaction.user ? interaction.options.getSubcommand() : args[0]) {
                case "prefix": {
                    const newPrefix = interaction.user ? interaction.options.getString("input") : args[1];
                    if (!newPrefix && await db.has(databaseNames.prefix)) {
                        const lastPrefix = await db.get(databaseNames.prefix);
                        const message = await sendError({
                            interaction,
                            isUpdateNeed: true,
                            data: {
                                embeds: [
                                    new EmbedBuilder()
                                        .setColor(copyRight.color.red)
                                        .setTitle("پیشوندی در پایگاه داده یافت شد.")
                                        .setDescription(`-# **پیشوند فعلی دستورات ربات در این سرور \`${lastPrefix}\` است. برای تغییر، لطفاً پیشوند جدید را وارد کنید. در صورت تمایل به بازگشت به حالت پیش‌فرض، از دکمه‌های زیر استفاده کنید.**`)
                                ],
                                components: [
                                    new ActionRowBuilder()
                                        .addComponents(
                                            new ButtonBuilder()
                                                .setCustomId("setup-accept")
                                                .setEmoji("✅")
                                                .setLabel("بله حذف شود")
                                                .setStyle(ButtonStyle.Success),

                                            new ButtonBuilder()
                                                .setCustomId("setup-cancel")
                                                .setEmoji("❌")
                                                .setLabel("لغو عملیات")
                                                .setStyle(ButtonStyle.Secondary)
                                        )
                                ]
                            }
                        });
                        const collector = await message.createMessageComponentCollector({ time: 60 * 1000, componentType: ComponentType.Button });
                        collector.on("collect", async (button) => {
                            switch (button.customId) {
                                case "setup-accept": {
                                    await button.deferUpdate();
                                    await db.delete(databaseNames.prefix);
                                    return await button.editReply({
                                        content: `-# **پیشوند ربات به حالت پیش‌فرض (\`${config.discord.prefix}\`) بازگشت.**`,
                                        embeds: [],
                                        components: []
                                    });
                                };
                                case "setup-cancel": {
                                    collector.stop();
                                };
                            }
                        });
                        collector.on("end", async () => {
                            return await deleteResponse({ interaction, message: message });
                        });
                    }

                    else if (!newPrefix)
                        return sendError({
                            interaction,
                            isUpdateNeed: true,
                            log: "```diff\n- لطفاً پیشوند مورد نظر خود را وارد کنید!```"
                        })

                    else {
                        await db.set(databaseNames.prefix, newPrefix);
                        return await response(interaction, {
                            content: `-# **پیشوند ربات با موفقیت به ${newPrefix} تغییر یافت!**`
                        });
                    }
                    break;
                }

                case "verifaction": {
                    let
                        role = interaction.user ?
                            interaction.options.getRole("unverified-role") :
                            interaction.mentions.roles.first() || interaction.guild.roles.cache.get(args[1]),

                        queueChannel = interaction.user ?
                            interaction.options.getChannel("queue-channel") :
                            interaction.mentions.channels.first() || interaction.guild.channels.cache.get(args[2]),

                        rejectChannel = interaction.user ?
                            interaction.options.getChannel("reject-channel") :
                            interaction.mentions.channels.first() || interaction.guild.channels.cache.get(args[3]),

                        acceptChannel = interaction.user ?
                            interaction.options.getChannel("accept-channel") :
                            interaction.mentions.channels.first() || interaction.guild.channels.cache.get(args[4]);

                    if (!role && await db.has(databaseNames.verifaction + ".role"))
                        return await checkChannelInDatabase(db, databaseNames.verifaction + ".role");

                    if (!queueChannel && await db.has(databaseNames.verifaction + ".queue"))
                        return await checkChannelInDatabase(db, databaseNames.verifaction + ".queue");

                    if (!rejectChannel && await db.has(databaseNames.verifaction + ".reject"))
                        return await checkChannelInDatabase(db, databaseNames.verifaction + ".reject");

                    if (!acceptChannel && await db.has(databaseNames.verifaction + ".accept"))
                        return await checkChannelInDatabase(db, databaseNames.verifaction + ".accept");

                    if (!role || !role.id)
                        role = await interaction.guild.roles.create(
                            {
                                name: "unverified"
                            }
                        );

                    if (!queueChannel || !queueChannel.id)
                        queueChannel = await createChannel(interaction.guild, "queue");

                    if (!rejectChannel || !rejectChannel.id)
                        rejectChannel = await createChannel(interaction.guild, "reject");

                    if (!acceptChannel || !acceptChannel.id)
                        acceptChannel = await createChannel(interaction.guild, "accept");

                    // Hide all channels for role.
                    interaction.guild.channels.cache
                        .forEach(async channel => {
                            await channel.permissionOverwrites
                                .edit(role.id,
                                    [
                                        {
                                            ViewChannel: false,
                                            SendMessages: false
                                        }
                                    ]
                                )
                        })

                    // Set data's to database
                    await db.set(databaseNames.verifaction, {
                        role: role.id,
                        queue: queueChannel.id,
                        reject: rejectChannel.id,
                        accept: acceptChannel.id
                    });
                    return await response(interaction, {
                        embeds: [
                            new EmbedBuilder()
                                .setDescription(`-# **دیتا های به صورت زیر در دیتابیس ذخیره شد:**\nرول احراز هویت: ${role}\nچنل لیست درخواست ها: ${queueChannel}\nچنل تایید شده ها: ${acceptChannel}\nچنل لیست افراد رد شده: ${rejectChannel}`)
                        ]
                    });

                    /**
                     * 
                     * @param {database} db 
                     * @param {string} databaseName 
                     * @returns {void}
                     */
                    async function checkChannelInDatabase(db, databaseName) {
                        const channel = await db.get(databaseName);
                        const message = await sendError({
                            interaction,
                            isUpdateNeed: true,
                            data: {
                                embeds: [
                                    new EmbedBuilder()
                                        .setColor(copyRight.color.red)
                                        .setTitle("چنلی در پایگاه داده یافت شد.")
                                        .setDescription(`-# **در این سرور قبلا چنل <#${channel}> در دیتابیس ذخیره شده است. جهت حذف و تغییر از دکمه های زیر پیغام استفاده کنید.**`)
                                ],
                                components: [
                                    new ActionRowBuilder()
                                        .addComponents(
                                            new ButtonBuilder()
                                                .setCustomId("setup-accept")
                                                .setEmoji("✅")
                                                .setLabel("بله حذف شود")
                                                .setStyle(ButtonStyle.Success),

                                            new ButtonBuilder()
                                                .setCustomId("setup-cancel")
                                                .setEmoji("❌")
                                                .setLabel("لغو عملیات")
                                                .setStyle(ButtonStyle.Secondary)
                                        )
                                ]
                            }
                        });
                        const collector = await message.createMessageComponentCollector({ time: 60 * 1000, componentType: ComponentType.Button });
                        collector.on("collect", async (button) => {
                            switch (button.customId) {
                                case "setup-accept": {
                                    await button.deferUpdate();
                                    await db.delete(databaseNames.prefix);
                                    return await button.editReply({
                                        content: `-# **با موفقیت چنل <#${channel}> از پایگاه داده حذف شد.**`,
                                        embeds: [],
                                        components: []
                                    });
                                };
                                case "setup-cancel": {
                                    collector.stop();
                                };
                            }
                        });
                        collector.on("end", async () => {
                            return await deleteResponse({ interaction, message: message });
                        });
                    }

                    /**
                     * 
                     * @param {import("discord.js").Guild} guild
                     * @param {string} channelName 
                     * @returns {import("discord.js").Channel}
                     */
                    async function createChannel(guild, channelName) {
                        const channel = await guild.channels.create(
                            {
                                name: channelName,
                                type: ChannelType.GuildText,
                                permissionOverwrites: [
                                    {
                                        id: guild.roles.everyone,
                                        deny: ["ViewChannel"]
                                    }
                                ]
                            }
                        );

                        return channel;
                    }
                    break;
                }

                case "verifaction-message": {
                    const
                        channel = interaction.options.getChannel("channel") || interaction.channel,
                        button_lable = interaction.options.getString("button-lable"),
                        button_emote = interaction.options.getString("button-emote"),
                        button_color = interaction.options.getString("button-color"),
                        content = interaction.options.getString("content"),
                        description = interaction.options.getString("description"),
                        color = interaction.options.getString("color"),
                        title = interaction.options.getString("title"),
                        image = interaction.options.getAttachment("image"),
                        footer_text = interaction.options.getString("footer_text"),
                        footer_icon = interaction.options.getAttachment("footer_icon"),
                        author_text = interaction.options.getString("author_text"),
                        author_icon = interaction.options.getAttachment("author_icon"),
                        timestamp = interaction.options.getBoolean("timestamp"),
                        thumbnail = interaction.options.getAttachment("thumbnail"),
                        file = interaction.options.getAttachment("file"),
                        embed = new EmbedBuilder(),
                        buttonActionRow = new ActionRowBuilder();

                    if (color)
                        embed.setColor(`${color}`);

                    if (description)
                        embed.setDescription(`${description.replaceAll("{next}", "\n")}`)

                    if (thumbnail)
                        embed.setThumbnail(`${thumbnail.url}`)

                    if (image)
                        embed.setImage(`${image.url}`)

                    if (timestamp === true)
                        embed.setTimestamp(new Date())

                    if (title)
                        embed.setTitle(`${title.replaceAll("{next}", "\n")}`);

                    if (!author_icon && author_text)
                        embed.setAuthor({
                            name: `${author_text.replaceAll("{next}", "\n")}`
                        });

                    if (author_icon && !author_text)
                        return await response(interaction, {
                            content: `شما نمیتوانید یک آثور فقط با عکس داشته باشید دوباره تلاش کنید.\nدفه ی بعد بخش author_text رو پر کن.`,
                            ephemeral: true
                        })

                    if (author_icon && author_text)
                        embed.setAuthor({
                            name: `${author_text.replaceAll("{next}", "\n")}`,
                            iconURL: `${author_icon.url}`
                        });

                    if (!footer_icon && footer_text)
                        embed.setFooter({
                            text: `${footer_text.replaceAll("{next}", "\n")}`
                        });

                    if (footer_icon && !footer_text)
                        return await response(interaction, {
                            content: `شما نمیتوانید یک فوتر فقط با عکس داشته باشید دوباره تلاش کنید.\nدفه ی بعد بخش footer_text رو پر کن.`,
                            ephemeral: true
                        });

                    if (footer_icon && footer_text)
                        embed.setFooter({
                            text: `${footer_text.replaceAll("{next}", "\n")}`,
                            iconURL: `${footer_icon.url}`
                        });

                    buttonActionRow.addComponents(
                        new ButtonBuilder()
                            .setCustomId("verifaction")
                            .setEmoji(button_emote ? button_emote : "🔐")
                            .setLabel(button_lable ? button_lable : "Verify Yourself")
                            .setStyle(button_color ? ButtonStyle[button_color] : ButtonStyle.Primary)
                    )
                    const checkEmbed = embed.data.description || embed.data.title || embed.data.author || embed.data.footer || embed.data.image || embed.data.thumbnail;
                    if (checkEmbed || content || file) {
                        await response(interaction, {
                            content: `مسیج شما با موفقیت در چنل ${channel} ارسال شد.`,
                            ephemeral: true
                        });
                        return await channel.send({
                            content: content ? content.replaceAll("{next}", "\n") : " ",
                            embeds: checkEmbed ? [embed] : [],
                            files: file ? [file] : [],
                            components: [buttonActionRow]
                        });
                    }

                    else if (!checkEmbed && !content && !file)
                        return await sendError({
                            interaction,
                            log: `شما نمیتوانید بدون هیچ محتوایی یه مسیج در چنل بفرستید.`,
                            isUpdateNeed: true
                        });
                    break;
                }

                default: {
                    const
                        setup = require("./setup"),
                        embed = new EmbedBuilder()
                            .setColor(copyRight.color.theme)
                            .setTitle("Help | Setup")
                            .setDescription(setup.data.description)
                            .setAuthor(
                                {
                                    name: "Admin Embed",
                                    iconURL: interaction.guild.iconURL(
                                        {
                                            forceStatic: true
                                        }
                                    )
                                }
                            )
                            .setThumbnail(client.user.displayAvatarURL(
                                {
                                    forceStatic: true
                                }
                            ))
                            .setTimestamp();

                    setup.data.options.forEach(a => {
                        embed.addFields(
                            {
                                name: `\`${prefix}setup ${a.name}\`${a.usage ? ` | ${a.usage}` : ""}:`,
                                value: `\`${a.description}\``,
                                inline: true
                            }
                        )
                    });
                    return await response(interaction,
                        {
                            embeds: [embed]
                        }
                    )
                }
            }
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