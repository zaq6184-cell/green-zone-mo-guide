---
name: Green Zone MO Guide
description: 'A phone-first premium bento of jewel tiles over a pearl ground, for MOs on shift in the HKL Green Zone. "Right patient. Right zone. Right time."'
colors:
  pearl-ground: "#e9edeb"
  pearl-ground-2: "#e1e7e3"
  surface: "#ffffff"
  on-jewel: "#ffffff"
  surface-2: "#f5f7f6"
  surface-3: "#ebefed"
  ground-light: "#f4f7f5"
  pearl-1: "#ffffff"
  pearl-2: "#f9fbfa"
  key-2: "#f0f4f2"
  ink: "#0f1a15"
  ink-2: "#26352e"
  muted: "#53635b"
  faint: "#7b8a83"
  line: "#dbe2de"
  line-2: "#c5cfc9"
  accent: "#0b6b47"
  accent-2: "#08513a"
  accent-soft: "#dcf1e5"
  mint: "#43dd8c"
  gold: "#d8b46a"
  gold-ink: "#2a1f07"
  emerald-1: "#0d7049"
  emerald-2: "#0a5a3b"
  emerald-3: "#063d28"
  sapphire-1: "#24477f"
  sapphire-2: "#16305c"
  sapphire-3: "#0d1f3e"
  plum-1: "#6a3473"
  plum-2: "#4a2150"
  plum-3: "#2f1334"
  garnet-1: "#a52234"
  garnet-2: "#7e1626"
  garnet-3: "#560d19"
  obsidian-1: "#27352e"
  obsidian-2: "#17211c"
  obsidian-3: "#0b110e"
  teal-1: "#157481"
  teal-2: "#0f5a64"
  teal-3: "#093d45"
  bronze-1: "#8a5a1f"
  bronze-2: "#6b4414"
  bronze-3: "#47290a"
  champagne-1: "#f2e2bb"
  champagne-2: "#e3ca90"
  champagne-3: "#c9a563"
  indigo-1: "#3d4597"
  indigo-2: "#2a3072"
  indigo-3: "#191d4a"
  slate-1: "#46586b"
  slate-2: "#2f3e4f"
  slate-3: "#1c2733"
  outcome-admit: "#c42a20"
  outcome-observe: "#f0ae1c"
  on-observe: "#241900"
  outcome-discharge: "#13834c"
  outcome-refer: "#5a44c4"
  outcome-neutral: "#41544b"
  outcome-advice: "#1b5daf"
  admit-text: "#ae2219"
  admit-soft: "#fcebe9"
  observe-text: "#7d5300"
  observe-soft: "#fdf2d5"
  discharge-text: "#0d6f40"
  discharge-soft: "#e1f3e8"
  refer-text: "#4733ae"
  refer-soft: "#ece9fb"
  advice-text: "#1b5daf"
  advice-soft: "#e6effb"
  concern: "#a2305a"
  concern-soft: "#fbe8ef"
  highlight: "#fde68a"
typography:
  display:
    fontFamily: "Figtree, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 4.4vw, 3.2rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Figtree, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 850
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Figtree, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  control:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.2
  label:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.1em"
  figure:
    fontFamily: "Atkinson Hyperlegible Mono, ui-monospace, Menlo, Consolas, monospace"
    fontSize: "clamp(1.8rem, 7vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  mono:
    fontFamily: "Atkinson Hyperlegible Mono, ui-monospace, Menlo, Consolas, monospace"
    fontSize: "0.8rem"
    fontWeight: 700
    fontFeature: "tnum"
rounded:
  sm: "12px"
  md: "16px"
  lg: "22px"
  xl: "28px"
  pill: "999px"
spacing:
  bento-gap-phone: "12px"
  bento-gap: "14px"
  gutter-phone: "16px"
  tile-pad: "18px"
  card-pad: "22px"
  gutter-tablet: "28px"
  gutter-desktop: "40px"
components:
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
    height: "46px"
  button-primary:
    backgroundColor: "{colors.emerald-1}"
    textColor: "{colors.on-jewel}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
    height: "46px"
  button-soft:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
  pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
    height: "38px"
  tile:
    backgroundColor: "{colors.emerald-2}"
    textColor: "{colors.on-jewel}"
    rounded: "{rounded.xl}"
    padding: "18px"
  tile-pearl:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "18px"
  question-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "24px 22px 20px"
  option:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    rounded: "20px"
    padding: "10px 16px 10px 10px"
    height: "60px"
  option-suggested:
    backgroundColor: "{colors.emerald-1}"
    textColor: "{colors.on-jewel}"
    rounded: "20px"
  outcome-admit:
    backgroundColor: "{colors.outcome-admit}"
    textColor: "{colors.on-jewel}"
    rounded: "{rounded.xl}"
  outcome-observe:
    backgroundColor: "{colors.outcome-observe}"
    textColor: "{colors.on-observe}"
    rounded: "{rounded.xl}"
  outcome-discharge:
    backgroundColor: "{colors.outcome-discharge}"
    textColor: "{colors.on-jewel}"
    rounded: "{rounded.xl}"
  outcome-refer:
    backgroundColor: "{colors.outcome-refer}"
    textColor: "{colors.on-jewel}"
    rounded: "{rounded.xl}"
  outcome-neutral:
    backgroundColor: "{colors.outcome-neutral}"
    textColor: "{colors.on-jewel}"
    rounded: "{rounded.xl}"
  field:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "56px"
  tabbar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "26px"
    padding: "7px"
  tabbar-active:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    rounded: "19px"
    height: "54px"
---

# Design System: Green Zone MO Guide

## Overview

**Creative North Star: "The Premium Bento"**

The guide is a familiar clinical-reference app laid out as tiles of different sizes, each tile a live mini-infographic that can be tapped: the zone map with its five stops, the emergency extensions, how each pathway can end, the discharge check, the quick-sum thresholds. The tiles sit on a cool pearl ground in deep jewel colours, one jewel per area of the guide, with an expensive finish: a diagonal gradient, a faint grain, a 1 px inner light edge, a shadow tinted with the tile's own hue, and a soft highlight that follows the pointer. White pearl tiles carry the denser lists between them. The world was chosen by the owner from three live prototypes (a sign system, a clinical atlas and this bento) with the steer "more interactive and informative, expensive premium, a variety of premium colours".

Decoration is not part of it. Every tile shows real content from the guide, and the clinical meaning is carried by a second, deliberately plain palette: the ebook's own flat outcome boxes in red, yellow and green, with violet for refer and slate for a next step. The finish belongs to the shell and the areas; the outcomes stay flat so the answer reads as the ebook printed it.

The density is phone-first. On a 390 px screen the bento is two columns, the zone tile runs the full width, and a floating glass tab bar sits over the content within thumb reach. On desktop an obsidian sidebar holds the navigation and the bento opens to four columns with the zone tile two by two. Light, dark and device themes are all first-class.

**Key Characteristics:**
- Jewel tiles by area over a pearl ground, each a live infographic of guide content.
- One material for every jewel surface: diagonal gradient, grain, inner light edge, hue-tinted shadow, pointer specular.
- One material for every neutral surface, the lit pearl (10 Nov 2026): a ground lit from above, a top-lit fill, a rim that is brightest along its top edge and a layered shadow. It is what makes the white cards, and the night cards above all, read as made rather than flat.
- Flat outcome colours from the ebook, never finished like a jewel.
- Figtree at 800 to 900 for display, Atkinson Hyperlegible Next for reading, Atkinson Hyperlegible Mono for figures.
- Large radii (28 px tiles), generous touch targets (44 px and up), a floating glass tab bar on phones.
- Motion that explains: cards deal in, outcomes turn over, the zone route draws itself; all of it gone under reduced motion.

## Colors

Two palettes with separate jobs: a jewel palette that tells the MO which area of the guide they are in, and a flat clinical palette that tells them where the patient goes.

### Primary
- **Ward Emerald** (accent, with emerald-1 to emerald-3 as the jewel stops): the guide's own colour. Links, active navigation, focus of selection, the brand mark, the primary button gradient, the zone tile, the runner's route rail and the suggested answer. In dark themes the accent lifts to a light green so links stay legible.
- **Signal Mint** (mint): the light on a dark tile. The lit MO stop on the zone map, the drawn route fill, the current step's halo, focus outlines on jewels and at night (by day on pearl the ring is the accent, `--focus`), search icons in dark chrome. It is a highlight, never a surface for text blocks.

### Secondary
- **The jewel palette**, each a three-stop gradient family (stop 1 light, stop 3 deepest). On the home bento and in the shell each jewel names an area:
  - **Emerald**: the zone, the brand mark, primary actions.
  - **Sapphire**: pathways, the whole-pathway map button and sheet header.
  - **Plum**: rules and protocols.
  - **Garnet**: emergencies (Code Blue).
  - **Obsidian**: the shell (sidebar, search palette header, toast, the active segmented control) and Code Stroke.
  - **Teal**: shift tools and the discharge check.
  - **Bronze**: the calculators (the home tile and the Shift tools card that lead to them).
  - **Champagne**: the shift's pearl (tip of the day), Still to confirm and the saved-state highlight; the only light jewel, so it takes dark gold ink.
  - In the pathway library the same jewels are reassigned as a second, fixed key for the eight topic groups: heart garnet, breathing sapphire, brain plum, abdomen teal, infection bronze, sugar and pain **Indigo** (the one jewel used only here), Green Zone flow emerald, protocols obsidian, injuries and teeth **Slate** (a cool blue-grey, added with the third CPG round for hip fracture and the knocked-out tooth). A topic keeps its jewel on its library tile, section header, runner chip and list dot.
  - In the calculators the jewels are a third fixed key, for the six groups: Dengue bronze, Doses indigo, Scores sapphire, Heart teal, Pain and calm plum, Injuries garnet, Poisoning and allergy obsidian, Kids champagne. A group keeps its jewel on its tile, its section bar and the header of each of its calculators. Kids is the light jewel, so its tiles take the dark gold ink without a text shadow.
- **Gold** (gold, gold-ink): small warm accents on dark: saved stars, the What's new dot, the intro's call to go, the tour's current chapter.

### Tertiary
- **Outcome Red** (outcome-admit): admit, the ebook's red box; also a failed discharge check and a wrong quiz answer.
- **Outcome Yellow** (outcome-observe, with on-observe ink): observation, the ebook's yellow box. It always takes the dark on-observe ink, never white.
- **Outcome Green** (outcome-discharge): discharge, the ebook's green box; a passed discharge check; a right quiz answer.
- **Outcome Violet** (outcome-refer): refer.
- **Outcome Slate** (outcome-neutral): a next step or the rule itself.
- **Advice Blue** (outcome-advice) and **Concern Rose** (concern): the discharge advice and practical concerns tabs.
- Each outcome also has a text tone and a soft tint (admit-text with admit-soft and so on) for checked states, notes and calculator readouts on light surfaces.

### Neutral
- **Pearl Ground** (pearl-ground, pearl-ground-2): the page behind the bento; a cool grey-green, never pure white. It is lit: a layer fixed to the screen behind the content column (`--ground`) lifts the top of the screen to ground-light (`--amb-3`) and lays two soft lights over it, signal mint from the top left (`--amb-1`) and sapphire from the top right (`--amb-2`), each fading out by about half the screen's height. By night the ground is near black with an emerald light. The sticky top bar and the safe-area strip paint the same lights (`--glow`, in viewport units), so the bar has no seam at the top of a page.
- **Surface** (surface, surface-2, surface-3): the flat neutral tones: surface for small inner cards, then the recessed fill of fields and checklists, then the hover and segmented-control track.
- **Pearl** (pearl-1, pearl-2) and **Key** (pearl-1 to key-2): the lit fills. Pearl (`--pearl`) is the fill of every neutral card and tile: pearl-1 at the top edge easing to pearl-2 by 180 px, so the light sits at the top of a card however tall it is. Key (`--key`) is the fill of every neutral control you press (buttons, pills, the back pill, the runner's icon buttons, the answer options): pearl-1 to key-2 over the control's own height.
- **Ink** (ink, ink-2, muted, faint): text from headings down to tertiary metadata. Faint is for icons, chevrons and separators only: as text it falls under 4.5:1 in both themes, so metadata, small labels, chart axes and placeholders take muted.
- **Lines** (line, line-2): 1 px inner rings and dividers; line-2 for dashed empties, kbd keys and field rings.
- **Highlight** (highlight): search match marks.

### Named Rules
**The Fixed Jewel Key Rule.** A jewel is a key, not a decoration. Each home area and each library topic owns one jewel and keeps it everywhere that area or topic appears: tile, tool header, section header, runner chip, list dot. A new surface in an existing area or topic takes its jewel; never recolour one for variety.

**The Flat Outcome Rule.** The outcome tokens (outcome-admit, -observe, -discharge, -refer, -neutral) are always flat fills: outcome cards, discharge verdicts, outcome dots, legend swatches, quiz right and wrong states, calculator scale bands. They never take a gradient, grain or specular. The ebook's boxes are flat and the answer must read as the ebook printed it: **by day** the fills are exactly the ebook's colours. **At night** (Krishna's decision, 25 Nov 2026, the quieter night outcome card of the November design review) each fill is the same hue at lower chroma and lightness (`--b-admit` #9c392e, `--b-observe` #b88c3b with the same on-observe ink at 5.6:1, `--b-discharge` #2f6e48, `--b-refer` #4d4397, `--b-neutral` #3a4741; advice blue, not an outcome, stays as it is), still flat, so a saturated box no longer vibrates against the dark ground; and the outcome card's one inverted primary takes the outcome's own soft tint with its text tone (`--os`, `--ot`) instead of white, so it is no longer the brightest thing on a dark screen. Day stays as printed.

**The Two Theme Rule.** Every colour is a token on the root with a light value. The two dark blocks (device dark unless light is forced, and dark by choice) redefine ground, surface, ink, lines, accent, mint, gold, the outcome text and soft tones, highlight, scrim, inner edge, shadows the lit pearl's strengths (`--amb-1` to `--amb-3`, `--pearl-1`, `--pearl-2`, `--key-2`, `--rim-hi`, `--rim-lo`, `--press`), and, since 13 Nov 2026, the department notes badge (`--dept`, `--dept-soft`), the focus ring (`--focus`) and how bright a header picture sits (`--pic-dim`, 0.78 at night), and, since 25 Nov 2026 (Krishna's decision), the five flat outcome fills (`--b-admit`, `--b-observe`, `--b-discharge`, `--b-refer`, `--b-neutral`), which at night take the same hue at lower chroma and lightness (the Flat Outcome Rule), and nothing else. The jewel stops, on-observe, gold-ink, glass and grain are the same in both themes. No colour is ever defined only in a dark block. The lit pearl's recipes (`--glow`, `--ground`, `--pearl`, `--key`, `--rim`, `--pearl-sh`, `--jewel-rim`) are written once, in the root block, from those strengths.

**The Lit Pearl Rule.** A neutral surface that rises off the ground is never a flat fill with a line. A card or tile takes `--pearl` with `--pearl-sh` (the rim, then the Resting shadow); a control you press takes `--key` with the rim and the Hairline shadow; an overlay takes `--pearl` with the rim and the Raised shadow. What stays flat on purpose: recessed rows (fields, checklist rows, notes) on surface-2, the small cards inside figures, chips, and the outcome card. No neutral card takes a backdrop blur: blur belongs to the top bar and the tab bar only, so a long list scrolls cheaply on a phone.

## Typography

**Display Font:** Figtree (with Atkinson Hyperlegible Next, system-ui)
**Body Font:** Atkinson Hyperlegible Next (with system-ui, -apple-system, Segoe UI)
**Label/Mono Font:** Atkinson Hyperlegible Mono (with ui-monospace, Menlo, Consolas)

**Character:** A heavy, tightly tracked geometric display face gives the tiles their premium weight, while a typeface designed for legibility carries every word an MO has to read under pressure. Its mono sibling sets the figures so that extensions and doses line up and cannot be misread.

All three load from Google Fonts in one stylesheet request: Figtree 600 to 900, Atkinson Hyperlegible Next 400 to 800 with italic 400, Atkinson Hyperlegible Mono 400 to 700.

### Hierarchy
- **Display** (Figtree 900, clamp(2.1rem, 4.4vw, 3.2rem), line-height 1, tracking -0.035em): view titles and the pathway title in the runner. The home greeting runs larger (to 3.4rem, -0.04em) and drops to 1.75rem under 560 px.
- **Big figures in display** (Figtree 900, 2.2rem to 3.4rem, -0.03em to -0.04em): stat counts on What's new and the quiz score.
- **Headline** (Figtree 850, 1.45rem, 1.15): section heads; question cards run 1.4rem to 1.95rem; the outcome title 1.45rem to 2.1rem at 900.
- **Title** (Figtree 800 to 850, 1rem to 1.15rem, 1.15 to 1.2): tile headings, rail and sheet heads, rule and tool headings.
- **Body** (Atkinson Hyperlegible Next 400, 1rem, 1.55): reading text; leads at 1.03rem; prose capped at 72ch, view intros at 74ch, runner leads at 70ch. Option buttons and list titles use the same face at 800.
- **Control** (Atkinson Hyperlegible Next 700, 0.95rem, 1.2): buttons, pills (0.86rem), tab bar labels (0.72rem at 800).
- **Label** (Atkinson Hyperlegible Next 800, 0.69rem to 0.76rem, never under 11 px, tracking 0.08em to 0.14em, uppercase): short functional labels in four placements only: a chip beside a tile heading that carries a count or a fact (23 pathways, 7 stop signs, One way); New, Updated and Dept notes badges; the outcome kind under the outcome title (Discharge (green box)); and navigation group heads in the sidebar, the search palette and the route trail.
- **Figure** (Atkinson Hyperlegible Mono 700, clamp(1.8rem, 7vw, 2.5rem), tabular): the emergency extensions on number tiles; 1.75rem on number cards, 1.2rem to 1.45rem in lists and calculator outputs, 1.25rem in number fields.
- **Mono** (Atkinson Hyperlegible Mono 700, 0.7rem to 0.9rem, tabular): counts beside navigation and categories, keyboard keys, option numbers, the Ebook page chip in the runner, map node numbers, quick-sum thresholds, tour timecodes.

**The scale as tokens (25 Nov 2026).** Every size under the display steps is one of ten tokens in the root block: `--fs-label` 0.7rem, `--fs-meta` 0.74rem, `--fs-cap` 0.8rem, `--fs-sm` 0.86rem, `--fs-sec` 0.9rem, `--fs-ctl` 0.95rem, `--fs-body` 1rem, `--fs-title` 1.1rem, `--fs-fig` 1.25rem, `--fs-head` 1.45rem. The one-off sizes that had drifted between them (0.72, 0.76, 0.78, 0.82, 0.84, 0.88, 0.92, 1.02, 1.05, 1.15, 1.2rem and the like, up to 0.05rem from a step) now take the nearest step. Left as written on purpose: the display and headline clamps and the large display figures (1.3rem and up, except 1.45rem), and the tiny labels inside drawn figures (under 0.66rem, and the 9.5 px floor of figure labels). Radii are tokens too: `--r-sm` 12, `--r-md` 16, `--r-lg` 22, `--r-xl` 28, `--r-pill` 999, with the documented exceptions `--r-ic` 14 (icon buttons and chips), `--r-opt` 20 (the search pill and answer options), `--r-bar` 26 and `--r-cell` 19 (the tab bar), `--r-btn` 11 (small buttons); 13 and 15 px became 14, 18 px became 16, 24 px became 22 and 10 px became 11. Radii under 10 px (marks, bars, the 7 px checkbox) and 50% circles stay as written. Headings keep `text-wrap: balance`.

### Named Rules
**The Mono Means A Figure Rule.** Atkinson Hyperlegible Mono is reserved for things that are read as figures: extensions and phone numbers, doses and thresholds, scores, counts, keys, timecodes and the ebook page chip. Words are never set in mono, and a figure an MO might copy or dial is always mono and tabular.

**The Heavy Display Rule.** Display type is Figtree at 800 to 900 with negative tracking; headings never fall back to a system face and never run lighter than 750.

## Layout

The page is a single column of views inside an app shell. Under 1100 px a sticky glass top bar (60 px, blurred pearl) carries the menu, brand, current title, search and settings, and the obsidian sidebar slides in from the left over a scrim. At 1100 px and up the sidebar is a fixed 286 px column and the top bar disappears.

Views are capped at 1200 px. Side gutters always respect the safe area: max(16px, env(safe-area-inset-left)) and the right-hand equivalent on phones, 28 px from 761 px, 40 px from 1100 px. Views pad 22 px above and 56 px below on phones, 32 px and 64 px wider up. Nothing may scroll sideways at 390 px: grids use minmax(0, 1fr) columns, long labels ellipsis or wrap, and horizontal trails and tab rows scroll inside themselves with hidden scrollbars. Screen-reader text (`.vh`) is anchored to the top left of its containing block and clipped, and the route trail is positioned, so a hidden label inside a scrolled row can never widen the page (every view, step and calculator is crawled at 360 px with none). List items, like paragraphs, wrap with text-wrap: pretty. Tables scroll inside their own frame; on phones their cells pad 8 px with 0.86rem text, so most two and three-column tables fit without scrolling. Tapping a topic or group tile (the library, the calculators, a topic on the home Pathways tile) brings the list it filters up to just under the top bar, smoothly unless motion is reduced, and leaves it alone when it already starts in the upper third of the screen.

**The bento.** Two columns with 12 px gaps on phones; four columns with 14 px gaps from 761 px, with dense auto-flow. The zone tile spans the full width on phones and two by two on desktop; wide tiles span two columns; stat tiles hold at least 150 px. Order is set per breakpoint so on-shift lookup leads on phones: zone, the two emergency numbers, quick routes and saved, then the area tiles, then learning and reference tiles.

**Breakpoints in use.** 560 px (short labels, tighter cards), 640 px (journey rail compacts), 760 and 761 px (tab bar, bento columns, gutters), 860 and 900 px (journey stage and tour stack), 980 px (runner rail hides, tools and rules stack), 1100 px (fixed sidebar).

**Rhythm.** Tile padding 18 px; card padding 22 to 24 px (16 to 20 px under 560 px); section heads 40 px above and 14 px below; lists breathe at 6 to 10 px gaps. On phones the page reserves 98 px plus the bottom safe area under the content for the tab bar.

## Elevation & Depth

A hybrid of tonal layering and soft, long shadows. The pearl ground sits lowest; white surfaces rise on a broad, low-opacity shadow with a 1 px inner ring instead of a border; jewel tiles rise on a shadow tinted with their own deepest stop, so depth reads in the tile's colour rather than grey. Overlays (search palette, settings, map sheet, open sidebar) take the strongest shadow over a scrim. In dark themes the shadows become plain deep black and the inner rings carry the edges.

### Shadow Vocabulary
- **Rim** (`--rim`: `inset 0 1px 0 rim-hi, inset 0 -1px 0 rim-lo, inset 0 0 0 1px line`): the edge of every lit pearl surface. The top edge takes the light (white by day, white at 8% by night), the bottom edge a faint shade, the line ring the rest. On a 28 px corner the highlight thins out round the curve by itself.
- **Jewel rim** (`--jewel-rim`: a white top light at 20% over the inner edge ring): the small jewel controls that are not tiles: the primary button, the suggested answer, the tab bar's Search square.
- **Hairline** (sh-1, `0 1px 2px rgba(15,26,21,.07), 0 3px 8px -4px rgba(15,26,21,.1)`): back pill, runner icon buttons, answer options, collapsible panels.
- **Resting** (sh-2, `0 1px 1px rgba(15,26,21,.04), 0 4px 10px -4px rgba(15,26,21,.09), 0 20px 36px -20px rgba(15,26,21,.4)`): three layers, a contact line, a near shadow and the long ambient one: pearl tiles, cards, panels, the search pill, the library and tab panels.
- **Raised** (sh-3, `0 2px 4px rgba(15,26,21,.05), 0 12px 22px -10px rgba(15,26,21,.14), 0 38px 70px -28px rgba(15,26,21,.5)`): hover on pearl surfaces, dialogs, the palette, the sheet, the toast.
- **Jewel** (`0 1px 1px rgba(0,0,0,.05), 0 22px 38px -24px <stop 3>`): every jewel tile at rest; on hover the blur opens to 44 px and the offset to 28 px.
- **Outcome glow** (`0 22px 40px -26px <outcome colour>`): under the outcome card and verdicts, in the flat outcome colour.
- **Glass bar** (`inset 0 1px 0 rim-hi, 0 0 0 1px line at 80%, 0 4px 10px -4px rgba(15,26,21,.16), 0 20px 40px -18px rgba(15,26,21,.5)`): the floating tab bar, with the lit top edge.

### Named Rules
**The Tinted Shadow Rule.** A jewel surface casts a shadow in its own deepest stop, never in grey. Neutral surfaces use the sh-1 to sh-3 steps. In dark themes every tinted shadow (jewel tiles, emerald buttons, outcome cards and verdicts) mixes to black through the shade-k token (0% in light, 100% in both dark blocks), so no shadow lights the dark ground; the night films and night poster sheets do the same.

**The Ring Not Border Rule.** Surfaces are outlined with a 1 px inset ring (line on light surfaces, a white edge on jewels), not a CSS border, so the edge sits inside the radius and never shifts layout. Hover and focus thicken the ring to 1.5 or 2 px in the accent.

## Shapes

Soft, generous corners that scale with the surface. Tiles, outcome cards, question cards, tool and library panels take 28 px (xl); panels and grouped details 22 px (lg); fields, checklist rows, notes and dropdown cards 16 px (md); buttons 12 px (sm), with 11 px for small buttons. Chips, pills, badges, tags, the back pill and the toast are full pills. Components between steps keep their own observed values: the search pill and answer options at 20 px, icon buttons and icon chips at 14 px, the tab bar at 26 px with 19 px active cells. The direction contract named 16 px for controls; the build ships 12 px buttons and 16 px fields, and the build is recorded here.

Circles mark places on a route: zone stops (50 to 58 px), journey stops, runner rail dots, map node numbers. A rounded square (8 to 11 px corners) marks an outcome or a step on the same routes, so a route reads question as circle, outcome as square. Outcome dots in lists are short rounded bars (18 by 6 px).

## Components

### Buttons
Tactile and quiet: white with a ring, the colour arrives on intent.
- **Shape:** gently rounded (12 px), minimum height 46 px; small 38 px; icon buttons 44 by 44 px at 14 px.
- **Default:** the key fill (`--key`), 1.5 px line-2 border, ink text at 700.
- **Primary:** a 150 degree emerald gradient (emerald-1 to emerald-2), white text, the jewel rim and an emerald-3 tinted shadow; brightens 8% on hover.
- **Soft:** accent-soft fill, accent text, gains an accent border on hover.
- **Ghost:** transparent; surface-3 on hover.
- **Hover / Active:** border turns accent; press scales to 98%. Disabled drops to 42% opacity.
- **On jewel and outcome surfaces:** glass fills (white at 14 to 26%) with a white inset ring; the outcome card's primary action inverts to white with the outcome colour as text (on-observe fill on yellow) by day; at night it takes the outcome's soft tint with its text tone (25 Nov 2026).

### Chips
- **Pill links:** full pill, surface fill, 1.5 px ring, 0.86rem text at 700 with a trailing chevron; accent ring and text on hover. On jewels they turn to glass.
- **Tags:** glass pill (white at 9%, so white type keeps 4.5:1 under the tile's sheen) beside a tile heading, uppercase label type; on pearl tiles they sit on surface-3 in muted.
- **Rule tiles:** the three rule tiles take the admit, discharge and advice hues; the discharge tile's gradient starts at the outcome green itself, and chips and pills on all three sit on a dark glass (black at 16%) so their white labels read on every stop.
- **Outcome legend:** a pill with a short bar swatch in the flat outcome colour and the kind in ink-2.
- **Category chips in the runner:** the area's jewel gradient with white text; the Ebook page chip is white and mono.

### Cards / Containers
- **Jewel tile (signature):** 28 px corners, 18 px padding, a 150 degree gradient through the area's three stops (stop 2 at 55%), a grain layer (an inline SVG noise tile at 180 px), a top-left radial sheen, a 1 px inner white edge, and the tinted Jewel shadow. A pointer handler writes the pointer position into --mx and --my on the tile under it, and a 280 px radial highlight follows. The same handler lights an answer key (a 200 px mint light at 20%) and the question card (320 px at 10%) under the pointer, and under a finger while it is down: a touch lights the spot it lands on and the light goes out when the finger lifts. Linked tiles lift 2 px on hover over 350 ms and press to 98.5%. On a touch screen, where the browser can tie motion to scrolling (`animation-timeline: view()`), a soft band of light crosses each jewel tile once as the tile crosses the screen, so tiles catch the light on a phone as they do under a mouse; pearl tiles do not take it, and reduced motion removes it.
- **Tiles in 3D (10 Nov 2026):** the glass sits in depth. Under a mouse or pen, a tile with a picture leans toward the pointer (`.tile.lit`: `perspective(900px)` with `--rx` and `--ry`, at most 4 degrees and less on a larger tile, so an edge never travels more than about 6 px) while its picture shifts up to 7 px the other way at 105%, so the sculpture reads as behind the words; it settles back over 350 ms when the pointer leaves. A touch does not tilt a tile (a finger landing to scroll would make it wobble). Instead, on a touch screen where motion can follow scrolling, each tile stands up as it enters the screen (`rise3`: from 11 degrees back, 18 px low and 35% opacity, over the first 140 px of its entry, backwards fill only so its press still works once it is in). Pearl tiles rise too but never tilt. Reduced motion removes all of it.
- **Pearl tile:** the same shape and behaviour in the lit pearl: the pearl fill, the rim and the Resting shadow; the pointer highlight is mint at 9%; hover deepens to Raised.
- **Cards and panels:** the lit pearl (`--pearl` with `--pearl-sh`), 22 to 28 px corners, 18 to 24 px padding: panels, the search pill, the library find, library sections, the route rail, the question card, the tab panel, rule lists, tool panels, the journey stage, the quiz card, the poster sheets, About and the What's new groups; the search palette and Settings take it with the Raised shadow.
- **Tile media:** a topic tile, Code Blue and Code Stroke carry a Flow Studio still of their body system in jewel glass, under the sheen and grain, with an 8-second loop over it while Moving tiles is on and the tile is on screen. On topic tiles the picture fills the right 78% behind a fade in the tile's stop 2, so the title sits on calm colour; on the two number tiles it is a 40% background so the extension reads at a glance. The zone tile carries the Green Zone flow sculpture (the `flow` key: five lit beads on a one-way glass path, the same picture as the Green Zone flow topic) as a 30% background, quieter than the others because its small stop labels sit over it. With no stop open on a wide screen (1100 px and up) the route is the tile: the stops grow to 76 px and sit in the middle over the sculpture. The other home tiles have their own: Pathways (a glass book), Rules and protocols (a shield), Discharge check (a doorway) and Quick sums (a gauge) as a 40% background behind their lists; First shift (a compass) on the right 64% behind a fade; the Pearl tile (a pearl in its shell) at 55% behind a champagne fade. The Shift tools headers reuse the doorway and the gauge on the right 64%, and each Pathways section bar carries its topic's picture at the right, at most 250 px wide, blended into the bar. The calculator groups carry six more, on their tiles, section bars and calculator headers: a teddy bear (Kids), an ampoule (Doses), a balance scale (Scores), a feather (Pain and calm), a helmet (Injuries), a droplet (Dengue), a stethoscope (Heart) and an apothecary bottle (Poisoning and allergy). A phone plays at most six loops at once, the most visible first (twelve on wider screens). White cards and the Numbers page have none. Reduced motion keeps the still.
- **Recessed rows:** checklist rows, notes and readouts sit on surface-2 with an inner line ring at 16 to 20 px. Answer options are no longer recessed: they are keys (below), so on a question card what you tick sits in and what you press stands out.

### Inputs / Fields
- **Style:** 56 px tall, 16 px corners, surface-2 fill, inset line-2 ring, values in mono 700 at 1.25rem; selects in body 800. Placeholders take muted at full opacity in every field.
- **Focus:** the ring becomes a 2 px accent inset and the fill lifts to surface; no outline glow.
- **Checklists:** 50 px rows; checked rows turn accent-soft with an accent ring; stop-sign checklists use the admit red and admit-soft instead. The box is drawn by the guide, not the browser, so it reads the same by day and night: 22 px, 7 px corners, a pearl-1 fill with a 1.5 px faint ring (3:1 against its row in both themes); ticked, it fills emerald (`--ck`: admit red on stop signs, discharge green on None of these) and a white tick pops in on the spring.
- **Library find:** 52 px, 18 px corners, white with the Resting shadow and an accent search icon.

### Navigation
- **Phone tab bar:** a floating glass bar 10 px from the sides and bottom (plus safe areas), 26 px corners, surface at 90% with an 18 px backdrop blur and 1.6 saturation. Five equal cells of icon over 0.72rem label at 800 in muted; the current cell fills accent-soft in accent with a faint accent ring and a mint light at its top edge (a 20 by 3 px bar, the same signal as the lit stop on the zone map). The centre Search cell is a 40 px emerald gradient square with the jewel rim, raised 10 px so its label sits on the line of the other four and the square stays inside the bar (13 Nov 2026; it was 44 px, with its label 10 px low). The bar's glass stays at 90% so its labels keep 4.5:1 over any tile that scrolls under it.
- **Sidebar:** obsidian gradient from stop 1 to stop 3, light text, uppercase group heads, 44 px rows at 13 px corners; the current page gets white at 12% with a mint icon; counts in mono at 55%.
- **Top bar (under 1100 px):** sticky, ground-light at 84% under the ground's own lights, with a 16 px blur and a hairline bottom line.
- **Footer:** opens on a hairline that fades out at both ends.
- **Focus:** a 3 px outline offset 2 px on every focusable element, in `--focus`, so it keeps 3:1 against the surface around it (13 Nov 2026): dark green (the accent) on pearl and the ground by day, mint on the jewel surfaces (tiles, sidebar, banners, tool headers, section bars, the palette header) and everywhere at night, white on an outcome card (on-observe ink on yellow) and gold ink on the champagne tile. A plain mint ring on white measured about 1.8:1.
- **Day and night switch:** in the home header, a 64 by 36 px track on surface-3 with a line-2 ring, a sun and a moon at 18 px, and a 28 px knob that slides 28 px on the spring: white with an observe-amber sun by day, indigo-2 with a gold moon at night. It is labelled "Night colours" from 761 px; below that it sits beside the title, icons only. It sets the same theme as Settings, and the tour film and poster sheets follow it.

### Pathway Runner (signature)
One question card at a time on a white 28 px card with a ghost card stacked behind it. Answer options are 60 px keys (the key fill, the rim, the Hairline shadow) with a mono number key; the option the checklist suggests becomes an emerald gradient with the jewel rim and a mint key. On the segmented progress bar the step you are on ends in mint with a soft mint light under it. A route rail beside the card (a vertical emerald to teal line with circle stops, the current one ringed in mint) shows the answers given and how the pathway can end; under 980 px it becomes a horizontal trail and a segmented progress bar. The trail keeps its Route label still and scrolls its answers beside it, opening on the newest, with a soft edge where it runs on (the list filters take the same edges); each answer names its question for a screen reader. There "Can still end in" is plain dots and words, so the question starts higher. **The answer bar** (13 Nov 2026): on a checklist question, once a tick suggests an answer and that key sits under the tab bar or off screen, a 60 px emerald bar (the suggested key's jewel, mint number key) floats 96 px above the bottom on a phone, 16 to 24 px elsewhere, with "From what you ticked" over the answer; a tap answers with it, and it hides whenever the key itself is at least 60% on screen.

### Outcome Card (signature)
A flat block of the outcome colour at 28 px with a 58 px glass icon square, a display title, the kind label in uppercase underneath and the source under it ("Ebook p53–54"), the items as boxes the MO ticks as each is done (a glass box with a white rim; ticked, it fills with the card's ink and the tick takes the outcome colour; on screen only, nothing kept), glass link pills, any source gap on a 14% black panel, and a footer of glass actions in two columns (13 Nov 2026): Copy route, Copy outcome and Show to patient on glass, Start again as a quiet ghost (restart is also in the runner's top row), and the one inverted primary full width at the foot, in thumb reach. A calculator's footer follows the same grid: Copy and Clear side by side, Open the pathway full width below.

### Calculator
The hub reuses the library: a find field, the group tiles (as topic tiles, with All in obsidian) and a section per group with a jewel bar and white rows; a PEMCalc or MDCalc row carries an outside-link icon and names its site as an outside site, not from the ebook or a department document. An open calculator is a tool panel: a header tile in its group's jewel with the group's sculpture on the right 64%, its title, one line of purpose, and its source and group as tags. Its fields come in five kinds: number fields (mono, the weight with a one-line "shared, not saved" note), choices, a segmented control in equal columns, checklists with a mono points badge (stop-sign red for the CT criteria), rating rows of three 0/1/2 options with the ebook's words (stacked under 560 px), and a level picker with a mono key square that fills emerald when chosen. Results are recessed rows: a figure in mono, an answer in words in the display face, with a flat scale under scores. The next step is a flat verdict in the outcome colours (admit red, discharge green, refer violet, a next step in slate) with a glass pill to the pathway step. Where the source stops, a "Not in the source" note sits on a line-2 ring. The footer holds Open the pathway, Copy and Clear. Under 980 px the open calculator sits above the hub; from 980 px they sit side by side.

### Guideline Tabs and Leaflet
A national guideline (the dengue CPG) uses the same reference tabs as a pathway, underlined in gold, each holding notes on surface-2 cards that name their page. Its first tab is a leaflet: a segmented English and Bahasa Melayu switch (the obsidian pressed state), the leaflet title in the display face, then each part on its own card. The warning signs part sits on concern-soft with a concern edge and a stop icon, so it reads apart from the do and do-not lists. Copy takes the language on screen. Its outcome labels are plain (Admit, Discharge), and its neutral answers read Guidance, not Next step. Since 10 Nov 2026 every entry opens on a banner: an entry with its own picture keeps it, and the others take their topic group's glass loop (a topic banner, `.run-hero.topic`). On phones every banner is compact: 11 to 12 px padding, chips at 0.74rem, the title across the full width at 1.74rem, so the first question starts within about 10 px of where a plain header put it; the pictures sit behind the title's right end under the fade and a text shadow. On the entry page its chips and title sit on a jewel banner (`.run-hero`, in its topic's jewel: bronze for dengue, sapphire for asthma, indigo for gout) with its own Flow Studio still and loop on the right, laid out like the calculator headers; the banner redraws without restarting the loop.

### Printed Pages (ebook pathways only)
An ebook pathway's reference tabs end, before References, with **Printed pages**: one muted line, then a wrapped row of pills, one per page of the ebook that covers the pathway ("Page 53"), each with the sheet icon, and a last pill "Full ebook (PDF)" with the outside-link icon, which opens the Drive copy in a new tab. A page pill opens that page, as printed, in the full-size viewer the poster sheets use (`#lb`): the bar reads "Ebook · page 53" with Zoom in and Close; the page fits the screen, and Zoom in or a tap on the page shows it at about 1,120 px wide to scroll, where the densest table is legible on a phone. The page images (`ebook/pNN.webp`, 1,240 px wide) load only on a tap. Rules, protocols and guidelines have no such tab.

### Guidelines Filter and CPG Shelf
The library's filter row gains a Guidelines chip between Ebook and Rules and protocols. It shows the national guidelines built into the guide in their topic sections, then a shelf: one obsidian section, "National CPGs, outside links", with a short muted note (not built in yet; each opens its PDF in Google Drive where its copyright allows a copy, otherwise the Academy of Medicine's file, which may ask for a quick check), a pill to the whole Drive folder, then two plain sub-headings, For the Green Zone and Now and then, each with a mono count. Every shelf row is an outside-link row like the calculators hub's: the title, an outside-link icon naming where it opens (PDF in Google Drive, or Academy of Medicine), the specialty and year, and a row of pills raised above the row's own link so each can be tapped: Academy (the official file, when the title opens Drive), Quick reference, and Patient leaflet with its language or edition. A pill opens the Drive copy when there is one. A built CPG entry carries the same pills at the top of its References tab (`.cpg-pdf`): the full CPG in Google Drive, the Academy, and the quick reference. A library search under All shows the matching shelf rows in the same section; All without a search shows none. `#guidelines` opens the library on this chip.

### Whole-pathway Map Sheet
A right-hand sheet up to 560 px over a scrim, sapphire gradient header, every node on a vertical line: questions as circles, steps and outcomes as rounded squares, outcome nodes filled flat in their outcome colour, the current node in emerald with a mint halo and the untaken branches faded.

### Drug Finder Card, Reminder Tray, Pins and the Thumb Bar (17 Nov 2026)
The **drug finder card** sits above the search results on the pearl material at 16 px: a 40 px teal jewel square with the pill glyph, the drug's name in the display face and one muted line ("Each dose stays in its own step"); the high-alert mark is an admit-soft chip. Its rows (ED pharmacy, Dilution guide) are surface-2 keys with an uppercase label, the item as printed and a chip; a look-alike pair is an observe-soft note; the steps that name the drug are plain two-line rows (entry in bold, the step's own heading muted), four shown and the rest behind All. **Reminders**: a soft button with the clock glyph under a timed step, with the printed phrase quoted below it; the tray is an obsidian pill above the tab bar (mint clock, the phrase, a mono countdown, a mint count), opening upward into a pearl list; when one is due the pill turns observe yellow with on-observe ink and pulses three times (not with reduced motion). **Pins**: a row of pearl cards under the home search box, edge to edge on a phone with the soft edge fade, each a 38 px jewel square, a two-line title and a muted subline. **The thumb bar** (760 px and below) is a pearl strip of five equal icon-over-label buttons under the step (Save, Pin, Map, Link, Again), pressed in accent-soft; the top row of icon keys stays on wider screens. **The folded library** (phones, nothing chosen) shows each group's jewel bar as a button with its count and a chevron that turns a quarter when open, under one muted line with Open all.

### Open Now, Changed Marks and the Reference Beside the Step (18 Nov 2026)
**Now** is a pearl tile: the display-face title and the time in a mono tag; since 25 Nov 2026 it opens on one summary line of the clinics (on phones; open by default from 761 px), and opening it shows one row per clinic (an 11 px dot, filled accent with an accent-soft halo when in session, a faint ring when not; the clinic in bold, the state in ink-2, the printed hours small and muted), then "Hours that change a route" as a disclosure with a chevron that turns a quarter, then the shift as a surface-3 tag that links to its memo. On a step, the same hours sit above the card as **chips**: the time read in mono with the clock glyph, then each row as a surface-2 pill with a hairline rim, an accent rim when its hours hold now. No outcome colour anywhere. **Changed** is a badge in surface-3 with a gold rim; at the top of a changed entry a surface-2 line with a gold rim and the spark glyph names the round, with What's new at its end; the home tile's rounds new to the phone carry a small gold-rimmed "New to you". **The reference beside the step** (981 px and up): the switch is a full-width surface-2 key at the top of the route rail; when on, the reference column takes 42% beside the step, sticky and scrolling on its own, with "Show your route" at its top, and the route returns to the strip above the step.


### The Pick-up Card and the Intro Read Aloud (23 Nov 2026)

The pick-up card (`.rsm` in `#pickup`) sits under the home search box: one pearl card, 72 px tall, the entry's group jewel as its icon tile, a small accent line ("Pick up where you left off" and how long ago, muted), the entry's title in the display face and the step in two lines of body text, a chevron, and a 40 px cross on the right that forgets it. It shows only for 12 hours after a step was opened. Under each first-shift intro screen, Listen and an English / BM switch are glass pills on the sapphire tile (`.intro-say`, `.intro-lang`); Listen turns white while it plays. The four banners of 21 Nov 2026 are Flow loops now, in the same jewel glass as the rest. Focus: every scrolling table is a focus stop with the standard ring.
### Back Through This Visit (18 Nov 2026)
The **back arrow** is a key (`--key` with `--rim` and `--sh-1`, 44 px high, radius 14) in the top bar right after the menu button; on a phone it takes the logo's place, so the menu never moves. It enters with a short slide and scale from the left. After a link inside the content it widens for 2.6 seconds to show the destination's name in the body face at 800 weight, then folds back to the arrow; a tablet keeps the name. Held (or right-clicked) it turns accent-soft with accent ink while the **hold list** is open: a pearl panel (radius 22, `--pearl-sh` with `--sh-3`) with a display-face title, one muted line ("Newest first. Kept in memory only"), and rows of 58 px: a 38 px jewel square (the pathway's topic jewel, or a surface-3 square with accent ink for a view), the page's name in bold over its step in muted, and how far back in mono. On a phone it opens under the top bar; on a desktop beside the menu. On a desktop the menu carries **Back to** under Search, in the menu's own glass (white at 8%, a hairline rim), with a mint arrow, a small uppercase "Back to", the page in bold and its step below. Going back slides the page in from the left by 16 px; going forward keeps the rise. None of it moves with reduced motion. A left chevron now means back only: the library link above a pathway carries its group's icon (the pathway mark, or the rule mark).

### The ED Antimicrobial Guides (21 Nov 2026)
A plum hero tile (the infection loop) opens the page; below it the find box, a **CrCl** key (a pearl bar 52 px high holding a mono number field) and the filter segment. Each drug is a row inside its section card, divided by a hairline: its name, then a grid of band cells as recessed surface-2 rows with an inset line (the usual dose and notes span the row on a phone; 25 Nov 2026, no third card). A band the typed CrCl falls in turns accent-soft with a 2 px accent ring and an accent label; a CrCl no printed band covers gets an observe-coloured line with the info icon, never a guessed band. The guide's own Cockcroft-Gault sits in a collapsed details card. One labelled block at the end of the stylesheet ("The 21 Nov 2026 round: the ED antimicrobial guides").

### The 25 Nov 2026 Round (the November design review, section 11)
- **Calculator sources.** A calculator's gap line that opens on its citation (an author, or a source with its year: `CITE_RE`, `gapCite` in engine.js) reads **Source:** in the muted source style (`.cx-cite`, 0.8rem, muted, the label in ink-2); a real gap keeps its line-2 panel, the info icon and **Not in the source:**. Copy follows.
- **One reference-list page** (antidotes, abbreviations, antimicrobial guides; pharmacy, dilution and ED links follow it): the display title; the lead's first sentence (`.vkey`) with More on a phone, never a clamp; a jewel banner with the edition as its label and the count as its heading, nothing else (each list keeps its own jewel, Krishna's choice "Keep a jewel each"); a find box whose placeholder fits at 390 px ("Antidote or poison", "Letters or a word", "Antimicrobial", "Drug name"); one filter row that scrolls inside itself with soft edges; the count line; the list. A drug card holds its bands as recessed surface-2 rows (no third card). The top bar names each page. The abbreviation list opens on three example searches (mono pills that fill the box) and folds its source under About this list.
- **Calculators on a phone** open on their own banner (the hub's heading stays for screen readers only); paired fields line up at their foot; a short unit (six characters or fewer) sits inside its number field as a quiet muted suffix, and stays in the label for screen readers and in Copy; a longer one stays in the label. **The result bar** (`.cxbar`): once a field is filled and the result panel is off screen, a bar in the top bar, in the title's place (up to 980 px wide; beside the calculator at the foot of the screen elsewhere), so it never covers a box to tick, carries the figure in mono and the verdict on its own flat outcome colour, obsidian when there is no verdict; a tap scrolls to the result; it hides while the result is on screen, like the answer bar. The one-screen dengue assessment keeps its own sticky bar.
- **The runner on a phone:** the library link is the banner's first chip (the group icon, with its word from 441 px), the top row of the runner is gone (the thumb bar and the top bar's back hold its jobs); the newest route chip names its question, cut with an ellipsis; while the answer bar shows, the step leaves 72 px below it.
- **Search:** results sit under quiet uppercase heads with a mono count (In the guide, Calculators, Drug lists, Outside the guide), only where each group is one unbroken run, so the order is the search's own; the match in a title is a 2 px accent underline at 900 (boxes stay in snippets); hover is surface-3, the selected row accent-soft with a 3 px accent bar at its left; the voice language button reads "Voice" over EN or BM.
- **Accessibility variants:** reduced transparency makes the top bar, tab bar and palette scrim solid; more contrast darkens lines and muted ink (light and both dark blocks) and turns banner chips and jewel tags solid black at 55%; forced colours draw a CanvasText edge on outcome cards, verdicts and the result and answer bars, and give back the browser's own checkboxes. Banner chips on jewels sit on the rule tiles' black 16% glass with a white 32% ring.
- **Home on a phone:** the Now tile opens on one line ("In session: … · Not in session: …", from the same rows) with a chevron; open, it holds today's rows, the hours that change a route and the shift with its source; it stays open or shut across its 30 s redraw, and opens by default from 761 px. The shift tag left the tile's header. The Pathways and Rules tiles show whole names on two lines. A number that is a place in words (Counter 10, MHKL level 2) is set in the body face.
- **One film card, one listen control:** the cover at the left with 16 px corners and 14 px below, a wide film's cover kept to its left so its title shows; where a recorded take exists, the phone's own voice is a small glass pill inside the Listen bar ("Use this phone's voice") and the tab's "Read this tab aloud" gives way; in both languages the advice stack is switch, translation note (Malay only), 14 px, bar, film, list.
- **Native details:** the palette, Settings and the map sheet enter from display:none through `@starting-style` (same durations; where it is missing they appear at once); sheets and the phone palette take `100dvh`; the web app's body takes the top bar's ground (`.gz-app`, from pwa.js), which Safari 26 tints its bars from. **Compact tab bar while scrolling** (Settings, `gz-tabc`, off by default, for Krishna to try): on a phone, scrolling down folds the bar to its icons (40 px cells, labels kept for screen readers), scrolling up or reaching the top or foot opens it; never with reduced motion; the glass stays at 90%.

### Motion
The ease is a long out-curve, cubic-bezier(.16, 1, .3, 1); a spring, cubic-bezier(.34, 1.56, .64, 1), is kept for stops and dots that pop. Views rise 10 px in over 400 ms. **Between pages** (23 Nov 2026): a tap on a tile that opens a page goes through a view transition where the browser has one: the tile grows into the new page's banner over 220 ms while the old page fades out in 120 ms and the new one rises 8 px in; the back button slides the earlier page in 28 px from the left; the top bar and tab bar hold still. Other links change page at once (a transition shows the new page one to four frames later, so it is kept for the two moves where it says something). A tap during one ends it at once, an answer never has one, and the view's own rise is skipped so the two never stack. **The ready bar** (23 Nov 2026): while a slow first open is still arriving, a 3 px bar at the very top, an accent-to-mint sweep, appears after 700 ms and goes when the guide is ready; under reduced motion it stands still. Question cards deal in in 3D: from 24 px right, swung 11 degrees back about their left edge, over 500 ms (`deal3`; the journey text keeps the flat `deal`). The outcome card turns over from -50 degrees about its top edge in 600 ms. The zone route fill draws over 1.2 s while the stops pop in 100 ms apart; the intro art draws its lines and pops its marks. Sheets slide 30 px in over 360 ms; the palette and dialogs drop 10 px in over 260 ms. The light arrives where you arrive: the tab bar's mint light opens out over 500 ms on the tab you land on, and the progress segment of the step you reach grows in from the left over 600 ms. An answer key sinks when pressed (an inner shade in `--press`, 99%). Under reduced motion every animation and transition collapses to an instant end state. **Touch** (13 Nov 2026): on phones that can vibrate (Android), the guide answers a tap with a buzz only where the screen gives no other sign or the MO may be looking away: a tick (8 ms) on an answer, a pulse (22 ms) on landing on an outcome, 14 ms on a copy and a ragged 40-60-40 when copying is blocked, two short buzzes (30-70-30) for a stop, and a long alarm when the 20WBCT timer runs out. Never on opening a page, never for decoration; Settings, Vibration turns it off.

## Do's and Don'ts

### Do:
- **Do** give every jewel surface the full material: three-stop 150 degree gradient, grain, inner 1 px edge, a shadow in its own deepest stop, and the pointer highlight.
- **Do** give every neutral surface that rises off the ground the lit pearl: `--pearl` and `--pearl-sh` for a card, `--key` with the rim for a control you press. Write a new card with these tokens, never with a flat surface fill and a line ring.
- **Do** keep each area and library topic on its jewel: emerald zone, sapphire pathways, plum rules, garnet emergencies, obsidian shell and Code Stroke, teal tools, bronze sums, champagne for the shift's pearl; topics as keyed in Colors.
- **Do** fill outcome surfaces flat with the outcome tokens, and set text on Outcome Yellow in on-observe.
- **Do** make every tile show real content from the guide: a count, a route, a threshold, a number to copy.
- **Do** set extensions, doses, thresholds, scores, counts and timecodes in Atkinson Hyperlegible Mono with tabular figures, and keep phone numbers as selectable text with a Copy button.
- **Do** define every new colour as a root token with a light value and redefine it in both dark blocks when it must change for dark.
- **Do** use max(16px, env(safe-area-inset-left, 0px)) and the right-hand equivalent for side gutters, and check 390 px for sideways scroll.
- **Do** keep touch targets at 44 px or more and the 3 px focus outline in `--focus` on everything focusable.
- **Do** wrap every animation in a no-preference reduced-motion query and show the end state when motion is reduced.
- **Do** load fonts only from Google Fonts and keep scripts inline; there is no framework and no external script.

### Don't:
- **Don't** put a gradient, grain or specular on the outcome tokens; the ebook's boxes are flat.
- **Don't** use a tile as decoration or fill a tile with placeholder art; if it has no guide content, it is not a tile.
- **Don't** set words in mono, or a copyable number in the body face.
- **Don't** put an uppercase label line above a headline; uppercase labels sit beside a heading as a chip, under the outcome title, or as a navigation group head.
- **Don't** use grey shadows under jewel tiles, or CSS borders where an inset ring belongs.
- **Don't** put a backdrop blur on a card, or give the base `button` rule a box-shadow: many buttons (tab bar cells, segmented controls, tiles) clear only their border and fill, and would inherit it.
- **Don't** thin the tab bar's or the top bar's glass below 84 to 90%: their small labels fall under 4.5:1 over a dark tile.
- **Don't** define a colour only inside a dark block, or hard-code a hex in a component when a token exists.
- **Don't** use glyph characters for icons; icons are inline SVG.
- **Don't** let any element scroll the page sideways at 390 px.

### Protocol Infographics
Where a protocol draws its content (the rabies protocol's flow charts and prescribing appendices), the guide redraws it as a quiet infographic inside the step or note it belongs to (`fig`), on surface-2 with a line edge and its own ink, so it reads the same in a white card, a tab note or a coloured outcome card, never as a picture of the page. Captions are 0.8rem in muted; labels inside a drawing are at least 9.5 px. The Code Blue map is 10:7 on wide screens and 6:7 on phones, so its smallest block is 31 px tall at 360 px. The colour-code cards carry their colour in the icon square, with no side stripe. The wound categories are three cards with a small skin cross-section and a 4 px top rule on a severity ramp (next-step slate, observe amber, admit red), saying what each category leads to. The vaccine schedules are a day strip from D0 to D28: an accent dot on each dose day, a soft accent bar for a window (D14 to D28), a mono count over a multi-site dose (×2, ×4), the course and its chart wording as the row label (above the strip on phones), with a front and back figure marking the sites (refer violet for IM, accent for ID) and the dose at each site in mono. RIG is four small cards with stroke icons, the one that forbids in admit red. The prescription writer repeats the strip for the course chosen under its result.

### Read-aloud Bar and Leaflet Film
Patient advice that can be read aloud (the two CPG leaflets in both languages, and the discharge advice of mild head injury, dengue and the Asthma Zone) opens with a **Listen bar**: an emerald jewel strip with a white round play button, the label and the time in mono, a 6 px track that fills in mint with a tick at each section, and white-ringed chips that start a section. While it plays, the section being read is outlined in the accent on accent-soft, and the line being read carries a soft mint marker (mint at 30%, with a 4 px spread of the same so the marker breathes past the text) that moves line by line with the voice; the page follows it only when it leaves the screen and the reader has not scrolled in the last four seconds. Nothing downloads before the play button is tapped. A leaflet with a film offers it under the bar as a small white card (a 72 px square cover with a white play disc, a display-face title and one muted line with the length); the tap swaps the card for a square player with the full cover, and starting either one stops the other.

### Offline and Install (the public web app only)
The GitHub Pages copy installs as an app and opens without a signal; the claude.ai artifact cannot (`parts/pwa.js`, which `build.js` adds to `app/index.html` only, feeds the live parts). The visible pieces, all from existing tokens and components:
- **App icon:** the brand mark exactly as the top bar's `.mark` draws it: the 150 degree emerald-1 to emerald-3 gradient, the glyph in mint and white at 25/42 of the tile, corners a third of the size (`icon-192`, `icon-512`); full bleed with the glyph at 52% for Android's masks (`maskable-*`), and at 58% for iOS (`apple-touch-icon`, 180 px). `src/icons.js` draws them from LOGO and the tokens. The splash and browser bar take the pearl ground (`--bg`); the bar follows the Day and Night switch.
- **Install the guide (`#install`):** the tools world, so teal. A teal jewel hero holds the live state: a small uppercase label, a display-face headline (Ready offline; Saving for offline use; Installed: you are using the app), one line with the size saved on this device, and glass chips that turn white when true (Works without a signal, Installed) or observe amber when the connection drops (Offline now: using the saved copy); where the browser offers an install, a white Install button. Beside it (above it on a phone) a drawn phone home screen in the intro's line style, the Green Zone icon popping in with a mint tick, a down arrow while saving or an amber no-signal badge. Below, under "Install it, step by step", two segmented controls (the library's `.seg`) choose the device and the browser, the one detected marked with a mint dot; then the steps as white cards: a drawing on surface-2 (a light phone, cropped so the control is large, or a light browser window, the control to tap ringed in teal with an echo that pulses three times), a 32 px teal number badge, a display-face title and one muted line, with the button's own icon in a small key chip where the text names it. A QR card (a white plate, 132 px; "On your phone" on a computer, "For a colleague" on a phone, the address in mono with Copy link) and a "What works without a signal" card (discharge-green ticks, muted crosses) close the page. In the claude.ai artifact the page keeps only the hero, saying it installs from the web app with a white "Open the web app" button, and the QR card. Shift tools carries a teal "Install the guide" tile beside ED links, and the side menu links it under Reference.
- **Home tile, Install the guide (`#t-inst`, 10 Nov 2026):** Install on the front page, beside First shift: a wide teal tile (the tools world) with the heading, a state tag (Ready offline, Saving, Online only here; Web app in the artifact), one line, and glass pills: a white Install button where the browser offers an install, How to install (to `#install`), and in the artifact Open the web app. Once the guide is installed the tile is hidden. On its right a phone drawn in 3D (`.ph3`): a perspective box holding a body, a teal screen, a row of ghost icons and the guide's own icon at increasing depths (`translateZ`), so the icon stands proud of the glass, with a mint tick above it once the guide is saved. The phone turns toward the pointer with the tile's tilt (`--tx`, `--ty`), and on a touch screen it turns as the tile crosses the screen (`ph3turn`, where the browser ties motion to scrolling); the icon drops onto the screen once when the tile is drawn. Reduced motion shows it still, in its resting pose.
- **Shift tools tile, Reading X-rays (`#txr`, 11 Nov 2026):** a slate tile (the Injuries jewel) beside the calculators tile, with the Injuries glass picture as a quiet background: the heading, a count of films as a tag, one line, and the first six films from the guide's own start menu as glass rows, so the tile cannot drift from the entry. It is hidden if the entry is missing.
- **Settings row, Offline and install:** a standard `.set` row above the footnote. Its muted line says whether the guide is saved on this device and how many films and sounds are kept. At the row's end a small (`.sm`) Install button where the browser offers an install, like Clear; otherwise a small "How to install" link to the page.
- **Offline notice:** when the connection stays down for a moment, the standard toast says "Offline: the saved guide still works" (at most once a minute).
- **Update notice:** when a newer version has been saved while an older page is open, a toast that stays until used: the obsidian pill with "New version ready", a mint Reload pill (44 px, obsidian-3 text) and a 44 px white close icon. Above the phone tab bar like every toast; Reload keeps the step you are on, since it lives in the address.

### One-screen Calculator (the dengue assessment)
A long calculator can run as one screen in numbered sections: each section heading is a bronze 28 px numbered badge with a display-face title, separated by a hairline. A checklist that must be answered before a lower result can show ends with a **None of these** row, outlined in line-2 and filled discharge-soft when ticked; ticking an item clears it, and ticking it clears the list. A result bar (`.cx-sticky`) sticks to the foot of the screen while the form scrolls (above the phone tab bar, at 96 px plus the safe area) in the verdict's own outcome colour, and settles above the results; tapping it scrolls to them. The open calculator clips with `overflow:clip` so the bar can stick. The dengue phase timeline is a ten-day strip: a legend above, two 10 px tracks (the febrile phase in advice blue, the usual critical window in observe amber) and a 3 px ink marker on the day entered, with the day's number set in bold on the axis.

### The Note Beside a Step, the Same Patient Strip and the Vital Signs Card (27 Dec 2026, part 4)
**The note beside a step** (`.beside`) says what the step's own page leaves out, or what another of the department's documents prints: `--surface-2` with an inset hairline, `--fs-sm`, the info mark in `--observe`, and its ways on as pills below. It comes after the step's items or the question's ticks and before the answers, so the source's own words are always read first. On an outcome it takes the card's ink on a dark translucent ground, above the source line. It never carries an outcome colour, and never tells the doctor which document to follow.
**The Same patient? strip** (`#cxheld`, `#dcheld`, `#abheld`) stands above what was typed: one sentence with what and how long ago, and two keys, Same patient and New patient. Champagne, not red: it is a question.
**The vital signs card** (`obs`, `.obsc` in the search) leads with the most urgent answer, then one line a scale, each naming its source. A scale with a sign missing says which, and gives no number. Under its title it says whose scales they are ("Adult, 16 and over"), and a yellow line names anything typed that it did not use.
**A list of drugs by use** (`.usec`) says "A list, not a choice". It stands above the results only when drugs were asked for or the guide has no page on the words, and a single drug is never shown for a complaint the guide has a page on.

### The Arrest Clock, Drips by Weight and the Patient's Note (28 Dec 2026)
**The cardiac arrest clock** (`#arrest`, `.arr-*`) is read at arm's length with gloves on: two mono numbers large (the time since the start, and the ring that empties over the two minutes), keys of 62 px or more, and every state in words as well as colour. Its face is obsidian and turns garnet when the rhythm check is due, with three slow pulses (none with reduced motion). The shock key is garnet and the pulse key emerald, because they are actions, not verdicts; a drug that is due takes the observe fill with its reason in small print, and the adrenaline key carries a thin bar with a mark at three of its five minutes. The two drug keys stand side by side, like the four rhythm keys above them, so that all six are on the screen with nothing scrolled at the heights a phone really has with the browser's bars (from 375 x 553 up). To make that room the tab bar goes while CPR runs on a phone and comes back when it stops or on any other page; the top bar keeps the menu and the search. On a phone under 760 px high the ring gives way to a bar along the top of the face and a larger countdown (2.9rem); on a phone lying on its side the face stands on the left, the keys beside it. While it runs the page's own header folds away so that the clock and its keys share the first phone screen. Nothing under the face moves when a key is tapped: the face has room for three lines of the last entry from the start (`.arr-last`), each drug key room for three, and the counts a line of their own. What comes and goes (Three quick shocks, a late start's questions, the line that says the clock may be silent) stands under the drug keys, never above a key. Nothing lies over a key while CPR runs: the tray of reminders and the notice of a new version stay off this page, and a reminder for another patient that comes due is a line there too (`#ar-rm`). While a question stands beside it, the Undo key reads No. Every warning about a tap stands on that last line, beside Undo, and never on the key: a dose or a shock that came early says how early, and the same shock or drug again within 20 seconds asks there, with the accent ring on its key (`.arr-b.ask`). Stopping, and clearing, want a second tap one to six seconds after the first, said in the key's own words. Where the screen cannot be held on, or the sound is off, one line under the drug keys says that the clock may be silent (`.arr-mute`). A late start is asked about on a pearl panel straight under the keys (`.arr-pre`: shocks, adrenaline and amiodarone given before the clock), its choices chips of 44 px; once answered it folds to one line with Change (`.arr-was`). On every other page the bar at the foot (`.rmd-p.full`) shows a drug that is due with its condition whole, on two or three lines if it needs them. After 20 minutes with no tap the face carries one full-width glass key (`.arr-q`) to go on, in place of more calls.
**A drip** (`.drx-*`) answers with the pump's rate in mono, the largest thing on the card, then the dose and the weight it used in words. The doses in common use are a grid of keys, each with its rate under it; the one chosen takes the accent ring. A dose over the most the page prints shows no rate at all, only the sentence that says so.
**An emergency's drugs** (`.rs-*`) are rows read as a syringe is drawn up: the drug, how to give it, the dose in mg, then the volume in ml beside it, and the printed page as a key. A line that warns takes the observe mark, not red.
**The patient's note** (`#ptk`) shows as a key in the top bar only while it holds something, with a count. Its sheet lists what was added in the order it was worked out, each on a pearl card with its time, one Copy for all of it, and says that a reload clears it.

### Dose Cards and the Medicine Picker (27 Dec 2026)
A dose is not a verdict, so its card takes no outcome colour. One card per source (`.dsg`): a jewel tag names it (`.ds-k`, emerald for the MOH protocol, indigo for PEMCalc), the protocol first. A row (`.ds`) reads left to right as a prescription: what it is for, the rule, the maximum and the page in small print; then the dose in mono with its times a day under it, and "Held at the maximum" when the maximum cut it. A caution inside a row (`.ds-w`) is bold ink with the info mark, never a colour. PEMCalc's card always ends on its reference line. The picker (`.med`) shows keys of at least 44 px in groups and folds to the one chosen (`.med-on`, the accent ring) with Change beside it, so the result sits right under the weight. A date box takes the whole row.

### The PEWS+ Chart, the Triage Ladder, Calculator Groups and Folded Lists (27 Dec 2026)
The PEWS+ chart (`.pw`, in a step as `.figpw` with an age switch) is the printed table redrawn: eight signs down, the scores 3 2 1 0 1 2 3 across, each cell on its score's soft tone (discharge, observe, a mix, admit), a grey cell left empty. In the calculator the child's own cells fill with the full colour and take a double ring (surface, then ink), so the answer does not rest on colour alone; a cell pops in once when it lights, still with reduced motion. The score-2 orange (`--c2`) mixes admit into observe, 35% by day with dark ink and 55% at night with white (`--c2-m`, `--on-c2`), each at 4.5:1 or more. The triage ladder (`.mts`) stands the five levels as rows, the most urgent one lit.

Calculator groups follow the patient, not the kind of tool: twelve jewels (eleven until 28 Dec 2026, when Resuscitation and drips came), each with its glass picture, a heading inside a long group (`.cx-sub`), and the outside links together in one quiet card (`.cx-more`). On a phone both the library and the calculators fold to their group bars. The pale gold group (champagne) always takes the dark gold ink, on its tile, its bar, its banner and its icon in a list.

A long list of text folds to its headings (`.nw` in `.nws`): What's new, the three newest rounds open, and Still to confirm, each question on its own first words. A step whose answer is a sum carries one key to its calculator (`.calcgo`), above the chart or the list it adds up. The search palette's filters (`.palf`) are a row of pills under the field, the chosen one filled; a typed weight shows its own short list first (`#gwtres`).

