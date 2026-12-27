// Türkiye kıyı profili için Tahoe'ya ait kıyı yapılarının boş, çizimsiz karşılıkları.
// Arazi, su, bitki örtüsü, gözlem teknesi ve hava etkinlikleri korunur; yerel olmayan
// iskele, yapı, bağlı tekne ve simge yükleri bu bağlayıcılarla sahneden çıkarılır.
const shadowCaster = Object.freeze({ draw() {} });
const readyStats = Object.freeze({ ready: true, loaded: true, total: 0, shown: 0, near: 0 });
const emptyFleet = Object.freeze({
  rows: [],
  pose() {},
  near(_x, _z, _r, out = []) { out.length = 0; return out; },
});

export function createTurkiyeEmptyTowns() {
  return {
    stats: { ...readyStats }, shadowCaster, queued: 0,
    load: () => Promise.resolve(), loadSets: () => Promise.resolve(), prime: () => Promise.resolve(),
    loadLand: () => Promise.resolve(), dropLand() {}, pump() {},
    update() {}, draw() {}, runMirror() {}, setMarks() {}, setMirror() {}, setShadow() {},
  };
}

export function createTurkiyeEmptyHarbour() {
  return {
    stats: { ...readyStats }, shadowCaster,
    prime: () => Promise.resolve(), update() {}, draw() {},
    settled: () => true,
  };
}

export function createTurkiyeEmptyLandmarks() {
  return {
    stats: { ...readyStats },
    load: () => Promise.resolve(), prime: () => Promise.resolve(),
    addParts: () => ({ draw() {}, update() {} }),
    update() {}, draw() {}, drawBlend() {}, hideRuin() {},
  };
}

export function createTurkiyeEmptyMoored() {
  return {
    stats: { ...readyStats, rows: 0 }, fleet: emptyFleet,
    update() {}, draw() {}, drawContact() {},
  };
}
