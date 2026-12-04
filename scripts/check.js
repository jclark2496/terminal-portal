#!/usr/bin/env node
/* The test suite: syntax, then the page booted in jsdom, every command, every theme, the machine's idle turn, and an audit. */
const { JSDOM, VirtualConsole } = require("jsdom");
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const SITE = path.join(__dirname, "..", "site");
let failures = 0;
const ok = m => console.log("  ✓ " + m), fail = m => { failures++; console.log("  ✗ " + m); };
const check = (cond, m) => (cond ? ok(m) : fail(m));
const wait = ms => new Promise(r => setTimeout(r, ms));
const read = f => fs.readFileSync(path.join(SITE, f), "utf8");
const JS = ["assets/js/config.js", "assets/js/fx.js", "assets/js/terminal.js"];

async function boot(query = "", opts = {}) {
  const vc = new VirtualConsole(); const errors = [];
  vc.on("jsdomError", e => { if (!/canvas|getContext|scrollTo/i.test(e.message)) errors.push(e.message); });
  const html = read("index.html").replace(/<script src="([^"]+)"><\/script>/g, "");
  const dom = new JSDOM(html, { url: "http://localhost/" + query, runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: vc });
  const w = dom.window;
  w.matchMedia = q => ({ matches: /reduce/.test(q) && !opts.motion, addEventListener() {}, removeEventListener() {} });
  w.scrollTo = () => {}; w.opened = []; w.open = u => { w.opened.push(u); return null; };
  if (opts.idle) { w.SR_IDLE_MS = 30; w.SR_PACE = 0.001; }
  for (const f of JS) w.eval(read(f));
  await wait(30);
  return { w, d: w.document, errors, text: () => w.document.getElementById("out").textContent };
}
const type = async (t, cmd) => {
  const input = t.d.getElementById("in"); input.value = cmd;
  t.d.getElementById("form").dispatchEvent(new t.w.Event("submit", { bubbles: true, cancelable: true }));
  await wait(5);
};

(async () => {
  console.log("Syntax");
  for (const f of JS) { try { execFileSync(process.execPath, ["--check", path.join(SITE, f)]); ok(f); } catch (e) { fail(f + " does not parse"); } }

  console.log("\nBoot");
  const P = (() => { const w = {}; new Function("window", read("assets/js/config.js"))(w); return w.PORTAL; })();
  let t = await boot();
  check(!t.errors.length, "boots without errors" + (t.errors.length ? ": " + t.errors.join("; ") : ""));
  check(t.d.querySelector(".banner") && /█/.test(t.d.querySelector(".banner").textContent), "prints the pixel-font banner");
  check(t.d.getElementById("ps").textContent === `${P.user}@${P.host} ~ $ `, "the prompt comes from config.js");
  check(t.d.querySelectorAll(".tbl .site").length === P.SITES.length, "lists every site from config.js on boot");
  check(t.text().includes(`(${P.SITES.filter(s => s.gate).length} behind a login)`), "the boot line counts the gated sites");

  console.log("\nCommands");
  await type(t, "help"); check(/theme <name>/.test(t.text()) && !/invite|passkey|logout|admin/.test(t.text()), "help lists the commands, and none of the private portal's");
  await type(t, "ls /elsewhere"); check(P.ELSEWHERE.every(s => t.text().includes(s.d)), "ls /elsewhere lists ELSEWHERE");
  await type(t, "open " + P.SITES[0].n); check(t.w.opened[0] === P.SITES[0].url, "open goes to the site's url in a new tab");
  await type(t, "cat " + P.SITES[0].n); check(t.text().includes(P.SITES[0].url), "cat shows the url");
  await type(t, "fortune"); check(/›/.test(t.text()), "fortune deals a line");
  await type(t, "whoami"); check(t.text().includes(P.user + " · just visiting"), "whoami");
  await type(t, "nope"); check(/command not found: nope/.test(t.text()), "unknown commands say so");
  await type(t, "constructor"); check(/command not found: constructor/.test(t.text()), "object built-ins are not commands");
  await type(t, "clear"); check(t.text() === "", "clear empties the screen");
  t.d.body.insertAdjacentHTML("beforeend", '<span id="c" class="cmd" data-run="ls">ls</span>');
  t.d.getElementById("c").dispatchEvent(new t.w.MouseEvent("click", { bubbles: true }));
  await wait(5); check(t.d.querySelectorAll(".tbl .site").length === P.SITES.length, "clicking a command runs it");

  console.log("\nThemes");
  for (const th of ["green", "blue", "paper", "matrix", "eden", "amber"]) {
    await type(t, "theme " + th);
    const attr = t.d.documentElement.getAttribute("data-theme");
    check(th === "amber" ? attr === null : attr === th, "theme " + th);
  }
  check(t.w.localStorage.getItem("sr_theme") === "amber", "the last theme is remembered");
  await type(t, "theme matrix");
  check(t.d.getElementById("ps").textContent === `root@matrix /humans/${P.user} # `, "matrix takes the prompt");
  await type(t, "ls"); check(/a human\. asleep\./.test(t.text()), "matrix mounts you");
  await type(t, "theme eden"); check(t.d.getElementById("ps").textContent === "guest@eden ~ $ ", "eden checks you in");
  const linked = await boot("?theme=eden");
  check(linked.d.documentElement.getAttribute("data-theme") === "eden" && !linked.w.localStorage.getItem("sr_theme"), "?theme= opens on a theme without saving it");

  console.log("\nThe machine");
  const m = await boot("?theme=matrix", { idle: true });
  await wait(400);
  check(/session attached/.test(m.text()) && /still charged/.test(m.text()), "an idle prompt hands the turn to the machine");
  check(!m.d.getElementById("in").readOnly, "and hands the prompt back");

  console.log("\nBanner font");
  const src = read("assets/js/terminal.js"), F = new Function(src.match(/const F = (\{[\s\S]*?\n  \});/)[1].replace(/^/, "return "))();
  check(Object.values(F).every(g => g.length === 5 && g.every(r => r.length === g[0].length)), "every glyph is five even rows");
  check([...[].concat(P.banner).join("")].every(ch => F[ch.toUpperCase()]), "every banner letter has a glyph");

  console.log("\nAudit");
  const html = read("index.html");
  check(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html) && !/\son[a-z]+=/i.test(html), "no inline script or handlers (works under script-src 'self')");
  const hosts = [...[html, read("assets/site.css"), read("assets/fonts.css"), read("assets/js/fx.js"), read("assets/js/terminal.js")].join("\n").matchAll(/https?:\/\/[^\s"'`)]+/g)].map(m => m[0]);
  check(!hosts.length, "no third-party hosts outside config.js" + (hosts.length ? ": " + hosts.join(", ") : ""));
  check(fs.existsSync(path.join(SITE, "assets/fonts/OFL.txt")), "the font's license ships with it");

  console.log(failures ? `\n${failures} failure(s)` : "\nAll checks passed");
  process.exit(failures ? 1 : 0);
})();
