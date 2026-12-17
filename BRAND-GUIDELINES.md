# Spinfinity — Brand & Design Guidelines

**Source of truth for spinfinity.in.** Use it anywhere: paste into Claude Code, attach to a chat, keep in a Project. Verified against the live repo (`spinfinity-adt/website`, commit `c9a8bbe`) on **2026-11-12**, after the gallery, About, Blog and Projects pages were reworked. Where the live site and older notes disagree, **the live site wins**; undecided items are in §11.

---

## 1. What Spinfinity is

Aditi Bhat's practice — hula hoops, poi, flow arts and data storytelling as a way into math, movement, art and performance. The site has a **dual identity**: an educator side (workshops, student work) and a creative-practitioner side (creative code, data performances, LED/fire). On the Projects page these are the two headings, in her words: **learning engagements** and **creative tech**.

Tagline, verbatim: *using the hula hoop as a portal to explore the worlds of math, movement, art and data.*

"ADT" is Aditi's nickname, and she has long thought of it as art, design/data, technology. That idea is where the project categories in §6 come from.

---

## 2. Palette (canonical)

Color Hunt `FFBD35-3FA796-8267BE-502064`. Exposed as CSS tokens; **every component reads tokens, never hardcoded hex**, so one theme block restyles the whole site.

| Role | Token | Hex | Use |
|---|---|---|---|
| **Primary** | `--accent2` | `#502064` deep purple | CTAs, "spin" in hero wordmark, links, card borders, primary emphasis |
| **Secondary** | `--accent1` | `#3FA796` teal | graphics, fills |
| Secondary (text) | `--accent1-text` | `#2E7A6E` | teal **on text**, heading underlines, offset shadows. Darkened to pass WCAG AA on paper. Use this, not `#3FA796`, for teal words incl. "finity" |
| **Accent — never on text** | `--accent3` | `#FFBD35` yellow | tape strips, selection highlight, small graphic accents. **Never colour text with this.** |
| **Supporting accent** | `--accent4` | `#8267BE` lilac | decoration, knot-tittles, hoop stripes. Avoid as body text (borderline contrast) |
| Ground | `--bg` | `#FBFBF8` paper | |
| Ink | `--text` | `#232730` | |

**Contrast rule:** anything on text must pass AA (4.5:1) on `#FBFBF8`. Teal fails as text → use `--accent1-text`.

**One deliberate exception — orange `#F26A1B`.** It is used only as the **math** colour in the project hoops (§6). Aditi chose it on purpose because math is central and needed a colour of its own. It is not a general brand colour: don't use it for chrome, text or backgrounds. Other warm, kraft, cream or orange tones stay out.

**Why this palette:** deliberately differentiates from papercranelab.com (teal/pink/yellow in a bright *candy* register, where Aditi is Lab Manager). Spinfinity sits in a deep-register **plum + teal**, ink-forward, colour-as-annotation.

---

## 3. Typography (canonical)

- **Display / headings / logo:** **Excon** (Alisa Nowak / Indian Type Foundry, via Fontshare, ITF Free Font License, **self-hosted** at `/fonts/excon-500.woff2`, `-700.woff2`). Token `--display`.
- **Everything else (body, UI, nav, labels):** **Nunito**. Token `--hand`.
- **Rejected display faces:** Rozha One, Bricolage Grotesque, Space Grotesk, Syne, Fraunces, DM Serif Display, Instrument Serif, Kalam. Spectral is not in the stylesheet.

**Heading style (all themes):** Excon 700 in ink (cream on dark), with **one word in purple** and a short **tilted teal underline** beneath (`110px × 4px`, `rotate(-1.2deg)`, `--accent1-text`). Eyebrows and section labels are small teal caps (Nunito 800, `.8rem`, letter-spaced). Aditi asked for paper headings to match the bold used on the dark pages.

---

## 4. Logo & wordmark

- **Mark — the "inspin knot":** a four-petal endless knot, one continuous woven path, built from one petal (`M66 54 C40 44 32 6 60 6 C88 6 80 44 54 54`) rotated 0/90/180/270° around (60,60), viewBox `-6 -6 132 132`, round caps. Deep purple strokes (`--mk-main`) with a teal drop shadow (`--mk-shadow`).
- **Wordmark "spinfinity":** lowercase, Excon. Hero: **"spin" = purple, "finity" = teal** on paper, with a draw-in underline.
- **The three i's** wear hairline inspin-knots as tittles (dotless-ı + `aria-label="spinfinity"`). Tittles render lilac.
- **One-colour fallback** exists for stamps, favicons, embroidery.

---

## 5. Themes (live state)

Set the class on `<body>`; edit the theme block in `styles.css` once to restyle every page wearing it.

| Class | Ground | Pages |
|---|---|---|
| `theme-paper` | paper `#FBFBF8` | home, about, blog, projects, math-creatures, hoop-trick-shapes, hoop-school-math-edition, hands-of-vizchitra, indiafoss2026 |
| `theme-studio` | warm ink-charcoal `#1c1a20`, faint grain, cream text | climate-stripes, mosaic-data-viz, hilbert-curve-cat, vibe-shift. Purple leads (`--accent2` lifted to `#b996ec`), teal supports; **no glows** — flat borders + offset shadows, "paper after dark" |
| `theme-light`, `theme-dusk` | — | **on no page.** Still in `styles.css` (dusk is also the `:root` default). Safe to retire — see §11 |

Aditi is happy with the dark pages as they are. Hands of Vizchitra has its own paper-artifact look (white ground, black ink, highlighter arcs) and is not on the cosmic palette.

**Nav bar** is one theme-independent gradient bar (plum→deep-teal, `#502064`→`#2E7A6E`), identical on every page. Nav wordmark: "spin" yellow, "finity" lifted lilac `#c9adf5`.

---

## 6. The paper look (shared component language)

Introduced 2026-11-12 across the gallery, About, Blog and Projects pages. Reuse these pieces before inventing new ones.

- **Full-width frame.** One shared left edge — the nav's gutter (`--gutter`) — so titles line up under the wordmark. Only running text is held to `--measure: 70ch`. Project pages use `<main class="frame">` with `<header class="proj-header split">` (title left, visual or action right).
- **No boxed cards.** (Changed 2026-12-08: she found boxed cards and pill tabs "very AI".) A project or post is shown as a **print**: the photo with a 9px white border and a soft shadow, no outline, no rounded box, no offset shadow. Title (Excon) and her line sit underneath in plain type; the whole thing is the link, no "open project →". Hover: the print lifts 3px and the title turns purple. No tilts or swings on hover.
- **Cards stay plain.** (Decided 2026-12-08.) Sheets and prints carry no extra decoration: no tape, tilt, folded corner or corner hoop on cards site-wide. The **hoop stripe** (a thin band in the five hoop colours) is kept in reserve for specific things, not for cards in general. Info sheets (e.g. Science Sante insights) are white paper with a soft shadow, square corners, no border.
- **Buttons and links are words**, not pills: bold purple with a teal underline (e.g. "shuffle", "save image", "download the postcard", the "more participatory data viz" links). Dropdowns are a single line to answer on.
- **Taped paper.** Photos, notes and drawings can sit as paper sheets with a small tape strip and a slight tilt (1–2°): the creature drawings, her intro notes, the About photo. Not for everything — the Blog's Truchet header is deliberately un-taped.
- **Tabs are plain words.** No pills, borders or fills. Inactive words are muted; the active one is ink with the **short tilted teal underline** (the heading underline). The colour key on Projects works the same way. Search is a single underline to write on, not a rounded box. (A hand-drawn pen circle, a highlighter stroke and slash-separated text were tried; she chose the underline.)
- **Index tabs for the views of one piece** (decided 2026-12-09, live on the participatory viz pages: Hands of Vizchitra, Science Sante Selfies, Oota Viz, Truchet-tile-wall.js). Each view is a coloured divider tab, like a notebook divider: square bottom, 6px rounded top, Nunito 800 about .86rem. The open tab rises (taller padding) and the 5px strip under the whole row takes its colour. **Tab names and order stay exactly as she wrote them**; tabs are words, not icons. Colours come **from the piece itself**: Hands of Vizchitra uses the five marker colours in key order (scroll develop `#3aa5e0`, fit collect `#f4e11e`, original design `#ff5bb0`, insights narrate `#ff8a3d`, postcard analyze `#7ed957`); Science Sante uses the face colours (with original `#e36f25`, code version `#53abe0`, insights `#f9dc4d`, make yours! `#4965af`, postcard `#ec494a`); Oota Viz uses site colours (scroll teal, fit purple, original yellow, insights orange, postcard lilac). Truchet-tile-wall.js uses only the three tile highlighters in turn (with original yellow `#ffe600`, code version pink `#ff5f9c`, insights orange `#ff982d`, make yours! yellow, postcard pink), each with dark text. The reading guide ("how to read" / "legend") always sits at the **right end in ink** `#232730`. Search sits on the line above the tabs, on the right. Postcard and instruction-sheet views fill the column. Oota Viz gained postcard and how to read views; Hands of Vizchitra's intro line sits under the hands, where the others keep their credits. Plain-word underline tabs stay for filters and section switches elsewhere.
- **Striped hoops.** A ring drawn as taped stripes, like a real hula hoop. This is the site's signature mark — see the per-page notes.
- **No tag pills.** Aditi finds topic tags "a little too AI" and meaningless. They are gone from Home, About, Blog and Projects. Don't reintroduce them; if something needs categorising, find a form that carries meaning (the hoops do).

### Cards, tabs and buttons — the spec (copy-paste)

The look: things on the page are **paper, not UI**. A card is a plain white sheet or a photographic print sitting on off-white paper. No outlines, no pills, no decoration. Colours: ground `#FBFBF8`, card `#FFFFFF`, ink `#232730`, muted `#5d616b`, border/line `#e5e3db`, purple `#502064`, teal-for-text `#2E7A6E`. Fonts: **Excon 700** for titles, **Nunito** for everything else.

**Card (an info sheet)**
- White, no border, corners 2px at most, padding about `16px 16px 18px`.
- Soft paper shadow only: `box-shadow: 0 1px 2px rgba(35,39,48,.12), 0 8px 18px rgba(35,39,48,.10)`.
- Title in Excon 700 (about 1–1.2rem, ink). Body in Nunito, about .9rem, muted.
- Space between cards about 22px.

**Card with a photo (a print)**
- The photo gets a **9px white border** (padding on a white box), with the same soft shadow. Image fills it with `object-fit: cover` (16:10 works well).
- Title and one line of text sit **underneath** the print in plain type, not inside a box.
- If it's clickable, the whole thing is the link. No "open project →" / "read more".
- Hover: the print lifts `translateY(-3px)`, its shadow deepens to `0 2px 4px rgba(35,39,48,.12), 0 14px 26px rgba(35,39,48,.14)`, and the title turns purple. Transition about .25s. No tilt, swing or scale.

**Tabs / filters**
- Plain words, Nunito 800, about 1rem. Inactive = muted; hover = ink.
- Active = ink, with a short **tilted teal underline** under the word: `height:4px; border-radius:4px; background:#2E7A6E; transform:rotate(-1.2deg)`, inset about .4rem from each side of the word, sitting just below it.
- No pill, border, fill or background on any state. Gap between tabs about 1.1–1.3rem.

**Buttons and links**
- Words, not pills: Nunito bold, purple `#502064`, underlined in teal (`text-decoration-color:#2E7A6E; text-decoration-thickness:2px; text-underline-offset:4–5px`). Hover = ink.
- Inputs and dropdowns are a single line to write on: no box, `border-bottom: 2px solid #e5e3db`, turning purple on focus.

**Don't**
- Purple outlines or hard offset shadows (`4px 4px 0`), rounded boxes, pill buttons or tag pills.
- Decorations on cards: tape, tilt, folded corners, corner hoops, colour stripes. (A hoop-colour stripe exists but is kept for specific things, not cards.)
- Glows, gradients on cards, or emoji/icons used as decoration.

**Where the card rules live (2026-12-09):** `styles.css` has them once, scoped to `.theme-paper`: **`.paper-card`** (sheet), **`.paper-print`** (print), **`.paper-title`** (turns purple when its link is hovered), and the shadows as `--paper-shadow` / `--paper-shadow-up`. Add the class to the element; don't copy the CSS into a page. Keyboard focus on a card link is a yellow outline (`:focus-visible`), with no box after a mouse click. The tab, link-button and line-input snippets below are **not** in `styles.css` yet: tabs are still being worked on.

```css
.card{background:#fff;border:0;border-radius:2px;padding:16px 16px 18px;
  box-shadow:0 1px 2px rgba(35,39,48,.12),0 8px 18px rgba(35,39,48,.10)}
.card h3{font-family:'Excon',sans-serif;font-weight:700;color:#232730}

.print{display:block;background:#fff;padding:9px;
  box-shadow:0 1px 2px rgba(35,39,48,.12),0 8px 18px rgba(35,39,48,.10);
  transition:transform .25s ease,box-shadow .25s ease}
.print img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}
a:hover .print{transform:translateY(-3px);
  box-shadow:0 2px 4px rgba(35,39,48,.12),0 14px 26px rgba(35,39,48,.14)}
a:hover .title{color:#502064}

.tab{position:relative;background:none;border:0;padding:.5rem .4rem;
  font:800 1rem/1 'Nunito',sans-serif;color:#5d616b;cursor:pointer}
.tab:hover{color:#232730}
.tab.active{color:#232730}
.tab::after{content:'';position:absolute;left:.4rem;right:.4rem;bottom:-.05rem;height:4px;
  border-radius:4px;background:#2E7A6E;transform:rotate(-1.2deg);opacity:0;transition:opacity .15s}
.tab.active::after{opacity:1}

.link-btn{background:none;border:0;padding:.35rem .1rem;font:700 .95rem 'Nunito',sans-serif;color:#502064;
  text-decoration:underline;text-decoration-color:#2E7A6E;text-decoration-thickness:2px;text-underline-offset:5px;cursor:pointer}
.link-btn:hover{color:#232730}

.line-input{background:transparent;border:0;border-bottom:2px solid #e5e3db;border-radius:0;padding:.45rem .1rem}
.line-input:focus{outline:0;border-bottom-color:#502064}
```

### Participatory viz pages — the shared layout (2026-12-09)

Hands of Vizchitra, Science Sante Selfies and Oota Viz share one layout; a new participatory viz (e.g. the Truchet tiles) follows it.

1. **Header:** title in the bold paper heading (one word purple) and, if the page has one, her one-line dek under it. On the right of the same line: **search** ("find your name…") if the piece has names, and any control that belongs to the piece (Oota's pause). A colour key, if the piece has one, sits on the left of that line.
2. **One row of index tabs**, full width, under the header — one tab per view, in her names and her order. The reading guide ("how to read" / "legend") is last, pushed to the **right end, in ink** `#232730` with paper text.
3. **The piece**, then the view's small muted hint line under it.
4. **Postcard and how-to-read views fill the column** (`width:100%`, no max-height), not a small centred image.
5. **Bottom section:** credits / her line about the piece (collaborators by name), then "More participatory data viz" links to the others.

**Index tab CSS** (each tab gets its colour as `--k` background and `--t` text; text must pass AA on its tab):

```css
.vb-views{flex:1 0 100%;display:flex;flex-wrap:wrap;gap:3px;align-items:flex-end;
  border-bottom:5px solid var(--cur,#3FA796);transition:border-color .18s ease}
.vb-views .vb-btn{font-family:var(--hand);font-size:.86rem;font-weight:800;letter-spacing:0;
  padding:.55rem .95rem .45rem;border:0;border-radius:6px 6px 0 0;
  background:var(--k);color:var(--t);opacity:.78;transition:padding .18s ease,opacity .18s ease}
.vb-views .vb-btn:hover{opacity:1}
.vb-views .vb-btn.active{opacity:1;padding-top:.85rem;padding-bottom:.6rem}
.vb-views .vb-btn:focus-visible{outline:2px solid var(--text);outline-offset:2px}
.vb-views .vb-btn[data-view="legend"]{--k:#232730;--t:#FBFBF8;margin-left:auto}
```

```js
// the strip under the tabs takes the open view's colour
(function(){var v=document.querySelector('.vb-views');if(!v)return;
  function cur(){var b=v.querySelector('.vb-btn.active');
    if(b)v.style.setProperty('--cur',getComputedStyle(b).getPropertyValue('--k'));}
  v.addEventListener('click',function(){setTimeout(cur,0)});cur();})();
```

**Tab colours come from the piece itself** (its markers, stickers, paper or faces), one per view, not from the site palette by default. Oota Viz is the exception (site colours). If the piece has fewer colours than views, the reading guide takes ink and no colour repeats.

### Per-page state

- **Home:** left text column + right-half bleed video (`/aditi-spiral.mp4`). Not yet moved onto the paper look above.
- **Math Creatures** (`theme-paper`): "the wall". Each drawing is a taped sheet, slightly tilted, straightening on hover. A child's first question to Math hangs off the drawing as a speech bubble ("asked math —"). Her intro note is the first sheet. Clicking opens a lightbox with description, questions and tags; there is no per-card "read more". Rows the sheet hasn't named show untitled.
- **Hoop Trick Shapes** (`theme-paper`): masonry of drawings, each with a flat offset shadow in its trick's colour (brand tokens only). Filter chips carry a small shape glyph (circle, cylinder, sphere, chakli spiral, figure-8). Shuffle re-deals.
- **About** (`theme-paper`): heading "Hello! I'm **Aditi Bhat**". Photo is taped. Roles are **one plain line** with tiny hoops between the words (not pills). "the hoop has taken me to" is **five striped hoops** (p5 sketch): the world's name in the centre and her note written inside the ring as curved tags, split only at her commas. Nothing moves until hover; then only the ring turns and the words stay still. The five worlds, with her tags (every separate thing is its own tag): **Movement** (lilac) — flow arts · animal behavior; **Mathematics** (orange) — topology · geometry in motion · numbers · rhythm · symmetry; **Physics & Astronomy** (green/teal) — seeing objects in the universe in motion; **Creative Tech** (purple) — creative coding · TouchDesigner · 3D visualization; **Learning Design** (yellow) — how we learn through the body · Embodied problem solving. Each hoop is one colour with a lighter tape stripe of the same colour, and the five colours are the same five as the project categories. The page ends with the hoops: the "come think with me" block was removed.
- **Blog** (`theme-paper`): title "infinite **poi-ssibilities**" in the bold heading style. Header is a two-column grid: title and her "I wish to challenge…" note (a taped sheet) stacked on the left, and **Truchet tiles** filling everything to the right, drawn as interlocking striped hoops. Post cards have no tags; each carries a small **poi flower** traced by a p5 sketch (`data-petals`, `data-spin` per card).
- **Projects** (`theme-paper`): picker `all / learning engagements / creative tech`, a colour key, then the two headings. Each project is a **print hanging from a hoop like a key ring**: the hoop sits on the print's top-left corner and threads through a punched hole (over the print and across the hole on one side, behind it on the other). Title and her description underneath. The hoop is a static SVG — **no animation**; on hover the hoop lifts with the print. No featured card; all prints are the same size. Tabs: all / learning engagements / creative tech / participatory viz, plus search and the clickable colour key.
  - **Hoop colours = what the project is made of.** Five categories: **art** `#FFBD35`, **data** `#3FA796`, **technology** `#502064`, **math** `#F26A1B`, **movement** `#8267BE`. Design was dropped (it applied to everything). Art was dropped and then brought back because the page needed one flowy category beside the four rigid ones.
  - Mapping is Aditi's, set in the `projects[]` array as `kind` and `made`. An empty `#proj-note` paragraph near the top is reserved for her note about the categorising; it stays hidden until she writes it.

### Tried and rejected (don't repeat)

- Lissajous hero canvas (Claude-generated, fought the ground). Cursor-chasing planet-cat.
- climate-stripes: scroll-driven ambient glow; a fixed "stripes rail" scrollbar.
- Pinned-bulletin-board / colour-cycling card borders on Math Creatures.
- Idle animation on hoops, and a coin-flip spin with text inside — "laggy and dizzying".
- Project image inside the hoop (too busy, too small); long horizontal project cards (too much white space); a whole ring floating above the tag instead of threading through it.
- Hoops as page navigation on Projects.
- Boxed cards with a purple border and teal offset shadow; pill tabs; a pen-circle mark on the active tab.
- Decorations on cards: washi tape, tape + tilt, folded corner, a tiny hoop through the corner, and the hoop stripe on every card ("too busy"). Page-level extras tried on Science Sante (drawings that react on hover; a "room as one face" sheet) were not taken up.
- Two-colour decorative hoops on About (a second colour reads as a second category), and leaving yellow out of a five-colour set.

---

## 7. p5.js and creative code on the site

- **Prefer Aditi's own code** over anything generated. The Blog's Truchet tiles come from `Truchet-Tiles/sketch.js` in the "Art – meet Math – meet Code" workshop repo (Aditi Bhat and Mathura, IndiaFOSS 2026): `github.com/MathuraMG/FOSS26-artcodemath`. When adapting her sketch, keep the logic as written and say exactly what was changed (there: instance mode, canvas fills its box, cleared background, save keys removed, arcs drawn as striped hoops, tile size 64).
- **Generated sketches are allowed only when tied to content** (hoops that hold her words, flowers on her posts), small, commented, and easy for her to rewrite. No generated background decoration.
- **Motion:** nothing moves on its own unless it is the piece itself. Hover-only, slow, and the sketch sleeps (`noLoop`) when idle. Honour `prefers-reduced-motion`.
- **Mechanics:** p5 `1.9.0` from cdnjs, **instance mode** whenever a page has more than one sketch. A sketch that overlays HTML should read element positions from the DOM so layout stays in HTML/CSS and text stays real text.
- Leave existing p5 pieces and data-encoding palettes alone; recolour only chrome. If a sketch draws text, use Nunito.

---

## 8. Hard technical constraints (don't break)

- Pure static HTML/CSS/JS on **GitHub Pages**, no build step. Repo `spinfinity-adt/website`.
- **`.nojekyll` is load-bearing** — disables Jekyll, whose `{{`/`{%` collides with p5.js. Never remove.
- **Images:**
  - Bulk/large images via **jsDelivr** pinned to a commit, never hotlinked from `raw.githubusercontent.com`.
  - Large galleries: small WebP thumbnails for the grid, full-res only in the lightbox. hoop-trick-shapes uses `thumbs/` built by `build.py`. math-creatures uses `math-creatures/thumbs/<File Name>.webp` (~720px wide) and loads full drawings from `spinfinity-adt/math-creatures@b1091f3`; bump the hash when drawings change and add a matching thumbnail (a card with no thumbnail falls back to the full image).
  - Never inline base64; extract to `images/`.
- Shared **nav + footer** are partials injected by `nav.js` into `#sf-nav-mount` / `#sf-footer-mount`; include `<script src="/nav.js"></script>` once. Exactly one footer per page — never hand-write one.
- **Data-driven pages:** add/reorder/remove one object in the page's array. `projects.html` fields: `name, url, img, desc, kind ("learning" | "tech"), made [art | data | technology | math | movement]`.
- **Shared cards, page-local everything else.** Paper cards (`.paper-card`, `.paper-print`) live once in `styles.css` (2026-12-09). The other paper-look pieces (tabs/chips, link buttons, tape, bold paper heading) still live in each page's own `<style>`, duplicated across pages — see §11 for consolidating.
- **Pipelines:** hoop-trick-shapes → add drawings to the images repo, run `build.py`, push. hands-of-vizchitra → `update-photos.py`. vibe-shift → frozen static gallery (`git revert ebcbe8d` restores uploads). math-creatures → data from a published Google Sheet, with a built-in fallback list.
- Vector authoring in **Affinity Designer** (not Photo — it rasterizes on merge).

---

## 9. Design principles, voice & how to work with Aditi

- **"Annotated reality"** is the design language *and* her practice: a quiet crafted ground + personality from her own hand-drawn circles, arrows and annotations over real photos. Personality comes from **her marks and her code**, not generated decoration.
- **Chrome must not outcompete content.**
- **Simple but striking. Don't over-engineer or over-"creativeize".** When she is unsure, the smaller idea usually wins.
- **Her copy is sacred — verbatim.** Never paraphrase, reword or "improve" it. Use her original wording over any tidied version. If a line reads oddly, flag it and let her decide. When she asks for copy, offer options; when she will write it herself, leave an empty slot.
- **Show, don't describe.** She reacts to rendered specimens. Build a mock she can open in the browser, with a switch between options, before touching real files. Iterate fast; she gives feedback from screenshots.
- **Brainstorm when she asks to.** Give a clear opinion and a recommendation, then one focused question — not a wall of options. Push back honestly (e.g. a category that applies to everything says nothing); she changes her mind when it's true.
- **Verify before handing over:** desktop (~1500–1600px), a mid width (~1050–1100px) and a phone (375px); confirm her visible text is unchanged.
- **Shipping:** she pushes to GitHub herself or through Claude Code. Chats can't push. Hand her the finished file(s), named so they can't be confused, and say exactly where each goes. Commit and push only when she says so.
- **Prefer targeted diffs** over regenerating whole files.
- **Voice:** playful math puns she flags herself ("poi-ssibilities", "sPInfinity"), rigorously humble, citation-rich (Francis Su, Eugenia Cheng, Strogatz, 4Es of cognition), credits collaborators by name, sits honestly with tensions (incl. ambivalence about AI). Pedagogy: anti-banking-model, embodied/feminist, circles-based, closes with personal letters to students.
- **Don't make her re-feed context** — this doc exists so decisions carry forward. Update it when a page changes.

---

## 10. Credit collaborators

Always credit collaborators. Carry forward whatever credits a page or piece already specifies (technical build, photography, studio collaborators, special thanks, Instagram handle), and ask for the wording when it isn't set. Known: Jagrut Amuri (build, photography), Last Theorem Studio and Gurman Bhatia (Climate Stripes), Mathura (Paper Crane Lab; co-ran the FOSS26 workshop).

---

## 11. Open / to reconcile (not yet decided)

**Waiting on Aditi's words**
1. **Projects note** about the journey of categorising — goes in the empty `#proj-note` paragraph.
2. **Truchet credit line** on the Blog: credited in a code comment only. Does she want a visible line, and in what words?
3. **climate-stripes** credit line reword; and its `<meta name="description">` still says "165 years" (the visible copy says 175).
4. **About:** "seeing objects the universe in motion" is in as written; it may be missing a word.
5. **Math Creatures:** eleven rows (RGH 18–28) have no name in the sheet; one name is spelled "Shreya'a Math Creature".

**Design questions**
6. **Project categories.** Art and data each sit on most projects, so hoops differ mainly by math, movement and technology. "Art" may get a better label later; she is keeping it for now.
7. **Hoop Trick Shapes glyphs** are Claude's placeholders; better drawn by her.
8. **About's left edge** sits further in than the other pages (it kept its centred column).
9. **Home** has not had the paper look; projects sub-pages `hoop-school-math-edition`, `hands-of-vizchitra`, `indiafoss2026`, `100-days-of-making` have not had the layout pass.
10. **Nav vs hero wordmark colours differ** (yellow/lilac on the bar, purple/teal on paper). Intentional or unify?

**Cleanup**
11. **Retire `theme-light` and `theme-dusk`** from `styles.css` (no page wears them; give `:root` paper defaults first).
12. **Move the shared paper-look CSS into `styles.css`** — cards are done (`.paper-card` / `.paper-print`, 2026-12-09). Still to move: bold paper heading, plain-word tabs, link buttons, line inputs, tape.
14. **Carry the new tabs and plain cards to the other pages.**
    - **Cards — done (pushed 2026-12-09; the APU Hoop Maps page itself is still local and not on Projects yet):** Projects (prints), Science Sante Selfies (insight sheets, face note, legend/postcard prints; its stacked old rules removed), Blog (post cards → sheets), Oota Viz (insight sheets, face note), Hoop School Math Edition (other editions → sheets; activity cards → prints, or sheets when there's no picture), APU Hoop Maps (map sheets: white, soft shadow, no frame — no 9px border because the highlights sit on the image). About: unused boxed-card CSS deleted.
    - **Tabs — done on the participatory viz pages** (Hands of Vizchitra, Science Sante Selfies, Oota Viz: index tabs, committed 2026-12-09). The new Truchet tiles page should follow the same layout.
    - **Cards — not done:** Hands of Vizchitra (`.icard`; waiting on whether it keeps its own look). Lightboxes/dialogs (Math Creatures and Hoop Trick Shapes `.lb`, Hoop School `.pop-box`, APU zoom) and Hoop School's `.callout` boxes were left as they are — not cards.
    - **Tabs, buttons, inputs, tag pills — not started** (on hold while she works on tabs): Math Creatures / Hoop Trick Shapes / APU chips, IndiaFOSS play/speed/"more" pills, Home CTAs, the footer's Instagram/Substack pills, Hoop School tag pills.
13. **Dead hero markup/CSS in `index.html`** (ink tittle attribute, overridden purple "finity" and gradient underline).
