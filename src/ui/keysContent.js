// The keys, said once (owner, 2026-10-30: "too hard to read and remember"). One table feeds the Keys page of the home card (keysPageHtml) and the H list held in play
// (LIST, PRO_LIST in controlsHint.js), so the two always say the same words. A row is: keys (caps) on the left, a plain verb phrase (four words or fewer), a quiet
// sailing term only where it helps (markup {id} / {id|text|plain} of words.js, so it glosses on hover), and, on the page, the mouse or touch way as a small second column.
// Every cap names a real key of the table in src/sail/keys.js (tests/keysContent.test.mjs); drag, wheel, pinch and tap are not keys and name the hand.
export const CODE = { A: 'KeyA', D: 'KeyD', W: 'KeyW', S: 'KeyS', C: 'KeyC', V: 'KeyV', H: 'KeyH', B: 'KeyB', I: 'KeyI', J: 'KeyJ', U: 'KeyU', Y: 'KeyY', N: 'KeyN', L: 'KeyL', O: 'KeyO', M: 'KeyM',
  Space: 'Space', Q: 'KeyQ', E: 'KeyE', Z: 'KeyZ', X: 'KeyX', R: 'KeyR', F: 'KeyF', K: 'KeyK', G: 'KeyG', '⇧Z': 'KeyZ', '⇧X': 'KeyX',
  '+': 'Equal', '−': 'Minus', 0: 'Digit0', 1: 'Digit1', 2: 'Digit2', 3: 'Digit3', 4: 'Digit4', '`': 'Backquote', Esc: 'Escape' };
export const HANDS = ['drag', 'wheel', 'click', 'tap', 'pinch'];

// the five to learn first
export const ESSENTIALS = [
  { k: ['A', 'D'], v: 'dümen / yön' },
  { k: ['W', 'S'], v: 'yelkenleri çek / gevşet' },
  { k: ['C'], v: 'görünüm değiştir' },
  { k: ['Esc'], v: 'menü' },
  { k: ['H'], v: 'bu liste; dokunuş: kokpit' },
];

export const GROUPS = [
  { id: 'sailing', title: 'Yelken', rows: [
    { k: ['A', 'D'], v: 'dümen / yön', g: 'bırakıldığında otopilot tutar; rüzgârı geçerken dönmeye devam eder', a: 'suya tıkla' },
    { k: ['W', 'S'], v: 'yelken içeri / dışarı', g: '{trim}', a: 'yukarı / aşağı sürükle' },
    { k: ['Space'], v: '{tack} veya {gybe}', g: 'dönüşü otomatik tamamlar', a: 'Tramola düğmesi' },
    { k: ['W'], v: 'yelkeni al, sonra dön', g: '{gybe}', a: 'içeri çek, sonra tıkla' },
  ] },
  { id: 'views', title: 'Görünümler', rows: [
    { k: ['C'], v: 'tekne veya {helm|dümen|çark} görünümü', a: 'Tekne | Dümen' },
    { k: ['V'], v: 'kuş bakışı tekne' },
    { k: ['drag'], v: 'etrafına bak', a: 'iki parmakla' },
    { k: ['wheel'], v: 'yakınlaş / uzaklaş', a: 'kıstırarak' },
    { k: ['B'], v: 'dürbünü aç / kapat', a: 'fare ile hedefle' },
    { k: ['H'], v: 'kokpiti indir / kaldır', a: 'dümen işareti' },
  ] },
  { id: 'boat', title: 'Tekne', rows: [
    { k: ['I'], v: 'motor açık / kapalı' },
    { k: ['+', '−'], v: 'ileri, {astern|geri}' },
    { k: ['0'], v: 'boşta' },
    { k: ['J'], v: '{anchor} at / al' },
    { k: ['U'], v: 'bağla: şamandıra veya iskele' },
    { k: ['Y'], v: 'yelkenleri aç / indir' },
    { k: ['`'], v: 'otomatik seyir', g: 'Herhangi bir tuş kontrolü geri alır' },
  ] },
  { id: 'tools', title: 'Araçlar', rows: [
    { k: ['N'], v: 'harita', g: 'dokununca tüm gölü açar, tekrar dokununca kapatır' },
    { k: ['L'], v: 'seyir defteri' },
    { k: ['O'], v: 'hava durumu raporu', g: 'pro panelinde bulunur' },
    { k: ['M'], v: 'sesi aç / kapat' },
  ] },
  { id: 'wind', title: 'Rüzgâr', rows: [
    { k: ['1', '2', '3', '4'], v: 'rüzgâr şiddeti', g: 'hafiften kuvvetliye' },
  ] },
];

export const PRO = { id: 'pro', title: 'İleri Yelken', rows: [
  { k: ['Q', 'E'], v: '{traveller} aşağı / yukarı' },
  { k: ['Z', 'X'], v: '{twist} aç / kapat' },
  { k: ['⇧Z', '⇧X'], v: '{backstay} gevşet / ger' },
  { k: ['R', 'F'], v: '{jib-lead|flok makarası} ileri / geri' },
  { k: ['K'], v: '{reef}' },
  { k: ['G'], v: '{wing-on-wing}' },
] };
const PAD_LINE = 'oyun kolu: yön tuşları ◀ ▶ {traveller} · LB RB {twist} · A/B + ◀ ▶ makara / {backstay}';

const CAP_TR_MAP = { Space: 'Boşluk', drag: 'sürükle', wheel: 'tekerlek', click: 'tıkla', tap: 'dokun', pinch: 'kıstır' };
const cap = (k) => { const t = CAP_TR_MAP[k] ?? k; return `<span class="cap${t.length > 2 ? ' wide' : ''}" data-k="${k}">${t}</span>`; };
const capsHtml = (ks) => `<span class="caps">${ks.map(cap).join('')}</span>`;

export const TOUCH_ROWS = [
  ['Dümen', 'dümeni sürükle veya şeridi kaydır'],
  ['{tack|Tramola}, {gybe|kavança}', 'Tramola veya Kavança düğmesine dokun'],
  ['{trim|Yelken ayarı}', '{winch|vinci} sürükle: aşağı çeker, yukarı gevşetir'],
  ['Görünüm', 'Tekne | Dümen dokun; iki parmakla bak, kıstırarak yakınlaş'],
  ['Harita', 'sağ üstteki haritaya dokun'],
  ['Menü', 'sol üstteki ≡ simgesine dokun'],
];
const touchRows = (rows = TOUCH_ROWS) => rows.map(([a, b]) => `<div class="tr"><span class="kv">${a}</span><span class="ka">${b}</span></div>`).join('');

const COLUMNS = [['sailing', 'views'], ['boat', 'tools']];
const isEssential = (r) => ESSENTIALS.some((e) => e.k.join(' ') === r.k.join(' ') && (r.k.length > 1 || r.k[0] === 'C'));
const filled = (ks) => `<span class="caps ess">${ks.map(cap).join('')}</span>`;
const isTerm = (g) => /^\{[^}]*\}$/.test(g ?? '');
const plain = (g) => String(g).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const rowHtml = (r, seen = new Set()) => {
  const ess = isEssential(r) && !seen.has(r.k.join(' ')) && (seen.add(r.k.join(' ')), true);
  const note = r.g && !isTerm(r.g) ? ` title="${plain(r.g)}"` : '';
  return `<div class="kr2"${note}>${ess ? filled(r.k) : capsHtml(r.k)}<span class="kv">${r.v}${isTerm(r.g) ? `<span class="kq"> · ${r.g}</span>` : ''}</span></div>`;
};
const tab = (k, name, on, extra = '') => `<button class="tab${extra}" type="button" role="tab" id="tab-keys-${k}" aria-controls="tp-keys-${k}" aria-selected="${on}" data-tab="${k}">${name}</button>`;
const panel = (k, body, on) => `<div class="tp" role="tabpanel" id="tp-keys-${k}" aria-labelledby="tab-keys-${k}" data-tp="${k}"${on ? '' : ' hidden'}>${body}</div>`;
const two = (wide, narrow) => `<span class="lw">${wide}</span><span class="ln">${narrow}</span>`;
export function keysPageHtml({ pro = false, touch = false, rows = TOUCH_ROWS, proRows: proList = PRO.rows } = {}) {
  const byId = Object.fromEntries(GROUPS.map((g) => [g.id, g])), seen = new Set();
  const group = (id) => `<section class="ks"><h3 class="kh">${byId[id].title}</h3>${byId[id].rows.map((r) => rowHtml(r, seen)).join('')}</section>`;
  const cols = COLUMNS.map((c) => `<div class="kcol">${c.map(group).join('')}</div>`).join('');
  const wind = byId.wind.rows[0];
  const foot = `<p class="kfoot">${filled(['Esc'])}<span>menü</span>${filled(['H'])}<span>bu liste</span>${capsHtml(wind.k)}<span title="${plain(wind.g ?? '')}">${wind.v}</span></p>`;
  const hands = GROUPS.flatMap((g) => g.rows).filter((r) => r.a).map((r) => `<div class="hr">${capsHtml(r.k)}<span class="kv">${r.v}</span><span class="ka">${r.a}</span></div>`).join('');
  const proRows = proList.map((r) => rowHtml(r)).join('') + `<p class="kpad">${PAD_LINE}</p>`;
  const boat = `<div class="kcols one"><div class="kcol">${COLUMNS[1].map((id) => `<section class="ks"><h3 class="kh">${byId[id].title}</h3>${byId[id].rows.map((r) => rowHtml(r)).join('')}</section>`).join('')}</div></div>`;
  const head = touch ? tab('touch', 'Dokunmatik', true) + tab('keys', two('Tuşlar', 'Yelken'), false) : tab('keys', two('Tuşlar', 'Yelken'), true);
  const hand = touch ? '' : tab('hand', two('Fare / Dokunmatik', 'Dokunmatik'), false);
  const tp = touch ? panel('touch', `<div class="hands">${touchRows(rows)}</div>`, true) : '';
  return `<span class="tabs" role="tablist" aria-label="Tuşlar">${head}${tab('boat', 'Tekne', false, ' phone')}${hand}${tab('pro', two(PRO.title, 'Pro'), false, pro ? ' lit' : '')}</span>`
    + `<div class="kpage">${tp}${panel('keys', `<div class="kcols">${cols}</div>${foot}`, !touch)}${panel('boat', boat, false)}${touch ? '' : panel('hand', `<div class="hands">${hands}</div>`, false)}${panel('pro', `<div class="kpro">${proRows}</div>`, false)}</div>`;
}

// The H list in play (the same words, two items to a line, the group's rows together): rows in the controlsHint.js row shape
const item = (r) => `${capsHtml(r.k)}<span class="label">${r.v}</span>${r.g ? `<span class="label soft">· ${r.g}</span>` : ''}`;
const lines = (rows) => { const out = []; for (let i = 0; i < rows.length; i += 2) out.push(rows.slice(i, i + 2).map(item).join('<span class="dot">·</span>')); return out; };
export const LIST_ROWS = GROUPS.flatMap((g) => lines(g.rows));
export const PRO_ROWS = [...lines(PRO.rows), `<span class="label soft" style="margin-left:0">${PAD_LINE}</span>`];
