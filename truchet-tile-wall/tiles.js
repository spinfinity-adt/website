/* Truchet-tile-wall.js
   Draws one arc Truchet tile from a row of tiles.csv, on a plain 2D canvas.

   The tile, in its own frame (S = tile size, r = S/2):
     - "yay": arcs around the top-left (0,0) and bottom-right (S,S) corners
     - "nay": the same tile turned a quarter turn clockwise
     - flipped = yes: turned another half turn (stuck upside down on the wall)
     - flipped = discs: the two discs were filled the other way round, but the name is the right way up
     - pattern: how the top disc is coloured (stripes, dots, rings...); without one, an equal wedge per colour
     - lines: the pen lines in the order they sit, s = straight, q = squiggly (zigzags count as squiggly); a * in front fans them from the corner
     - px, py: the middle of the tile in img/board.jpg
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
    if (t.lines) return t.lines.replace('*', '').split('');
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
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * PI); ctx.fillStyle = CARD; ctx.fill();
    marker(ctx, () => { ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * PI); ctx.fillStyle = HL.lime; ctx.fill(); });
    pen(ctx, S, .012); ctx.beginPath();
    for (let a = 0; a <= 2.6 * 2 * PI; a += .12) {
      const rr = R * a / (2.6 * 2 * PI);
      a ? ctx.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)) : ctx.moveTo(cx, cy);
    }
    ctx.stroke();
  }

  // which way the tile is turned: nay is a quarter turn, the discs the other way round (or upside down) a half turn
  const turned = t => t.flipped === 'yes' || t.flipped === 'discs';
  const turn = t => (t.ai === 'nay' ? PI / 2 : 0) + (turned(t) ? PI : 0);

  // the colouring patterns people used, for a disc of radius 1 with its corner at 0,0. x runs along the wall, y up or down it.
  // each entry is the path of the second colour over the first
  const dot = (c, x, y, r) => { c.moveTo(x + r, y); c.arc(x, y, r, 0, 2 * PI); };
  const ringOf = (c, a, b) => { c.moveTo(b, 0); c.arc(0, 0, b, 0, PI / 2); c.lineTo(0, a); c.arc(0, 0, a, PI / 2, 0, true); c.closePath(); };
  const star = (c, x, y, r) => { for (let i = 0; i <= 10; i++) { const a = i * PI / 5 - .3, q = i % 2 ? r * .42 : r; c[i ? 'lineTo' : 'moveTo'](x + q * Math.cos(a), y + q * Math.sin(a)); } c.closePath(); };
  const bar = (c, x, y, w, h, a) => { const C = Math.cos(a), N = Math.sin(a); [[-w, -h], [w, -h], [w, h], [-w, h]].forEach(([u, v], i) => c[i ? 'lineTo' : 'moveTo'](x + u * C - v * N, y + u * N + v * C)); c.closePath(); };
  const PATTERN = {
    vband: c => c.rect(.42, 0, .6, 1),
    vstripe: c => c.rect(.45, 0, .2, 1),
    vstripes: c => [.12, .38, .64, .88].forEach(x => c.rect(x, 0, .13, 1)),
    hband: c => c.rect(0, .5, 1, .5),
    outer: c => ringOf(c, .6, 1),
    inner: c => ringOf(c, .68, 1),
    ring: c => ringOf(c, .6, .74),
    arcs: c => { ringOf(c, .2, .34); ringOf(c, .48, .62); ringOf(c, .76, .88); },
    stripes: (c, k) => [-.75, -.45, -.15, .15, .45, .75].forEach(o => bar(c, .5 + o * .7, .5 + o * .7 * k, 1.2, .07, -k * PI / 4)),
    chord: c => { c.moveTo(.82, 0); c.lineTo(.04, 1); c.lineTo(1, 1); c.lineTo(1, 0); c.closePath(); },
    blob: c => { c.moveTo(0, .3); c.quadraticCurveTo(.35, .34, .56, .26); c.quadraticCurveTo(.36, .6, 0, .52); c.closePath(); },
    edge: c => { c.rect(0, .03, 1, .13); for (let i = 0; i < 6; i++) { c.rect(.2, .24 + i * .12, .05, .07); c.rect(.07, .24 + i * .12, .05, .07); } },
    fewdots: c => [.3, .62, .95, 1.28].forEach(a => dot(c, .76 * Math.cos(a), .76 * Math.sin(a), .05)),
    dots: c => [[.15, .15], [.45, .12], [.75, .16], [.28, .4], [.58, .38], [.84, .42], [.12, .62], [.44, .64], [.68, .62], [.26, .86]].forEach(([x, y]) => dot(c, x, y, .065)),
    finedots: c => { for (let i = 0; i < 80; i++) { const q = 1 - .6 * Math.pow((i * .7549) % 1, 1.6), a = ((i * .5698) % 1) * PI / 2; dot(c, q * Math.cos(a), q * Math.sin(a), .02); } },
    stars: c => [[.2, .22, .2], [.66, .2, .19], [.45, .58, .2], [.1, .74, .17]].forEach(v => star(c, ...v)),
    flecks: c => [[.2, .12, .16], [.62, .1, .2], [.36, .32, .2], [.78, .34, .16], [.14, .5, .14], [.54, .56, .22], [.2, .8, .16]].forEach(([x, y, w]) => bar(c, x, y, w, .055, -.6)),
    dashes: c => { c.moveTo(1, 0); c.lineTo(.6, 0); c.lineTo(.8, .6); c.lineTo(1, .6); c.moveTo(0, 1); c.lineTo(0, .7); c.lineTo(.5, .8); c.lineTo(.5, 1);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) bar(c, .12 + i * .16 + j * .03, .14 + j * .22, .03, .07, .3); },
    wiggle: c => c.rect(.2, .58, .2, .2),
    sun: c => [[.16, .14], [.5, .1], [.8, .2], [.14, .5], [.82, .5], [.2, .8], [.5, .8]].forEach(([x, y]) => bar(c, x, y, .12, .07, -.7)),
    half: c => { c.moveTo(.12, 1); c.lineTo(1, 0); c.lineTo(1, 1); c.closePath(); }
  };
  // an ink line across the disc, wiggling as it goes
  function wiggly(ctx, pts, amp, n) {
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const [x, y, nx, ny] = pts(i / 60), w = amp * Math.sin(i / 60 * n * 2 * PI);
      ctx.lineTo(x + nx * w, y + ny * w);
    }
    ctx.stroke();
  }
  const around = q => u => { const a = .04 + u * (PI / 2 - .08); return [q * Math.cos(a), q * Math.sin(a), Math.cos(a), Math.sin(a)]; };
  function patterned(ctx, t, S, cols) {
    const r = S / 2, nay = t.ai === 'nay', half = turned(t), p = t.pattern, path = PATTERN[p];
    ctx.save();
    ctx.rotate(-turn(t)); ctx.scale(nay !== half ? -1 : 1, half ? -1 : 1);   // back to the wall's own directions, disc towards +x +y
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, 0, PI / 2); ctx.closePath(); ctx.clip();
    const fill = c => { if (c) marker(ctx, () => quarter(ctx, 0, 0, r, 0, [c])); };
    // one colour only: stripes and dots are drawn straight on the card
    const over = cols[1] || (['stripes', 'dots'].includes(p) ? cols[0] : null);
    if (cols[1] || over !== cols[0]) fill(cols[0]);
    if (path && (over || p === 'half')) {
      ctx.save(); ctx.beginPath(); ctx.save(); ctx.scale(r, r); path(ctx, nay ? -1 : 1); ctx.restore(); ctx.clip();
      ctx.fillStyle = CARD; ctx.fillRect(0, 0, r, r); fill(over); ctx.restore();
    }
    ctx.scale(r, r); ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = .03;
    if (p === 'penwaves') { ctx.strokeStyle = '#2f7fa8'; [.2, .42, .64, .85].forEach((q, i) => wiggly(ctx, around(q), .035, 3 + i * 2)); }
    if (p === 'squiggles') [.3, .55, .78].forEach((q, i) => wiggly(ctx, around(q), .03, 3 + i * 2));
    if (p === 'wave') { ctx.lineWidth = .07; wiggly(ctx, u => [.82 - u * .72, .62 - u * .54, -.6, .8], .07, 3.5); }
    if (p === 'wiggle') wiggly(ctx, u => [.02 + u * .7, .14 + u * .5, -.6, .8], .05, 3.5);
    if (p === 'half') { ctx.beginPath(); ctx.moveTo(.12, 1); ctx.lineTo(1, 0); for (let i = 1; i < 6; i++) { const u = i / 6; ctx.moveTo(.12 + .88 * u, 1 - u); ctx.lineTo(.12 + .88 * u + .6, 1 - u + .5); } ctx.stroke(); }
    if (p === 'sun') {
      ctx.beginPath(); ctx.arc(.45, .42, .14, 0, 2 * PI);
      for (let i = 0; i < 5; i++) { const a = i * PI * .4 + .3; ctx.moveTo(.45 + .18 * Math.cos(a), .42 + .18 * Math.sin(a)); ctx.lineTo(.45 + .28 * Math.cos(a), .42 + .28 * Math.sin(a)); }
      ctx.stroke();
    }
    ctx.restore();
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
    if (t.pattern) return patterned(ctx, t, S, cols);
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

    if (sp === 'rings') {    // Milovate: orange rings on the yellow disc
      ctx.save(); ctx.beginPath(); ctx.arc(S, S, r, 0, 2 * PI); ctx.clip();
      [[.16, .2, 1], [.5, .16, 0], [.8, .22, 1], [.2, .56, 0], [.5, .52, 1], [.76, .54, 0], [.18, .84, 1]].forEach(([x, y, ring]) => {
        ctx.beginPath(); ctx.arc(S - x * r, S - y * r, r * (ring ? .09 : .06), 0, 2 * PI);
        ctx.strokeStyle = ctx.fillStyle = HL.orange; ctx.lineWidth = r * .06; ring ? ctx.stroke() : ctx.fill();
      });
      ctx.restore(); return;
    }

    // pen lines, drawn in the corner's own frame: u runs from the arc (u = -r) out to the corner (u = 0)
    ctx.save(); ctx.translate(S, S); ctx.rotate(PI / 4); pen(ctx, S);
    const rand = rng(seed);
    if (sp === 'wave') {     // Vedant: one big wave
      ctx.beginPath();
      for (let i = 0; i <= 400; i++) {   // back and forth between the arc and the edge, all the way across
        const d = r * (-.8 + 1.6 * i / 400), a = -Math.sqrt(r * r - d * d) * .93, b = -Math.abs(d) - r * .04;
        ctx.lineTo(a + (b - a) * (.5 + .5 * Math.sin(i / 400 * 11 * 2 * PI)), d);
      }
      ctx.stroke(); ctx.restore(); return;
    }
    ctx.beginPath(); ctx.arc(0, 0, r, 0, 2 * PI); ctx.clip();   // keep the lines inside the disc
    const kinds = lineKinds(t), n = kinds.length, D = r * (n > 7 ? .64 : .58);
    if ((t.lines || '')[0] === '*') {   // lines fanned out from the corner
      kinds.forEach((k, i) => {
        ctx.save(); ctx.rotate(-PI / 4 + (i + .5) * (PI / 2) / n);
        if (STK) handStroke(ctx, S, k, 0, -r, -S * .01, rand); else { ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(0, 0); ctx.stroke(); }
        ctx.restore();
      });
      ctx.restore(); return;
    }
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
    ctx.save(); ctx.translate(S / 2, S / 2); ctx.rotate(-PI / 4 + (t.flipped === 'discs' ? PI : 0));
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
    ctx.rotate(turn(t));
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
