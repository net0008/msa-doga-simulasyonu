// The Photobook's catalogue (pure: no DOM, so a unit test reads it). The pictures are the loading stills: their rows are the lake descriptor's
// stillRows (src/waters/tahoe-emerald.json: name, camera latitude and longitude, and the photobook's own tab, slug and title).
//   photobookTabs(rows, { boats })              the tabs that have a picture, in the book's order (a place with no still yet has no tab: no placeholder)
//   captionOf(row, region)                  { title, place, coords }: the picture's caption and its geo line (the loading page's, as printed there)
//   wallpapersOf(row, { base })             { desktop, phone }: the files the two download buttons save (null where no file exists)
//   waitingForUpload(rows)                  the full-size files the downloads will use once they are on the wallpaper host (names only)
//   flatten(tabs)                           every picture in the book's order (what the full-screen view's arrows walk)
//   printSrcset(id)                         a mounted print's srcset: the thumb, then the loading still's 960, 1280 and 1920 files
import { dm } from '../../src/ui/homePages.js';

// the tabs, in the book's order. 'boats' joins only when its plates exist (phase 4: the public boat plates)
export const TABS = Object.freeze([
  { id: 'emerald', name: 'Salda Kıyısı', short: 'Kıyı' }, { id: 'south', name: 'Güney Kıyı', short: 'Güney' }, { id: 'zephyr', name: 'Doğu Kıyı', short: 'Doğu' },
  { id: 'sand', name: 'Beyaz Kumsal', short: 'Kumsal' }, { id: 'tahoe', name: 'Kuzey Çanak', short: 'Kuzey' }, { id: 'dark', name: 'Gece', short: 'Gece' },
  { id: 'boats', name: 'Tekneler', short: 'Tekne' },
]);
export const DESKTOP = Object.freeze({ w: 3840, h: 2160, fallbackW: 1920, fallbackH: 1080 });
export const PHONE = Object.freeze({ w: 1290, h: 2796 });

// each tab's pictures: the start's signature first, then the theme stills in the descriptor's order
export function photobookTabs(rows, { boats = false } = {}) {
  const pics = (rows ?? []).filter((r) => r?.photobook?.tab && r.photobook.slug && r.photobook.title);
  return TABS.filter((t) => (t.id === 'boats' ? boats : true)).map((t) => {
    const here = pics.filter((r) => r.photobook.tab === t.id);
    return { ...t, stills: [...here.filter((r) => r.signature), ...here.filter((r) => !r.signature)] };
  }).filter((t) => t.id === 'boats' ? boats : t.stills.length > 0);
}
export const flatten = (tabs) => tabs.flatMap((t) => t.stills.map((row) => ({ tab: t.id, row })));

// the caption: its title, the place over the camera's own coordinates (the loading page's geo line, bottom right there)
export function captionOf(row, region = '') {
  return { title: row.photobook.title, place: region ? `${row.name} · ${region}` : row.name, coords: `${dm(row.lat, 'K', 'G')} ${dm(row.lon, 'D', 'B')}` };
}

// the files the download buttons save. A wallpaper host (base: a URL or a path with no trailing slash, set at build as VITE_WALLPAPER_BASE) serves
// the full files, 3840 x 2160 and, where a picture has its own portrait shot, 1290 x 2796. Until then the button saves the 1920 x 1080 file the
// page already ships, and says so.
export function wallpapersOf(row, { base = '' } = {}) {
  const slug = row.photobook.slug, title = row.photobook.title, root = String(base ?? '').replace(/\/+$/, '');
  const aria = (kind, w, h) => `${title}, ${kind} duvar kâğıdını indir, ${w} x ${h}`;
  const desktop = root && !row.photobook.localOnly
    ? { kind: 'masaustu', url: `${root}/msa-salda-${slug}-${DESKTOP.w}x${DESKTOP.h}.jpg`, name: `msa-salda-${slug}-${DESKTOP.w}x${DESKTOP.h}.jpg`, w: DESKTOP.w, h: DESKTOP.h, label: `Masaüstü ${DESKTOP.w} × ${DESKTOP.h}`, full: true }
    : { kind: 'masaustu', url: `/brand/stills/load-${row.id}-${DESKTOP.fallbackW}.webp`, name: `msa-salda-${slug}-${DESKTOP.fallbackW}x${DESKTOP.fallbackH}.webp`, w: DESKTOP.fallbackW, h: DESKTOP.fallbackH, label: `Masaüstü ${DESKTOP.fallbackW} × ${DESKTOP.fallbackH}`, full: false };
  desktop.aria = aria('masaüstü', desktop.w, desktop.h);
  const phone = root && row.photobook.phoneFile
    ? { kind: 'telefon', url: `${root}/msa-salda-${slug}-phone-${PHONE.w}x${PHONE.h}.jpg`, name: `msa-salda-${slug}-phone-${PHONE.w}x${PHONE.h}.jpg`, w: PHONE.w, h: PHONE.h, label: `Telefon ${PHONE.w} × ${PHONE.h}`, full: true, aria: aria('telefon', PHONE.w, PHONE.h) }
    : null;
  return { desktop, phone };
}

export function waitingForUpload(rows) {
  const out = [];
  for (const r of rows ?? []) if (r?.photobook?.slug) {
    const w = wallpapersOf({ ...r, photobook: { ...r.photobook, localOnly: false } }, { base: '/w' });
    out.push(w.desktop.name); if (w.phone) out.push(w.phone.name);
  }
  return out;
}

// the thumbnail the book mounts (640 x 360, brand/photobook)
export const thumbSrc = (id) => `/brand/photobook/thumb-${id}.webp`;
export const fullSrc = (id) => `/brand/stills/load-${id}-1920.webp`;
// a print's sources, smallest first: the thumb, then the loading still's sizes (a large print on a sharp screen takes a bigger file)
export const printSrcset = (id) => [`${thumbSrc(id)} 640w`, ...[960, 1280, 1920].map((w) => `/brand/stills/load-${id}-${w}.webp ${w}w`)].join(', ');
// the Photobook's foot: its sources, one line (the boats' line joins when the Boats tab does)
export const creditLine = ({ boats = false } = {}) => `Tüm görüntüler simülasyondan alınmıştır. Arazi: Copernicus DEM · Harita: OpenStreetMap katkıcıları.${boats ? '' : ''}`;
