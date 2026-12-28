// Tessie's Boats tab (the book's field guide; behind ?tessierpg=1), phase G1: one entry per boat type on the water today. Pure data and text, no DOM: ui/tessieLog.js draws it.
//   An entry is unseen (a dashed outline, its timetable hint, no position: she finds a boat by Sonar, never by this page), seen
//   (the story shows) or met (she has wrecked or splashed one: the count and the records, moved here from the Bounty tab).
//   `type` is the bounty type the entry reads its counts from.
//   seen ids are kept in the bounty save (`seen`, additive); SEEN_KIND maps a target's kind to the entry it marks.
import { SUP } from './sup.js';
import { HITS } from './tessieHits.js';
import { PADDLE_HIT } from './paddleWheeler.js';
import { hoursOf, clockText } from './lakeLife.js';
export const SEEN_KIND = Object.freeze({ sail: 'sail', halcyon: 'halcyon', anchored: 'still', power: 'runabout', glass: 'glass', paddle: 'paddle', kayak: 'kayak', jetski: 'jetski', sup: 'sup' });
export const NEAR_SEEN_M = 60;   // m: a boat this close, with her at the surface, is seen (the aim corners' reach)
// Each hint and heel line reads the craft's own table, so a changed hour or cap changes the page. The tables of this layer are read here
// (SUP.hours: the boards' hours without a cast row; HITS.glassDeg, PADDLE_HIT.heelDeg); the rest come in as `facts` { day: BUSY.day (sail), kayakHours: KAYAK_LIFE.hours,
// rockDeg: POWER.rock.rockDeg, cast: lakeLife.js castFacts(waters) (the timetabled craft's day) }, made by living/craftFacts.js.
const ofKind = (F, k) => (F.cast ?? []).filter((c) => c.kind === k);
const placesOf = (rows) => [...new Set(rows.map((c) => c.place))].join(', ');
// the hours a kind is out: its craft's earliest hour out to its latest
const outOf = (F, k) => { const w = ofKind(F, k).flatMap((c) => (c.out ?? []).map(([a, b]) => [hoursOf(a), hoursOf(b)])); return w.length ? `Saat ${clockText(Math.min(...w.map((x) => x[0])))}–${clockText(Math.max(...w.map((x) => x[1])))} · ${placesOf(ofKind(F, k))}` : 'Bugün suda değil'; };
const depsOf = (c) => (c.runs ?? []).map((r) => r.dep).join(' · ');
const out = ([a, b]) => `Saat ${clockText(a)}–${clockText(b)}`;
export const ENTRIES = Object.freeze([
  { id: 'sail', name: 'Göl yelkenlileri', kind: 'Yelkenli · gezi sınıfı', size: '8,5 m', sketch: 'sailboat', type: 'sail',
    hint: (F) => `${out(F.day)} · tüm başlangıç noktaları`, can: () => 'Yakından dalga etkisini gözlemle', story: 'Rüzgârla kıyı boyunca ilerleyen yelkenli tekneler.' },
  { id: 'halcyon', name: 'MSA Gözlem Teknesi', kind: 'Yelkenli · araştırma teknesi', size: '8,5 m', sketch: 'sailboat', type: 'halcyon', always: true,
    hint: () => 'Bıraktığın konumda bekler', can: () => 'Gövde ve omurga yapısını incele', story: 'Kendi araştırma tekneniz.' },
  { id: 'still', name: 'Demirdeki tekneler', kind: 'Yelkenli · demirli', size: '8,5 m', sketch: 'sailboat', type: 'still',
    hint: () => 'Gün boyu demirde · koy içi', can: () => 'Demir zincirini ve salınımını incele', story: 'Sığ kıyılarda demirlemiş sakin tekneler.' },
  { id: 'runabout', name: 'Sürat tekneleri', kind: 'Motorlu gezi teknesi', size: '6,6 m', sketch: 'runabout', type: 'runabout',
    hint: (F) => outOf(F, 'power'), can: (F) => `Dalga izini gözlemle (${F.rockDeg}° eğim)`, story: 'Göl yüzeyinde hızlı hareket eden motorlu tekneler.' },
  { id: 'glass', name: 'Cam tabanlı gezi teknesi', kind: 'Gözlem teknesi', size: '12,2 m', sketch: 'pontoon', type: 'glass', ph: true,
    hint: (F) => { const c = ofKind(F, 'glass')[0]; return c ? `${c.home.name} kalkışlı turlar ${depsOf(c)}` : 'Bugün suda değil'; }, can: () => `Yüzey dalgasını gözlemle (${HITS.glassDeg}°)`, story: 'Su altını yukarıdan izlemeye elverişli cam tabanlı tekne.' },
  { id: 'paddle', name: 'Gezi vapuru', kind: 'Büyük yolcu teknesi', size: '46 m', sketch: 'paddlewheel', type: 'paddle', ph: true,
    hint: (F) => ofKind(F, 'paddle').map((c) => `${c.home.name.replace(/'s pier$/, '')} ${depsOf(c)}`).join(' · ') || 'Bugün suda değil', can: () => `Yüzey dalgası oluştur (${PADDLE_HIT.heelDeg}°)`, story: 'Üç güverteli büyük gezi teknesi.' },
  { id: 'kayak', name: 'Kanolar', kind: 'Kano', size: '3,4 m', sketch: 'kayak', type: 'kayak',
    hint: (F) => `${out(F.kayakHours)} · tüm kıyılar`, can: () => 'Kürek hareketini ve su izini gözlemle', story: 'Sığ sularda süzülen çift kişilik kanolar.' },
  { id: 'sup', name: 'Kürek sörfleri', kind: 'Ayakta kürek', size: '3,4 m', sketch: 'sup', type: 'sup',
    hint: (F) => { const rows = ofKind(F, 'sup'), w = rows.flatMap((c) => (c.out ?? []).map(([a, b]) => [hoursOf(a), hoursOf(b)])); return w.length ? `${out([Math.min(...w.map((x) => x[0])), Math.max(...w.map((x) => x[1]))])} · kıyılarda sakin turlar · ${placesOf(rows)}` : `${out(SUP.hours)} · kıyılarda sakin turlar`; }, can: () => 'Yüzey dalgasını gözlemle', story: 'Dengeye dayalı sakin su sporu aracı.' },
  { id: 'jetski', name: 'Su araçları', kind: 'Su aracı', size: '3,2 m', sketch: 'jetski', type: 'jetski', ph: true,
    hint: (F) => outOf(F, 'jetski'), can: () => 'Hızlı dalga izini gözlemle', story: 'Kısa süreli ve yüksek hızlı yüzey aracı.' },
]);
const DAYS = ['', 'OCA', 'ŞUB', 'MAR', 'NİS', 'MAY', 'HAZ', 'TEM', 'AĞU', 'EYL', 'EKİ', 'KAS', 'ARA'];
// 'YYYY-MM-DD' → { d: '4', m: 'JUL' } (null if it is not a date)
export function stampOf(day) {
  const m = /^\d{4}-(\d\d)-(\d\d)$/.exec(day ?? ''); if (!m || !DAYS[+m[1]]) return null;
  return { d: String(+m[2]), m: DAYS[+m[1]] };
}
// one entry's state in a save: 'met' (a wreck or a splash), 'seen' (marked or passed close, or always), else 'unseen'
export function stateOf(e, s) {
  const r = s.byType?.[e.type];
  if (r && (r.wrecked ?? 0) + (r.splashed ?? 0) > 0) return 'met';
  return e.always || (s.seen ?? []).includes(e.id) ? 'seen' : 'unseen';
}
const recordsOf = (r) => {
  const out = [];
  if (r.deepestM) out.push(`en derin ${r.deepestM.toFixed(1)} m`);
  if (r.unseen) out.push(`${r.unseen} gizli`);
  if (r.fastestS != null) out.push(`en hızlı ${r.fastestS.toFixed(1)} sn`);
  return out;
};
export function guideEntries(s, splash = (id) => false, F) {
  return ENTRIES.map((e) => {
    const state = stateOf(e, s), r = s.byType?.[e.type];
    const n = r ? (r.wrecked ?? 0) + (r.splashed ?? 0) : 0;
    return { id: e.id, name: e.name, kind: `${e.kind} · ${e.size}`, hint: e.hint(F), state, can: e.can(F), sketch: e.sketch, ph: !!e.ph,
      story: state === 'unseen' ? null : e.story,
      count: n ? `${n} ${splash(e.type) ? 'yüzey gözlemi' : 'yakın gözlem'}` : null,
      records: n ? recordsOf(r) : [], stamp: n ? stampOf(r.first) : null, first: n ? r.first ?? null : null };
  });
}
// the player's two hooks (kept here, not in the player): a Sonar ping marks its finds; once a second, a boat within NEAR_SEEN_M is
// seen while she is at the surface. `bounty` may be null (no RPG) or a cheat view (its see() does nothing under the cheat)
export const markFound = (bounty, found) => { for (const m of found) { const k = SEEN_KIND[m.kind]; if (k) bounty?.see(k); } };
export function createSeenSweep(bounty) {
  let at = -9;
  return (clock, tessie, hidden, n, list) => {
    if (!bounty || clock - at < 1 || !tessie || hidden || !n) return;
    at = clock;
    for (const t of list()) { const k = SEEN_KIND[t.kind]; if (k && Math.hypot(t.x - n.x, t.z - n.z) <= NEAR_SEEN_M) bounty.see(k); }
  };
}
