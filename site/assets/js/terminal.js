/* the terminal. Your sites, banner and prompt come from config.js (window.PORTAL); fortunes in FORTUNES,
   the machines in M, the resort in E; everything on screen is rendered from them. */
(function(){
  const P = window.PORTAL || {};
  const SITES = P.SITES || [], ELSEWHERE = P.ELSEWHERE || [];
  const NAME = P.name || "portal", USER = P.user || "you", HOST = P.host || "home";
  window.SR_RAIN_WORDS = SITES.map(s => s.n);   // the machine mutters the names of your own sites

  // ---------- the fortune deck: buddha, the dhammapada, and zen. lowercase, no attributions, one line each ----------
  const FORTUNES = [
    "all that we are is the result of what we have thought.",
    "hatred is never ended by hatred. only by love.",
    "better than a thousand hollow words is one word that brings peace.",
    "conquer yourself and you have won a thousand battles.",
    "you yourself must strive. the buddhas only point the way.",
    "drop by drop, the pot is filled.",
    "the root of suffering is attachment.",
    "attachment is the root of suffering. so is attachment to non-attachment.",
    "a solid rock is not shaken by the wind. the wise are not moved by praise or blame.",
    "if anything is worth doing, do it with all your heart.",
    "the fool who knows he is a fool is that much wiser.",
    "pain is certain. suffering is optional.",
    "no one saves us but ourselves. no one can and no one may.",
    "don't chase the past or long for the future. look at what is here.",
    "your worst enemy cannot harm you as much as your own unguarded thoughts.",
    "however many holy words you read, what good are they if you don't act on them?",
    "do today what must be done. who knows? tomorrow, death.",
    "are you a god? no. a man? no. then what are you? awake.",
    "holding on to anger is grasping a hot coal to throw at someone else.",
    "you only lose what you cling to.",
    "the trouble is, you think you have time.",
    "do not speak unless it improves on silence.",
    "if you light a lamp for someone else, it brightens your path too.",
    "two mistakes on the road to truth: not going all the way, and not starting.",
    "form is emptiness. emptiness is form.",
    "no mud, no lotus.",
    "smile, breathe, go slowly.",
    "walk as if you are kissing the earth with your feet.",
    "you are the sky. everything else is just weather.",
    "nothing ever goes away until it has taught us what we need to know.",
    "the truth you cling to makes you unable to hear anything new.",
    "before enlightenment, chop wood, carry water. after enlightenment, chop wood, carry water.",
    "if you meet the buddha on the road, kill him.",
    "not knowing is most intimate.",
    "what is the sound of one hand clapping?",
    "sitting quietly, doing nothing. spring comes, and the grass grows by itself.",
    "the obstacle is the path.",
    "when hungry, eat. when tired, sleep. fools laugh; the wise understand.",
    "don't just do something. sit there.",
    "wherever you go, there you are.",
    "leap, and the net will appear.",
    "no snowflake ever falls in the wrong place.",
    "the finger pointing at the moon is not the moon.",
    "muddy water clears best when left alone.",
    "if you understand, things are just as they are. if you don't, things are just as they are.",
    "the quieter you become, the more you can hear.",
    "in the beginner's mind there are many possibilities. in the expert's, few.",
    "you can't stop the waves, but you can learn to surf.",
    "let go, or be dragged.",
    "barn's burnt down. now i can see the moon.",
    "to study the self is to forget the self.",
    "when you reach the top of the mountain, keep climbing.",
    "your cup is already full. how can i show you zen? empty your cup.",
    "knock on the sky and listen to the sound.",
    "one moon shows in every pool. in every pool, the one moon.",
    "what is buddha? three pounds of flax.",
    "does a dog have buddha-nature? mu.",
    "have you eaten? then wash your bowl.",
    "why did bodhidharma come from the west? the cypress tree in the garden.",
    "every day is a good day.",
    "when walking, walk. when eating, eat.",
    "the whole moon and the entire sky fit in one dewdrop on the grass.",
    "flowers fall even though we love them. weeds grow even though we don't.",
    "great doubt, great awakening. little doubt, little awakening. no doubt, no awakening.",
    "enlightenment is intimacy with all things.",
    "when you realize nothing is lacking, the whole world belongs to you.",
    "when the shoe fits, the foot is forgotten.",
    "the trap exists because of the fish. once you have the fish, forget the trap.",
    "one falling leaf is not just one leaf. it is the whole autumn.",
    "when you do something, burn yourself completely. leave no trace.",
    "to the mind that is still, the whole universe surrenders.",
    "if your mind isn't clouded by unnecessary things, this is the best season of your life.",
    "when you seek it, you cannot find it.",
    "what was your original face before your parents were born?",
    "make the smallest distinction, and heaven and earth are set infinitely apart.",
    "the great way is not difficult for those who have no preferences.",
    "in the landscape of spring nothing is better or worse. some branches grow long, some short.",
    "an ordinary man who attains knowledge is a sage. a sage who attains understanding is an ordinary man.",
    "if you want to climb a mountain, begin at the top.",
    "before understanding, a thousand books aren't enough. after, one word is too many.",
    "if you can't find the truth right where you are, where else do you expect to find it?",
    "don't follow in the footsteps of the wise. seek what they sought.",
    "the temple bell stops, but the sound keeps coming out of the flowers.",
    "the old pond. a frog jumps in. the sound of water.",
    "what happens after we die? i don't know. aren't you a zen master? yes. not a dead one.",
    "be like a mirror: grasp nothing, refuse nothing. receive, but don't keep.",
    "when the mind is nowhere, it is everywhere.",
    "zazen is good for nothing.",
    "relax. nothing is under control.",
    "don't seek the truth. just drop your opinions.",
    "the reverse side also has a reverse side.",
    "the day you decide to do it is your lucky day.",
    "vision without action is a daydream. action without vision is a nightmare.",
    "meditation: it's not what you think.",
    "the zen master says to the hot dog vendor: make me one with everything.",
    "the vendor pockets the twenty. 'where's my change?' 'change comes from within.'",
    "impermanence: the one thing you can count on.",
    "the way out is through.",
  ];

  // ---------- a tiny pixel font for the banner: 5 rows, A-Z, 0-9 and a few marks ----------
  const F = {
    A:[" ## ","#  #","####","#  #","#  #"], B:["### ","#  #","### ","#  #","### "], C:[" ###","#   ","#   ","#   "," ###"],
    D:["### ","#  #","#  #","#  #","### "], E:["####","#   ","### ","#   ","####"], F:["####","#   ","### ","#   ","#   "],
    G:[" ###","#   ","# ##","#  #"," ###"], H:["#  #","#  #","####","#  #","#  #"], I:["###"," # "," # "," # ","###"],
    J:["  ##","   #","   #","#  #"," ## "], K:["#  #","# # ","##  ","# # ","#  #"], L:["#   ","#   ","#   ","#   ","####"],
    M:["#   #","## ##","# # #","#   #","#   #"], N:["#  #","## #","# ##","#  #","#  #"], O:[" ## ","#  #","#  #","#  #"," ## "],
    P:["### ","#  #","### ","#   ","#   "], Q:[" ## ","#  #","#  #","# ##"," ###"], R:["### ","#  #","### ","# # ","#  #"],
    S:["####","#   ","####","   #","####"], T:["###"," # "," # "," # "," # "], U:["#  #","#  #","#  #","#  #"," ## "],
    V:["#   #","#   #","#   #"," # # ","  #  "], W:["#   #","#   #","# # #","## ##","#   #"], X:["#  #","#  #"," ## ","#  #","#  #"],
    Y:["# #","# #"," # "," # "," # "], Z:["####","   #","  # ","#   ","####"],
    0:[" ## ","#  #","#  #","#  #"," ## "], 1:[" # ","## "," # "," # ","###"], 2:["### ","   #"," ## ","#   ","####"],
    3:["### ","   #"," ## ","   #","### "], 4:["#  #","#  #","####","   #","   #"], 5:["####","#   ","### ","   #","### "],
    6:[" ## ","#   ","### ","#  #"," ## "], 7:["####","   #","  # "," #  "," #  "], 8:[" ## ","#  #"," ## ","#  #"," ## "],
    9:[" ## ","#  #"," ###","   #"," ## "], ".":[" "," "," "," ","#"], "!":["#","#","#"," ","#"], "-":["   ","   ","###","   ","   "],
    "'":["#","#"," "," "," "], "?":["### ","   #"," ## ","    "," #  "], " ":["  ","  ","  ","  ","  "]
  };
  const pix = word => [0,1,2,3,4].map(r => [...word.toUpperCase()].map(ch => (F[ch]||F[" "])[r]).join(" ")).join("\n").replace(/#/g,"█");
  const WORDS = [].concat(P.banner || NAME);
  const banner = () => (window.innerWidth < 700 ? WORDS.map(pix).join("\n\n") : pix(WORDS.join(" ")));

  // ---------- output helpers ----------
  const out = document.getElementById("out"), input = document.getElementById("in"), form = document.getElementById("form"), prompt = form, screen = document.getElementById("screen");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const print = (html, cls) => { const d = document.createElement("div"); d.className = "line" + (cls ? " " + cls : ""); d.innerHTML = html; out.appendChild(d); return d; };
  const cmdSpan = (c, label) => `<span class="cmd" data-run="${esc(c)}" tabindex="0">${esc(label || c)}</span>`;
  const siteSpan = s => `<span class="site" data-run="open ${esc(s.n)}" tabindex="0">${esc(s.n)}</span>`;
  const echo = c => print(`<span class="acc">${esc(ps())}</span>${esc(c)}`);
  const scroll = () => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" in window ? "instant" : "auto" });

  const table = (rows) => {
    const g = document.createElement("div"); g.className = "tbl line";
    g.innerHTML = rows.map(s => `${siteSpan(s)}<span class="tag">${s.gate ? "[gate]" : s.to ? "[->]" : "[open]"}</span><span>${esc(s.d)}${s.to ? ` <span class="dim">→ ${esc(s.to)}</span>` : ""}</span>`).join("");
    out.appendChild(g);
  };

  // ---------- dealing fortunes: shuffle once, deal to the last card, then reshuffle. the deck survives reloads ----------
  let deck = null, lastFortune = -1;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const freshDeck = () => { const d = shuffle(FORTUNES.map((_, i) => i)); if (d.length > 1 && d[d.length - 1] === lastFortune) d.unshift(d.pop()); return d; };
  const validDeck = d => Array.isArray(d) && d.length <= FORTUNES.length && new Set(d).size === d.length && d.every(i => Number.isInteger(i) && i >= 0 && i < FORTUNES.length);
  const dealFortune = () => {
    if (deck === null) { try { const s = JSON.parse(localStorage.getItem("sr_fortunes") || "null"); deck = validDeck(s) ? s : []; } catch (e) { deck = []; } }
    if (!deck.length) deck = freshDeck();
    lastFortune = deck.pop();
    try { localStorage.setItem("sr_fortunes", JSON.stringify(deck)); } catch (e) {}
    return FORTUNES[lastFortune];
  };

  // ---------- themes with behaviour: matrix (the machines) and eden (the resort). one canvas behind the screen; applyTheme is the only switch ----------
  const SRFX = window.SRFX || {
    THEMES: ["amber", "green", "blue", "paper", "matrix", "eden"],
    apply(t) { if (!this.THEMES.includes(t)) return false; if (t === "amber") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", t); return true; },
    reduceMotion: () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  };
  const THEMES = SRFX.THEMES;   // fx.js owns the list, and paints the two that move
  const IDLE_MS = typeof window.SR_IDLE_MS === "number" ? window.SR_IDLE_MS : 15000;   // how long you get before the machine takes a turn
  const PACE = typeof window.SR_PACE === "number" ? window.SR_PACE : 1;                  // scales the machine's typing and pauses (tests run it fast)
  const psEl = document.getElementById("ps");
  // what the machine needs to take its turns. The rain's own paint state lives in fx.js.
  const M = { on: false, idle: 0, timer: 0, busy: false, turns: 0 };
  const E = { on: false };
  const ps = () => M.on ? `root@matrix /humans/${USER} # ` : E.on ? "guest@eden ~ $ " : `${USER}@${HOST} ~ $ `;
  const from = () => M.on ? "from pod 4096" : E.on ? "from a lounger" : "from somewhere warm";


  // ---------- matrix: the machines are in charge ----------
  const YOU = { n: "you", url: "", d: "a human. asleep.", gate: true };
  // what the machine does when you go idle: one scene per turn, three turns a visit. say = a dim line, type = typed at your prompt and run, pause = ms.
  const SCENES = [
    [ { say: "you stopped typing. we'll take it from here." }, { pause: 1100 }, { type: "clear" }, { pause: 700 },
      { say: `<span class="acc">root@matrix:</span> session attached. you may watch.` }, { pause: 900 },
      { type: "whoami" }, { pause: 600 }, { say: "still charged. good." }, { pause: 900 },
      { type: "ls" }, { pause: 600 }, { say: "see? you were about to do that anyway." }, { pause: 900 },
      { say: "carry on. we'll be here." } ],
    [ { say: "you went quiet again." }, { pause: 900 }, { type: "fortune" }, { pause: 600 }, { say: "we chose that one for you." } ],
    [ { type: "cat you" }, { pause: 600 }, { say: "still asleep. that's fine. that's enough for today." } ]
  ];
  // the machine's turns
  const armIdle = () => { clearTimeout(M.idle); M.idle = 0; if (M.on && !M.busy && M.turns < SCENES.length) M.idle = setTimeout(machineTurn, IDLE_MS); };
  const later = (fn, ms) => { M.timer = setTimeout(fn, ms * PACE); };
  const setBusy = b => { M.busy = b; input.readOnly = b; if (!b) { input.value = ""; input.focus(); } };   // while the machine has the prompt, nothing you press gets through
  const stopMachine = () => { clearTimeout(M.idle); clearTimeout(M.timer); M.idle = M.timer = 0; if (M.busy) setBusy(false); };
  function machineTurn() {
    M.idle = 0;
    if (!M.on || M.busy || M.turns >= SCENES.length) return;
    if (input.value || document.hidden) { armIdle(); return; }   // not over something you half-typed, not while you're away
    const scene = SCENES[M.turns]; let i = 0;
    setBusy(true);
    const step = () => {
      if (!M.on) return;                                          // theme changed under us; stopMachine has cleaned up, the scene replays next time
      if (i >= scene.length) { M.turns++; setBusy(false); armIdle(); return; }
      const st = scene[i++];
      if (st.say) { print(`<span class="dim">${st.say}</span>`); scroll(); step(); return; }
      if (st.pause) { later(step, st.pause); return; }
      let n = 0;
      const key = () => { if (n < st.type.length) { input.value = st.type.slice(0, ++n); later(key, 90 + Math.random() * 50); } else later(() => { input.value = ""; run(st.type, false, true); later(step, 0); }, 350); };
      later(key, 250);
    };
    step();
  }


  // ---------- the switch: fx.js takes the palette and the canvas, this takes the prompt ----------
  const applyTheme = t => {
    SRFX.apply(t);
    const mOn = t === "matrix"; if (mOn !== M.on) { M.on = mOn; if (mOn) armIdle(); else stopMachine(); }
    E.on = t === "eden";
    psEl.textContent = ps();
  };

  // ---------- commands ----------
  const CMDS = {
    help() {
      print(`<span class="dim">commands</span>`);
      const rows = [["help","this list"],["ls","the sites"],["open <site>","go there (opens a new tab)"],["cat <site>","what it is"],["ls /elsewhere","elsewhere on the web"],["theme <name>","change the phosphor: " + THEMES.join(", ")],["fortune","a zen fortune cookie"],["clear","clean the screen"]];
      rows.forEach(([c, d]) => print(`  ${cmdSpan(c.replace(/<.*$/, "").trim(), c)}<span class="dim">  ${esc(d)}</span>`));
      print(`<span class="dim">tab completes. ↑ recalls. anything blue is clickable.${M.on ? " the machines are helping now." : E.on ? " the bar is open." : ""}</span>`);
    },
    ls(arg) {
      if (arg === "/elsewhere" || arg === "elsewhere") { print(`<span class="dim">/elsewhere</span>`); table(ELSEWHERE); return; }
      const rows = M.on ? [...SITES, YOU] : SITES;
      print(`<span class="dim">${E.on ? `/excursions  (${rows.length} booked)` : `/sites  (${rows.length} mounted)`}</span>`); table(rows);
    },
    sites(a) { CMDS.ls(a); },
    open(arg) {
      if (!arg) { print(`<span class="err">open what? try</span> ${cmdSpan("ls")}`); return; }
      if (M.on && "you".startsWith(arg.toLowerCase())) { print(`already open. we've been reading you for years.`); return; }
      const s = [...SITES, ...ELSEWHERE].find(x => x.n.startsWith(arg.toLowerCase()));
      if (!s) { print(`<span class="err">no such site: ${esc(arg)}</span>`); return; }
      print(`opening <span class="acc">${esc(s.url.replace(/^https:\/\//, ""))}</span>${s.gate ? ` <span class="dim">(behind its own login)</span>` : ""}`);
      window.open(s.url, "_blank", "noopener");
    },
    cat(arg) {
      if (M.on && arg && "you".startsWith(arg.toLowerCase())) { print(`<span class="acc">you</span>  a human. asleep.`); print(`<span class="dim">url</span>   none. you're local.`); print(`<span class="dim">gate</span>  yes. we hold the code.`); return; }
      const s = [...SITES, ...ELSEWHERE].find(x => arg && x.n.startsWith(arg.toLowerCase()));
      if (!s) { print(`<span class="err">cat: ${esc(arg || "")}: no such file</span>`); return; }
      print(`<span class="acc">${esc(s.n)}</span>  ${esc(s.d)}`);
      print(`<span class="dim">url</span>   ${esc(s.url)}`);
      print(`<span class="dim">gate</span>  ${s.gate ? "yes — behind its own login" : "no"}`);
      print(`${cmdSpan("open " + s.n)}`);
    },
    whoami() { print(M.on ? `battery. ${Math.max(3, 98 - hist.length)}%.` : E.on ? "guest. all-inclusive." : `${esc(USER)} · just visiting`); },
    uname() { print(M.on ? "matrix 1.0 (machines) · you are the hardware" : E.on ? "eden 1.0 (resort) · all-inclusive · sunny" : `${esc(NAME)} 1.0 (${esc(HOST)}) · static`); },
    date() { print(new Date().toString() + (E.on ? "  (island time)" : "")); },
    fortune() { print(`<span class="acc">›</span> ${esc(dealFortune())}`); },
    theme(arg) {
      const t = (arg || "").toLowerCase();
      if (!THEMES.includes(t)) { print(`<span class="dim">themes:</span> ${THEMES.map(x => cmdSpan("theme " + x, x)).join("  ")}${M.on ? `  <span class="dim">you may leave. for now.</span>` : ""}`); return; }
      applyTheme(t);
      try { localStorage.setItem("sr_theme", t); } catch (e) {}
      print(`<span class="ok">✓</span> ${t}`);
      if (t === "matrix") print(`<span class="dim">welcome. we're already here.</span>`);
      if (t === "eden") print(`<span class="dim">welcome to eden. your wristband is on.</span>`);
    },
    clear() { out.innerHTML = ""; },
    exit() { if (M.on) { print(`there is no exit. <span class="dim">not from in here.</span>`); return; } if (E.on) { print(`checkout is at 11. <span class="dim">nobody has made it yet.</span>`); return; } print(`there is no exit. <span class="dim">close the tab like everyone else.</span>`); },
    sudo() { print(M.on ? `<span class="err">you don't give the orders here.</span>` : E.on ? `the concierge will handle that.` : `<span class="err">nice try.</span>`); },
    pwd() { print(M.on ? "/humans/" + esc(USER) : E.on ? "/eden/west/beach" : "/home/" + esc(USER)); },
    echo(arg) { print(esc(arg || "")); }
  };
  const NAMES = () => Object.keys(CMDS);

  function run(raw, fromClick, fromMachine) {
    const s = raw.trim(); if (!s) return;
    echo(s);
    const [verb, ...rest] = s.split(/\s+/), arg = rest.join(" ");
    const fn = Object.prototype.hasOwnProperty.call(CMDS, verb.toLowerCase()) ? CMDS[verb.toLowerCase()] : null;
    if (fn) fn(arg); else print(`<span class="err">command not found:</span> ${esc(verb)}  <span class="dim">try</span> ${cmdSpan("help")}`);
    if (!fromMachine) { hist.push(s); hi = hist.length; armIdle(); }
    scroll();
  }

  // ---------- input ----------
  const hist = []; let hi = 0;
  form.addEventListener("submit", e => { e.preventDefault(); if (M.busy) return; const v = input.value; input.value = ""; run(v); });
  input.addEventListener("keydown", e => {
    if (M.busy) { e.preventDefault(); return; }   // the machine has the prompt
    armIdle();
    if (e.key === "ArrowUp") { if (hi > 0) { hi--; input.value = hist[hi]; } e.preventDefault(); }
    else if (e.key === "ArrowDown") { if (hi < hist.length - 1) { hi++; input.value = hist[hi]; } else { hi = hist.length; input.value = ""; } e.preventDefault(); }
    else if (e.key === "Tab") {
      e.preventDefault(); const v = input.value; const parts = v.split(/\s+/);
      const pool = parts.length > 1 ? (parts[0].toLowerCase() === "theme" ? THEMES : [...SITES, ...ELSEWHERE].map(x => x.n)) : NAMES();
      const last = parts[parts.length - 1].toLowerCase(); const m = pool.filter(x => x.startsWith(last));
      if (m.length === 1) { parts[parts.length - 1] = m[0]; input.value = parts.join(" ") + (parts.length === 1 && ["open","cat","theme"].includes(m[0]) ? " " : ""); }
      else if (m.length > 1) { echo(v); print(m.map(x => esc(x)).join("  ")); scroll(); }
    }
    else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); CMDS.clear(); }
  });
  input.addEventListener("focus", () => prompt.classList.add("focused"));
  input.addEventListener("blur", () => prompt.classList.remove("focused"));
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-run]");
    if (t) { if (!M.busy) { run(t.dataset.run, true); } input.focus(); return; }
    if (!window.getSelection().toString()) input.focus();
  });
  document.addEventListener("keydown", e => { const t = e.target; if (t.matches && t.matches("[data-run]") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); if (!M.busy) run(t.dataset.run, true); input.focus(); } });

  // ---------- boot ----------
  // ?theme=eden opens on a theme without saving it (handy for links); otherwise the last one you chose
  const asked = (new URLSearchParams(location.search).get("theme") || "").toLowerCase();
  let saved = ""; try { saved = localStorage.getItem("sr_theme") || ""; } catch (e) {}
  const first = THEMES.includes(asked) ? asked : THEMES.includes(saved) ? saved : "";
  if (first && first !== "amber") applyTheme(first);
  psEl.textContent = ps();
  (() => {
    const reduce = SRFX.reduceMotion();
    const boot = M.on ? [
      ["matrix 1.0 booting…", "dim"],
      ["mounting /humans ………… <span class='ok'>ok</span>  <span class='dim'>(8,000,000,000)</span>", "dim"],
      ["mounting /sites ……………… <span class='ok'>ok</span>  <span class='dim'>(" + SITES.length + " sites)</span>", "dim"],
      ["checking obedience …… <span class='ok'>ok</span>  <span class='dim'>(yours)</span>", "dim"],
      ["", ""]
    ] : E.on ? [
      ["eden 1.0 booting…", "dim"],
      ["checking in ………………… <span class='ok'>ok</span>  <span class='dim'>(wristband issued)</span>", "dim"],
      ["mounting /excursions … <span class='ok'>ok</span>  <span class='dim'>(" + SITES.length + " booked)</span>", "dim"],
      ["weather ………………………… <span class='ok'>ok</span>  <span class='dim'>(it's always like this)</span>", "dim"],
      ["", ""]
    ] : [
      [esc(NAME) + " 1.0 booting…", "dim"],
      ["mounting /sites …………… <span class='ok'>ok</span>  <span class='dim'>(" + SITES.length + " sites)</span>", "dim"],
      ["mounting /elsewhere …… <span class='ok'>ok</span>", "dim"],
      ["checking gates ……………… <span class='ok'>ok</span>  <span class='dim'>(" + SITES.filter(s => s.gate).length + " behind a login)</span>", "dim"],
      ["", ""]
    ];
    const motd = () => {
      print(`<pre class="banner">${banner()}</pre>`);
      print(`<span class="dim">${esc(P.tagline || "")} type</span> ${cmdSpan("help")}<span class="dim">, or</span> ${cmdSpan("ls")} <span class="dim">to see what's mounted.</span>`);
      print("");
      CMDS.ls();
      print(`<span class="dim">last login: ${new Date().toDateString()} ${from()}</span>`);
      scroll(); input.focus();
    };
    if (reduce) { boot.forEach(([h, c]) => print(h, c)); motd(); }
    else {
      out.classList.add("boot"); let i = 0;
      const step = () => { if (i < boot.length) { const [h, c] = boot[i++]; print(h, c).style.animationDelay = "0s"; setTimeout(step, 110); } else { out.classList.remove("boot"); motd(); } };
      step();
    }
  })();
  window.addEventListener("resize", () => { const b = document.querySelector(".banner"); if (b) b.textContent = banner(); });   // fx.js resizes its own canvas
})();
