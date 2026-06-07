const NodeHelper = require("node_helper");
const Parser = require("rss-parser");

const FEED_URL = "https://www.merriam-webster.com/wotd/feed/rss2";
const parser = new Parser();

// The Merriam-Webster "Word of the Day" description follows a very consistent shape:
//   "Merriam-Webster's Word of the Day for <date> is: <word> • \<pron>\ • <pos> <definition> // <example> See the entry > Examples: ... Did you know? ..."
// We keep only the pronunciation + the definition.
const PARTS_OF_SPEECH = [
  "noun",
  "verb",
  "adjective",
  "adverb",
  "pronoun",
  "preposition",
  "conjunction",
  "interjection",
  "abbreviation",
];

function parseEntry(raw) {
  if (!raw) return { pronunciation: "", partOfSpeech: "", definition: "" };

  // 1) Drop the long trailing sections (Examples / "Did you know?" / etymology).
  const text = raw.split("See the entry")[0];

  // 2) Pronunciation lives between the first \...\ pair, e.g. \RED-uh-lunt\.
  const pronMatch = text.match(/\\([^\\]+)\\/);
  const pronunciation = pronMatch ? pronMatch[1].trim() : "";

  // 3) Grab the text after the LAST bullet (past word + pronunciation), cut at
  //    "//" (M-W's usage-example marker) so we keep just the gloss.
  let definition = (text.lastIndexOf("•") === -1
    ? text
    : text.slice(text.lastIndexOf("•") + 1))
    .split("//")[0]
    .trim();

  // 4) Peel the part of speech off the front, if the first word is one.
  let partOfSpeech = "";
  const firstWord = definition.split(/\s+/)[0].toLowerCase();
  if (PARTS_OF_SPEECH.includes(firstWord)) {
    partOfSpeech = firstWord;
    definition = definition.slice(firstWord.length).trim();
  }

  return { pronunciation, partOfSpeech, definition };
}

module.exports = NodeHelper.create({
  socketNotificationReceived: async function (notification, payload) {
    if (notification !== "SCRABBLE_GET_WORD") return;

    try {
      const feed = await parser.parseURL(FEED_URL);
      const item = feed.items[0];

      const word = item.title.trim().toUpperCase();
      const { pronunciation, partOfSpeech, definition } = parseEntry(item.contentSnippet);

      this.sendSocketNotification("SCRABBLE_WORD", {
        word,
        pronunciation,
        partOfSpeech,
        definition,
      });
    } catch (err) {
      this.sendSocketNotification("SCRABBLE_ERROR", String(err));
    }
  },
});
