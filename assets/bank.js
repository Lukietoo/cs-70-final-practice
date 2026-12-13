// Global store. Data files call TOPICS(...), Q(...), CARD(...).
// Text fields are Markdown with LaTeX: $inline$ and $$display$$.
window.BANK = { topics: [], questions: [], cards: [] };

function TOPICS(list) { BANK.topics.push(...list); }

// Q(topic, source, { stem, hint, sol, ctx })
//   topic  : topic id (see data/topics.js); may be an array for synthesis questions
//   source : where the real question comes from, e.g. "Quiz 7 (10am) 1(c)"
//   ctx    : optional shared instructions for the question group
function Q(topic, source, f) {
  BANK.questions.push({
    id: "q" + BANK.questions.length,
    topics: Array.isArray(topic) ? topic : [topic],
    source, stem: f.stem, hint: f.hint || "", sol: f.sol || "", ctx: f.ctx || "",
  });
}

// CARD(topic, front, back)
function CARD(topic, front, back) {
  BANK.cards.push({ id: "c" + BANK.cards.length, topic, front, back });
}
