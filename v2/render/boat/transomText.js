// Tekne kıç aynasındaki (transom) 3B vektörel yazı üretici:
// "Halcyon" (name_letters + name_shadow) kaldırıldıktan sonra yerine
// "www.modernsoruatlasi.com.tr" yazısını iskele alt lacivert panele
// (yüzey eğrisine ve dış normaline tam oturacak şekilde) oluşturur.
//
// Koordinat çerçevesi (hull.glb / HULL frame):
//   +x = sancak (ekranda sağ), -x = iskele (ekranda sol)
//   +y = yukarı
//   +z = kıç (arkadan bakıldığında kameraya doğru)
// Dolayısıyla arkadan okurken harfler -x'ten +x'e ilerler ve üçgenler
// CCW (cross(B - A, C - A).z > 0) sarılır.

export const TRANSOM_TEXT = 'www.modernsoruatlasi.com.tr';

function arcPts(cx, cy, rx, ry, a0, a1, n = 10) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * (i / n);
    out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return out;
}

// Normalize edilmiş glif vuruşları (yükseklik: 0 = taban, 1 = büyük harf/yükselen üstü, 0.72 = x-yüksekliği)
const GLYPHS = {
  w: {
    w: 0.86,
    s: [
      [[0.04, 0.72], [0.22, 0.0], [0.43, 0.56], [0.64, 0.0], [0.82, 0.72]],
    ],
  },
  '.': {
    w: 0.24,
    dots: [[0.12, 0.075, 0.075]],
  },
  m: {
    w: 0.82,
    s: [
      [[0.08, 0.0], [0.08, 0.72]],
      [[0.08, 0.48], ...arcPts(0.25, 0.52, 0.17, 0.19, Math.PI, 0, 8), [0.42, 0.0]],
      [[0.42, 0.48], ...arcPts(0.585, 0.52, 0.165, 0.19, Math.PI, 0, 8), [0.75, 0.0]],
    ],
  },
  o: {
    w: 0.58,
    s: [arcPts(0.29, 0.36, 0.22, 0.35, 0, Math.PI * 2, 16)],
  },
  d: {
    w: 0.60,
    s: [
      arcPts(0.29, 0.36, 0.22, 0.35, 0, Math.PI * 2, 16),
      [[0.51, 0.0], [0.51, 1.0]],
    ],
  },
  e: {
    w: 0.56,
    s: [
      [[0.08, 0.39], [0.50, 0.39], ...arcPts(0.29, 0.37, 0.21, 0.34, 0.05, Math.PI * 1.82, 14)],
    ],
  },
  r: {
    w: 0.39,
    s: [
      [[0.10, 0.0], [0.10, 0.72]],
      [[0.10, 0.46], ...arcPts(0.25, 0.53, 0.15, 0.18, Math.PI * 0.95, Math.PI * 0.18, 7)],
    ],
  },
  n: {
    w: 0.56,
    s: [
      [[0.09, 0.0], [0.09, 0.72]],
      [[0.09, 0.48], ...arcPts(0.285, 0.51, 0.195, 0.20, Math.PI, 0, 8), [0.48, 0.0]],
    ],
  },
  s: {
    w: 0.48,
    s: [
      [
        ...arcPts(0.24, 0.53, 0.16, 0.18, Math.PI * 0.18, Math.PI * 1.42, 9),
        ...arcPts(0.24, 0.19, 0.17, 0.18, Math.PI * 0.58, -Math.PI * 0.85, 9),
      ],
    ],
  },
  u: {
    w: 0.56,
    s: [
      [[0.09, 0.72], [0.09, 0.23], ...arcPts(0.285, 0.23, 0.195, 0.22, Math.PI, Math.PI * 2, 8), [0.48, 0.72]],
      [[0.48, 0.72], [0.48, 0.0]],
    ],
  },
  a: {
    w: 0.56,
    s: [
      [...arcPts(0.27, 0.55, 0.18, 0.16, Math.PI * 0.88, 0, 7), [0.45, 0.0]],
      arcPts(0.26, 0.19, 0.19, 0.18, 0, Math.PI * 2, 12),
    ],
  },
  t: {
    w: 0.36,
    s: [
      [[0.18, 0.96], [0.18, 0.16], ...arcPts(0.265, 0.16, 0.085, 0.15, Math.PI, Math.PI * 1.72, 6)],
      [[0.04, 0.69], [0.33, 0.69]],
    ],
  },
  l: {
    w: 0.24,
    s: [
      [[0.12, 1.0], [0.12, 0.0]],
    ],
  },
  i: {
    w: 0.24,
    s: [
      [[0.12, 0.70], [0.12, 0.0]],
    ],
    dots: [[0.12, 0.92, 0.068]],
  },
  c: {
    w: 0.50,
    s: [
      arcPts(0.28, 0.36, 0.21, 0.35, Math.PI * 0.22, Math.PI * 1.78, 12),
    ],
  },
};

function subdivideStroke(pts, maxSeg) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const len = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(1, Math.ceil(len / maxSeg));
    for (let k = 1; k <= steps; k++) {
      const t = k / steps;
      out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
    }
  }
  return out;
}

// 2B (x, y) noktasını shell'in kıç üçgenlerine barycentric izdüşürerek (z, nx, ny, nz) bulur
function sampleTransom(tris, x, y) {
  let best = null;
  for (let i = 0; i < tris.length; i++) {
    const t = tris[i];
    if (x < t.minX || x > t.maxX || y < t.minY || y > t.maxY) continue;
    const [x0, y0, z0] = t.a, [x1, y1, z1] = t.b, [x2, y2, z2] = t.c;
    const d = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2);
    if (Math.abs(d) < 1e-9) continue;
    const u = ((y1 - y2) * (x - x2) + (x2 - x1) * (y - y2)) / d;
    const v = ((y2 - y0) * (x - x2) + (x0 - x2) * (y - y2)) / d;
    const w = 1 - u - v;
    if (u >= -1e-3 && v >= -1e-3 && w >= -1e-3) {
      const z = u * z0 + v * z1 + w * z2;
      if (!best || z > best.z) best = { z, n: t.n };
    }
  }
  if (best) return best;
  // Tam üçgen kenarındaysa en yakın üçgen merkezini kullan
  let dMin = Infinity, near = null;
  for (let i = 0; i < tris.length; i++) {
    const t = tris[i];
    const dx = x - t.cx, dy = y - t.cy, d2 = dx * dx + dy * dy;
    if (d2 < dMin) { dMin = d2; near = t; }
  }
  if (!near) return { z: 4.46, n: [-0.02, 0.25, 0.968] };
  const [nx, ny, nz] = near.n;
  const z = near.cz - (nx * (x - near.cx) + ny * (y - near.cy)) / (Math.abs(nz) > 0.2 ? nz : 1);
  return { z, n: near.n };
}

function makeLayer(shellTris, text, { xCenter, yBase, capH, targetW, strokeFrac, dxOff, dyOff, liftM }) {
  const gap = 0.135;
  let totalU = 0;
  for (let i = 0; i < text.length; i++) {
    totalU += (GLYPHS[text[i]]?.w ?? 0.45) + (i < text.length - 1 ? gap : 0);
  }
  const scaleX = targetW / totalU;
  const scaleY = capH;
  const halfW = strokeFrac * capH * 0.5;
  const xStart = xCenter - targetW * 0.5 + dxOff;
  const yStart = yBase + dyOff;

  const P = [], N = [], I = [];
  const pushVert = (x, y) => {
    const s = sampleTransom(shellTris, x, y);
    const [nx, ny, nz] = s.n;
    const v = P.length / 3;
    P.push(x + nx * liftM, y + ny * liftM, s.z + nz * liftM);
    N.push(nx, ny, nz);
    return v;
  };
  const pushTri = (a, b, c) => {
    const ax = P[b * 3] - P[a * 3], ay = P[b * 3 + 1] - P[a * 3 + 1];
    const bx = P[c * 3] - P[a * 3], by = P[c * 3 + 1] - P[a * 3 + 1];
    // Arkadan (+z yönünden) bakıldığında CCW sarım
    if (ax * by - ay * bx >= 0) I.push(a, b, c);
    else I.push(a, c, b);
  };
  const addDisc = (cx, cy, r, seg = 10) => {
    const c = pushVert(cx, cy);
    const ring = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      ring.push(pushVert(cx + Math.cos(a) * r, cy + Math.sin(a) * r));
    }
    for (let i = 0; i < seg; i++) pushTri(c, ring[i], ring[(i + 1) % seg]);
  };

  let cur = xStart;
  for (let ci = 0; ci < text.length; ci++) {
    const g = GLYPHS[text[ci]];
    if (!g) { cur += 0.45 * scaleX; continue; }
    for (const raw of g.s ?? []) {
      const wPts = raw.map(([gx, gy]) => [cur + gx * scaleX, yStart + gy * scaleY]);
      const pts = subdivideStroke(wPts, 0.015);
      for (let i = 0; i < pts.length - 1; i++) {
        const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
        const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
        if (len < 1e-6) continue;
        const px = (-dy / len) * halfW, py = (dx / len) * halfW;
        const v0 = pushVert(x0 + px, y0 + py);
        const v1 = pushVert(x0 - px, y0 - py);
        const v2 = pushVert(x1 - px, y1 - py);
        const v3 = pushVert(x1 + px, y1 + py);
        pushTri(v0, v1, v2);
        pushTri(v0, v2, v3);
      }
      // Köşe birleşimleri ve uç yuvarlamaları
      for (let i = 0; i < wPts.length; i++) {
        addDisc(wPts[i][0], wPts[i][1], halfW, 6);
      }
    }
    for (const [gx, gy, gr] of g.dots ?? []) {
      addDisc(cur + gx * scaleX, yStart + gy * scaleY, Math.max(halfW * 1.15, gr * scaleY), 10);
    }
    cur += (g.w + gap) * scaleX;
  }

  return {
    attributes: {
      POSITION: { array: Float32Array.from(P), size: 3, count: P.length / 3 },
      NORMAL: { array: Float32Array.from(N), size: 3, count: N.length / 3 },
    },
    indices: { array: Uint32Array.from(I) },
    mode: 4,
  };
}

/**
 * Hull shell üçgenlerinden "www.modernsoruatlasi.com.tr" kıç yazısı geometrisini üretir.
 * @param {Array<{a:number[], b:number[], c:number[], n:number[], cx:number, cy:number, cz:number, minX:number, maxX:number, minY:number, maxY:number}>} shellTris
 */
export function buildTransomText(shellTris, text = TRANSOM_TEXT) {
  if (!shellTris?.length) return null;
  // İskele alt lacivert panel: x ∈ [-1.18, -0.40] (merkez -0.785), y ∈ [0.49, 0.65]
  const opts = {
    xCenter: -0.785,
    yBase: 0.562,
    capH: 0.042,
    targetW: 0.74,
    strokeFrac: 0.135,
  };
  return {
    shadow: makeLayer(shellTris, text, { ...opts, dxOff: 0.0020, dyOff: -0.0020, liftM: 0.0040 }),
    letters: makeLayer(shellTris, text, { ...opts, dxOff: 0, dyOff: 0, liftM: 0.0062 }),
  };
}
