const
  {
    QuickDB
  } = require("quick.db"),
  clc = require("cli-color"),
  error = require("../functions/error"),
  post = require("../functions/post"),
  config = require("../../config");

/**
 * 
 * @param {import("discord.js").Client} client 
 * @returns {void}
 */
module.exports = async (client) => {
  try {
    let driver;
    switch (config.source.database.type) {
      case "sql": {
        const {
          SqliteDriver
        } = require("quick.db");
        driver = new SqliteDriver();
      } break;

      case "mysql": {
        const {
          MySQLDriver
        } = require("quick.db");
        driver = new MySQLDriver(config.source.database.mysql)
      } break;

      case "json": {
        const {
          JSONDriver
        } = require("quick.db");
        driver = new JSONDriver();
      } break;

      case "mongodb": {
        const {
          MongoDriver
        } = require("quickmongo");
        driver = new MongoDriver(config.source.database.mongoURL);
        await driver.connect();
      } break;
    };

    const db = new QuickDB({
      driver
    });
    await db.init();
    client.db = db;
    post(
      `The database connected successfully! (Type: ${config.source.database.type.toLocaleUpperCase()})`,
      "S"
    );
  } catch (e) {
    post(
      `${clc.red(
        `The database failed to connect! (Type: ${config.source.database.type.toLocaleUpperCase()})`
      )}`,
      "E",
      "red",
      "redBright"
    );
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