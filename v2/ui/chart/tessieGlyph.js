// Tessie's tiny pin logo (owner, 2026-11-25): a lake monster's head and neck and two humps over a wave line, about 11 px tall, drawn in
// the ink around it (currentColor in the DOM; the chart's name ink on the canvas). One definition for every surface that draws a pin:
// the live chart's name sprites (Path2D of TESSIE_GLYPH.d), the Start plate, the card's mini chart and the phone card (tessieGlyphSvg).
// A pin has it when its row carries `mark` (the flag; Off Fannette's row today).
export const TESSIE_GLYPH = Object.freeze({
  w: 24, h: 14,        // the drawing's own units
  stroke: 1.25,        // px at any size (non-scaling in the DOM; divided by the scale on the canvas)
  title: 'Derin gözlem bölgesi',
  // Su altı batimetri / sonar dalgası simgesi (canavar silüeti kaldırıldı)
  d: 'M2 4.2 q2.5 -1.8 5 0 t5 0 t5 0 t5 0 M12 5.6 v3 M8.6 8.4 q3.4 2.8 6.8 0 M6.2 11.1 q5.8 3.6 11.6 0',
});
// the DOM mark: an inline svg 11 px tall in the text's ink, titled and labelled for assistive tech
export const tessieGlyphSvg = (cls = 'tg', hPx = 11, sw = 1.25) => {
  const G = TESSIE_GLYPH;
  return `<svg class="${cls}" viewBox="0 0 ${G.w} ${G.h}" width="${+(hPx * G.w / G.h).toFixed(1)}" height="${hPx}" role="img" aria-label="${G.title}" focusable="false"><title>${G.title}</title><path d="${G.d}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
};
// the canvas mark: drawn at (x, y) = the glyph's left and baseline-bottom, hPx tall, in the context's current stroke style; returns its
// width. lwPx: the stroke's width in px (a wider one under it: the name's outline)
export function drawTessieGlyph(g, x, y, hPx, style = null, lwPx = TESSIE_GLYPH.stroke) {
  const G = TESSIE_GLYPH, s = hPx / G.h, w = G.w * s;
  if (typeof Path2D === 'undefined') return w;
  g.save(); if (style) g.strokeStyle = style;
  g.translate(x, y - hPx); g.scale(s, s); g.lineWidth = lwPx / s; g.lineCap = 'round'; g.lineJoin = 'round';
  g.stroke(new Path2D(G.d)); g.restore();
  return w;
}
export const tessieGlyphWidth = (hPx) => (hPx * TESSIE_GLYPH.w) / TESSIE_GLYPH.h;

// Dalgıç / su altı gözlemcisi üstten görünüm (yön oku + eş merkezli sonar halkaları)
export function drawTessieTop(g, k, edge, A) {
  const chev = () => { g.beginPath(); g.moveTo(0, -6.4 * k); g.lineTo(4.2 * k, 4.2 * k); g.lineTo(0, 1.6 * k); g.lineTo(-4.2 * k, 4.2 * k); g.closePath(); };
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.arc(0, 0, 7.6 * k, 0, Math.PI * 2); g.strokeStyle = edge; g.lineWidth = 2.8; g.stroke();
  g.strokeStyle = A(0.55); g.lineWidth = 1.2; g.stroke();
  chev(); g.strokeStyle = edge; g.lineWidth = 3.2; g.stroke();
  g.fillStyle = A(0.92); g.fill();
  g.strokeStyle = A(1); g.lineWidth = 1.2; g.stroke();
}
