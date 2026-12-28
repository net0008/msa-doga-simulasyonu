// The Logbook's Tessie page (the Tessie RPG, phase 1; behind ?tessierpg=1): her mark and "Level N · x / y XP · k points to spend" as
// the lead line, then three views (the Boats tab is the field guide: v2/sim/tessieGuide.js) in the logbook's own hand (src/ui/logbook.js, the corners' rows): the bounty, one row per boat type
// on the water today (wrecked or splashed, the first day, the records), and her five skills with four rank pips each. Phase 6: the
// bounty is grouped by set (Emerald Bay, South Lake: a view each, its types as rows, then the set's own row: "3 of 5 · +25 XP when
// every one is in", or once complete "Set complete · +25 XP" with its legend line); after the sets, the Hunts view: one ◇ row per hunt
// ("+15 XP", a counted hunt "2 of 3 · +15 XP"), a ◆ row with its line once done. A press on a
// skill row that can take a point spends it there; a locked skill's row says its free tries left ("4 free tries left") (v2/sim/tessieBounty.js: an unlock costs a point, Lure → Sonar → Surge → Breach, rank 4
// the cap). The text is built here, pure (no DOM): the logbook draws it.
//   const src = tessiePage({ bounty: createTessieBounty({ storage }), facts });   // facts: the craft tables (living/craftFacts.js, the default)   createLogbook({ …, tessie: src })
import { TYPES, SETS, HUNTS, SKILL_ORDER, SKILL_NAMES, BOUNTY, legendOf, canSpend, trialsLeft, setProgress, splashType } from '../sim/tessieBounty.js';
import { tessieMarkSvg } from './tessieMark.js';
import { guideEntries, ENTRIES } from '../sim/tessieGuide.js';
import { craftFacts } from '../living/craftFacts.js';
import { SKETCHES } from './boatSketches.js';
export { createTessieBounty } from '../sim/tessieBounty.js';   // m4.js makes the page's store from this chunk

const plural = (n, one, many = one) => `${n} ${n === 1 ? one : many}`;
export function levelLine(s) {
  const l = legendOf(s);
  const xp = l.next == null ? `${s.xp} KP · Göl Gözlem Uzmanı` : `${s.xp} / ${l.next} KP`;
  return `Seviye ${l.level} · ${xp}${s.points > 0 ? ` · ${plural(s.points, 'puan')} hazır` : ''}`;
}
export function bountyRow(type, r) {
  const n = type.splash ? r.splashed + r.wrecked : r.wrecked;
  if (!n) return { id: type.id, t: `◇ ${type.name}`, g: 'henüz yok', got: false };
  return { id: type.id, t: `◆ ${type.name}`, g: type.splash ? `${n} yüzey gözlemi` : `${n} yakın gözlem`, got: true };
}
const pips = (rank) => `<span class="pips" aria-label="kademe ${rank} / ${BOUNTY.rankCap}">${Array.from({ length: BOUNTY.rankCap }, (_, i) => `<i class="pip${i < rank ? ' on' : ''}"></i>`).join('')}</span>`;
export function setRow(s, set) {
  const p = setProgress(s, set);
  if (p.done) return { id: 'set', t: `◆ Küme tamamlandı · +${BOUNTY.set} KP`, g: set.legend, got: true };
  return { id: 'set', t: `◇ Küme · ${p.got} / ${p.of}`, g: `tümü tamamlandığında +${BOUNTY.set} KP`, got: false };
}
export function huntRow(s, h) {
  if (s.hunts.includes(h.id)) return { id: h.id, t: `◆ ${h.name}`, g: h.line, got: true };
  return { id: h.id, t: `◇ ${h.name}`, g: `${h.count ? `${Math.min(h.of, h.count(s))} / ${h.of} · ` : ''}+${BOUNTY.hunt} KP`, got: false };
}
const typeOf = (id) => TYPES.find((t) => t.id === id);
export function skillRow(s, id) {
  const rank = s.ranks[id], why = canSpend(s, id), i = SKILL_ORDER.indexOf(id);
  let g;
  if (!why) g = rank ? `kademe ${rank} · geliştirmek için dokun` : 'açmak için dokun';
  else if (why === 'max') g = 'kademe 4 · tam';
  else if (why === 'order') g = `kilitli · önce ${SKILL_NAMES[SKILL_ORDER[i - 1]]}`;
  else g = rank ? `kademe ${rank} / ${BOUNTY.rankCap}` : 'kilitli · 1 puan gerekli';
  const tries = rank ? 0 : trialsLeft(s, id);
  if (tries) g += ` · ${plural(tries, 'ücretsiz deneme')} kaldı`;
  if (id === 'lure' || id === 'sonar') g += ` · gözlemleri +%${Math.round((BOUNTY.marked - 1) * 100)} KP`;
  return { id, t: `${SKILL_NAMES[id]}${pips(rank)}`, g, got: rank > 0, press: !why };
}
export function tessiePage({ bounty, facts = craftFacts(), name = 'Dalgıç', mark = tessieMarkSvg() }) {
  const lead = (s) => `${mark}<span>${levelLine(s)}</span>`;
  return {
    name,
    views() {
      const s = bounty.state();
      return [
        ...SETS.map((set) => { const p = setProgress(s, set);
          return { id: set.id, label: `${set.name}<i>${p.done ? 'tamamlandı' : `${p.got} / ${p.of}`}</i>`, lead: lead(s),
            rows: [...set.types.map((id) => bountyRow(typeOf(id), s.byType[id])), setRow(s, set)] }; }),
        { id: 'hunts', label: `Görevler<i>${s.hunts.length} / ${HUNTS.length}</i>`, lead: lead(s), rows: HUNTS.map((h) => huntRow(s, h)) },
        { id: 'boats', label: `Tekneler<i>${guideEntries(s, splashType, facts).filter((e) => e.state !== 'unseen').length} / ${ENTRIES.length} görüldü</i>`, lead: lead(s),
          entries: guideEntries(s, splashType, facts).map((e) => ({ ...e, sketch: SKETCHES[e.sketch] ?? '' })) },
        { id: 'skills', label: `Yetenekler<i>${plural(s.points, 'puan')}</i>`, lead: lead(s), rows: SKILL_ORDER.map((id) => skillRow(s, id)) },
      ];
    },
    press(id) { return !!bounty.spend(id)?.ok; },
  };
}
