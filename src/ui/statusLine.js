// The status line (owner, 2026-10-30: "people are visual animals; they need to see the feedback"): every action on the boat
// says what it is doing in plain words, at once, in the top bar's event line (viewSwitch.say), with the progress of a
// multi-second action kept up while the crew works ("Sails coming down…" → "Sails down"; "Engine starting…" →
// "Engine running · slow ahead"; "Anchor going down — 9 m" → "Anchor holding"; "Mooring picked up").
//
//   const sw = new StatusWatch();
//   const line = sw.step(snapshot, t)   // each frame; a line to show now, or null
// snapshot: { furl, furlWant, engine ('off'|'cranking'|'running'|'stopping'), lever, anchor: { phase, depth }, tackle
// ('free'|'anchor'|'moored'|'docked'), bino (bool), radio ('16'|'WX 1'), reef (0–2: the target), reefing (where the reef is now), view ('follow'|'helm'|…), viewWord (the line for a view change; else 'Helm view' or 'Boat view') }. Pure:
// tests/statusLine.test.mjs.
import { NOTCHES, notchIndex } from '../stations/sloop/throttleLever.js';

export const STATUS = { repeatS: 1 };   // a progress line is said again this often while the work goes on
const NOTCH_WORDS = { 'full-ahead': 'tam ileri', half: 'yarım ileri', slow: 'yavaş ileri', stop: 'boşta', 'slow-astern': 'yavaş geri', 'full-astern': 'tam geri' };
export const notchWords = (lever) => NOTCH_WORDS[NOTCHES[notchIndex(lever)].id];
const cap = (s) => s.charAt(0).toLocaleUpperCase('tr-TR') + s.slice(1);

// the reef changed with the sails down (from → to reefs): what the next hoist will be
export const REEF_DOWN = { in: 'Yelken küçültme (camadan) hazır — ana yelken küçültülmüş açılacak', second: 'İkinci camadan hazır — ana yelken küçültülmüş açılacak', one: 'Bir camadan çözüldü — ana yelken tek camadanla açılacak', out: 'Camadan çözüldü — ana yelken tam açılacak' };
const REEF_DOWN_LINES = Object.values(REEF_DOWN);
export const reefDownLine = (from, to) => (to === 0 ? REEF_DOWN.out : to > from ? (to === 1 ? REEF_DOWN.in : REEF_DOWN.second) : REEF_DOWN.one);

export class StatusWatch {
  constructor() { this.p = null; this.busy = null; this.busyAt = -9; this.kind = 'status'; }
  step(n, t = 0) {
    const p = this.p; this.p = { ...n, anchor: { ...(n.anchor ?? {}) } };
    if (!p) return null;
    const lines = [];
    const sailsMoving = Math.abs((n.furl ?? 0) - (n.furlWant ?? 0)) > 0.03;
    if (n.furlWant !== p.furlWant) { lines.push(n.furlWant >= 0.5 ? 'Yelkenler indiriliyor…' : 'Yelkenler açılıyor…'); this.busy = 'sails'; this.busyAt = t; }
    else if (this.busy === 'sails' && !sailsMoving) { lines.push(n.furlWant >= 0.5 ? 'Yelkenler kapalı' : n.reef ? `Yelkenler açık · ${n.reef === 1 ? '1. camadan' : '2. camadan'}` : 'Yelkenler açık'); this.busy = null; }
    if (n.engine !== p.engine) {
      if (n.engine === 'cranking') { lines.push('Motor çalışıyor…'); this.busy = 'engine'; this.busyAt = t; }
      else if (n.engine === 'running') { lines.push(`Motor açık · ${notchWords(n.lever ?? 0)}`); if (this.busy === 'engine') this.busy = null; }
      else if ((n.engine === 'stopping' || n.engine === 'off') && (p.engine === 'running' || p.engine === 'cranking')) { lines.push('Motor kapalı'); if (this.busy === 'engine') this.busy = null; }
    } else if (n.engine === 'running' && notchIndex(n.lever ?? 0) !== notchIndex(p.lever ?? 0)) lines.push(cap(notchWords(n.lever ?? 0)));
    const a = n.anchor ?? {}, pa = p.anchor ?? {};
    if (a.phase !== pa.phase) {
      if (a.phase === 'falling') { lines.push(`Demir bırakılıyor — ${Math.round(a.depth ?? 0)} m`); this.busy = 'anchor'; this.busyAt = t; }
      else if (a.phase === 'held') { lines.push('Demir tuttu'); if (this.busy === 'anchor') this.busy = null; }
      else if (a.phase === 'weighing' || (a.phase === 'up' && pa.phase !== 'weighing')) { lines.push('Demir alınıyor…'); this.busy = 'anchor'; this.busyAt = t; }
      else if (a.phase === 'stowed' && pa.phase) { lines.push('Demir toplandı'); if (this.busy === 'anchor') this.busy = null; }
    }
    if (n.tackle !== p.tackle) {
      if (n.tackle === 'moored') lines.push('Şamandıraya bağlandı');
      else if (n.tackle === 'docked') lines.push('İskeleye bağlandı');
      else if (n.tackle === 'free' && (p.tackle === 'moored' || p.tackle === 'docked')) lines.push('Halatlar çözüldü');
    }
    if (n.bino && !p.bino) lines.push('Dürbün');
    if (n.radio === 'WX 1' && p.radio !== 'WX 1') lines.push('Telsiz · hava durumu kanalı');
    const reefMoving = Math.abs((n.reefing ?? n.reef ?? 0) - (n.reef ?? 0)) > 0.03;
    const down = (n.furlWant ?? 0) >= 0.5;
    let reply = false;
    if ((n.reef ?? 0) !== (p.reef ?? 0) && down) { lines.push(reefDownLine(p.reef ?? 0, n.reef ?? 0)); reply = true; if (this.busy === 'reef') this.busy = null; }
    else if ((n.reef ?? 0) !== (p.reef ?? 0)) { lines.push((n.reef ?? 0) > (p.reef ?? 0) ? 'Yelken küçültülüyor (camadan)…' : 'Yelken büyütülüyor (camadan çözülüyor)…'); this.busy = 'reef'; this.startHeel = Math.abs(p.heel); this.busyAt = t; this.reefIn = (n.reef ?? 0) > (p.reef ?? 0); }
    else if (this.busy === 'reef' && !reefMoving) {
      const label = n.reef ? (n.reef === 1 ? '1. camadan alındı' : '2. camadan alındı') : 'Camadanlar çözüldü';
      const before = Math.round(this.startHeel * 180 / Math.PI), now = Math.round(Math.abs(n.heel) * 180 / Math.PI);
      lines.push(Number.isFinite(before + now) && before >= 15 ? label + ' · yatma ' + before + '° → ' + now + '°' : label);
      this.busy = null;
    }
    if (n.view !== p.view && n.view) lines.push(n.viewWord ?? (n.view === 'helm' ? 'Dümen görünümü' : 'Tekne görünümü'));
    if (lines.length) { this.lastAt = t; this.kind = reply && REEF_DOWN_LINES.includes(lines[lines.length - 1]) ? 'reply' : 'status'; return lines[lines.length - 1]; }
    this.kind = 'status';
    if (this.busy && t - (this.lastAt ?? -9) >= STATUS.repeatS) {
      this.lastAt = t;
      if (this.busy === 'sails') return n.furlWant >= 0.5 ? 'Yelkenler indiriliyor…' : 'Yelkenler açılıyor…';
      if (this.busy === 'reef') return this.reefIn ? 'Yelken küçültülüyor (camadan)…' : 'Yelken büyütülüyor (camadan çözülüyor)…';
      if (this.busy === 'engine') return n.engine === 'cranking' ? 'Motor çalışıyor…' : null;
      if (this.busy === 'anchor') return a.phase === 'falling' || a.phase === 'down' ? `Demir bırakılıyor — ${Math.round(a.depth ?? 0)} m` : a.phase === 'weighing' || a.phase === 'up' ? 'Demir alınıyor…' : null;
    }
    return null;
  }
}
