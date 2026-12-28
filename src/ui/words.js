// Sailor's words ('s words): the right sailing terms, never a wall. One table
// holds every term the game says; the hints, the H list, the logbook's words page and the hover gloss all read it.
//
//   Plain first, the term beside it, fading with skill: a newcomer reads "pull the sails in · trim"; once the skill
//   model rates trim as learned the line reads "trim the sheets"; the pro reads the sailor's line. The level of a
//   term is a pure function of the skill model (and the menu setting), so the same save always reads the same.
//
//   const words = createWords({ storage: localStorage, skills });   // skills: createSkills() or null
//   words.expand('§pull§')            // a phrase, at the player's level → html (the hint's label)
//   words.expand('the {helm|helm|the wheel}')   // inline: {id|sailor text|plain text}
//   words.level('trim')               // 'plain' | 'sailor'
//   words.meet('winch')               // the player met it (a hint, a hover, an act): the logbook lists it
//   words.gloss('winch')              // { term: 'Winch', gloss: 'winds the rope in', why, skills }
//   words.met() / words.total         // the logbook's page: the met terms in table order; "n of N met"
//   words.mode = 'both' | 'sailor'    // the menu: "plain + sailor's" (default) or "sailor's only"
//
// A string with markup:  §key§ is a phrase in PHRASES;  {id} or {id|text} or {id|text|plain} is a term inline. A term
// outside the markup cannot be hovered, so tests/words.test.mjs fails any bare term in a hint, the H list or a note.
// Pure JS, no DOM: the glossary element is src/ui/gloss.js.

// id, term (as said), gloss (≤ 8 words, plain), why (one line), skills (the mastery model's ids; [] = met-count only).
// The skills decide the fade: a term fades to the sailor's form when every one of its skills is learned.
export const TERMS = [
  { id: 'tack', term: 'tramola', gloss: 'pruvanın rüzgâr hattından döndürülmesi', why: 'Rüzgâra karşı zikzak çizerek ilerlerken tramola ile yön değiştirilir.', skills: ['tacking'] },
  { id: 'gybe', term: 'kavança', gloss: 'pupunun rüzgâr hattından döndürülmesi', why: 'Rüzgâr arkanızdayken bumba sert savrulabilir; önce ıskotayı içeri al.', skills: ['gybing'] },
  { id: 'trim', term: 'yelken ayarı (trim)', gloss: 'yelkenleri rüzgâra göre ayarlamak', why: 'İyi bir yelken ayarı hızının büyük bölümünü belirler.', skills: ['trim'] },
  { id: 'ease', term: 'gevşetme', gloss: 'yelken halatını dışarı salmak', why: 'Gevşetmek rüzgârı boşaltır; tekneyi yavaşlatıp doğrultur.', skills: ['trim'] },
  { id: 'sheet', term: 'ıskota', gloss: 'yelken açısını ayarlayan halat', why: 'Güç için içeri çek, rüzgârı boşaltmak için gevşet.', skills: ['trim'] },
  { id: 'mainsheet', term: 'ana yelken ıskotası', gloss: 'ana yelkeni ayarlayan halat', why: 'Büyük yelkenin halatıdır; sağanakta yükü bu taşır.', skills: ['trim'] },
  { id: 'jib', term: 'flok', gloss: 'öndeki küçük yelken', why: 'Ana yelken üzerinden hava akışını düzenler ve dönüşe yardımcı olur.', skills: ['trim'] },
  { id: 'halyard', term: 'mandar', gloss: 'yelkeni direğe çeken halat', why: 'Yukarı açar, aşağı indirir; gevşek bırakılırsa direğe çarpar.', skills: [] },
  { id: 'winch', term: 'vinç', gloss: 'halatı sarmaya yarayan tambur', why: 'Yük altındaki ıskotayı kolayca çekmeni sağlar.', skills: ['trim'] },
  { id: 'let-fly', term: 'boşa bırakma', gloss: 'halatı vinçten serbest bırakmak', why: 'Yelken rüzgârı boşaltır; hızlı yavaşlamanın yoludur.', skills: ['trim'] },
  { id: 'helm', term: 'dümen', gloss: 'tekneyi yönlendiren çark', why: 'Küçük hareketlerle yön ver; tam kırık dümen tekneyi frenler.', skills: ['steering'] },
  { id: 'bear-away', term: 'rüzgâr altına dönme', gloss: 'pruvanın rüzgârdan uzaklaştırılması', why: 'Yelkenleri tekrar doldurur ve tekneyi hızlandırır.', skills: ['nogo'] },
  { id: 'head-up', term: 'rüzgâra dönme', gloss: 'pruvanın rüzgâra yaklaştırılması', why: 'Yelken kenarı hafifçe çırpınmaya başlayana kadar yaklaş.', skills: ['nogo'] },
  { id: 'close-hauled', term: 'orsa', gloss: 'rüzgâra en dar açıyla seyir', why: 'Rüzgâra karşı ilerlemenin yoludur; daha darında yelken çırpınır.', skills: ['nogo'] },
  { id: 'reach', term: 'apaz', gloss: 'rüzgârı yandan alarak seyir', why: 'En hızlı ve en dengeli seyir açısıdır.', skills: ['trim'] },
  { id: 'run', term: 'pupa', gloss: 'rüzgârı arkadan alarak seyir', why: 'Yön tutması kolaydır ama ani dönüş kavançaya yol açabilir.', skills: ['gybing'] },
  { id: 'in-irons', term: 'ölü açı', gloss: 'pruvanın rüzgâra dönük kilitlenmesi', why: 'Yelkenler çırpınır ve itki oluşmaz; rüzgâr altına dönerek çık.', skills: ['nogo'] },
  { id: 'luff', term: 'çırpınma (pırpır)', gloss: 'yelken ön kenarının titreşmesi', why: 'Çırpınan kenar ıskotayı çekmen veya rüzgâr altına dönmen gerektiğini söyler.', skills: ['trim'] },
  { id: 'telltales', term: 'gösterge iplikleri', gloss: 'hava akışını gösteren küçük iplikler', why: 'Her iki taraf da yatay akıyorsa yelken ayarı doğrudur.', skills: ['trim'] },
  { id: 'heel', term: 'yatma', gloss: 'teknenin rüzgârla yana eğilmesi', why: 'Azı normaldir; fazlasında yelken gevşet veya küçült (camadan).', skills: ['heavy'] },
  { id: 'header', term: 'karşılayan rüzgâr dönüşü', gloss: 'rüzgârın pruvaya doğru dönmesi', why: 'Rotanı zorlaştırır; tramola atmak için iyi bir andır.', skills: ['shifts'] },
  { id: 'lift', term: 'kaldıran rüzgâr dönüşü', gloss: 'rüzgârın daha dik açı veren yöne dönmesi', why: 'Aynı kolda kalarak rüzgârüstüne avantaj kazanabilirsin.', skills: ['shifts'] },
  { id: 'traveller', term: 'araba rayı (traveller)', gloss: 'ana ıskota bağlantısını yana kaydırır', why: 'Yelken bükülmesini bozmadan sağanakta yükü azaltır.', skills: ['trim'] },
  { id: 'backstay', term: 'pupa istralyası', gloss: 'direk tepesinden kıça inen tel', why: 'Gerildiğinde ana yelkeni düzleştirip gücü azaltır.', skills: ['trim'] },
  { id: 'twist', term: 'bükülme (twist)', gloss: 'yelken üst kısmının rüzgârı boşaltması', why: 'Fazla bükülme yükü hafifletir, azı güç üretir.', skills: ['trim'] },
  { id: 'leech', term: 'güngörmez (arka kenar)', gloss: 'yelkenin arka kenarı', why: 'Aşırı çekildiğinde veya fazla büküldüğünde titrer.', skills: ['trim'] },
  { id: 'gennaker', term: 'gennaker', gloss: 'pruvadan açılan büyük pupa yelkeni', why: 'Rüzgâr yanın gerisinden gelirken tekneyi hızla sörfe çıkarır.', skills: ['trim'] },
  { id: 'jib-lead', term: 'flok ıskota makarası', gloss: 'flok ıskotasının döndüğü nokta', why: 'İleri almak arka kenarı sıkar, geri almak açar.', skills: ['trim'] },
  { id: 'reef', term: 'yelken küçültme (camadan)', gloss: 'yelken alanını küçültmek', why: 'Sert havada rüzgâr seni zorlamadan yelkeni küçült.', skills: ['heavy'] },
  { id: 'leeward', term: 'rüzgâr altı', gloss: 'rüzgârın tersindeki alçak taraf', why: 'Tekne bu tarafa doğru yatar.', skills: ['trim'] },
  { id: 'windward', term: 'rüzgâr üstü', gloss: 'rüzgârın geldiği yüksek taraf', why: 'Rüzgâr önce bu tarafa çarpar.', skills: ['trim'] },
  { id: 'port', term: 'iskele', gloss: 'pruvaya bakarken sol taraf', why: 'Gece kırmızı fenerle gösterilir.', skills: ['steering'] },
  { id: 'starboard', term: 'sancak', gloss: 'pruvaya bakarken sağ taraf', why: 'Gece yeşil fenerle gösterilir.', skills: ['steering'] },
  { id: 'apparent-wind', term: 'görünen rüzgâr', gloss: 'hareketli teknede hissedilen rüzgâr', why: 'Yelkenler gerçek rüzgâra değil, görünen rüzgâra ayarlanır.', skills: ['trim'] },
  { id: 'groove', term: 'denge bandı', gloss: 'teknenin en hızlı aktığı ayar noktası', why: 'Bu noktada tutulduğunda hız kendiliğinden artar.', skills: ['groove'] },
  { id: 'anchor', term: 'demir', gloss: 'tekneyi göl tabanına sabitler', why: 'Korunaklı ve tutucu tabanlı yerde demir at.', skills: [] },
  { id: 'rode', term: 'demir zinciri / halatı', gloss: 'demire bağlı halat veya zincir', why: 'Derinliğin yaklaşık beş katı salındığında iyi tutar.', skills: [] },
  { id: 'gust', term: 'sağanak', gloss: 'ani güçlenen rüzgâr dalgası', why: 'Koyu su yüzeyi yaklaşan sağanağı önceden gösterir.', skills: ['gusts'] },
  { id: 'knot', term: 'knot', gloss: 'saatte bir deniz mili hız birimi', why: 'Denizcilikte hız birimidir; yaklaşık 1,85 km/sa.', skills: [] },
  { id: 'wing-on-wing', term: 'kelebek seyri', gloss: 'yelkenlerin iki yana açık pupa seyri', why: 'Arkadan rüzgârda dengelidir; kavançaya dikkat et.', skills: ['gybing'] },
  { id: 'astern', term: 'tornistan (geri)', gloss: 'teknenin geriye doğru gitmesi', why: 'Geride dümen etkisi azdır; manevra alanı bırak.', skills: [] },
  { id: 'keel', term: 'omurga (salma)', gloss: 'yana kaymayı önleyen alt kanat', why: 'Omurga altı derinliği, tekneyle taban arasındaki sudur.', skills: [] },
  { id: 'vmg', term: 'hedefe net hız (VMG)', gloss: 'şamandıraya doğru kazanılan net hız', why: 'Çok hızlı gitmek her zaman hedefe erken varmak değildir.', skills: ['trim'] },
];
export const BY_ID = Object.fromEntries(TERMS.map((t) => [t.id, t]));
export const TOTAL = TERMS.length;

// Sailing words that must be a term (tests/words.test.mjs). Ordinary English (ease, run, port in "support") is spelled
// by word boundary and left out when it reads as plain English; those stay terms only where markup says so.
export const WATCH = [
  ['tack', /\btack(s|ing|ed)?\b/i], ['gybe', /\bgyb(e|es|ing|ed)\b/i], ['trim', /\btrim(s|med|ming)?\b/i], ['sheet', /\bsheets?\b/i],
  ['mainsheet', /\bmainsheet\b/i], ['jib', /\bjib\b/i], ['let-fly', /\blet fly\b/i], ['halyard', /\bhalyards?\b/i], ['winch', /\bwinch(es)?\b/i],
  ['helm', /\b(helm|tiller)\b/i], ['bear-away', /\bbear(ing)? away\b/i], ['head-up', /\bhead(ing)? up\b/i], ['close-hauled', /\bclose-hauled\b/i],
  ['in-irons', /\bin irons\b/i], ['luff', /\bluff(s|ing)?\b/i], ['telltales', /\btelltales?\b/i], ['heel', /\bheel(s|ing)?\b/i],
  ['header', /\bheaders?\b/i], ['traveller', /\btraveller\b/i], ['backstay', /\bbackstay\b/i], ['twist', /\btwist\b/i], ['leech', /\bleech\b/i],
  ['jib-lead', /\bjib lead\b/i], ['reef', /\breef(s|ed|ing)?\b/i], ['leeward', /\bleeward\b/i], ['windward', /\bwindward\b/i],
  ['starboard', /\bstarboard\b/i], ['apparent-wind', /\bapparent wind\b/i], ['groove', /\bgroove\b/i], ['rode', /\brode\b/i],
  ['gust', /\bgust(s|ing|y)?\b/i], ['knot', /\bknots?\b|\bkn\b/i], ['wing-on-wing', /\bwing-on-wing\b/i], ['astern', /\bastern\b/i],
  ['keel', /\bkeel\b/i], ['vmg', /\bVMG\b/], ['lift', /\blift ▲|\blifts?\b/], ['anchor', /\banchor(ed|ing)?\b/i],
];
// ids a text uses (outside any markup: the caller strips it first)
export const termsIn = (text) => WATCH.filter(([, re]) => re.test(text)).map(([id]) => id);

// ---- phrases: the hint labels. skill: the mastery skill whose level fades it; plain + term for a newcomer ('both'),
// sailor for the learned and the pro (and the "sailor's only" setting). mouse*: the same line phrased for the mouse.
// flat*: a touch line on v2's phone flat controls (v2/ui/flat.js: the steer ring, the sheet ring with In at its top, Tack in the corner).
export const PHRASES = {
  pull:   { skill: 'trim', plain: 'yelken halatını (ıskota) içeri çek', term: 'trim', sailor: '{sheet|ıskotaları} {trim|ayarla}',
            touch: '{winch|vinci} aşağı sürükle', touchSailor: '{trim|ayar} için {winch|vinci} aşağı sürükle',
            flat: 'halat halkasını yukarı sürükle', flatSailor: '{trim|ayar} için halat halkasını yukarı sürükle' },
  ease:   { skill: 'trim', plain: 'yelken halatını (ıskota) gevşet', term: 'ease', sailor: '{sheet|ıskotaları} {ease|gevşet}',
            touch: '{winch|vinci} yukarı sürükle', touchSailor: '{ease|gevşetmek} için {winch|vinci} yukarı sürükle',
            flat: 'halat halkasını aşağı sürükle', flatSailor: '{ease|gevşetmek} için halat halkasını aşağı sürükle' },
  irons:  { skill: 'nogo', plain: 'rüzgâr altına doğru dön', term: 'bear-away', sailor: '{in-irons|ölü açıdasın}, {bear-away|rüzgâr altına dön}',
            mouse: 'rüzgârdan uzağa doğru suya', mouseSailor: '{bear-away|rüzgâr altına dönmek} için suya',
            touch: 'dümeni rüzgârdan uzağa çevir', touchSailor: '{bear-away|rüzgâr altına dönmek} için dümeni çevir',
            flat: 'Kurtar düğmesine dokun', flatSailor: 'Kurtar düğmesine dokun' },
  steer:  { skill: 'steering', plain: 'yön ver', term: 'helm', sailor: '{helm|dümeni} al',
            mouse: 'yön vermek istediğin suya', mouseSailor: '{helm|dümeni} çevirmek için suya',
            touch: 'dümeni sürükle', touchSailor: 'rota için dümeni sürükle',
            flat: 'dümen halkasını sürükle', flatSailor: 'rota için dümen halkasını sürükle' },
  tack:   { skill: 'tacking', plain: 'rüzgâr hattından (tramola) daha hızlı dön', term: 'tack', sailor: 'rüzgâr hattından daha hızlı {tack|tramola at}',
            mouse: 'rüzgârın ötesindeki suya', mouseSailor: '{tack|tramola atmak} için rüzgârın ötesindeki suya',
            touch: '{tack|Tramola} düğmesine dokun veya dümeni karşıya çevir', touchSailor: '{tack|Tramola} düğmesine dokun',
            flat: 'köşedeki {tack|Tramola} düğmesine dokun', flatSailor: '{tack|Tramola} düğmesine dokun' },
  gybe:   { skill: 'gybing', plain: 'önce halatı çek, sonra rüzgâr altına yavaşça dön', term: 'gybe', sailor: 'önce {sheet|ıskotayı} çek, sonra yavaşça {gybe|kavança at}',
            mouse: 'önce halatı içeri çek, sonra rüzgâr altına yavaşça tıkla', mouseSailor: 'önce halatı içeri çek, sonra yavaşça {gybe|kavança} için tıkla',
            touch: '{winch|vinci} aşağı sürükle, sonra {gybe|Kavança} düğmesine dokun', touchSailor: '{winch|vinci} aşağı sürükle, sonra {gybe|Kavança} düğmesine dokun',
            flat: 'halat halkasını yukarı sürükle, sonra {gybe|Kavança} düğmesine dokun', flatSailor: 'halat halkasını yukarı sürükle, sonra {gybe|Kavança} düğmesine dokun' },
  heavy:  { skill: 'heavy', plain: 'sert sağanakta yelken halatını (ıskota) gevşet', term: 'gust', sailor: '{gust|sağanakta} {ease|gevşet}',
            mouse: 'sert sağanakta yelken halatını (ıskota) gevşet', mouseSailor: '{gust|sağanakta} {ease|gevşetmek} için yelken halatını dışarı al',
            touch: 'sert sağanakta {winch|vinci} yukarı sürükle', touchSailor: '{gust|sağanakta} {ease|gevşetmek} için {winch|vinci} yukarı sürükle',
            flat: 'sert sağanakta halat halkasını aşağı sürükle', flatSailor: '{gust|sağanakta} {ease|gevşetmek} için halat halkasını aşağı sürükle' },
  gusts:  { skill: 'gusts', plain: 'koyu su yüzeyi = kuvvetli rüzgâr', term: 'gust', sailor: 'koyu su {gust|sağanak} demektir',
            mouse: 'koyu su yüzeyi = kuvvetli rüzgâr', mouseSailor: 'koyu su {gust|sağanak} demektir' },
  groove: { skill: 'groove', plain: 'tekne dengelenene kadar yelkenleri ayarla', term: 'groove', sailor: '{groove|denge bandına} göre {trim|ayarla}',
            mouse: 'tekne dengelenene kadar yelken halatını (ıskota) ayarla', mouseSailor: '{groove|denge bandını} bulana kadar yelken halatını ayarla',
            touch: 'tekne dengelenene kadar {winch|vinçlere} dokun', touchSailor: '{groove|denge bandını} bulana kadar {winch|vinçlere} dokun',
            flat: 'tekne dengelenene kadar halat halkasını sürükle', flatSailor: '{groove|denge bandını} bulana kadar halat halkasını sürükle' },
  sheets: { skill: 'trim', plain: 'güç için içeri çek, yavaşlamak için gevşet', term: 'trim', sailor: '{trim|ayar}: güç için içeri, yavaşlamak için {ease|gevşet}' },
};

const SAVE_KEY = 'lakeshore.words.v1';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const span = (id, text) => `<span class="term" data-term="${id}">${esc(text)}</span>`;
export const stripMarkup = (s) => String(s).replace(/§[a-z]+§/g, '').replace(/\{([a-z-]+)(?:\|([^}|]*))?(?:\|([^}]*))?\}/g, (_, id, a) => a ?? BY_ID[id]?.term ?? id);
// every id named by a string's markup, for the table test
export function markupIds(s) { const out = []; String(s).replace(/\{([a-z-]+)(?:\|[^}]*)?\}/g, (_, id) => out.push(id)); return out; }
export const phraseKeys = (s) => { const out = []; String(s).replace(/§([a-z]+)§/g, (_, k) => out.push(k)); return out; };

// onFlat(): v2's phone flat controls are up (html.lk-flat, v2/ui/flat.js): a touch line then says its flat* wording
const flatClass = () => !!globalThis.document?.documentElement?.classList?.contains('lk-flat');
export function createWords({ storage = null, skills = null, mode = 'both', onFlat = flatClass } = {}) {
  let save = { v: 1, met: {} };
  try { const raw = storage?.getItem(SAVE_KEY); if (raw) { const j = JSON.parse(raw); if (j && j.v === 1 && j.met) save = { v: 1, met: { ...j.met } }; } } catch { /* corrupt or absent: start clean */ }
  const persist = () => { try { storage?.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* private or full: memory only */ } };
  const listeners = new Set();
  let setting = mode === 'sailor' ? 'sailor' : 'both';
  let sk = skills;

  // a term's level: 'sailor' when the setting says so, the pro is detected, or every one of its skills is learned (a term
  // with no skill: met 3 times); else 'plain' (the plain words first, the term beside them)
  function level(id) {
    if (setting === 'sailor') return 'sailor';
    if (sk?.pro) return 'sailor';
    const t = BY_ID[id]; if (!t) return 'sailor';
    if (t.skills.length) return sk && t.skills.every((s) => sk.mastered(s)) ? 'sailor' : 'plain';
    return (save.met[id]?.n ?? 0) >= 3 ? 'sailor' : 'plain';
  }
  // a phrase's level follows its skill
  function phraseLevel(p) {
    if (setting === 'sailor' || sk?.pro) return 'sailor';
    return sk && p.skill ? (sk.mastered(p.skill) ? 'sailor' : 'plain') : level(p.term);
  }

  function meet(id) {
    if (!BY_ID[id]) return false;
    const m = save.met[id], first = !m;
    save.met[id] = { at: m?.at ?? new Date().toISOString(), n: (m?.n ?? 0) + 1 };
    persist();
    if (first) for (const f of listeners) try { f({ type: 'met', id }); } catch { /* a listener's fault is its own */ }
    return first;
  }

  // html for a string with §phrases§ and {terms}; { mouse } picks the mouse phrasing, { touch } the finger's (a phrase with no touch
  // wording says its plain one: no key is ever named on a touch device); { meet: true } records what it shows
  function expand(str, { mouse = false, touch = false, flat = null, meetTerms = false } = {}) {
    const met = (id) => { if (meetTerms) meet(id); };
    const fl = touch && (flat ?? onFlat());
    let out = String(str).replace(/§([a-z]+)§/g, (_, key) => {
      const p = PHRASES[key]; if (!p) return key;
      if (phraseLevel(p) === 'plain') {
        met(p.term);
        return esc(fl && p.flat ? p.flat : touch && p.touch ? p.touch : mouse && p.mouse ? p.mouse : p.plain);   // no trailing "· trim" tag (owner, 2026-11-05: the sentence says it)
      }
      return expandInline(fl && p.flatSailor ? p.flatSailor : touch && p.touchSailor ? p.touchSailor : mouse && p.mouseSailor ? p.mouseSailor : p.sailor, true, met);
    });
    out = expandInline(out, false, met);
    return out;
  }
  // {id}, {id|text}, {id|text|plain}: a sailor's form shows the text, a plain level shows the plain alt (still a hover target)
  function expandInline(s, forceSailor, met) {
    return s.replace(/\{([a-z-]+)(?:\|([^}|]*))?(?:\|([^}]*))?\}/g, (_, id, text, plain) => {
      const t = BY_ID[id]; if (!t) return esc(text ?? id);
      const say = text ?? t.term;
      if (!forceSailor && plain != null && level(id) === 'plain') return span(id, plain);
      met(id); return span(id, say);
    });
  }

  const gloss = (id) => { const t = BY_ID[id]; return t ? { id, term: t.term[0].toUpperCase() + t.term.slice(1), gloss: t.gloss, why: t.why, skills: t.skills } : null; };
  const metList = () => TERMS.filter((t) => save.met[t.id]);
  return {
    expand, level, meet, gloss, phraseLevel,
    met: metList, metAt: (id) => save.met[id]?.at ?? null, isMet: (id) => !!save.met[id],
    get metCount() { return Object.keys(save.met).filter((id) => BY_ID[id]).length; }, total: TOTAL,
    get mode() { return setting; }, set mode(m) { const n = m === 'sailor' ? 'sailor' : 'both'; if (n !== setting) { setting = n; for (const f of listeners) try { f({ type: 'mode' }); } catch { /* ignore */ } } },
    setSkills(s) { sk = s; },
    onChange(f) { listeners.add(f); return () => listeners.delete(f); },
  };
}
