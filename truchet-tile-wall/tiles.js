/* Truchet-tile-wall.js
   Draws one arc Truchet tile from a row of tiles.csv, on a plain 2D canvas.

   The tile, in its own frame (S = tile size, r = S/2):
     - "yay": arcs around the top-left (0,0) and bottom-right (S,S) corners
     - "nay": the same tile turned a quarter turn clockwise
     - flipped = yes: turned another half turn (stuck upside down on the wall)
     - top disc (around 0,0): highlighter. lime = to learn, pink = to meet people, orange = off the poster
     - bottom disc (around S,S): pen lines from the arc out to the corner. squiggly = art, straight = tech
     - the name runs along the band between the arcs
*/
const TW = (() => {
  const INK = '#1f1d24', CARD = '#fffefa', EDGE = '#d6d1c4';
  const HL = { lime: '#ffe600', pink: '#ff5f9c', orange: '#ff982d' };   // flat versions of Aditi's highlighters, for the small extras

  // Aditi's hand-drawn pieces (from Procreate): highlighter textures and pen strokes.
  // Until they have loaded (or if they fail to), tiles fall back to flat colour and drawn lines.
  let TEX = null, STK = null;
  function load(base) {
    base = base || 'img/';
    const img = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = base + src; });
    return Promise.all([img('fill-yellow.webp'), img('fill-pink.webp'), img('fill-orange.webp'), img('strokes.png'),
      fetch(base + 'strokes.json').then(r => r.json()).catch(() => null)])
      .then(([y, p, o, sheet, meta]) => {
        if (y && p && o) TEX = { lime: y, pink: p, orange: o };
        if (sheet && meta) STK = { sheet, list: meta.strokes, tile: meta.tile };
      });
  }
  const FONT = "'Nunito','Noto Sans Devanagari',sans-serif";
  const HAND = "'babyjorl','Noto Sans Devanagari','Nunito',sans-serif";   // Aditi's handwriting, for the names on the tiles
  const PI = Math.PI;

  // "pink+lime" -> ['pink','lime']
  const colours = s => (s && s !== 'none') ? s.split('+').map(x => x.trim()).filter(x => HL[x]) : [];

  // the pen lines in the bottom disc, as a list of 'q' (squiggly) and 's' (straight)
  function lineKinds(t) {
    const st = +t.straight || 0, sq = +t.squiggly || 0;
    if (st || sq) {
      const n = st + sq, out = Array(n).fill('s');
      for (let i = 0; i < sq; i++) out[Math.floor((i + .5) * n / sq)] = 'q';
      return out;
    }
    if (t.bottom === 'art') return Array(9).fill('q');
    if (t.bottom === 'tech') return Array(9).fill('s');
    if (t.bottom === 'mix') return [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => i % 2 ? 's' : 'q');
    return [];
  }

  // a small random number that is the same every time for the same tile
  function rng(seed) {
    let s = (seed * 9301 + 49297) % 233280;
    return () => (s = (s * 9301 + 49297) % 233280) / 233280;
  }

  // a highlighter wedge of a quarter disc
  function wedge(ctx, cx, cy, rad, a0, a1, col) {
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, rad, a0, a1); ctx.closePath();
    ctx.fillStyle = HL[col]; ctx.fill();
  }
  // a quarter disc split into equal wedges, one per colour, coloured with Aditi's highlighter texture
  function quarter(ctx, cx, cy, rad, a0, cols) {
    cols.forEach((c, i) => {
      const b0 = a0 + i * (PI / 2) / cols.length, b1 = a0 + (i + 1) * (PI / 2) / cols.length + .002;
      if (!TEX || !TEX[c]) return wedge(ctx, cx, cy, rad, b0, b1, c);
      ctx.save();
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, rad, b0, b1); ctx.closePath(); ctx.clip();
      ctx.translate(cx, cy); ctx.rotate(a0);           // the texture's own corner is its top-left
      const sz = rad * 1.0625 * 1.05; ctx.drawImage(TEX[c], 0, 0, sz, sz);
      ctx.restore();
    });
  }

  // one of Aditi's pen strokes, laid from the arc (u0) out to the tile's edge (u1), at sideways offset d
  function handStroke(ctx, S, kind, d, u0, u1, rand) {
    const k = S / STK.tile, need = (u1 - u0) / k;
    const c = STK.list.filter(s => s.kind === kind).sort((a, b) => Math.abs(a.len - need * 1.08) - Math.abs(b.len - need * 1.08));
    const s = c[Math.floor(rand() * Math.min(3, c.length))];
    ctx.save(); ctx.translate(u0, d);
    ctx.scale((u1 - u0) * 1.08 / s.len, k * (rand() < .5 ? -1 : 1));   // stretch along the line to fit; keep the wiggle's size
    ctx.rotate(-s.angle);
    ctx.drawImage(STK.sheet, s.x, s.y, s.w, s.h, -s.ax, -s.ay, s.w, s.h);
    ctx.restore();
  }
  function marker(ctx, fn) {
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .92; fn(); ctx.restore();
  }
  function pen(ctx, S, w) { ctx.strokeStyle = INK; ctx.lineWidth = S * (w || .014); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; }

  // a spiral: pink outside, lime inside, pen spiral over it (अभिनय's tile)
  function spiral(ctx, S, cx, cy, R) {
    marker(ctx, () => { ctx.beginPath(); ctx.arc(cx, cy, R * .62, 0, 2 * PI); ctx.fillStyle = HL.lime; ctx.fill(); });
    pen(ctx, S, .012); ctx.beginPath();
    for (let a = 0; a <= 2.6 * 2 * PI; a += .12) {
      const rr = R * a / (2.6 * 2 * PI);
      a ? ctx.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)) : ctx.moveTo(cx, cy);
    }
    ctx.stroke();
  }

  function top(ctx, t, S) {
    const r = S / 2, cols = colours(t.top), sp = t.special;
    if (sp === 'petals') {   // Palak: the top fill drawn as petals
      for (let i = 0; i < 5; i++) {
        const a = (i + .5) * (PI / 2) / 5;
        ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(r * .5, 0, r * .42, r * .13, 0, 0, 2 * PI);
        marker(ctx, () => { ctx.fillStyle = HL[cols[0] || 'pink']; ctx.fill(); });
        pen(ctx, S, .008); ctx.stroke(); ctx.restore();
      }
      return;
    }
    if (cols.length) marker(ctx, () => quarter(ctx, 0, 0, r, 0, sp === 'spirals' ? ['pink'] : cols));
    if (sp === 'spirals') spiral(ctx, S, r * .36, r * .36, r * .3);
    if (sp === 'heart') {    // Antariksh: a heart on the top disc
      ctx.save(); ctx.translate(r * .42, r * .42); ctx.rotate(-PI / 4);
      const h = r * .3; pen(ctx, S, .013); ctx.beginPath();
      ctx.moveTo(0, h * .45);
      ctx.bezierCurveTo(-h * 1.1, -h * .2, -h * .45, -h * .95, 0, -h * .38);
      ctx.bezierCurveTo(h * .45, -h * .95, h * 1.1, -h * .2, 0, h * .45);
      ctx.stroke(); ctx.restore();
    }
  }

  function bottom(ctx, t, S, seed) {
    const r = S / 2, sp = t.special, fills = colours(t.bottom_fill);
    if (sp === 'stripes') {  // Ayushman: alternating pink, lime and blank stripes
      const cyc = ['pink', 'lime', null], n = 6;
      marker(ctx, () => {
        for (let i = 0; i < n; i++) {
          const c = cyc[i % 3]; if (!c) continue;
          ctx.beginPath(); ctx.arc(S, S, r * (n - i) / n, PI, 1.5 * PI); ctx.arc(S, S, r * (n - i - 1) / n, 1.5 * PI, PI, true);
          ctx.closePath(); ctx.fillStyle = HL[c]; ctx.fill();
        }
      });
      return;
    }
    if (sp === 'spirals') {
      marker(ctx, () => quarter(ctx, S, S, r, PI, ['pink']));
      spiral(ctx, S, S - r * .36, S - r * .36, r * .3);
      return;
    }
    if (fills.length) marker(ctx, () => quarter(ctx, S, S, r, PI, fills));

    // pen lines, drawn in the corner's own frame: u runs from the arc (u = -r) out to the corner (u = 0)
    ctx.save(); ctx.translate(S, S); ctx.rotate(PI / 4); pen(ctx, S);
    const rand = rng(seed);
    if (sp === 'wave') {     // Vedant: one big wave
      ctx.beginPath();
      for (let u = -r + S * .01; u <= 0; u += S * .006) ctx.lineTo(u, r * .2 * Math.sin((u + r) / r * 2 * PI) * Math.min(1, (u + r) / (r * .25)));
      ctx.stroke(); ctx.restore(); return;
    }
    ctx.beginPath(); ctx.arc(0, 0, r, 0, 2 * PI); ctx.clip();   // keep the lines inside the disc
    const kinds = lineKinds(t), n = kinds.length, D = r * (n > 7 ? .64 : .58);
    kinds.forEach((k, i) => {
      const d = n > 1 ? -D + 2 * D * i / (n - 1) : 0;
      if (STK) return handStroke(ctx, S, k, d, -Math.sqrt(r * r - d * d) - S * .01, -Math.abs(d) + S * .01, rand);
      const u0 = -Math.sqrt(r * r - d * d) + S * .006, u1 = -Math.abs(d) + S * .004;
      ctx.beginPath();
      if (k === 'q') {
        const A = S * (.02 + rand() * .008), L = S * (.07 + rand() * .015), ph = rand() * 2 * PI;
        for (let u = u0; u <= u1; u += S * .005) {
          const ease = Math.min(1, (u - u0) / (S * .05));
          ctx.lineTo(u, d + A * ease * Math.sin(ph + 2 * PI * (u - u0) / L) - A * ease * Math.sin(ph));
        }
      } else { ctx.moveTo(u0, d); ctx.lineTo(u1, d); }
      ctx.stroke();
      ctx.beginPath(); ctx.arc(u0, d, S * .015, 0, 2 * PI); ctx.fillStyle = INK; ctx.fill();   // the pen dot where the line starts
    });
    ctx.restore();
  }

  function nameText(ctx, t, S) {
    let txt = t.name || '';
    if (!txt) return;
    ctx.save(); ctx.translate(S / 2, S / 2); ctx.rotate(-PI / 4);
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let sz = S * (txt === '?' ? .3 : .25);
    ctx.font = sz + 'px ' + HAND;
    const max = S * (t.special === 'twice' ? .86 : 1.08), w = ctx.measureText(txt).width;
    if (w > max) { sz *= max / w; ctx.font = sz + 'px ' + HAND; }
    // a hairline of ink round the letters, so they have the weight of a pen
    ctx.strokeStyle = INK; ctx.lineWidth = Math.min(sz * .07, S * .011);   // the same pen weight on every name ctx.lineJoin = 'round';
    const put = (x, y) => { ctx.fillText(txt, x, y); ctx.strokeText(txt, x, y); };
    if (t.special === 'twice') {   // Jashvi: written twice, once each way up
      put(0, -sz * .55);
      ctx.rotate(PI); put(0, -sz * .55);
    } else put(0, sz * .05);
    ctx.restore();
  }

  // draw tile t with its top-left corner at the current origin, S pixels wide.
  // show: which parts to draw (all by default), for the small icons
  function draw(ctx, t, S, show) {
    show = show || { card: 1, top: 1, bottom: 1, arcs: 1, name: 1 };
    const seed = (+t.row || 0) * 31 + (+t.col || 0) * 7 + 3;
    ctx.save();
    if (show.card) {
      ctx.fillStyle = CARD; ctx.fillRect(0, 0, S, S);
      ctx.strokeStyle = EDGE; ctx.lineWidth = Math.max(.6, S * .008); ctx.strokeRect(0, 0, S, S);
    }
    ctx.beginPath(); ctx.rect(0, 0, S, S); ctx.clip();
    ctx.translate(S / 2, S / 2);
    ctx.rotate((t.ai === 'nay' ? PI / 2 : 0) + (t.flipped === 'yes' ? PI : 0));
    ctx.translate(-S / 2, -S / 2);
    if (show.top) top(ctx, t, S);
    if (show.bottom) bottom(ctx, t, S, seed);
    if (show.arcs) {
      ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.2, S * .034); ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.arc(0, 0, S / 2, 0, PI / 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(S, S, S / 2, PI, 1.5 * PI); ctx.stroke();
    }
    if (show.name) nameText(ctx, t, S);
    ctx.restore();
  }

  // a tile drawn on its own little canvas (for cards, the legend and make yours)
  function canvas(t, cssPx, show, pad) {
    const dpr = Math.min(3, window.devicePixelRatio || 1), c = document.createElement('canvas');
    pad = pad || 0;
    c.width = c.height = Math.round((cssPx) * dpr);
    c.style.width = c.style.height = cssPx + 'px';
    const ctx = c.getContext('2d'); ctx.scale(dpr, dpr); ctx.translate(pad, pad);
    draw(ctx, t, cssPx - 2 * pad, show);
    return c;
  }

  return { load, draw, canvas, colours, lineKinds, HL, INK, FONT };
})();
