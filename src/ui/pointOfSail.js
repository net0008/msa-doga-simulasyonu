// The point of sail from the true wind angle (pure): the wind dial's label and its sector ring.
//   pointOfSail(twaDeg, prev)   // → a POINTS row's id; prev (the last id) holds within HYST degrees past its edges, so a boat
//                               //   on a boundary does not flicker between two words
//   POINTS                      // [{ id, label, from, to }] in |TWA| degrees, bow to stern
export const POINTS = Object.freeze([
  { id: 'irons', label: 'Rüzgâra karşı (Ölü açı)', from: 0, to: 40 },
  { id: 'close', label: 'Orsa seyri', from: 40, to: 55 },
  { id: 'closeReach', label: 'Dar apaz', from: 55, to: 80 },
  { id: 'beam', label: 'Apaz seyri', from: 80, to: 100 },
  { id: 'broad', label: 'Geniş apaz', from: 100, to: 150 },
  { id: 'run', label: 'Pupa seyri', from: 150, to: 180 },
]);
export const HYST = 3;   // degrees

const byId = Object.fromEntries(POINTS.map((p) => [p.id, p]));
export const pointLabel = (id) => byId[id]?.label ?? '';

export function pointOfSail(twaDeg, prev = null, hyst = HYST) {
  const a = Math.min(180, Math.abs(twaDeg));
  const p = prev && byId[prev];
  if (p && a >= p.from - hyst && a <= p.to + hyst) return p.id;
  for (const q of POINTS) if (a < q.to) return q.id;
  return 'run';
}

// The word under way only (the Coach): tied up or drifting under WAY.offKn the dial names no point of sail; once blank it
// comes back at WAY.onKn, a little higher, so a boat creeping about the line does not flicker. underWay(kn, wasShown) → bool.
export const WAY = Object.freeze({ offKn: 0.5, onKn: 0.6 });
export const underWay = (kn, wasShown = false) => (wasShown ? kn >= WAY.offKn : kn >= WAY.onKn);
