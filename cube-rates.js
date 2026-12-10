/* Cube Furnishing shop rates and price rules – ONE place for the website.
   Used by the curtain price calculator, the blinds price calculator and the online order form.
   Change a rate here and all three pages update together. */
(function () {
  const num = v => { const x = parseFloat(v); return isFinite(x) && x > 0 ? x : 0; };

  /* Curtains and fabric Roman blinds (same as the Cube Quote app; Roman height allowance as on the website) */
  const CURTAIN = { fw: 54, full: 2.7, sa: 100, bo: 180, st: 300, ins: 250, rs: 150, rpw: 48, rha: 14, hem: 12, stm: 650, motor: 6000, insm: 1000 };

  /* Blinds: [key, name, starting rate per sq ft, motor price key, pelmet allowed] */
  const BLIND_TYPES = [
    ['roller', 'Roller blinds', 80, 'm1', 1], ['printed', 'Roller blinds – customized printed', 170, 'm1', 1], ['zebra', 'Zebra blinds', 150, 'm1', 0], ['wooden', 'Wooden blinds', 250, 'm2', 0],
    ['honey', 'Honeycomb blinds', 375, 'm2', 0], ['venetian', 'Venetian blinds', 150, '', 0], ['roman', 'Roman blinds', 360, '', 0], ['triple', 'Shangri-La (triple shade) blinds', 250, 'm1', 0], ['vertiduo', 'Vertiduo blinds', 625, 'm3', 0], ['chick', 'Chick blinds', 130, '', 0]];
  const BLIND = { pelmet: 40, m1: 6500, m2: 12000, m3: 14000, ins: 250, insm: 800, min: 12, gst: 18 };

  const isMot = x => x.t !== 'roman' && x.o === 'motor';

  /* x = {w, h, p (fabric ₹/m), t: 'curtain'|'roman', o: 'manual'|'motor', l: ''|'satin'|'blackout'} → total ₹, or 0 if not enough data */
  function curtainPrice(x) {
    const R = CURTAIN, w = num(x.w), h = num(x.h), p = num(x.p); if (!w || !h || !p) return 0;
    let panels, cut, make;
    if (x.t === 'roman') { panels = Math.ceil(w / R.rpw); cut = panels * (h + R.rha); make = Math.ceil(w * h / 144) * R.rs; }
    else { panels = Math.ceil(w * R.full / R.fw); cut = panels * (h + R.hem); make = Math.ceil(w / 12) * (isMot(x) ? R.stm : R.st); }
    const m = Math.ceil(cut * 0.0254 * 2) / 2;
    const lin = x.l === 'satin' ? m * R.sa : x.l === 'blackout' ? m * R.bo : 0;
    return m * p + lin + make + (isMot(x) ? R.motor + R.insm : R.ins);
  }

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

  window.CUBE = { CURTAIN, BLIND_TYPES, BLIND, curtainPrice, blindPrice, blindType, isCurtainMotor: isMot };
})();
