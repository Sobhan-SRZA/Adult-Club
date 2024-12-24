const
  {
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    StringSelectMenuBuilder
  } = require("discord.js"),
  error = require("./error"),
  embed = require("../storage/embed");
const config = require("../../config");

/**
 * @param {{ options: Array<import("discord.js").APISelectMenuOption>, customId: string }} menu
 * @param {{ url: string, lable: string }} button 
 * @param {boolean} doDisable 
 * @returns {Array<import("discord.js").ActionRowData>}
 */
module.exports = async function (menu = null, button = null, doDisable = false) {
  try {
    const
      array = [],
      btnComponent = new ActionRowBuilder(),
      menuComponent = new ActionRowBuilder()
        .addComponents(
          new StringSelectMenuBuilder()
            .setMaxValues(1)
            .setCustomId(menu.customId)
            .setOptions(menu.options)
            .setDisabled(doDisable)
        );

    if (button && button.url)
      btnComponent
        .addComponents(
          new ButtonBuilder()
            .setLabel(button.lable)
            .setEmoji(embed.emotes.default.server)
            .setURL(button.url)
            .setStyle(ButtonStyle.Link)
        );

    btnComponent.addComponents(
      new ButtonBuilder()
        .setLabel("های کام")
        .setEmoji(embed.emotes.default.support)
        .setURL(config.discord.support.invite)
        .setStyle(ButtonStyle.Link),

      new ButtonBuilder()
        .setLabel("ویکسیوم")
        .setEmoji(embed.emotes.default.support)
        .setURL(config.discord.support.invite_vixium)
        .setStyle(ButtonStyle.Link),

      new ButtonBuilder()
        .setLabel("وبسایت")
        .setEmoji(embed.emotes.default.website)
        .setURL(config.source.dashboard.host)
        .setStyle(ButtonStyle.Link)
    );
    if (menu && menu.options)
      array.push(menuComponent);

    array.push(btnComponent);
    return array;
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