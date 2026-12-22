/* Cube Furnishing shop rates and price rules – ONE place for the website.
   Used by the curtain price calculator, the blinds price calculator and the online order form.
   Change a rate here and all three pages update together. */
(function () {
  const num = v => { const x = parseFloat(v); return isFinite(x) && x > 0 ? x : 0; };

  /* Curtains and fabric Roman blinds: same rates as the Cube Quote app 10.9 (₹).
     channel, runners, end cap, bracket, making = manual track; motorArabian / motorOther = complete motorized channel per running ft */
  const CURTAIN = { satin: 100, blackout: 180, blackout100: 300, channel: 45, threadRunner: 10, runner: 5, endCap: 10, bracket: 15, making: 100,
    motorArabian: 550, motorOther: 500, motor: 8000, stitch: 200, stitchArabianU: 350, romanStitch: 90, romanChannel: 250,
    hangSmall: 100, hangMedium: 200, hangLarge: 300, fit: 250, fitMotor: 800, deliveryMotor: 500 };   // deliveryMotor: shown as a note, not added to the total
  /* Curtain styles: [key, name] */
  const CURTAIN_STYLES = [['3pleat', '3 Pleat'], ['2pleat', '2 Pleat'], ['box', 'Box Pleat'], ['arabian', 'Arabian V'], ['arabianu', 'Arabian U']];

  /* Blinds: [key, name, starting rate per sq ft, motor price key, pelmet allowed] */
  const BLIND_TYPES = [
    ['roller', 'Roller blinds', 80, 'm1', 1], ['printed', 'Roller blinds – customized printed', 170, 'm1', 1], ['zebra', 'Zebra blinds', 150, 'm1', 0], ['wooden', 'Wooden blinds', 250, 'm2', 0],
    ['honey', 'Honeycomb blinds', 375, 'm2', 0], ['venetian', 'Venetian blinds', 150, '', 0], ['roman', 'Roman blinds (ready-made)', 360, '', 0], ['triple', 'Shangri-La (triple shade) blinds', 250, 'm1', 0], ['vertiduo', 'Vertiduo blinds', 625, 'm3', 0], ['chick', 'Chick blinds', 130, '', 0]];
  const BLIND = { pelmet: 40, m1: 6500, m2: 12000, m3: 14000, ins: 250, insm: 800, min: 12, gst: 18 };

  const isMot = x => x.t !== 'roman' && x.o === 'motor';

  /* x = {w, h, p (fabric ₹/m), t: 'curtain'|'roman', s: style key, o: 'manual'|'motor', l: ''|'satin'|'blackout'|'blackout100'}
     → {total, fabric, lining, make (stitching and channel), motor, fit, m (metres), parts, ft}, or null if not enough data.
     Same steps as the Cube Quote app; delivery and GST are not included. */
  const up = v => Math.ceil(v - 1e-9);
  const up5 = v => up(Math.round(v * 1e4) / 1e4 * 20) / 20;   // next 0.05 metre
  function curtainBreakup(x) {
    const R = CURTAIN, w = num(x.w), h = num(x.h), p = num(x.p); if (!w || !h || !p) return null;
    const done = o => (o.total = o.fabric + o.lining + o.make + o.motor + o.fit, o);
    const r = Math.round, ft = up(r(w / 12 * 100) / 100), astar = R[x.l] || 0;
    if (x.t === 'roman') {
      const parts = up(w / 48), m = up5(parts * Math.floor((h + 30) / 39.36 * 100 + 1e-9) / 100);
      return done({ m, parts, ft, fabric: r(m * p), lining: r(m * astar), make: ft * R.romanChannel + r(r(w * h / 144 * 100) / 100 * R.romanStitch), motor: 0, fit: R.fit });
    }
    const arabian = x.s === 'arabian' || x.s === 'arabianu', parts = up(w / (x.s === '2pleat' ? 30 : 20)), m = up5((h + 12) / 39.36 * parts);
    const track = isMot(x) ? ft * (arabian ? R.motorArabian : R.motorOther)
      : ft * R.channel + (arabian ? (parts * 10 + 4) * R.threadRunner : (parts * 5 + 4) * R.runner) + 2 * R.endCap + up(w / 24) * R.bracket + R.making;
    const hang = w <= 96 ? R.hangSmall : w <= 192 ? R.hangMedium : R.hangLarge;
    return done({ m, parts, ft, fabric: r(m * p), lining: r(m * astar), make: track + parts * (x.s === 'arabianu' ? R.stitchArabianU : R.stitch), motor: isMot(x) ? R.motor : 0, fit: hang + (isMot(x) ? R.fitMotor : R.fit) });
  }
  const curtainPrice = x => { const b = curtainBreakup(x); return b ? b.total : 0; };

  const blindType = k => BLIND_TYPES.find(t => t[0] === k) || BLIND_TYPES[0];
  const edited = v => v !== undefined && v !== null && v !== '';

  /* x = {w, h, t (blind key), o: 'manual'|'motor', pl: '0'|'1', p (optional own ₹/sq ft)} → details, or null */
  function blindPrice(x) {
    const R = BLIND, w = num(x.w), h = num(x.h); if (!w || !h) return null;
    const ty = blindType(x.t), mot = !!ty[3] && x.o === 'motor', pl = !!ty[4] && x.pl === '1';
    const area = w * h / 144, sq = Math.max(Math.ceil(+(area * 4).toFixed(6)) / 4, R.min);
    const rate = edited(x.p) ? num(x.p) : ty[2];
    const blind = sq * rate, pel = pl ? sq * R.pelmet : 0, motor = mot ? R[ty[3]] : 0, fit = mot ? R.insm : R.ins;
    return { ty, mot, pl, sq, rate, blind, pel, motor, fit, tot: blind + pel + motor + fit };
  }

  window.CUBE = { CURTAIN, CURTAIN_STYLES, curtainBreakup, BLIND_TYPES, BLIND, curtainPrice, blindPrice, blindType, isCurtainMotor: isMot };
})();
