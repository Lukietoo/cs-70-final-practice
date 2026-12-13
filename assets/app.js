(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const main = $("#main"), side = $("#side");
  const topicById = Object.fromEntries(BANK.topics.map(t => [t.id, t]));

  // ---------- Markdown + LaTeX ----------
  // Pull math out before Markdown so _ and \ inside it survive, then render with KaTeX.
  function md(src) {
    if (!src) return "";
    const math = [];
    const keep = (tex, display) => { math.push({ tex, display }); return `\u0000M${math.length - 1}\u0000`; };
    let s = src
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => keep(t, true))
      .replace(/\\\[([\s\S]+?)\\\]/g, (_, t) => keep(t, true))
      .replace(/(^|[^\\])\$((?:\\\$|[^$])+?)\$/g, (_, pre, t) => pre + keep(t, false));
    let html = marked.parse(s, { breaks: false, gfm: true });
    html = html.replace(/\u0000M(\d+)\u0000/g, (_, i) => {
      const m = math[+i];
      try {
        return katex.renderToString(m.tex, { displayMode: m.display, throwOnError: false, strict: "ignore",
          macros: { "\\E": "\\mathbb{E}", "\\P": "\\mathbb{P}", "\\Var": "\\operatorname{Var}", "\\Cov": "\\operatorname{Cov}", "\\R": "\\mathbb{R}", "\\N": "\\mathbb{N}", "\\Z": "\\mathbb{Z}" } });
      } catch (e) { return `<code>${m.tex}</code>`; }
    });
    return html; // a literal dollar is written \$ in the data; marked unescapes it
  }

  // ---------- helpers ----------
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const qsFor = id => id === "all" ? BANK.questions
    : id === "priority" ? BANK.questions.filter(q => q.topics.some(t => topicById[t] && topicById[t].priority))
    : BANK.questions.filter(q => q.topics.includes(id));
  const cardsFor = id => id === "all" ? BANK.cards
    : id === "priority" ? BANK.cards.filter(c => topicById[c.topic] && topicById[c.topic].priority)
    : BANK.cards.filter(c => c.topic === id);
  const topicName = id => id === "all" ? "All topics" : id === "priority" ? "Retake priority topics" : (topicById[id] || {}).name || id;

  // ---------- sidebar ----------
  function renderSide(mode, cur) {
    const count = id => mode === "cards" ? cardsFor(id).length : qsFor(id).length;
    const link = (id, label, extra = "") =>
      `<a class="tlink ${id === cur ? "on" : ""} ${count(id) ? "" : "empty"}" href="#/${mode}/${id}">${label}${extra}<span class="n">${count(id)}</span></a>`;
    let h = link("priority", "Retake priority") + link("all", "Everything");
    for (const g of ["Probability", "Discrete", "Synthesis"]) {
      h += `<div class="ghead">${g}</div>`;
      for (const t of BANK.topics.filter(t => t.group === g))
        h += link(t.id, t.name, t.priority ? ' <span class="star" title="retake priority">&#9733;</span>' : "");
    }
    side.innerHTML = h;
  }

  // ---------- drills ----------
  let drill = { id: null, order: [], single: false, idx: 0 };

  function qCard(q, n) {
    const tags = q.topics.map(t => `<a class="tag" href="#/drill/${t}">${topicName(t)}</a>`).join("");
    return `<article class="q" id="${q.id}">
      <div class="qmeta"><span class="qn">${n}</span><span class="src">${q.source}</span>${tags}</div>
      ${q.ctx ? `<div class="ctx">${md(q.ctx)}</div>` : ""}
      <div class="stem">${md(q.stem)}</div>
      <div class="btns">
        ${q.hint ? `<button class="rev" data-k="hint">Hint</button>` : ""}
        <button class="rev" data-k="sol">Solution</button>
      </div>
      ${q.hint ? `<div class="panel hint" hidden><div class="plabel">Hint</div>${md(q.hint)}</div>` : ""}
      <div class="panel sol" hidden><div class="plabel">Official solution</div>${md(q.sol)}</div>
    </article>`;
  }

  function renderDrill(id) {
    if (drill.id !== id) drill = { id, order: qsFor(id), single: drill.single, idx: 0 };
    const qs = drill.order;
    let body;
    if (!qs.length) body = `<p class="emptymsg">No questions here yet. They are being added.</p>`;
    else if (drill.single) {
      const i = drill.idx;
      body = qCard(qs[i], `${i + 1}/${qs.length}`) +
        `<div class="pager"><button id="prev" ${i ? "" : "disabled"}>&larr; Prev</button><button id="next" ${i < qs.length - 1 ? "" : "disabled"}>Next &rarr;</button></div>`;
    } else body = qs.map((q, i) => qCard(q, i + 1)).join("");
    const t = topicById[id];
    main.innerHTML = `<div class="head"><h1>${topicName(id)}</h1>
        ${t ? `<span class="notes">${t.notes}</span>` : ""}
        <div class="tools">
          <button id="shuf">Shuffle</button>
          <button id="single">${drill.single ? "Show all" : "One at a time"}</button>
          <button id="hideall">Collapse all</button>
        </div></div>
      <p class="sub">${qs.length} real past quiz/exam question${qs.length === 1 ? "" : "s"}. Try it, then open the hint, then the official solution.</p>
      ${body}`;
    $("#shuf").onclick = () => { drill.order = shuffle(drill.order); drill.idx = 0; renderDrill(id); };
    $("#single").onclick = () => { drill.single = !drill.single; drill.idx = 0; renderDrill(id); };
    $("#hideall").onclick = () => main.querySelectorAll(".panel").forEach(p => p.hidden = true);
    if ($("#prev")) $("#prev").onclick = () => { drill.idx--; renderDrill(id); scrollTo(0, 0); };
    if ($("#next")) $("#next").onclick = () => { drill.idx++; renderDrill(id); scrollTo(0, 0); };
  }

  main.addEventListener("click", e => {
    const b = e.target.closest("button.rev");
    if (!b) return;
    const p = b.closest(".q").querySelector(".panel." + b.dataset.k);
    p.hidden = !p.hidden;
    b.classList.toggle("open", !p.hidden);
  });

  // ---------- flashcards ----------
  let fc = { id: null, order: [], i: 0, flipped: false };
  function renderCards(id) {
    if (fc.id !== id) fc = { id, order: cardsFor(id), i: 0, flipped: false };
    const cs = fc.order;
    if (!cs.length) { main.innerHTML = `<div class="head"><h1>${topicName(id)}</h1></div><p class="emptymsg">No flashcards for this topic yet.</p>`; return; }
    const c = cs[fc.i];
    main.innerHTML = `<div class="head"><h1>Flashcards: ${topicName(id)}</h1>
        <div class="tools"><button id="shuf">Shuffle</button></div></div>
      <p class="sub">Click the card or press Space to flip. Arrow keys move.</p>
      <div class="fc ${fc.flipped ? "flipped" : ""}" id="fc" tabindex="0">
        <div class="fctag">${topicName(c.topic)} &middot; ${fc.i + 1}/${cs.length}</div>
        <div class="fcbody">${md(fc.flipped ? c.back : c.front)}</div>
        <div class="fchint">${fc.flipped ? "answer" : "prompt"}</div>
      </div>
      <div class="pager"><button id="prev">&larr; Prev</button><button id="flip">Flip</button><button id="next">Next &rarr;</button></div>`;
    const go = d => { fc.i = (fc.i + d + cs.length) % cs.length; fc.flipped = false; renderCards(id); };
    $("#fc").onclick = $("#flip").onclick = () => { fc.flipped = !fc.flipped; renderCards(id); };
    $("#prev").onclick = () => go(-1);
    $("#next").onclick = () => go(1);
    $("#shuf").onclick = () => { fc.order = shuffle(fc.order); fc.i = 0; fc.flipped = false; renderCards(id); };
  }
  document.addEventListener("keydown", e => {
    if (!location.hash.startsWith("#/cards")) return;
    if (e.key === " ") { e.preventDefault(); $("#flip") && $("#flip").click(); }
    if (e.key === "ArrowRight") $("#next") && $("#next").click();
    if (e.key === "ArrowLeft") $("#prev") && $("#prev").click();
  });

  // ---------- home ----------
  function renderHome() {
    const pr = BANK.topics.filter(t => t.priority);
    main.innerHTML = `<div class="head"><h1>CS 70 Final Practice</h1></div>
      <p class="sub">${BANK.questions.length} real quiz and exam questions with hints and official solutions, plus ${BANK.cards.length} flashcards. Notes 0&ndash;27.</p>
      <div class="home">
        <a class="big" href="#/drill/priority"><b>Drill retake topics</b><span>${qsFor("priority").length} questions</span></a>
        <a class="big" href="#/drill/synthesis"><b>Synthesis questions</b><span>${qsFor("synthesis").length} past-final questions</span></a>
        <a class="big" href="#/cards/all"><b>Flashcards</b><span>${BANK.cards.length} definitions and formulas</span></a>
      </div>
      <h2>Retake priority topics</h2>
      <ul class="plist">${pr.map(t => `<li><a href="#/drill/${t.id}">${t.name}</a> <span class="notes">${t.notes} &middot; ${qsFor(t.id).length} Qs &middot; <a href="#/cards/${t.id}">${cardsFor(t.id).length} cards</a></span></li>`).join("")}</ul>`;
  }

  // ---------- router ----------
  function route() {
    const [, mode, id] = (location.hash || "#/").split("/");
    $("#tabDrill").classList.toggle("on", mode === "drill");
    $("#tabCards").classList.toggle("on", mode === "cards");
    if (mode === "drill") { renderSide("drill", id); renderDrill(id || "priority"); }
    else if (mode === "cards") { renderSide("cards", id); renderCards(id || "all"); }
    else { renderSide("drill", ""); renderHome(); }
    document.body.classList.remove("sideopen");
    if (mode === "drill" || mode === "cards") scrollTo(0, 0);
  }
  $("#menuBtn").onclick = () => document.body.classList.toggle("sideopen");
  addEventListener("hashchange", route);
  route();
})();
