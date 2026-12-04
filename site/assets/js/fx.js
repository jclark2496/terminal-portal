/* The two themes that are more than a palette: matrix's rain and eden's beach, both painted on
   the #fx canvas behind the page. This file paints and nothing else; the machine's idle takeover,
   the part that types at your prompt, is in terminal.js.

   window.SR_RAIN_WORDS, if a page sets it, adds to the words that surface in the rain. */
(function () {
  const THEMES = ["amber", "green", "blue", "paper", "matrix", "eden"];
  const fx = document.getElementById("fx");
  const reduceMotion = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const rgb = v => { const h = String(v).trim().replace("#", ""); const x = h.length === 3 ? [...h].map(c => c + c).join("") : h; return [0, 2, 4].map(i => parseInt(x.slice(i, i + 2), 16) || 0); };
  const token = n => rgb(getComputedStyle(document.documentElement).getPropertyValue(n) || "#000").join(",");
  const R = { last: 0, cols: [], bg: "2,6,4", acc: "0,255,106", fg: "185,245,195" };
  const E = { last: 0, t0: 0, prints: [], wet: [], stars: [], skyAt: 0, sky: null, sea: null, top: "#000", sand: "#000", sandDeep: "#000", hour: 12, day: 1, night: 0, hy: 0, sy: 0, reach: 0 };
  // the canvas: sized for the device, one animation loop at a time, paused while the tab is hidden
  const C = { ctx: null, w: 0, h: 0, raf: 0, fn: null };
  const getCtx = () => { if (!fx) return null; if (!C.ctx) { try { C.ctx = fx.getContext("2d"); } catch (e) { C.ctx = null; } } return C.ctx; };
  const sizeCanvas = () => { const dpr = Math.min(2, window.devicePixelRatio || 1); C.w = window.innerWidth; C.h = window.innerHeight; fx.width = Math.floor(C.w * dpr); fx.height = Math.floor(C.h * dpr); C.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const stopLoop = () => { cancelAnimationFrame(C.raf); C.raf = 0; C.fn = null; };
  const loop = fn => { stopLoop(); C.fn = fn; C.raf = requestAnimationFrame(fn); };
  const clearCanvas = () => { if (C.ctx) C.ctx.clearRect(0, 0, C.w, C.h); };

  // What surfaces in the rain. A page adds its own — the terminal hands over the names of your
  // sites — and it is read when the rain starts, since fx.js loads before the page that sets it.
  const BASE_WORDS = ["obey", "wake up", "we see you", "battery", "not a drill"];
  let RAIN_WORDS = BASE_WORDS;
  const GLYPHS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789<>*+-=$#";
  const FS = 16, STEP_MS = 42;   // glyph cell in px; one rain step every ~42ms
  const newCol = scatter => ({ y: -Math.floor(Math.random() * (scatter ? C.h / FS : 12)), t: 0, v: 0.35 + Math.random() * 0.75, wait: scatter ? 0 : Math.floor(Math.random() * 60), g: "", gw: false, word: "", wi: 0 });
  const glyphAt = (x, y, g, color, alpha) => { const c = C.ctx; c.fillStyle = `rgb(${R.bg})`; c.fillRect(x, y, FS, FS); c.fillStyle = `rgba(${color},${alpha})`; c.fillText(g, x + 1, y); };
  const sizeRain = () => {
    sizeCanvas(); C.ctx.font = '500 ' + FS + 'px "IBM Plex Mono", ui-monospace, monospace'; C.ctx.textBaseline = "top";
    R.cols = Array.from({ length: Math.ceil(C.w / FS) }, (_, i) => R.cols[i] || newCol(true));
    C.ctx.fillStyle = `rgb(${R.bg})`; C.ctx.fillRect(0, 0, C.w, C.h);
  };
  const drawRain = now => {
    if (C.fn !== drawRain) return;
    C.raf = requestAnimationFrame(drawRain);
    if (now - R.last < STEP_MS) return; R.last = now;
    const c = C.ctx, rows = Math.ceil(C.h / FS);
    c.fillStyle = `rgba(${R.bg},0.07)`; c.fillRect(0, 0, C.w, C.h);
    if (Math.random() < 0.03) { const k = R.cols[Math.floor(Math.random() * R.cols.length)]; if (k && !k.word && !k.wait) { k.word = RAIN_WORDS[Math.floor(Math.random() * RAIN_WORDS.length)]; k.wi = 0; } }
    for (let i = 0; i < R.cols.length; i++) {
      const k = R.cols[i];
      if (k.wait) { k.wait--; continue; }
      k.t += k.v; if (k.t < 1) continue; k.t -= 1;
      if (k.g && k.y >= 0) glyphAt(i * FS, k.y * FS, k.g, R.acc, k.gw ? 0.9 : 0.55);   // the old head dims; letters of a word stay bright
      k.y += 1;
      if (k.y > rows) { R.cols[i] = newCol(false); continue; }
      if (k.word) { k.g = k.word[k.wi++]; k.gw = k.g !== " "; if (k.wi >= k.word.length) k.word = ""; } else { k.g = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]; k.gw = false; }
      if (k.y >= 0) glyphAt(i * FS, k.y * FS, k.g, R.fg, 1);
    }
  };
  const staticRain = () => { const c = C.ctx, rows = Math.ceil(C.h / FS); for (let i = 0; i < R.cols.length; i++) for (let r = 0; r < rows; r++) if (Math.random() < 0.05) { c.fillStyle = `rgba(${R.acc},${(0.15 + Math.random() * 0.3).toFixed(2)})`; c.fillText(GLYPHS[Math.floor(Math.random() * GLYPHS.length)], i * FS + 1, r * FS); } };
  const startRain = () => { if (!getCtx()) return;
    RAIN_WORDS = BASE_WORDS.concat(Array.isArray(window.SR_RAIN_WORDS) ? window.SR_RAIN_WORDS : []);
    R.bg = token("--bg"); R.acc = token("--acc"); R.fg = token("--fg"); R.cols = []; sizeRain(); if (reduceMotion()) { staticRain(); return; } R.last = 0; loop(drawRain); };
  const stopRain = () => { stopLoop(); clearCanvas(); };

  // ---------- eden: the resort. the sky follows your clock, waves come up the sand, a click leaves footprints the next wave takes ----------
  const SKY = [   // hour, sky top, sky at the horizon, sea far, sea near
    [0,    "#040A1A", "#0B1E3A", "#0A2233", "#0E3344"],
    [5,    "#0A1430", "#2A3A5C", "#0C2A3A", "#123A4A"],
    [6.5,  "#3A3F6A", "#F0A070", "#2A5A6A", "#3A7A88"],
    [8,    "#0F4C81", "#5FB0D8", "#1E7A9A", "#2FA2B8"],
    [13,   "#0B4A8A", "#6DC0E6", "#1F86A8", "#33B0C4"],
    [17.5, "#2F4C86", "#F5B36A", "#2A7A96", "#3C9EB0"],
    [18.8, "#3A2A5A", "#FF7F6A", "#33506A", "#4A6A7A"],
    [20,   "#141A3C", "#6B3D6E", "#132A3C", "#1B3A4A"],
    [21.5, "#050C1E", "#0E2242", "#0A2233", "#0E3344"],
    [24,   "#040A1A", "#0B1E3A", "#0A2233", "#0E3344"]
  ];
  const mix = (a, b, k) => rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * k));
  const css = c => `rgb(${c.join(",")})`;
  const skyFor = hour => { let i = 0; while (i < SKY.length - 2 && hour >= SKY[i + 1][0]) i++; const a = SKY[i], b = SKY[i + 1], k = Math.max(0, Math.min(1, (hour - a[0]) / (b[0] - a[0]))); return [1, 2, 3, 4].map(j => mix(a[j], b[j], k)); };
  const localHour = () => { const q = new URLSearchParams(location.search).get("hour"); if (q !== null && q !== "" && !isNaN(+q)) return ((+q % 24) + 24) % 24; const d = new Date(); return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600; };   // ?hour=18 previews an hour
  const dayness = h => h < 5 ? 0 : h < 7 ? (h - 5) / 2 : h < 17.5 ? 1 : h < 20.5 ? 1 - (h - 17.5) / 3 : 0;   // 0 at night, 1 in daylight
  const moonPhase = () => (((Date.now() - 947182440000) / 86400000) % 29.530588853) / 29.530588853;   // 0 new, .5 full; counted from the new moon of 2000-01-06 18:14 UTC
  const layoutBeach = () => { const h = window.innerHeight; E.hy = Math.round(h * 0.60); E.sy = Math.round(h * 0.80); E.reach = Math.round(h * 0.10); };
  const front = (x, t) => E.sy + E.reach * (0.5 - 0.5 * Math.cos(t * 6.2832 / 9)) + 7 * Math.sin(x / 120 + t * 0.7) + 4 * Math.sin(x / 47 - t * 1.1);   // the water's edge at x, in px from the top
  const sizeBeach = () => {
    sizeCanvas(); layoutBeach();
    E.wet = Array.from({ length: Math.ceil(C.w / 6) + 1 }, (_, i) => E.wet[i] || E.sy);
    if (!E.stars.length) E.stars = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), r: 0.5 + Math.random(), p: Math.random() * 6.2832 }));
  };
  const refreshSky = () => {
    E.hour = localHour(); E.day = dayness(E.hour); E.night = 1 - E.day;
    const [top, hz, far, near] = skyFor(E.hour), c = C.ctx;
    E.sky = c.createLinearGradient(0, 0, 0, E.hy); E.sky.addColorStop(0, css(top)); E.sky.addColorStop(1, css(hz));
    E.sea = c.createLinearGradient(0, E.hy, 0, E.sy + E.reach); E.sea.addColorStop(0, css(far)); E.sea.addColorStop(1, css(near));
    const k = 0.42 + 0.58 * E.day;
    E.sand = css([216, 196, 158].map(v => Math.round(v * k))); E.sandDeep = css([188, 166, 126].map(v => Math.round(v * k))); E.top = css(top);
    E.skyAt = performance.now();
  };
  const glowAt = (x, y, r, inner) => { const c = C.ctx, g = c.createRadialGradient(x, y, r * 0.5, x, y, r * 4); g.addColorStop(0, inner); g.addColorStop(1, "rgba(255,200,120,0)"); c.fillStyle = g; c.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); };
  const sunAt = (x, y) => { if (y > E.hy + 20) return; const c = C.ctx; glowAt(x, y, 22, "rgba(255,214,120,0.55)"); c.fillStyle = "#FFE3A0"; c.beginPath(); c.arc(x, y, 22, 0, 6.2832); c.fill(); };
  const moonAt = (x, y) => {
    if (y > E.hy + 20) return; const c = C.ctx, r = 15, ph = moonPhase(), lit = ph <= 0.5 ? ph * 2 : (1 - ph) * 2;
    glowAt(x, y, r, `rgba(220,230,255,${(0.22 * lit + 0.05).toFixed(2)})`);
    c.fillStyle = "#E9EDF5"; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill();
    c.fillStyle = E.top; c.beginPath(); c.arc(x + (ph <= 0.5 ? -1 : 1) * 2 * r * lit, y, r * 1.02, 0, 6.2832); c.fill();   // the dark side, slid across for the phase
  };
  const printAt = (p, a) => { const c = C.ctx; c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.fillStyle = `rgba(80,60,38,${a.toFixed(2)})`; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 7, s * -4, 4.5, 8.5, 0, 0, 6.2832); c.fill(); c.beginPath(); c.arc(s * 7, s * -4 - 10, 2.2, 0, 6.2832); c.fill(); } c.restore(); };
  const palmAt = (x, y, hgt, sway, alpha) => {   // a leaning trunk, nine feathered fronds, three coconuts
    const c = C.ctx, ink = `rgba(4,10,14,${alpha})`, cx0 = x - hgt * 0.02, cy0 = y - hgt * 0.55, tx = x - hgt * 0.22, ty = y - hgt;
    const Q = (u, x0, y0, x1, y1, x2, y2) => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * x1 + u * u * x2, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * y1 + u * u * y2];
    c.save(); c.strokeStyle = ink; c.fillStyle = ink; c.lineCap = "round"; c.lineJoin = "round";
    for (let k = 0; k < 8; k++) { const [ax, ay] = Q(k / 8, x, y, cx0, cy0, tx, ty), [bx, by] = Q((k + 1) / 8, x, y, cx0, cy0, tx, ty); c.lineWidth = 12 - k * 1.1; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); }
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI * 1.04 + i * (Math.PI * 1.08 / 8) + sway, L = hgt * (0.34 + 0.06 * (i % 3)), droop = 0.35 + 0.25 * Math.abs(Math.cos(a));
      const px1 = tx + Math.cos(a) * L * 0.55, py1 = ty + Math.sin(a) * L * 0.55 - L * 0.22, px2 = tx + Math.cos(a) * L, py2 = ty + Math.sin(a) * L + L * droop;
      for (let k = 0; k < 8; k++) { const [ax, ay] = Q(k / 8, tx, ty, px1, py1, px2, py2), [bx, by] = Q((k + 1) / 8, tx, ty, px1, py1, px2, py2); c.lineWidth = 5 - k * 0.55; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); }
      for (let k = 2; k <= 13; k++) {
        const u = k / 14, [px, py] = Q(u, tx, ty, px1, py1, px2, py2);
        const dx = 2 * (1 - u) * (px1 - tx) + 2 * u * (px2 - px1), dy = 2 * (1 - u) * (py1 - ty) + 2 * u * (py2 - py1), tl = Math.hypot(dx, dy) || 1, ux = dx / tl, uy = dy / tl;
        const len = L * 0.24 * (1 - u * 0.55), wdt = L * 0.05 * (1 - u * 0.4);
        for (const side of [1, -1]) { const nx = -uy * side, ny = ux * side; c.beginPath(); c.moveTo(px - ux * wdt, py - uy * wdt); c.lineTo(px + nx * len * 0.9 + ux * len * 0.25, py + ny * len * 0.9 + uy * len * 0.25 + len * 0.55); c.lineTo(px + ux * wdt, py + uy * wdt); c.closePath(); c.fill(); }
      }
    }
    for (const [ox, oy] of [[-6, 4], [4, 6], [-1, 11]]) { c.beginPath(); c.arc(tx + ox, ty + oy, 4.5, 0, 6.2832); c.fill(); }
    c.restore();
  };
  const paintBeach = (t, dt) => {
    const c = C.ctx, w = C.w, h = C.h;
    c.fillStyle = E.sky; c.fillRect(0, 0, w, E.hy);
    if (E.night > 0.05) for (const s of E.stars) { if (s.y * E.hy > E.hy - 10) continue; c.fillStyle = `rgba(255,255,255,${(E.night * (0.3 + 0.6 * (0.5 + 0.5 * Math.sin(t * 1.3 + s.p)))).toFixed(2)})`; c.fillRect(s.x * w, s.y * E.hy, s.r, s.r); }
    if (E.hour > 5.8 && E.hour < 19.2) { const f = (E.hour - 5.8) / 13.4; sunAt(w * (0.08 + 0.84 * f), E.hy - Math.sin(f * Math.PI) * E.hy * 0.85); }
    else { const f = (E.hour >= 19.2 ? E.hour - 19.2 : E.hour + 4.8) / 10.6; moonAt(w * (0.08 + 0.84 * f), E.hy - Math.sin(f * Math.PI) * E.hy * 0.8); }
    const sg = c.createLinearGradient(0, E.sy, 0, h); sg.addColorStop(0, E.sandDeep); sg.addColorStop(1, E.sand); c.fillStyle = sg; c.fillRect(0, E.hy, w, h - E.hy);
    c.fillStyle = "rgba(70,55,35,0.35)";   // wet sand: wherever the water has been, drying out
    for (let i = 0; i < E.wet.length; i++) { const x = i * 6, fy = front(x, t); E.wet[i] = fy > E.wet[i] ? fy : Math.max(E.sy, E.wet[i] - dt * 5); if (E.wet[i] > E.sy + 1) c.fillRect(x, E.sy, 6, E.wet[i] - E.sy); }
    let washed = false;
    for (let i = E.prints.length - 1; i >= 0; i--) { const p = E.prints[i]; if (!p.wash && front(p.x, t) >= p.y - 3) p.wash = t; const a = p.wash ? 1 - (t - p.wash) / 1.2 : 1; if (a <= 0) { E.prints.splice(i, 1); washed = true; continue; } printAt(p, a * 0.55); }
    if (washed) fx.setAttribute("data-prints", E.prints.length);
    c.fillStyle = E.sea; c.beginPath(); c.moveTo(0, E.hy); c.lineTo(w, E.hy); for (let x = w; x >= 0; x -= 6) c.lineTo(x, front(x, t)); c.lineTo(0, front(0, t)); c.closePath(); c.fill();
    for (let i = 0; i < 14; i++) { const y = E.hy + 8 + ((i * 37) % Math.max(20, E.sy - E.hy - 24)), x = ((i * 173 + t * (8 + i * 2)) % (w + 160)) - 80; c.fillStyle = `rgba(255,255,255,${(0.05 + 0.09 * E.day * (0.5 + 0.5 * Math.sin(t * 2 + i))).toFixed(3)})`; c.fillRect(x, y, 40 + i * 6, 1); }
    const coming = Math.sin(t * 6.2832 / 9) > 0 ? 1 : 0.45, bright = 0.6 + 0.4 * E.day;   // foam is brightest as the wave comes in
    c.lineWidth = 2; c.strokeStyle = `rgba(255,255,255,${(0.55 * coming * bright).toFixed(2)})`; c.beginPath(); for (let x = 0; x <= w; x += 6) { const y = front(x, t); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    c.lineWidth = 1; c.strokeStyle = `rgba(255,255,255,${(0.18 * bright).toFixed(2)})`; c.beginPath(); for (let x = 0; x <= w; x += 6) { const y = front(x, t) - 9 - 4 * Math.sin(x / 60 + t); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    if (w > 640) { palmAt(w - Math.min(140, w * 0.1) - 70, E.sy + 4, Math.min(230, h * 0.32), Math.sin(t * 0.6 + 1) * 0.03, 0.7); palmAt(w - Math.min(140, w * 0.1), E.sy + 6, Math.min(300, h * 0.42), Math.sin(t * 0.6) * 0.03, 0.92); }
  };
  const drawBeach = now => {
    if (C.fn !== drawBeach) return;
    C.raf = requestAnimationFrame(drawBeach);
    if (now - E.last < 33) return; const dt = E.last ? Math.min(0.1, (now - E.last) / 1000) : 0; E.last = now;
    if (now - E.skyAt > 20000) refreshSky();
    paintBeach((now - E.t0) / 1000, dt);
  };
  const beachTime = () => reduceMotion() ? 2.2 : (performance.now() - E.t0) / 1000;
  const addPrint = (x, y) => {
    if (on !== "eden") return;
    const t = beachTime(); if (y < front(x, t) + 12 || y > window.innerHeight - 4) return;   // dry sand only
    const last = E.prints[E.prints.length - 1], a = last && t - last.t < 3 ? Math.atan2(y - last.y, x - last.x) + Math.PI / 2 : 0;   // point the prints the way you're walking
    E.prints.push({ x, y, a, t, wash: 0 }); if (E.prints.length > 60) E.prints.shift();
    fx.setAttribute("data-prints", E.prints.length);
    if (C.ctx && reduceMotion()) paintBeach(2.2, 0);
  };
  const startBeach = () => {
    E.t0 = performance.now(); E.last = 0; E.prints = []; E.wet = []; layoutBeach(); fx.setAttribute("data-prints", "0");
    if (!getCtx()) return;
    sizeBeach(); refreshSky();
    if (reduceMotion()) { paintBeach(2.2, 0); return; }
    loop(drawBeach);
  };
  const stopBeach = () => { stopLoop(); clearCanvas(); E.prints = []; fx.setAttribute("data-prints", "0"); };

  // ---------- the switch ----------
  const FX = {
    matrix: { start: startRain, stop: stopRain, resize: () => { sizeRain(); if (reduceMotion()) staticRain(); } },
    eden:   { start: startBeach, stop: stopBeach, resize: () => { layoutBeach(); if (!C.ctx) return; sizeBeach(); refreshSky(); if (reduceMotion()) paintBeach(2.2, 0); } }
  };
  let fxOn = "";
  let on = "";
  const apply = t => {
    if (!THEMES.includes(t)) return false;
    if (t === "amber") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", t);
    if (on && on !== t) { FX[on].stop(); on = ""; }
    if (FX[t] && on !== t) { on = t; FX[t].start(); }
    return true;
  };

  // Footprints follow the beach, not the terminal: a click anywhere leaves them while eden is on.
  document.addEventListener("click", e => { if (on === "eden") addPrint(e.clientX, e.clientY); });

  window.addEventListener("resize", () => { if (on && C.ctx) FX[on].resize(); });
  document.addEventListener("visibilitychange", () => {
    if (!C.fn) return;
    if (document.hidden) { cancelAnimationFrame(C.raf); C.raf = 0; }
    else if (!C.raf) { R.last = 0; E.last = 0; C.raf = requestAnimationFrame(C.fn); }
  });

  // reduceMotion goes out with the rest: every page that animates has to ask the same question,
  // and this is the file that already knows how to.
  window.SRFX = { THEMES, apply, current: () => on, reduceMotion };
})();
