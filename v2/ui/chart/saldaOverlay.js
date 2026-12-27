// Real Salda Gölü 2D map overlay extracted from salda-10km.city.parquet
// (ESA WorldCover vegetation, Overture/OSM roads, streams, settlements, summits & Turkish place names)
import DATA from './saldaOverlayData.json' with { type: 'json' };

export function drawSaldaOverlay(g, v, { glass = 1 } = {}) {
  const P = [0, 0];
  g.save();
  g.globalAlpha = glass;

  // 1. Bitki örtüsü / Orman alanları (ESA WorldCover)
  g.fillStyle = 'rgba(84, 136, 72, 0.44)';
  g.strokeStyle = 'rgba(56, 102, 48, 0.35)';
  g.lineWidth = 1;
  for (const poly of DATA.greens) {
    g.beginPath();
    for (let i = 0; i < poly.length; i += 2) {
      v.toPx(poly[i], poly[i + 1], P);
      if (i === 0) g.moveTo(P[0], P[1]);
      else g.lineTo(P[0], P[1]);
    }
    g.closePath();
    g.fill();
    g.stroke();
  }

  // 2. Dereler ve akarsu kolları
  g.strokeStyle = 'rgba(46, 134, 193, 0.72)';
  g.lineWidth = 1.4;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  for (const line of DATA.streams) {
    g.beginPath();
    for (let i = 0; i < line.length; i += 2) {
      v.toPx(line[i], line[i + 1], P);
      if (i === 0) g.moveTo(P[0], P[1]);
      else g.lineTo(P[0], P[1]);
    }
    g.stroke();
  }

  // 3. Karayolları ve yerleşim yolları (Overture / OSM)
  for (const road of DATA.roads) {
    const pts = road.p;
    const isMajor = road.c >= 1 && road.c <= 5;
    if (!isMajor && v.mpp > 18) continue;
    g.beginPath();
    for (let i = 0; i < pts.length; i += 2) {
      v.toPx(pts[i], pts[i + 1], P);
      if (i === 0) g.moveTo(P[0], P[1]);
      else g.lineTo(P[0], P[1]);
    }
    g.strokeStyle = isMajor ? 'rgba(92, 62, 34, 0.75)' : 'rgba(118, 98, 78, 0.48)';
    g.lineWidth = isMajor ? 2.6 : 1.1;
    g.stroke();
    if (isMajor) {
      g.strokeStyle = 'rgba(245, 226, 184, 0.92)';
      g.lineWidth = 1.4;
      g.stroke();
    }
  }

  // 4. Yerleşim dokusu (bina kümeleri)
  if (v.mpp <= 28) {
    g.fillStyle = 'rgba(96, 78, 62, 0.58)';
    const sz = v.mpp <= 10 ? 2.6 : 1.8;
    for (let i = 0; i < DATA.blds.length; i += 2) {
      v.toPx(DATA.blds[i], DATA.blds[i + 1], P);
      g.fillRect(P[0] - sz * 0.5, P[1] - sz * 0.5, sz, sz);
    }
  }

  // 5. Zirve ve tepe noktaları
  g.fillStyle = 'rgba(72, 60, 48, 0.78)';
  for (const [x, z] of DATA.peaks) {
    v.toPx(x, z, P);
    g.beginPath();
    g.moveTo(P[0], P[1] - 4);
    g.lineTo(P[0] - 3.5, P[1] + 2.5);
    g.lineTo(P[0] + 3.5, P[1] + 2.5);
    g.closePath();
    g.fill();
  }

  // 6. Türkçe coğrafi yer adları
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (const pl of DATA.places) {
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
