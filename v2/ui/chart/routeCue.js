// One cue for a leg. The depth is on the shortcut, never on the plotted detour.
export function routeCue(leg, shoalM) {
  if (!leg) return '';
  if (!leg.ok) return 'Güvenli rota yok';
  if (leg.bend) {
    const { dir, depth } = leg.bend;
    const dirTr = dir === 'left' ? 'solundan' : dir === 'right' ? 'sağından' : dir === 'north' ? 'kuzeyinden' : dir === 'south' ? 'güneyinden' : dir === 'east' ? 'doğusundan' : dir === 'west' ? 'batısından' : dir;
    if (depth > 0 && depth < shoalM) return `Sığlığın ${dirTr} geç`;
    if (depth != null && depth <= 0) return `Karanın ${dirTr} geç`;
    return `${dirTr} dönerek ilerle`;
  }
  if (leg.gate) return 'Hız sınırı geçidi';
  if (leg.minutes != null && leg.tacks > 0) return 'Rüzgâra karşı tramola at';
  return '';
}
