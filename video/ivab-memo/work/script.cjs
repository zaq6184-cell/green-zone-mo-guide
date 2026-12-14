/* The narration, sentence by sentence, from script.json (each line tied to its place in the memo) */
const S = require('./script.json');
module.exports = S.beats.flatMap(b => b.lines.map(([id, text]) => [id, text]));
