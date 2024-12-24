/**
 * @returns {object}
 */
module.exports = async function () {
  try {
    const
      api = await fetch("https://hycom.ir/api/info.php"),
      data = await api.json();

    return data;
  } catch {
    return null;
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