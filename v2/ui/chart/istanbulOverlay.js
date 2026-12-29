// İstanbul Boğazı 2B harita yer adları ve coğrafi noktalar
const PLACES = [
  { name: 'İSTANBUL BOĞAZI', sub: 'Ria Tipi Kıyı · Çift Yönlü Akıntı', at: [700, -450], kind: 'lake' },
  { name: 'Haliç', at: [-1680, 556], kind: 'shore' },
  { name: 'Sarayburnu', at: [-588, 1167], kind: 'shore' },
  { name: 'Kız Kulesi Açığı', at: [714, 667], kind: 'shore' },
  { name: 'Beşiktaş – Ortaköy', at: [2351, -1778], kind: 'town' },
  { name: 'Üsküdar', at: [1806, 56], kind: 'town' },
  { name: 'Karaköy – Galata', at: [-1100, 120], kind: 'town' },
  { name: 'Çamlıca Tepesi (268 m)', at: [6466, -89], kind: 'peak' },
];

export function drawIstanbulOverlay(g, v, { glass = 1 } = {}) {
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
