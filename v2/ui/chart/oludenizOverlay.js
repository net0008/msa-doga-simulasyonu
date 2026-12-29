// Ölüdeniz – Babadağ 2B harita yer adları ve zirve katmanı
const PLACES = [
  { name: 'AKDENİZ', sub: 'Belcekız Açığı', at: [-900, 1200], kind: 'lake' },
  { name: 'Ölüdeniz Lagünü', at: [-45, -1100], kind: 'shore' },
  { name: 'Kumburnu Kıyı Oku', at: [358, -500], kind: 'shore' },
  { name: 'Belcekız Plajı', at: [850, -278], kind: 'shore' },
  { name: 'Hisarönü', at: [1800, -3400], kind: 'town' },
  { name: 'Babadağ (1969 m)', at: [5947, 1667], kind: 'peak' },
  { name: 'Babadağ 1700m Pist', at: [4650, 950], kind: 'peak' },
  { name: 'Gemiler Adası', at: [-4874, -1056], kind: 'shore' },
];

export function drawOludenizOverlay(g, v, { glass = 1 } = {}) {
  const P = [0, 0];
  g.save();
  g.globalAlpha = glass;
  g.textAlign = 'center';
  g.textBaseline = 'middle';

  for (const pl of PLACES) {
    v.toPx(pl.at[0], pl.at[1], P);
    if (pl.kind === 'lake') {
      g.font = '700 15px "Jost", system-ui, sans-serif';
      g.lineWidth = 3.5;
      g.strokeStyle = 'rgba(11, 26, 52, 0.78)';
      g.fillStyle = 'rgba(241, 245, 249, 0.96)';
      g.strokeText(pl.name, P[0], P[1]);
      g.fillText(pl.name, P[0], P[1]);
      if (pl.sub) {
        g.font = '500 11px "Atkinson Hyperlegible Next", system-ui, sans-serif';
        g.fillStyle = 'rgba(186, 230, 253, 0.92)';
        g.strokeText(pl.sub, P[0], P[1] + 16);
        g.fillText(pl.sub, P[0], P[1] + 16);
      }
    } else {
      const isTown = pl.kind === 'town';
      const isShore = pl.kind === 'shore';
      g.font = isTown
        ? '700 12.5px "Atkinson Hyperlegible Next", system-ui, sans-serif'
        : '600 11px "Atkinson Hyperlegible Next", system-ui, sans-serif';
      g.lineWidth = 3;
      g.strokeStyle = 'rgba(244, 239, 223, 0.92)';
      g.fillStyle = isShore ? '#0369a1' : isTown ? '#0f172a' : '#1e293b';
      const label = pl.kind === 'peak' ? `▲ ${pl.name}` : pl.name;
      g.strokeText(label, P[0], P[1]);
      g.fillText(label, P[0], P[1]);
    }
  }

  g.restore();
}
