// K3, the game end (owner 2026-11-17: "when it happens, just like any RPG game, game end shows, the user sees the
// menu card and can start again"). A calm logbook page, not a red GAME OVER: a navy card, cream ink, the
// title, one line of what happened (from the sim), one tip, the session's line in the log (time, distance, top speed), and
// Start again (the same mode, the same weather) beside Menu. Sail's card sits at the right, mid-height; the glider's (data-cause=glider)
// in the lower right corner, a little narrower: its craft flies in the frame's middle and the card never covers it. One card for every way a sail can end: `cause` picks the words
// ('knockdown' today; Tessie's revenge reuses it with 'tessie': "Tessie said no."; the glider's landings with 'glider': no log, Launch).
//   endCardModel({ cause, event, log, hour })   pure: { cause, title, kicker, line, tip, log } (a glider's crash: crashEndModel, its word too)
//   crashLine(e), crashTip(e), CRASH_WORDS   pure: the glider crash's words
//   knockdownLine(e), knockdownTip(e), logLine(log, hour)   pure: the words
//   const card = createEndCard({ onAgain(model, other), onMenu });   other: the id of a model.others button pressed (another craft), else null  card.show(model); card.hide(); card.isOpen
// Pure parts: v2/tests/end-card.test.mjs; the DOM: v2/tests/pages/knockdown.page.mjs.
const NM = 1852, KN = 1852 / 3600;

const END_TITLES = Object.freeze({ knockdown: 'Tekne yattı', tessie: 'Yüksek dalga nedeniyle duruldu.' });

// where the wind was: the true wind's angle off the bow (deg, signed)
export function windWords(twaDeg) {
  const a = Math.abs(twaDeg ?? 90);
  return a < 50 ? 'orsa seyrinde' : a < 75 ? 'kemerenin önünde' : a < 110 ? 'apaz seyrinde' : a < 150 ? 'omuzluktan' : 'pupa seyrinde';
}
export const reefWords = (r) => (r >= 2 ? 'iki camadanlı' : r >= 1 ? 'bir camadanlı' : 'tam yelken');
// the sheets: in when the boom was within 30° of the centreline and the main drawing
const sheetsIn = (e) => (e?.boomDeg ?? 0) <= 30 && (e?.mainFill ?? 1) > 0.5;

// "A 31 kn gust on the beam, full sail, sheets in"
export function knockdownLine(e = {}) {
  const kn = Math.round(Math.max(e.gustKn ?? 0, e.twsKn ?? 0));
  return `${kn} kn sağanak, ${windWords(e.twaDeg)}, ${reefWords(e.reef ?? 0)}, ${sheetsIn(e) ? 'ıskotalar kasılı' : 'ıskotalar boşta'}`;
}
// one tip: reef first; reefed on a reach the answer is to ease, not luff (owner 2026-11-17); else ease in the gusts
export function knockdownTip(e = {}) {
  const a = Math.abs(e.twaDeg ?? 90);
  if (!(e.reef >= 1)) return 'Erken camadan vur ya da sağanaklarda ana yelkeni boşla.';
  if (a >= 60 && a <= 120) return 'Apaz seyrinde sağanak gelince orsa yapma, ıskotaları boşla.';
  return 'Sağanaklarda ana yelkeni boşla ve erken camadan vur.';
}
// the session's line in the log: "14:12 · 17 min · 2.4 nm · top 7.8 kn"
export function logLine(log = {}, hour = null) {
  const parts = [];
  if (Number.isFinite(hour)) { const tm = ((Math.floor(hour * 60 + 1e-6) % 1440) + 1440) % 1440; parts.push(`${String(Math.floor(tm / 60)).padStart(2, '0')}:${String(tm % 60).padStart(2, '0')}`); }
  const min = Math.max(0, Math.round((log.seconds ?? 0) / 60));
  parts.push(min < 1 ? '1 dk altında' : `${min} dk`);
  parts.push(`${((log.metres ?? 0) / NM).toFixed(1)} deniz mili`);
  parts.push(`azami ${((log.topMs ?? 0) / KN).toFixed(1)} kn`);
  return parts.join(' · ');
}

// the glider's calm endings (no log, no kicker: no time, distance or score): the title by the ground alone, the place, one teaching
// line by the grade, and Launch one press away. A beach is the landing field ("Landed"); any other safe ground, a meadow, is a field
// away from it ("Landed out", the soaring term), hard or clean alike. event: { kind: 'sand' | 'meadow' | 'trees' | 'town' | 'rock' | 'water', grade:
// 'clean' | 'runout' | 'hard' | 'settle' | 'water', place }
const GLIDER_TITLES = Object.freeze({ trees: 'Ağaçlara indi', town: 'Yerleşime indi', rock: 'Kayalıklara indi', water: 'Göle indi' });
const GLIDER_TIPS = Object.freeze({ clean: 'Rüzgâra karşı dön, yaklaşık bir metrede palye (yavaşlama) için S tuşunu tut.', runout: 'Biraz daha erken palye yap: kumun hemen üstünde S tuşunu tut.',
  hard: 'Biraz daha hızlı yaklaş, ardından palye yap.', settle: 'Kaldırma kuvveti azalırken bir kumsalı erişim mesafesinde tut.', water: 'Yüksekliğin varken kıyıya doğru dön.' });
// others: the crafts not flown, [[id, word]] (chart/panelPlan.js CRAFTS less the one landed): each a button beside Launch that launches it
export function gliderEndModel({ kind = 'meadow', grade = 'clean', place = null, others = [] } = {}) {
  const title = GLIDER_TITLES[kind] ?? (kind === 'sand' ? 'İniş başarılı' : 'Araziye indi');
  const on = kind === 'sand' ? 'Kumsal üzerinde' : kind === 'water' ? 'Suyun üzerinde' : kind === 'trees' ? 'Ağaçların arasında' : 'Yerde';
  return { cause: 'glider', kicker: null, title, line: place ? `${place} yakınında — ${on.toLowerCase()}.` : `${on}.`, tip: GLIDER_TIPS[grade] ?? GLIDER_TIPS.clean, log: null, again: 'Kalkış',
    others: others.map(([id, word]) => ({ id, word, label: `${word} ile kalkış yap` })) };
}

// the glider's crashes: the word (the full-screen word over the replay, living/gliderCrash.js, and the card's title), one line with the
// numbers from the sim, one pilot's tip; Try again first (5 s back on the same line), then Launch and Menu. event: the landing's end
// (sim/glider/landing.js: { cause: 'trees' | 'water' | 'ground' | 'lee', speedMs, vDown, vNormal, slope, rock, leeH, leeSink })
export const CRASH_WORDS = Object.freeze({ trees: 'Çamlara takıldı', water: 'Suya iniş', ground: 'Sert iniş', lee: 'Sırt arkasında batış' });
const CRASH_TIPS = Object.freeze({ trees: 'Ağaç tepelerinin en az 15 m üstünde kal; yavaşken daha yüksekten geç.', water: 'Su üstünde 4 m altına inme.',
  slope: 'Sırtta her zaman yamaçtan uzağa dön.', ground: 'Yaklaşık bir metrede palye yap: S tuşunu tut.', rock: 'Kayalık yerine kumsala ya da düzlüğe in.', lee: 'Sırtı yüksekten geç ya da rüzgâr üstünde kal.' });
const kmh = (ms) => Math.round((ms ?? 0) * 3.6), m1 = (v) => Math.max(0, v ?? 0).toFixed(0);
export function crashLine(e = {}) {
  switch (e.cause) {
    case 'trees': return `Ağaç tepelerine ${kmh(e.speedMs)} km/sa hızla temas ettin.`;
    case 'water': return `Su yüzeyine ${kmh(e.speedMs)} km/sa hızla temas ettin.`;
    case 'lee': return `Sırtı ${m1(e.leeH)} m yükseklikten geçerken ${(e.leeSink ?? 0).toFixed(1)} m/sn batışa girdin.`;
    default: return e.rock ? `Kayalıklara ${(e.vNormal ?? 0).toFixed(1)} m/sn hızla indin.` : e.slope ? `Yamaca ${(e.vNormal ?? 0).toFixed(1)} m/sn hızla indin.` : `Yere ${(e.vDown ?? 0).toFixed(1)} m/sn düşey hızla indin.`;
  }
}
export function crashTip(e = {}) {
  if (e.cause === 'ground') return e.rock ? CRASH_TIPS.rock : e.slope ? CRASH_TIPS.slope : CRASH_TIPS.ground;
  return CRASH_TIPS[e.cause] ?? CRASH_TIPS.trees;
}
export function crashEndModel(e = {}) {
  const word = CRASH_WORDS[e.cause] ?? CRASH_WORDS.ground;
  return { cause: 'glider', crash: true, kicker: null, title: word, word, line: crashLine(e), tip: crashTip(e), log: null, again: 'Tekrar dene',
    others: [{ id: 'launch', word: 'Kalkış', label: 'Yeniden kalkış yap' }] };
}

export function endCardModel({ cause = 'knockdown', event = {}, log = {}, hour = null, line = null, tip = null } = {}) {
  if (cause === 'glider') return event.grade === 'crash' ? crashEndModel(event) : gliderEndModel(event);
  const k = cause === 'tessie' ? 'tessie' : 'knockdown';
  return {
    cause: k, title: END_TITLES[k], kicker: 'Keşif Günlüğü',
    line: line ?? (k === 'knockdown' ? knockdownLine(event) : 'Güçlü akıntı dalgası tekneyi yatırdı.'),
    tip: tip ?? (k === 'knockdown' ? knockdownTip(event) : 'Gözlem alanına mesafeli geç.'),
    log: logLine(log, hour),
  };
}

const CSS = `
#lk-end{position:fixed;z-index:30;right:max(4vw,calc(env(safe-area-inset-right,0px) + 16px));top:50%;transform:translateY(calc(-50% + var(--lk-rise,6px)));opacity:0;
  width:min(400px,44vw);box-sizing:border-box;padding:18px 20px 16px;color:rgb(var(--lk-cream));font-family:var(--lk-ui);text-align:left;
  background:linear-gradient(180deg,rgb(var(--lk-brand-navy) / .9),rgb(var(--lk-brand-navy) / .8));-webkit-backdrop-filter:var(--lk-glass-blur);backdrop-filter:var(--lk-glass-blur);
  border:var(--lk-line,1px) solid var(--lk-glass-edge);border-radius:var(--lk-glass-r,14px);box-shadow:var(--lk-glass-shadow);
  transition:opacity .6s var(--lk-ease),transform .6s var(--lk-ease);pointer-events:none}
#lk-end[data-on]{opacity:1;transform:translateY(-50%);pointer-events:auto}
#lk-end[hidden]{display:none}
#lk-end .k{font-size:var(--lk-fs-caption);letter-spacing:var(--lk-track-caps,.12em);text-transform:uppercase;color:rgb(var(--lk-cream) / .8)}
#lk-end h2{margin:2px 0 8px;font-family:var(--lk-font);font-weight:500;font-size:var(--lk-fs-title);line-height:1.1;color:rgb(var(--lk-cream))}
#lk-end .ln{font-size:var(--lk-fs-body);line-height:1.35;margin:0 0 8px}
#lk-end .tp{font-size:var(--lk-fs-caption);line-height:1.35;margin:0 0 10px;padding:6px 10px;border-left:2px solid rgb(var(--lk-cream) / .55);background:rgb(var(--lk-cream) / .07)}
#lk-end .lg{font-size:var(--lk-fs-caption);font-variant-numeric:tabular-nums;color:rgb(var(--lk-cream) / .85);padding-top:8px;border-top:1px solid rgb(var(--lk-cream) / .25)}
#lk-end .bt{display:flex;gap:8px;margin-top:14px}
#lk-end .bt button{font:inherit;font-size:var(--lk-fs-caption);min-height:44px;padding:0 12px;flex:1 1 auto;white-space:nowrap;border-radius:var(--lk-radius);cursor:pointer;text-shadow:none;color:rgb(var(--lk-cream));background:transparent;border:1px solid rgb(var(--lk-cream) / .5)}
#lk-end .bt .again{border-color:rgb(var(--lk-cream) / .9);background:rgb(var(--lk-cream) / .1);font-weight:600}
#lk-end .bt button:hover,#lk-end .bt button:focus-visible{background:rgb(var(--lk-cream) / .18);outline:none}
#lk-end[data-cause=glider]{top:auto;bottom:max(4vh,calc(env(safe-area-inset-bottom,0px) + 16px));width:min(360px,42vw);padding:14px 16px 14px;transform:translateY(var(--lk-rise,6px))}
#lk-end[data-cause=glider][data-on]{transform:none}
#lk-end[data-cause=glider] .bt{flex-wrap:wrap;margin-top:10px}
:root[data-screen~=tight] #lk-end{width:min(340px,40vw);right:max(2vw,calc(env(safe-area-inset-right,0px) + 12px));padding:12px 14px 12px;top:calc(50% + 18px)}
:root[data-screen~=tight] #lk-end h2{margin-bottom:4px}
:root[data-screen~=tight] #lk-end .bt{margin-top:10px}
:root[data-screen~=tight] #lk-end[data-cause=glider]{top:auto}
@media (prefers-reduced-motion: reduce){#lk-end{transition:opacity .3s linear;transform:translateY(-50%)}#lk-end[data-cause=glider]{transform:none}}
`;

export function createEndCard({ onAgain = () => {}, onMenu = () => {}, doc = globalThis.document } = {}) {
  if (!doc.getElementById('lk-end-css')) { const s = doc.createElement('style'); s.id = 'lk-end-css'; s.textContent = CSS; doc.head.appendChild(s); }
  const el = doc.createElement('section');
  el.id = 'lk-end'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-labelledby', 'lk-end-t');
  el.innerHTML = '<div class="k"></div><h2 id="lk-end-t"></h2><p class="ln"></p><p class="tp"></p><div class="lg"></div><div class="bt"><button type="button" class="again">Tekrar başlat</button><button type="button" class="menu">Menü</button></div>';
  doc.body.appendChild(el);
  const q = (c) => el.querySelector(c);
  let open = false, model = null, armedAt = 0;
  const now = () => globalThis.performance?.now?.() ?? Date.now();
  const armed = () => now() - armedAt > 600;   // a tap still landing from the helm never starts again by itself
  const act = (btn) => { if (!armed() || !btn) return; if (btn === q('.again')) onAgain(model, null); else if (btn.dataset.other) onAgain(model, btn.dataset.other); else if (btn === q('.menu')) onMenu(model); };
  q('.bt').addEventListener('click', (e) => { const b = e.target.closest?.('button'); if (!b) return; e.stopPropagation(); act(b); });
  const card = {
    el,
    get isOpen() { return open; }, get model() { return model; },
    // a press on the card while the menu card is up: the menu card's outside-press closer (src/ui/cardClose.js) would eat it; the
    // page's earlier window listener (main.js) asks here first: true when the press is the card's (its click acts on a button)
    press(e) { if (!open || !el.contains(e.target)) return false; if (e.type === 'click') act(e.target.closest?.('button')); return true; },
    show(m) {
      model = m; open = true; armedAt = now();
      q('.k').textContent = m.kicker ?? ''; q('.k').hidden = !m.kicker; q('h2').textContent = m.title; q('.ln').textContent = m.line; q('.tp').textContent = m.tip;
      q('.lg').textContent = m.log ?? ''; q('.lg').hidden = !m.log; q('.again').textContent = m.again ?? 'Tekrar başlat';
      for (const b of el.querySelectorAll('.bt [data-other]')) b.remove();
      for (const o of m.others ?? []) { const b = doc.createElement('button'); b.type = 'button'; b.dataset.other = o.id; b.textContent = o.word; b.setAttribute('aria-label', o.label); q('.menu').before(b); }
      el.dataset.cause = m.cause; el.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => { if (open) el.dataset.on = ''; }));
      setTimeout(() => { if (open) try { q('.again').focus({ preventScroll: true }); } catch { /* */ } }, 650);
    },
    hide() { if (!open) return; open = false; delete el.dataset.on; setTimeout(() => { if (!open) el.hidden = true; }, 600); },
    dispose() { el.remove(); },
  };
  return card;
}
