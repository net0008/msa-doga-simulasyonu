// v2's keys and on-screen controls in one table: every key the v2 page acts on, read from its handlers, and the controls the Keys
// page's picture points at. The Keys page (Menu › Keys, ui/keysPage.js), the keys panel (ui/keyHelp.js, its rows by id: KEY_PANEL), the
// cockpit's pills (ui/controlTips.js), the first sail's lines (ui/firstHints.js) and the tests read it, so they say the same words. The
// LEAN set: a key stays only where a hand is already on the keyboard mid-manoeuvre. Every key works with PRO on or off: PRO shows the
// PRO recess and its dial, nothing more. The handlers:
// sim/controls.js (A/D ←/→ the helm, W/S ↑/↓ the main's sheet; R/F the jib's own sheet, Shift+R/F the jib lead, Q/E, Z/X, Shift+Z/X the
// trims), ui/keys.js (C, Space, N, P), ui/seamanship.js (I, + −, J, Y, M), ui/captain.js (B), src/ui/home.js (Esc),
// engine/activitySwitch.js (T), cruise/index.js (Cruise's C, [ ], P), ui/keyHelp.js (H, a global of the focus stack).
// Off the keyboard, on the picture only: the round key, NAV, the winches, the switch panel, the throttle, the PRO recess and the
// binoculars (KEY_SCREEN); a phone's flat controls (KEY_FLAT); the double-click target (KEY_MARK). Obvious ways (drag to look, the wheel
// to zoom, the top bar) are not listed.
// A row: k the caps shown, codes the KeyboardEvent codes it stands for ('Shift+KeyZ' for a shifted one; the arrows ride with W A S D),
// v a short verb (plain words; only the trims carry words.js glossary markup), g a quiet line under the row on the Keys page (only what
// a player would not guess). modes: where it acts ('sail' covers Regatta); act: the activity whose own number keys the
// row is (engine/activities.js keys): her number keys belong to Tessie, never to the whole page, and T to the switch alone.
import { KEY_PAN, KEY_ZOOM } from './chart/edgePan.js';
import { PILOT_LABEL as NAV } from './pilotLabel.js';   // the autopilot button's name

const SR = ['sail'], ALL = ['sail', 'cruise'];
const KEY_GROUPS = [
  { id: 'helm', title: 'Dümen', rows: [
    { id: 'steer', k: ['A', 'D'], codes: ['KeyA', 'KeyD', 'ArrowLeft', 'ArrowRight'], v: 'dümen kır', modes: SR },
    { id: 'tack', k: ['Space'], codes: ['Space'], v: 'tramola veya kavança', g: 'tekrar basınca iptal eder', modes: SR },
    { id: 'nav', k: ['N'], codes: ['KeyN'], v: 'otomatik rota aç/kapat', modes: SR },
  ] },
  { id: 'sails', title: 'Yelkenler', rows: [
    { id: 'main', k: ['W', 'S'], codes: ['KeyW', 'KeyS', 'ArrowUp', 'ArrowDown'], v: 'ana yelken içeri, dışarı', modes: SR },
    { id: 'jib', k: ['R', 'F'], codes: ['KeyR', 'KeyF'], v: 'flok içeri, dışarı', g: 'F basılı tutunca balon yelken açılır', modes: SR },
    { id: 'furl', k: ['Y'], codes: ['KeyY'], v: 'yelkenleri aç, topla', modes: SR },
  ] },
  // the trims of the PRO recess: the keys work with PRO off too; the keys panel lists them while PRO is on
  { id: 'pro', title: 'Uzman', rows: [
    { id: 'trav', k: ['Q', 'E'], codes: ['KeyQ', 'KeyE'], v: 'iskota arabası aşağı, yukarı', modes: SR },
    { id: 'twist', k: ['Z', 'X'], codes: ['KeyZ', 'KeyX'], v: 'yelken burkma açık, kapalı', modes: SR },
    { id: 'backstay', k: ['⇧Z', '⇧X'], codes: ['Shift+KeyZ', 'Shift+KeyX'], v: 'kısaltaç gevşet, sık', modes: SR },
    { id: 'lead', k: ['⇧R', '⇧F'], codes: ['Shift+KeyR', 'Shift+KeyF'], v: 'flok kılavuzu ileri, geri', modes: SR },
  ] },
  { id: 'engine', title: 'Motor ve Bağlanma', rows: [
    { id: 'engine', k: ['I'], codes: ['KeyI'], v: 'motoru aç, kapat', modes: SR },
    { id: 'throttle', k: ['+', '−'], codes: ['Equal', 'Minus', 'NumpadAdd', 'NumpadSubtract'], v: 'ileri, geri gaz', modes: SR },
    { id: 'anchor', k: ['J'], codes: ['KeyJ'], v: 'demir at, al', modes: SR },
    { id: 'moor', k: ['M'], codes: ['KeyM'], v: 'bağlan, çöz', g: 'mürettebat yanaşmaya yardım eder', modes: SR },
  ] },
  { id: 'view', title: 'Kamera', rows: [
    { id: 'view', k: ['C'], codes: ['KeyC'], v: 'sonraki kamera', modes: ALL },
    { id: 'photo', k: ['P'], codes: ['KeyP'], v: 'fotoğraf çek', modes: ALL, feature: 'photo' },
    { id: 'bino', k: ['B'], codes: ['KeyB'], v: 'dürbün', modes: ALL },
  ] },
  // Cruise (the autopilot sails): its own two keys; the header's line says how to take the helm back
  { id: 'cruise', title: 'Otomatik Gezi', note: 'herhangi bir tekne tuşu dümeni geri alır', rows: [
    { id: 'c-play', k: ['['], codes: ['BracketLeft'], v: 'müziği duraklat, oynat', modes: ['cruise'] },
    { id: 'c-next', k: [']'], codes: ['BracketRight'], v: 'sonraki parça', modes: ['cruise'] },
  ] },
];
// the two columns of the Sail tab
const KEY_COLUMNS = Object.freeze([['helm', 'sails', 'pro'], ['engine', 'view', 'cruise']]);
// the foot of both key tabs: the menu, then the activity switch where more than one activity is offered
const KEY_FOOT = [
  { id: 'menu', k: ['Esc'], codes: ['Escape'], v: 'menü ve harita', modes: ALL },
  { id: 'help', k: ['H'], codes: ['KeyH'], v: 'tuş paneli', modes: ALL },
];
// the activity switch (engine/activitySwitch.js): T, everywhere in play, and nothing else ever binds it
export const KEY_SWITCH = { id: 'switch', k: ['T'], codes: ['KeyT'], v: 'etkinlik değiştir', modes: ['sail', 'cruise', 'tessie', 'glider'] };
// the map's own keys (ui/chart/edgePan.js KEY_PAN and KEY_ZOOM, the map layer's) and the book's (ui/book.js BOOK_KEYS): the foot's quiet line
export const BOOK_KEYS = Object.freeze({ KeyA: 'ArrowLeft', KeyD: 'ArrowRight', KeyW: 'ArrowUp', KeyS: 'ArrowDown' });   // W A S D are the book's arrows
const KEY_MAP = { id: 'map', title: 'Haritada', rows: [
  { id: 'map-move', k: ['W', 'A', 'S', 'D'], codes: Object.keys(KEY_PAN), v: 'kaydır', modes: ['map'] },
  { id: 'map-zoom', k: ['+', '−'], codes: Object.keys(KEY_ZOOM), v: 'yakınlaş', modes: ['map'] },
] };
const bookCodes = (dir) => Object.entries(BOOK_KEYS).filter(([, a]) => dir.test(a)).flatMap(([k, a]) => [k, a]);
const KEY_BOOK = { id: 'book', title: 'Günlükte', rows: [
  { id: 'book-page', k: ['A', 'D'], codes: bookCodes(/Left|Right/), v: 'sayfa çevir', modes: ['book'] },
  { id: 'book-tab', k: ['W', 'S'], codes: bookCodes(/Up|Down/), v: 'sekme değiştir', modes: ['book'] },
] };
// Play as Tessie (living/tessiePlayer.js TESSIE_KEYS): her own tab, only where feature('playTessie') is on; the boat's keys do
// nothing while you are her. T is the activity switch's, not hers. book: the line under her keys (her Book's tabs, ui/tessieLog.js)
export const KEY_TESSIE = { id: 'tessie', title: 'Dalgıç', book: 'Göstergeler Dalgıç Günlüğü’nü açar: keşifler, tekneler ve beceriler.', rows: [
  { id: 't-swim', k: ['W', 'A', 'S', 'D'], codes: ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'], v: 'yüz', g: 'W kameradan uzağa gider', modes: ['tessie'] },
  { id: 't-dash', k: ['1', '⇧'], codes: ['Digit1', 'ShiftLeft', 'ShiftRight'], v: 'hızlan', modes: ['tessie'], act: 'tessie' },
  { id: 't-bite', k: ['Space'], codes: ['Space'], v: 'incele', g: 'veya suya sol tıklayın', modes: ['tessie'] },
  { id: 't-updown', k: ['E', 'Q'], codes: ['KeyE', 'KeyQ'], v: 'yukarı, aşağı', modes: ['tessie'] },
  { id: 't-view', k: ['C'], codes: ['KeyC'], v: 'birinci veya üçüncü şahıs', modes: ['tessie'] },
] };
// The glider (living/gliderPlayer.js GLIDER_KEYS; its key ramp sim/gliderInput.js): its own tab, only where feature('playGlider') is on.
// The boat's keys do nothing while you fly; T is the switch's. W and S point the nose (sim/glider/glide.js), Space is the craft's own
// way down (glide.js DESCENT). The quiet lines are the things a player would not guess: the wing levels when let go, S flares near the
// ground, W with a full bank is the spiral, R tries again after a crash. touch: a
// finger's way (a tablet: the flying finger, feature gliderTouch); pad: a gamepad's
export const KEY_GLIDER = { id: 'glider', title: 'Yamaç Paraşütü',
  touch: 'Sağ yarıdaki parmak yön verir: yanlara yatırma, yukarı dalış, aşağı tırmanış ve yere yakın süzülme. Sol tarafta sürüklemek kamerayı çevirir.',
  pad: 'Sol çubuk uçuşu yönetir, sol tetik fren yapar, sağ çubuk kamerayı çevirir, Y kamera değiştirir, A yeniden başlatır.', rows: [
  { id: 'g-bank', k: ['A', 'D'], codes: ['KeyA', 'KeyD', 'ArrowLeft', 'ArrowRight'], v: 'yatış', g: 'bırakınca kanat düzlenir', modes: ['glider'] },
  { id: 'g-pitch', k: ['W', 'S'], codes: ['KeyW', 'KeyS', 'ArrowUp', 'ArrowDown'], v: 'dalış, tırmanış', g: 'dalış hız kazandırır, tırmanış yavaşlatır', modes: ['glider'] },
  { id: 'g-brake', k: ['Space'], codes: ['Space'], v: 'alçalma / fren', g: 'planörde hava freni, paraşütte kulak kapama', modes: ['glider'] },
  { id: 'g-view', k: ['C'], codes: ['KeyC'], v: 'sonraki kamera', modes: ['glider'] },
  { id: 'g-again', k: ['R'], codes: ['KeyR'], v: 'tekrar dene', g: 'inişten veya kazadan sonra 5 sn geri alır', modes: ['glider'] },
] };

// The keys panel (ui/keyHelp.js): per context, the rows it shows, each the Keys page's row by id (its caps and codes) with the panel's
// short word. gap: the group gap before it; lit: the moment that lights its cap ('shore' the shore near);
// pro: true listed only while PRO is on (the key works either way), false only while it is off; craft: listed only while that glider
// craft is flown (the Space row names each craft's own way down); feature: shown only where that feature is on; 'mark': the double-click
// (KEY_MARK), the one mouse row; tip: a line of help with no key (the glider's: how to read its flight dial, ui/aircraftDial.js).
// HELP.maxRows at most (keyHelp.js throws past it). The contexts: the boat (Sail, a race too), the passenger (Cruise), Tessie, the
// glider, the menu's map, the binoculars, and any other card. No row says Esc closes: every card closes on Esc, so a card with no keys of
// its own has no rows and the panel steps out of its way (a book and Setup open over the live lake).
// The boat's panel: STEER first; no BINOCULARS row (B works, on the Keys page), so the rows fit.
export const KEY_PANEL = Object.freeze({
  boat: [{ ref: 'steer', word: 'dümen' }, { ref: 'main', word: 'ana yelken' }, { ref: 'jib', word: 'flok' }, { ref: 'furl', word: 'yelken aç' }, { ref: 'tack', word: 'tramola' }, { ref: 'view', word: 'kamera' },
    { ref: 'throttle', word: 'gaz', gap: true }, { ref: 'nav', word: 'rota' }, { ref: 'anchor', word: 'demir at', lit: 'shore' },
    { ref: 'moor', word: 'bağlan', lit: 'shore' }, { ref: 'mark', word: 'hedef' },
    { ref: 'trav', word: 'iskota arabası', gap: true, pro: true }, { ref: 'twist', word: 'yelken burkma', pro: true }, { ref: 'backstay', word: 'kısaltaç', pro: true }, { ref: 'lead', word: 'flok kılavuzu', pro: true }],
  passenger: [{ ref: 'steer', word: 'dümen' }, { ref: 'view', word: 'kamera' }, { ref: 'mark', word: 'hedef' }, { ref: 'photo', word: 'fotoğraf', feature: 'photo' },
    { ref: 'c-play', word: 'müzik' }, { ref: 'c-next', word: 'sonraki' }, { ref: 'bino', word: 'dürbün', gap: true }],
  tessie: [{ ref: 't-swim', word: 'yüz' }, { ref: 't-dash', word: 'hızlan' }, { ref: 't-bite', word: 'incele' }, { ref: 't-updown', word: 'yukarı, aşağı' }, { ref: 't-view', word: 'kamera' },
    { ref: 'switch', word: 'tekneye dön', gap: true }],
  glider: [{ ref: 'g-bank', word: 'yatış' }, { ref: 'g-pitch', word: 'dalış, tırmanış' },
    { ref: 'g-brake', word: 'hava freni', craft: 'sailplane' }, { ref: 'g-brake', word: 'fren', craft: 'hang' }, { ref: 'g-brake', word: 'kulak kapama', craft: 'para' },
    { ref: 'g-view', word: 'kamera' }, { ref: 'g-again', word: 'tekrar dene' }, { ref: 'switch', word: 'tekneye dön', gap: true },
    { tip: 'Sarı gösterge: termal yükselme akımındasınız. Daire çizin.', gap: true }, { tip: 'Hız ibresini sabit yay üzerinde tutun.' },
    { tip: 'Rüzgâra karşı, plaja veya düzlüğe inin.' }],
  map: [{ ref: 'map-move', word: 'hareket' }, { ref: 'map-zoom', word: 'yakınlaş' }],
  bino: [{ ref: 'bino', word: 'indir' }],
  dialog: [],
});

export const KEY_SCREEN = Object.freeze([
  { n: 1, id: 'assist', side: 'l', tip: ['assist'], name: 'Yuvarlak düğme', key: 'tack',
    mouse: 'Yapacağı manevrayı gösterir (Tramola, Kavança). Tıklayın.', tap: 'Yapacağı manevrayı gösterir. Dokunun.' },
  { n: 2, id: 'pilot', side: 'r', tip: ['nav'], name: 'Rota', key: 'nav', mouse: 'Rotayı korur veya hedefe gider.' },
  { n: 3, id: 'winch', side: 'r', at: 0.72, sel: '.lk-helm .pad.winch[data-w=main]', name: 'Vinçler', key: 'main', also: ['jib'],
    mouse: 'Ana Yelken ve Flok. Çekmek için aşağı sürükleyin.' },
  { n: 4, id: 'switches', side: 't', at: 0.2, tip: ['sails', 'moorSwitch', 'anchor', 'reef'], name: 'Anahtarlar', key: 'furl', also: ['moor', 'anchor'],
    mouse: 'Yelken, Bağlanma, Demir anahtarları ve Camadan.' },
  { n: 5, id: 'lever', side: 'l', tip: ['throttle'], name: 'Gaz Kolu', key: 'throttle', mouse: 'İtin veya çekin.' },
  { n: 6, id: 'pro', side: 't', at: 0.12, tip: ['pro'], name: 'Uzman', key: null,
    mouse: 'İnce ayarları gösterir. Kapalıyken de tuşları çalışır.', tap: 'İnce ayarları gösterir.' },
  { n: 7, id: 'binos', side: 't', tip: ['binoculars'], name: 'Dürbün', key: 'bino', mouse: 'Açmak ve kapatmak için basın.', keysOnly: true },
]);
export const KEY_FLAT = Object.freeze([
  { n: 1, id: 'flat-tack', side: 'r', tip: ['tack'], name: 'Yuvarlak düğme', touch: 'Tramola / Kavança. Dokunun.' },
  { n: 2, id: 'flat-auto', side: 'l', tip: ['auto'], name: 'Rota', touch: 'Rotayı korur veya hedefe gider.' },
  { n: 3, id: 'flat-steer', side: 'r', tip: ['steer'], name: 'Dümen halkası', touch: 'Köşe etrafında sürükleyin.' },
  { n: 4, id: 'flat-sheet', side: 'l', tip: ['sheet'], name: 'Iskota halkası', touch: 'Çekmek için aşağı sürükleyin.' },
  { n: 5, id: 'flat-more', side: 'l', tip: ['more'], name: 'Diğer', touch: 'Yelken, motor, demir, uzman.' },
]);
export const KEY_MARK = Object.freeze({ id: 'mark', k: ['2×'], codes: [], gesture: 'dblclick', mouse: 'Suya veya haritaya çift tıklayın: hedef belirler.',
  touch: 'Suya veya haritaya çift dokunun: hedef belirler.' });
// the filled caps: the first keys a new sailor learns
export const ESSENTIAL_IDS = Object.freeze(['steer', 'main', 'tack', 'menu']);

// the Keys page's table for this device: Tessie's and the glider's tabs only where each is playable (src/core/features.js playTessie,
// playGlider), and the activity switch where either is
export const keyTable = ({ tessie = false, glider = false } = {}) => ({ groups: KEY_GROUPS, columns: KEY_COLUMNS, foot: tessie || glider ? [...KEY_FOOT, KEY_SWITCH] : KEY_FOOT,
  quiet: [KEY_MAP, KEY_BOOK], tessie: tessie ? KEY_TESSIE : null, glider: glider ? KEY_GLIDER : null });
// every key the boat's page binds, as listed (the keys-help test holds it to the handlers)
export const KEY_ROWS = [...KEY_GROUPS.flatMap((g) => g.rows), ...KEY_FOOT];
// every row any table can show, the double-click target too (the reserved-key test reads it)
export const ALL_KEY_ROWS = [...KEY_ROWS, KEY_SWITCH, ...KEY_TESSIE.rows, ...KEY_GLIDER.rows, ...KEY_MAP.rows, ...KEY_BOOK.rows, KEY_MARK];
// the top bar's "(K)" in a mode (src/ui/viewSwitch.js keyCap): a cap a row binds there, else '' (no label names a key nothing acts on)
export function barCap(mode) {
  const caps = new Set(KEY_ROWS.filter((r) => r.modes.includes(mode)).flatMap((r) => r.k));
  return (k) => (caps.has(k) ? k : '');
}
// one lookup over every key row and every picture callout; an unknown id throws (a stale reader)
const BY_ID = new Map();
for (const r of [...ALL_KEY_ROWS, ...KEY_SCREEN, ...KEY_FLAT]) { if (BY_ID.has(r.id)) throw new Error(`keyMap: '${r.id}' twice`); BY_ID.set(r.id, r); }
export function rowById(id) {
  const r = BY_ID.get(id);
  if (!r) throw new Error(`keyMap: no row '${id}'`);
  return r;
}
