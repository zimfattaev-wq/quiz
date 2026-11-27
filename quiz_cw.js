<style>
html,body{touch-action:manipulation}
.cw-kb,.cw-grid,.cw-act,.cw-clue{touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.cw-hero{background:linear-gradient(135deg,#0f766e,#14b8a6);color:#fff;border-radius:18px;padding:18px 16px;margin:4px 0 12px;position:relative;overflow:hidden}
.cw-hero h2{margin:0;font-size:30px;font-weight:900;line-height:1;color:#fff}
.cw-hero h2 span{color:#fde68a}
.cw-hero p{margin:10px 0 0;color:#ccfbf1;font-size:14px;line-height:1.45}
.cw-hero .sq{position:absolute;right:-8px;top:10px;display:grid;grid-template-columns:repeat(4,22px);gap:4px;opacity:.25}
.cw-hero .sq i{display:block;height:22px;border-radius:4px;background:#fff}
.cw-topic{display:flex;gap:12px;align-items:center;width:100%;text-align:left;padding:12px 14px;background:var(--card);border:1px solid var(--line);border-radius:14px;margin:0 0 8px;color:var(--text)}
.cw-topic b{flex:0 0 42px;height:42px;border-radius:11px;display:grid;place-items:center;background:#ccfbf1;font-size:22px}
.cw-topic span{flex:1;font-weight:700;font-size:15px}
.cw-topic small{display:block;color:var(--hint);font-weight:500;font-size:13px;margin-top:2px}
.cw-topic small.ok{color:var(--green);font-weight:700}
.cw-topic .bar{height:5px;border-radius:3px;background:var(--line);margin-top:6px;overflow:hidden}
.cw-topic .bar i{display:block;height:100%;background:#14b8a6}
.cw-top{display:flex;align-items:center;gap:8px;margin:4px 0 6px}
.cw-top h2{flex:1;margin:0;font-size:19px;line-height:1.2}
.cw-tm{font-variant-numeric:tabular-nums;font-weight:800;color:#0f766e;background:#ccfbf1;border-radius:10px;padding:6px 10px;font-size:15px}
.cw-wrap{overflow:auto;margin:6px -4px 0;padding:4px;-webkit-overflow-scrolling:touch}
.cw-grid{display:grid;gap:0;margin:0 auto;width:max-content;user-select:none;-webkit-user-select:none}
.cw-c{width:var(--cs);height:var(--cs);position:relative}
.cw-c.l{background:#fff;box-shadow:inset 0 0 0 1px #9aa5b8;cursor:pointer}
.cw-c.l b{position:absolute;inset:0;display:grid;place-items:center;font-weight:800;font-size:calc(var(--cs) * .58);color:#0b1f44;text-transform:uppercase}
.cw-c.l sup{position:absolute;left:2px;top:1px;font-size:calc(var(--cs) * .3);line-height:1;color:#5d6f92;font-weight:700}
.cw-c.w{background:#dbeafe}
.cw-c.s{background:#fde68a}
.cw-c.bad b{color:#d93a3f}
.cw-c.rev b{color:#1f63d6}
.cw-c.ok{background:#dcfce7}
.cw-c.ok.w{background:#bbf7d0}
.cw-clue{position:sticky;top:0;z-index:4;display:flex;align-items:center;gap:6px;background:#0f766e;color:#fff;border-radius:12px;padding:6px;margin:8px 0;min-height:52px}
.cw-clue button{flex:0 0 36px;height:40px;border:0;border-radius:9px;background:rgba(255,255,255,.16);color:#fff;font-size:20px;font-weight:800}
.cw-clue div{flex:1;font-size:15px;line-height:1.3;font-weight:600}
.cw-clue div small{display:block;color:#99f6e4;font-size:12px;font-weight:700}
.cw-act{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0}
.cw-act button{border:1px solid var(--line);background:var(--card);color:var(--text);border-radius:11px;padding:8px 2px;font-size:12.5px;font-weight:700;line-height:1.2}
.cw-act button.on{background:#ccfbf1;border-color:#14b8a6}
.cw-list h4{margin:14px 0 4px;font-size:14px;color:var(--hint)}
.cw-q{display:flex;gap:8px;padding:8px 10px;border-radius:10px;font-size:14px;line-height:1.35;cursor:pointer}
.cw-q b{flex:0 0 24px;color:#0f766e}
.cw-q.on{background:#ccfbf1}
.cw-q.ok{color:var(--hint);text-decoration:line-through}
.cw-kb{position:fixed;left:0;right:0;bottom:0;z-index:50;background:#e5e9f0;padding:6px 3px calc(6px + env(safe-area-inset-bottom,0px));box-shadow:0 -4px 14px rgba(20,50,110,.12)}
.cw-kb .r{display:flex;justify-content:center;gap:4px;margin:4px 0}
.cw-kb button{flex:1;max-width:40px;height:44px;border:0;border-radius:7px;background:#fff;color:#0b1f44;font-size:17px;font-weight:600;box-shadow:0 1px 0 #a8b1c2;padding:0}
.cw-kb button:active,.cw-kb button.pr{background:#cbd5e1}
.cw-kb button.wide{max-width:64px;flex:1.6;font-size:15px}
.cw-pad{height:180px}
.cw-res{position:fixed;inset:0;z-index:70;background:rgba(11,31,68,.55);display:flex;align-items:flex-end;justify-content:center}
.cw-res .bx{background:#fff;width:100%;max-width:560px;border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));max-height:90vh;overflow:auto}
.cw-res h3{margin:0;font-size:24px;text-align:center}
.cw-big{display:flex;justify-content:center;gap:10px;margin:12px 0}
.cw-big div{flex:1;background:var(--card);border-radius:14px;padding:10px;text-align:center;font-size:12px;color:var(--hint)}
.cw-big b{display:block;font-size:22px;color:var(--text)}
.cw-row{display:flex;align-items:center;gap:8px;padding:8px 4px;border-bottom:1px solid var(--line);font-size:15px}
.cw-row:last-child{border-bottom:0}
.cw-row .pl{width:26px;text-align:center;font-weight:800;color:var(--hint)}
.cw-row .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}
.cw-row .sc{font-weight:700;font-variant-numeric:tabular-nums;text-align:right;font-size:14px}
.cw-row .sc small{display:block;color:var(--hint);font-weight:500;font-size:12px}
.cw-row.me{background:#ecfeff;border-radius:10px}
.cw-row img.av,.cw-row .av{width:28px;height:28px;border-radius:50%;object-fit:cover;flex:none}
</style>
<script>
(function(){
const XC = {
 ru:{tab:"🧩 Кроссворд",title:["Крос","сворд"],lead:"Разгадывайте кроссворды по предметам ТГЭУ. Нажмите на клетку — внизу появится клавиатура. Чем меньше подсказок и быстрее — тем выше в рейтинге.",
  words:"слов",solved:"✅ Решён",best:"лучший результат",progress:"заполнено",pick:"Выберите кроссворд",back:"← Кроссворды",
  across:"По горизонтали",down:"По вертикали",check:"✔️ Проверить",letter:"💡 Буква",word:"📖 Слово",zoom:"🔍 Крупнее",zoomOff:"🔍 Мельче",
  reset:"Начать заново",reset2:"Нажмите ещё раз — всё сотрётся",checked:"Ошибок: ",allOk:"Пока всё верно 👍",
  done:"🎉 Кроссворд разгадан!",time:"Время",hints:"Подсказки",place:"Место",top:"🏆 Рейтинг",noTop:"Вы первый, кто разгадал этот кроссворд!",
  close:"Закрыть",rating:"🏆 Рейтинг",noHints:"без подсказок",hintN:"подск.",again:"Решить ещё раз",newBest:"Новый личный рекорд!",me:"вы",empty:"Кроссворды пока не добавлены",
  of:"из",people:"разгадали"},
 uz:{tab:"🧩 Krossvord",title:["Kross","vord"],lead:"TDIU fanlari boʻyicha krossvordlarni yeching. Katakchani bosing — pastda klaviatura chiqadi. Maslahat qancha kam va tezroq boʻlsa — reytingda shuncha yuqori.",
  words:"soʻz",solved:"✅ Yechildi",best:"eng yaxshi natija",progress:"toʻldirildi",pick:"Krossvordni tanlang",back:"← Krossvordlar",
  across:"Gorizontal",down:"Vertikal",check:"✔️ Tekshirish",letter:"💡 Harf",word:"📖 Soʻz",zoom:"🔍 Kattaroq",zoomOff:"🔍 Kichikroq",
  reset:"Qaytadan boshlash",reset2:"Yana bosing — hammasi oʻchadi",checked:"Xatolar: ",allOk:"Hozircha hammasi toʻgʻri 👍",
  done:"🎉 Krossvord yechildi!",time:"Vaqt",hints:"Maslahatlar",place:"Oʻrin",top:"🏆 Reyting",noTop:"Bu krossvordni birinchi boʻlib yechdingiz!",
  close:"Yopish",rating:"🏆 Reyting",noHints:"maslahatsiz",hintN:"masl.",again:"Yana yechish",newBest:"Yangi shaxsiy rekord!",me:"siz",empty:"Krossvordlar hali qoʻshilmagan",
  of:"/",people:"yechgan"},
 en:{tab:"🧩 Crossword",title:["Cross","word"],lead:"Solve crosswords on TSUE subjects. Tap a cell — a keyboard appears below. Fewer hints and a faster time put you higher in the ranking.",
  words:"words",solved:"✅ Solved",best:"best result",progress:"filled",pick:"Choose a crossword",back:"← Crosswords",
  across:"Across",down:"Down",check:"✔️ Check",letter:"💡 Letter",word:"📖 Word",zoom:"🔍 Bigger",zoomOff:"🔍 Smaller",
  reset:"Start over",reset2:"Tap again — everything will be erased",checked:"Mistakes: ",allOk:"All correct so far 👍",
  done:"🎉 Crossword solved!",time:"Time",hints:"Hints",place:"Place",top:"🏆 Ranking",noTop:"You are the first to solve this crossword!",
  close:"Close",rating:"🏆 Ranking",noHints:"no hints",hintN:"hints",again:"Solve again",newBest:"New personal best!",me:"you",empty:"No crosswords yet",
  of:"of",people:"solved"},
 zh:{tab:"🧩 填字游戏",title:["填字","游戏"],lead:"完成塔什干国立经济大学各科目的填字游戏（俄语）。点击格子——下方会出现键盘。提示越少、用时越短，排名越高。",
  words:"个词",solved:"✅ 已完成",best:"最佳成绩",progress:"已填写",pick:"选择填字游戏",back:"← 填字游戏",
  across:"横向",down:"纵向",check:"✔️ 检查",letter:"💡 字母",word:"📖 整词",zoom:"🔍 放大",zoomOff:"🔍 缩小",
  reset:"重新开始",reset2:"再点一次——全部清除",checked:"错误：",allOk:"目前全部正确 👍",
  done:"🎉 填字游戏完成！",time:"用时",hints:"提示",place:"名次",top:"🏆 排行榜",noTop:"你是第一个完成的人！",
  close:"关闭",rating:"🏆 排行榜",noHints:"无提示",hintN:"提示",again:"再玩一次",newBest:"个人新纪录！",me:"你",empty:"暂无填字游戏",
  of:"/",people:"人完成"}
};
const xc = () => XC[S.lang] || XC.ru;
const FL = {ru: "👑 Основатель TSUE QUIZ: ", uz: "👑 TSUE QUIZ asoschisi: ", en: "👑 TSUE QUIZ founder: ", zh: "👑 TSUE QUIZ 创始人："};
const fName = () => (S.me && S.me.founder && S.me.founder.name) || "Fattayev Azimjon";
const fBox = () => `<div class="fline">${esc(FL[S.lang] || FL.ru)}<b>${esc(fName())}</b></div>`;
const ld = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const KB = ["ЙЦУКЕНГШЩЗХЪ", "ФЫВАПРОЛДЖЭ", "ЯЧСМИТЬБЮ"];
const Z = {data: null, mine: {}, g: null, tick: null, zoom: ld("cw-zoom", false)};
const mmss = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), r = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(r).padStart(2, "0"); };
const key = (r, c) => r + "_" + c;

// ---------- вкладка ----------
window.CW = {tab: () => xc().tab, open: () => screenCW()};
const _dl4 = drawList;
drawList = function() { if (S.tab === "cw") return screenCW(); return _dl4(); };

function tabs() {
  if (window.SGTABS) return window.SGTABS.html();
  const l = L();
  return `<div class="tabs"><button data-t="test">${l.tabT}</button><button data-t="trainer">${l.tabR}</button><button data-t="cw" class="on">${xc().tab}</button></div>`;
}
function bindTabs() {
  if (window.SGTABS) return window.SGTABS.bind();
  document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => { hap(); S.tab = b.dataset.t; S.tab === "cw" ? screenCW() : drawList(); });
}
function stopTick() { clearInterval(Z.tick); Z.tick = null; }
function kbOff() { const k = $("#cwkb"); if (k) k.remove(); document.removeEventListener("keydown", onKey); }

// ---------- список кроссвордов ----------
async function screenCW() {
  const t = xc();
  stopTick(); kbOff(); Z.g = null;
  S.tab = "cw"; S.quiz = null; S.st = null;
  html('<div class="spin"><i></i></div>');
  const r = await api("/api/cw");
  if (S.tab !== "cw" || Z.g) return;
  Z.data = r.ok ? r.items : (Z.data || []);
  Z.mine = r.ok ? (r.mine || {}) : Z.mine;
  html(`<button class="pcard" id="pc">${S.me.av ? avaImg(S.me.uid, S.me.av, "ava") : '<span class="lv">👤</span>'}<span><b>${L().prof}</b><span>${esc(S.me.name || "")}</span></span></button>
    ${tabs()}
    <div class="cw-hero"><div class="sq" aria-hidden="true">${"<i></i>".repeat(12)}</div><h2>${t.title[0]}<span>${t.title[1]}</span></h2><p>${t.lead}</p></div>${fBox()}
    <h3>${t.pick}</h3>
    ${Z.data.length ? Z.data.map((d, i) => {
      const best = Z.mine[d.id], st = ld("cw-" + d.id, null);
      const cells = new Set(); d.words.forEach(w => cellsOf(w).forEach(([r, c]) => cells.add(key(r, c))));
      const filled = st && st.fill ? Object.keys(st.fill).filter(k => cells.has(k) && st.fill[k]).length : 0;
      const pct = cells.size ? Math.round(filled * 100 / cells.size) : 0;
      let sub = `${d.words.length} ${t.words}`;
      if (best) sub = `<small class="ok">${t.solved} · ${t.best}: ${mmss(best.sec)}${best.hints ? ` · 💡${best.hints}` : ""}</small>`;
      else if (pct) sub = `<small>${pct}% ${t.progress}</small><div class="bar"><i style="width:${pct}%"></i></div>`;
      else sub = `<small>${sub}</small>`;
      return `<button class="cw-topic" data-i="${i}"><b>${esc(d.icon || "🧩")}</b><span>${esc(d.title)}${sub}</span></button>`;
    }).join("") : `<div class="card muted" style="text-align:center">${t.empty}</div>`}`);
  setBack(null);
  $("#pc").onclick = () => { hap(); screenProfile(); };
  bindTabs();
  document.querySelectorAll(".cw-topic").forEach(b => b.onclick = () => { hap(); play(+b.dataset.i); });
}

function cellsOf(w) {
  return [...w.a].map((_, i) => w.d === "down" ? [w.r + i, w.c] : [w.r, w.c + i]);
}

// ---------- игра ----------
function play(i) {
  const d = Z.data[i];
  const st = ld("cw-" + d.id, null) || {};
  const ans = {}, num = {}, wordsAt = {};
  d.words.forEach((w, wi) => {
    num[key(w.r, w.c)] = w.n;
    cellsOf(w).forEach(([r, c], k) => { const kk = key(r, c); ans[kk] = w.a[k]; (wordsAt[kk] = wordsAt[kk] || []).push(wi); });
  });
  const g = Z.g = {d, ans, num, wordsAt, fill: st.fill || {}, rev: st.rev || {}, bad: {}, hints: st.hints || 0, sec: st.sec || 0,
    sel: null, dir: "across", wi: 0, armed: false, finished: false};
  const fw = d.words.findIndex((_, wi) => !wordOk(wi));   // первое неразгаданное слово
  selectWord(Math.max(0, fw));
  draw();
  startTick();
  document.addEventListener("keydown", onKey);
}
function save() {
  const g = Z.g; if (!g) return;
  sv("cw-" + g.d.id, {fill: g.fill, rev: g.rev, hints: g.hints, sec: Math.round(g.sec)});
}
function startTick() {
  stopTick();
  let last = Date.now();
  Z.tick = setInterval(() => {
    const g = Z.g; if (!g || g.finished) return stopTick();
    if (document.hidden) { last = Date.now(); return; }
    const now = Date.now(); g.sec += (now - last) / 1000; last = now;
    const el = $("#cwtm"); if (el) el.textContent = "⏱ " + mmss(g.sec);
    if (Math.round(g.sec) % 5 === 0) save();
  }, 1000);
}
function selectWord(wi, cell) {
  const g = Z.g, w = g.d.words[wi];
  g.wi = wi; g.dir = w.d;
  if (cell) g.sel = cell;
  else {
    const cs = cellsOf(w), empty = cs.find(([r, c]) => !g.fill[key(r, c)]);
    g.sel = empty || cs[0];
  }
}
function tapCell(r, c) {
  const g = Z.g, k = key(r, c), list = g.wordsAt[k] || [];
  if (!list.length) return;
  hap();
  if (g.sel && g.sel[0] === r && g.sel[1] === c && list.length > 1) {
    const other = list.find(x => x !== g.wi);
    if (other !== undefined) selectWord(other, [r, c]);
  } else {
    const same = list.find(x => g.d.words[x].d === g.dir);
    selectWord(same !== undefined ? same : list[0], [r, c]);
  }
  upd();
}
function curCells() { return cellsOf(Z.g.d.words[Z.g.wi]); }
function move(step) {
  const g = Z.g, cs = curCells();
  const i = cs.findIndex(([r, c]) => r === g.sel[0] && c === g.sel[1]);
  const j = i + step;
  if (j >= 0 && j < cs.length) g.sel = cs[j];
}
function input(ch) {
  const g = Z.g; if (!g || g.finished || !g.sel) return;
  ch = ch.toUpperCase().replace("Ё", "Е");
  const k = key(g.sel[0], g.sel[1]);
  if (g.rev[k]) { move(1); upd(); return; }      // открытые подсказкой буквы не меняются
  g.fill[k] = ch; delete g.bad[k];
  const cs = curCells(), i = cs.findIndex(([r, c]) => r === g.sel[0] && c === g.sel[1]);
  if (i < cs.length - 1) g.sel = cs[i + 1];
  else if (wordOk(g.wi)) nextWord(1, true);
  save(); upd(); hap();
  checkDone();
}
function erase() {
  const g = Z.g; if (!g || g.finished || !g.sel) return;
  const k = key(g.sel[0], g.sel[1]);
  if (g.fill[k] && !g.rev[k]) { delete g.fill[k]; delete g.bad[k]; }
  else { move(-1); const k2 = key(g.sel[0], g.sel[1]); if (!g.rev[k2]) { delete g.fill[k2]; delete g.bad[k2]; } }
  save(); upd(); hap();
}
function wordOk(wi) {
  const g = Z.g, w = g.d.words[wi];
  return cellsOf(w).every(([r, c], i) => g.fill[key(r, c)] === w.a[i]);
}
function nextWord(step, skipSolved) {
  const g = Z.g, n = g.d.words.length;
  let wi = g.wi;
  for (let k = 0; k < n; k++) {
    wi = (wi + step + n) % n;
    if (!skipSolved || !wordOk(wi)) break;
  }
  selectWord(wi);
}
function onKey(e) {
  if (!Z.g || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "Backspace") { e.preventDefault(); erase(); return; }
  if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); move(1); upd(); return; }
  if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); move(-1); upd(); return; }
  if (e.key === "Tab" || e.key === "Enter") { e.preventDefault(); nextWord(e.shiftKey ? -1 : 1, false); upd(); return; }
  if (/^[а-яё]$/i.test(e.key)) { e.preventDefault(); input(e.key); }
}
function cellSize() {
  const g = Z.g, avail = Math.min(window.innerWidth, 600) - 26;
  const fit = Math.floor(avail / g.d.w);
  return Z.zoom ? Math.max(fit, 34) : Math.max(Math.min(fit, 40), 18);
}

function draw() {
  const t = xc(), g = Z.g, d = g.d, cs = cellSize();
  const selW = new Set(curCells().map(([r, c]) => key(r, c)));
  const okCells = new Set();
  d.words.forEach((w, wi) => { if (wordOk(wi)) cellsOf(w).forEach(([r, c]) => okCells.add(key(r, c))); });
  let cells = "";
  for (let r = 0; r < d.h; r++) for (let c = 0; c < d.w; c++) {
    const k = key(r, c);
    if (!g.ans[k]) { cells += `<div class="cw-c"></div>`; continue; }
    const cls = ["cw-c", "l"];
    if (okCells.has(k)) cls.push("ok");
    if (selW.has(k)) cls.push("w");
    if (g.sel && g.sel[0] === r && g.sel[1] === c) cls.push("s");
    if (g.bad[k]) cls.push("bad");
    if (g.rev[k]) cls.push("rev");
    cells += `<div class="${cls.join(" ")}" data-r="${r}" data-c="${c}">${g.num[k] ? `<sup>${g.num[k]}</sup>` : ""}<b>${esc(g.fill[k] || "")}</b></div>`;
  }
  const w = d.words[g.wi];
  const list = dir => d.words.map((x, wi) => x.d !== dir ? "" :
    `<div class="cw-q ${wi === g.wi ? "on" : ""} ${wordOk(wi) ? "ok" : ""}" data-w="${wi}"><b>${x.n}.</b><span>${esc(x.q)} <span class="muted">(${x.a.length})</span></span></div>`).join("");
  const scrollY = window.scrollY, wrapX = $("#cwwrap") ? $("#cwwrap").scrollLeft : 0, first = !$("#cwgrid");
  html(`<div class="cw-top"><button class="bk" id="bk" style="margin:0">${t.back}</button><span style="flex:1"></span><span class="cw-tm" id="cwtm">⏱ ${mmss(g.sec)}</span></div>
    <h2 style="margin:6px 0 2px;font-size:19px">${esc(d.icon || "🧩")} ${esc(d.title)}</h2>${fBox()}
    <div class="cw-clue"><button id="pw">‹</button><div id="cwclue"><small>${w.n} · ${w.d === "down" ? t.down : t.across} · ${w.a.length}</small>${esc(w.q)}</div><button id="nw">›</button></div>
    <div class="cw-wrap" id="cwwrap"><div class="cw-grid" id="cwgrid" style="--cs:${cs}px;grid-template-columns:repeat(${d.w},${cs}px)">${cells}</div></div>
    <div class="cw-act"><button id="ck">${t.check}</button><button id="hl">${t.letter}</button><button id="hw">${t.word}</button><button id="zm" class="${Z.zoom ? "on" : ""}">${Z.zoom ? t.zoomOff : t.zoom}</button></div>
    <div id="cwmsg" class="muted" style="text-align:center;font-size:14px;min-height:18px"></div>
    <div class="cw-list"><h4>${t.across}</h4>${list("across")}<h4>${t.down}</h4>${list("down")}</div>
    <div class="sg-foot" style="display:flex;justify-content:space-between;color:var(--hint);font-size:14px;margin:12px 0"><span id="cwh">💡 ${g.hints}</span><button id="rs" style="background:none;border:0;color:${g.armed ? "var(--red)" : "var(--hint)"};text-decoration:underline;font-size:14px;padding:0">${g.armed ? t.reset2 : t.reset}</button></div>
    <div class="cw-pad"></div>`);
  if (!first) { window.scrollTo(0, scrollY); $("#cwwrap").scrollLeft = wrapX; }
  if (Z.g && !g.finished) keyboard();
  startTickIfNeeded();
  const out = () => { save(); stopTick(); kbOff(); Z.g = null; screenCW(); };
  $("#bk").onclick = out; setBack(out);
  $("#cwgrid").onclick = e => { const el = e.target.closest(".cw-c.l"); if (el) tapCell(+el.dataset.r, +el.dataset.c); };
  $("#pw").onclick = () => { hap(); nextWord(-1, false); upd(); };
  $("#nw").onclick = () => { hap(); nextWord(1, false); upd(); };
  document.querySelectorAll(".cw-q").forEach(q => q.onclick = () => { hap(); selectWord(+q.dataset.w); upd(); window.scrollTo({top: 0, behavior: "smooth"}); });
  $("#ck").onclick = () => {
    hap(); let n = 0; g.bad = {};
    Object.keys(g.fill).forEach(k => { if (g.fill[k] && g.fill[k] !== g.ans[k]) { g.bad[k] = 1; n++; } });
    upd(); $("#cwmsg").textContent = n ? t.checked + n : t.allOk; hap(n ? "bad" : "ok");
  };
  $("#hl").onclick = () => {
    const k = key(g.sel[0], g.sel[1]);
    if (g.fill[k] === g.ans[k]) { const e = curCells().find(([r, c]) => g.fill[key(r, c)] !== g.ans[key(r, c)]); if (!e) return; g.sel = e; }
    const kk = key(g.sel[0], g.sel[1]);
    g.fill[kk] = g.ans[kk]; g.rev[kk] = 1; delete g.bad[kk]; g.hints++;
    hap(); save(); upd(); checkDone();
  };
  $("#hw").onclick = () => {
    let n = 0;
    curCells().forEach(([r, c]) => { const k = key(r, c); if (g.fill[k] !== g.ans[k]) { g.fill[k] = g.ans[k]; g.rev[k] = 1; delete g.bad[k]; n++; } });
    if (!n) return;
    g.hints += n; hap(); save(); upd(); checkDone();
  };
  $("#zm").onclick = () => { hap(); Z.zoom = !Z.zoom; sv("cw-zoom", Z.zoom); draw(); };
  $("#rs").onclick = () => {
    if (!g.armed) { g.armed = true; draw(); setTimeout(() => { if (Z.g === g && g.armed) { g.armed = false; draw(); } }, 4000); return; }
    g.armed = false; g.fill = {}; g.rev = {}; g.bad = {}; g.hints = 0; g.sec = 0; g.finished = false; selectWord(0); save(); draw(); hap("ok");
  };
  // выбранная клетка — в зоне видимости при прокрутке сетки
  const sc = document.querySelector(".cw-c.s"), wr = $("#cwwrap");
  if (sc && wr && wr.scrollWidth > wr.clientWidth) {
    const x = sc.offsetLeft - wr.offsetLeft;
    if (x < wr.scrollLeft || x + cs > wr.scrollLeft + wr.clientWidth) wr.scrollLeft = x - wr.clientWidth / 2;
  }
}
// быстрое обновление без перерисовки страницы (не дёргается и не прыгает прокрутка)
function cellCls(k, r, c, selW, okCells) {
  const g = Z.g, cls = ["cw-c", "l"];
  if (okCells.has(k)) cls.push("ok");
  if (selW.has(k)) cls.push("w");
  if (g.sel && g.sel[0] === r && g.sel[1] === c) cls.push("s");
  if (g.bad[k]) cls.push("bad");
  if (g.rev[k]) cls.push("rev");
  return cls.join(" ");
}
function upd() {
  const g = Z.g, grid = $("#cwgrid");
  if (!g) return;
  if (!grid) return draw();
  const t = xc(), d = g.d;
  const selW = new Set(curCells().map(([r, c]) => key(r, c)));
  const okW = d.words.map((_, wi) => wordOk(wi)), okCells = new Set();
  d.words.forEach((w, wi) => { if (okW[wi]) cellsOf(w).forEach(([r, c]) => okCells.add(key(r, c))); });
  grid.querySelectorAll(".cw-c.l").forEach(el => {
    const r = +el.dataset.r, c = +el.dataset.c, k = key(r, c);
    const cl = cellCls(k, r, c, selW, okCells);
    if (el.className !== cl) el.className = cl;
    const b = el.querySelector("b"), v = g.fill[k] || "";
    if (b.textContent !== v) b.textContent = v;
  });
  const w = d.words[g.wi];
  $("#cwclue").innerHTML = `<small>${w.n} · ${w.d === "down" ? t.down : t.across} · ${w.a.length}</small>${esc(w.q)}`;
  document.querySelectorAll(".cw-q").forEach(q => { const wi = +q.dataset.w; q.classList.toggle("on", wi === g.wi); q.classList.toggle("ok", okW[wi]); });
  const h = $("#cwh"); if (h) h.textContent = "💡 " + g.hints;
  const sc = grid.querySelector(".cw-c.s"), wr = $("#cwwrap");
  if (sc && wr && wr.scrollWidth > wr.clientWidth) {
    const x = sc.offsetLeft - grid.offsetLeft, cs = sc.offsetWidth;
    if (x < wr.scrollLeft || x + cs > wr.scrollLeft + wr.clientWidth) wr.scrollLeft = x - wr.clientWidth / 2;
  }
  // выбранная клетка не должна прятаться под клавиатурой или под строкой с вопросом
  if (sc) {
    const kb = $("#cwkb"), cl = document.querySelector(".cw-clue");
    const bottom = window.innerHeight - (kb ? kb.offsetHeight : 0) - 8;
    const top = cl ? cl.getBoundingClientRect().bottom + 6 : 0;
    const rc = sc.getBoundingClientRect();
    if (rc.bottom > bottom) window.scrollBy(0, rc.bottom - bottom + 20);
    else if (rc.top < top) window.scrollBy(0, rc.top - top - 20);
  }
}
function startTickIfNeeded() { if (Z.g && !Z.g.finished && !Z.tick) startTick(); }
// html() из основного приложения останавливает только свои таймеры — наш тикер живёт отдельно

function keyboard() {
  if ($("#cwkb")) return;
  const k = document.createElement("div");
  k.className = "cw-kb"; k.id = "cwkb";
  k.innerHTML = KB.map((row, i) => `<div class="r">${[...row].map(ch => `<button data-k="${ch}">${ch}</button>`).join("")}${i === 2 ? `<button class="wide" data-k="⌫">⌫</button>` : ""}</div>`).join("");
  // нажатие срабатывает сразу на касание — без задержки и без двойного-тапа-зума iOS
  let viaTouch = false;
  k.addEventListener("touchstart", e => {
    const b = e.target.closest("button"); if (!b) return;
    e.preventDefault(); viaTouch = true;
    b.classList.add("pr"); setTimeout(() => b.classList.remove("pr"), 130);
    b.dataset.k === "⌫" ? erase() : input(b.dataset.k);
  }, {passive: false});
  k.addEventListener("click", e => {
    if (viaTouch) { viaTouch = false; return; }
    const b = e.target.closest("button"); if (!b) return;
    b.dataset.k === "⌫" ? erase() : input(b.dataset.k);
  });
  k.addEventListener("dblclick", e => e.preventDefault());
  document.body.appendChild(k);
}

function checkDone() {
  const g = Z.g; if (!g || g.finished) return;
  const all = Object.keys(g.ans).every(k => g.fill[k] === g.ans[k]);
  if (!all) return;
  g.finished = true; stopTick(); kbOff(); save();
  hap("ok");
  finish();
}
async function finish() {
  const t = xc(), g = Z.g, sec = Math.max(1, Math.round(g.sec));
  const o = document.createElement("div");
  o.className = "cw-res"; o.id = "cwres";
  o.innerHTML = `<div class="bx"><h3>${t.done}</h3><div class="cw-big"><div>${t.time}<b>${mmss(sec)}</b></div><div>${t.hints}<b>${g.hints}</b></div><div>${t.place}<b id="cwpl">…</b></div></div>
    <div id="cwnb" style="text-align:center;font-weight:700;color:var(--green);min-height:4px"></div>${fBox()}
    <h4 style="margin:12px 0 4px">${t.top}</h4><div id="cwtop"><div class="spin"><i></i></div></div>
    <button class="btn" id="cwag" style="margin-top:12px">${t.again}</button><button class="btn ghost" id="cwcl">${t.close}</button></div>`;
  document.body.appendChild(o);
  const close = () => { o.remove(); };
  o.querySelector("#cwcl").onclick = () => { close(); Z.g = null; screenCW(); };
  o.querySelector("#cwag").onclick = () => {
    close(); g.fill = {}; g.rev = {}; g.bad = {}; g.hints = 0; g.sec = 0; g.finished = false; selectWord(0); save();
    document.addEventListener("keydown", onKey); draw();
  };
  setBack(() => { close(); Z.g = null; screenCW(); });
  const r = await api("/api/cwdone", {id: g.d.id, sec, hints: g.hints});
  if (!document.body.contains(o)) return;
  if (!r.ok) { o.querySelector("#cwtop").innerHTML = `<div class="muted">${esc(L().err || "Ошибка")}</div>`; o.querySelector("#cwpl").textContent = "—"; return; }
  sv("cw-" + g.d.id, null);
  Z.mine[g.d.id] = r.me ? {sec: r.me.sec, hints: r.me.hints} : Z.mine[g.d.id];
  o.querySelector("#cwpl").textContent = r.me ? r.me.place + " " + t.of + " " + r.total : "—";
  if (r.best && r.total > 1) o.querySelector("#cwnb").textContent = "⭐ " + t.newBest;
  o.querySelector("#cwtop").innerHTML = topHtml(r.top, r.me);
}
function topHtml(top, me) {
  const t = xc();
  if (!top || !top.length) return `<div class="muted">${t.noTop}</div>`;
  const row = x => `<div class="cw-row ${me && x.uid === me.uid ? "me" : ""}" data-pu="${esc(x.uid)}"><span class="pl">${x.place <= 3 ? ["🥇", "🥈", "🥉"][x.place - 1] : x.place}</span>
    ${x.av ? avaImg(x.uid, x.av, "av") : '<span class="av" style="display:grid;place-items:center;background:var(--card)">👤</span>'}
    <span class="nm">${esc(x.name)}${me && x.uid === me.uid ? ` <span class="muted">(${t.me})</span>` : ""} ${window.fmark ? window.fmark(x.uid) : ""}</span>
    <span class="sc">${mmss(x.sec)}<small>${x.hints ? "💡 " + x.hints + " " + t.hintN : t.noHints}</small></span></div>`;
  let h = top.map(row).join("");
  if (me && !top.some(x => x.uid === me.uid)) h += `<div class="muted" style="text-align:center">…</div>` + row(me);
  return h;
}
})();
</script>
