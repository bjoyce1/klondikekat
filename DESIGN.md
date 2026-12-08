---
name: Klondike Kat
description: The Lyrical Lion's official site, built as a Houston record shop's new release wall.
colors:
  gold: "#f2b705"
  gold-bright: "#ffc61a"
  red: "#d7261e"
  red-deep: "#a8170f"
  red-on-booth: "#ff4a3d"
  ink: "#0e0d0b"
  ink-2: "#2b2824"
  ink-3: "#5c564e"
  booth: "#0e0d0b"
  booth-2: "#1c1a17"
  on-booth: "#f1efea"
  on-booth-2: "#b9b2a6"
  wall: "#f1efea"
  wall-2: "#e4e0d7"
  paper: "#fbfaf7"
  rule: "#cfc9bd"
  hole: "#c9c3b7"
typography:
  display:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(3.5rem, 10vw, 9rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 62"
  headline:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 5.75rem)"
    fontWeight: 900
    lineHeight: 0.86
    fontVariation: "'wdth' 62"
  title:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(1.75rem, 2.4vw, 2.5rem)"
    fontWeight: 900
    lineHeight: 0.9
    fontVariation: "'wdth' 62"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
  label:
    fontFamily: "Archivo, ui-sans-serif, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 800
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 100"
  button:
    fontFamily: "Archivo, ui-sans-serif, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 800
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 100"
  hand:
    fontFamily: "Permanent Marker, Archivo, cursive"
    fontSize: "1.25rem"
    fontWeight: 400
rounded:
  sm: "2px"
  full: "999px"
spacing:
  gutter-sm: "1rem"
  gutter-md: "2rem"
  gutter-lg: "3rem"
  section: "5rem"
  section-lg: "7rem"
  container: "90rem"
  nav: "4rem"
components:
  button-red:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.4rem"
    height: "3rem"
  button-red-hover:
    backgroundColor: "{colors.red-deep}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.gold}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.4rem"
    height: "3rem"
  button-ink-hover:
    backgroundColor: "{colors.ink-2}"
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.4rem"
    height: "3rem"
  button-gold-hover:
    backgroundColor: "{colors.gold-bright}"
  button-line:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0 1.4rem"
    height: "3rem"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.wall}"
  header-card:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    padding: "0.18em 0.32em 0.1em"
  price-tag:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "0.375rem 0.625rem 0.25rem"
  sticker-round:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    size: "6rem"
  now-playing-dock:
    backgroundColor: "{colors.booth}"
    textColor: "{colors.on-booth}"
    height: "4.5rem"
---

# Design System: Klondike Kat

## Overview

**Creative North Star: "The New Release Wall"**

The site is a Houston record shop on release day: a bright, fluorescent-lit pegboard wall with things pinned, taped and slapped onto it, and a black back-room listening booth where the music plays. Bright sections sit on punched pegboard (warm off-white with a 1.75rem hole grid); dark sections are the booth, the video room, the header and the footer. Gold is the shop's signage: header cards, ticker, nav accents, the active track. Red is the price gun and the on-air light.

Density is shop-floor, not gallery: big condensed uppercase type, cards rotated a degree or two off true, physical objects (jewel cases that open on a hinge, discs that spin while their track plays, price stickers, push pins, masking tape, handwritten marker captions). Everything stays legible: the rotations are small, contrast stays AA, and every section ends in a play or a buy.

Motion behaves like objects landing on the wall. Above the fold it is pure CSS and plays from first paint; below the fold it reveals once on scroll. Reduced motion removes every transform.

**Key Characteristics:**
- Two grounds only: bright pegboard wall and black booth.
- Gold for signage and structure, red for live, playing, price and sale.
- One typeface, Archivo, flexed from 62 width (display) to 100 width (labels, buttons, body), plus Permanent Marker for handwritten captions.
- Square-cornered paper and plastic (2px), round only where the real object is round (stickers, pins, discs, play buttons).
- Paper objects carry soft drop shadows as if pinned off the wall.
- A site-wide preview player keeps the music going across routes.

## Colors

Shop-light off-white, shelf black, signage gold and price-gun red; nothing else.

### Primary
- **Signage Gold** (gold): header cards, the ticker band, the 2px rule under the header and above the tab bar, the active track in the listening station, the ink button's label, nav hover and active text, focus rings on booth surfaces, text selection. Hover on gold surfaces brightens to **Lit Gold** (gold-bright).

### Secondary
- **Price-Gun Red** (red): primary play buttons, price stickers, sale and "coming soon" stickers, push pins, the event flyer, the on-air light, the now-playing dock's top border, and the default focus ring on bright surfaces. Hover deepens to **Oxide Red** (red-deep).
- **Booth Red** (red-on-booth): red as text or icon on black (now-playing label, equalizer in the header and station). Plain red falls to about 3.9:1 on booth black; this tint reaches about 5.8:1.

### Neutral
- **Shelf Ink** (ink): primary text on the wall, ink buttons, the jewel case body, line-button stroke.
- **Ink 2** (ink-2) and **Ink 3** (ink-3): secondary body copy and meta lines on the wall.
- **Booth Black** (booth) and **Booth Shelf** (booth-2): the listening booth, header, footer, dock, tab bar, open jewel-case tray.
- **Booth Paper** (on-booth) and **Booth Muted** (on-booth-2): text on booth surfaces; muted for credits, track numbers, meta.
- **Pegboard** (wall) and **Back Wall** (wall-2): the bright ground and the alternate bulletin-board band.
- **Card Stock** (paper): flyers, merch cards, the hero endcap panel, price tags.
- **Shelf Rule** (rule) and **Peg Hole** (hole): borders and dividers; the pegboard hole color.

### Named Rules
**The On-Air Rule.** Red means something is happening: playing, live, priced, on sale, or pinned. Interface chrome, decoration and section titles never take red; on black, red text always uses Booth Red.

**The Signage Rule.** Gold labels the shop (section titles, structure, the active item). It is never a gradient, frame, filigree or metallic finish.

## Typography

**Display Font:** Archivo at 62 width, 900 weight (with Arial Narrow)
**Body Font:** Archivo at 100 width (with ui-sans-serif, system-ui)
**Label Font:** Archivo at 100 width, 800 weight, tracked uppercase
**Hand Font:** Permanent Marker (with Archivo)

**Character:** One variable family stretched between a compressed poster voice and a plain readable shop voice; the marker is someone's handwriting on a photo or a tear-off tab.

### Hierarchy
- **Display** (900, clamp(3.5rem, 10vw, 9rem) on page heroes, up to 11rem on Booking, 0.86 line-height, uppercase, balanced wrap): page titles and the hero album title.
- **Headline** (900, clamp(2.75rem, 7vw, 5.75rem), 0.86): section titles, almost always set inside a header card.
- **Title** (900, clamp(1.75rem, 2.4vw, 2.5rem), 0.9): jewel-case titles, flyer titles, track names (growing to clamp(2.5rem, 5vw, 4rem) on the playing track).
- **Body** (400, 1.0625rem, 1.6): running copy; paragraphs capped at about 34 to 58ch, pretty wrap.
- **Label** (800, 0.6875 to 0.8125rem, 0.06em, uppercase): nav links, meta lines (kind and year), footer column heads, dock status, tab bar labels.
- **Hand** (Permanent Marker 400, 1.125 to 1.875rem): photo captions and the booking tear-off tabs only.

### Named Rules
**The One Family Rule.** Hierarchy comes from Archivo's width and weight axes, not from extra families. Permanent Marker is the only second voice and it only captions.

**The Tabular Price Rule.** Prices, track numbers and preview times use tabular numerals.

## Layout

A single centered container (max 90rem) with gutters of 1rem, 2rem and 3rem at phone, sm and lg. Sections run full-bleed and alternate grounds (pegboard, booth, gold, back wall) with vertical padding of 5rem stepping to 7rem at md. Grids are asymmetric fractional splits (5fr/7fr, 6fr/5fr) on desktop and collapse to one column below lg; the listening station's left column sticks while the track list scrolls.

Fixed chrome: a 4rem sticky booth header; below 1024px a 3.75rem bottom tab bar (plus safe area) and, when a preview is active, a 4.5rem now-playing dock stacked above it. Page content pads its bottom by both heights.

Signature layouts: the hero poster pinned inset on the wall with the album endcap overlapping its lower left; the crate dig, a pinned horizontal run on desktop (340vh scroll track) that becomes a snap-scrolling swipe row on phones; bulletin-board flyers at alternating small rotations and staggered top offsets.

## Elevation & Depth

Depth is physical: paper and plastic sit just off the pegboard. Shadows are soft, ink-tinted, with a tight contact shadow plus a long, negatively spread drop. They grow on hover as if the item lifts off its pin. Booth surfaces are flat.

### Shadow Vocabulary
- **Pinned** (`box-shadow: 0 1px 1px rgb(14 13 11 / 0.12), 0 14px 28px -14px rgb(14 13 11 / 0.45)`): header cards, jewel cases, merch cards, flyers at rest, button hover.
- **Lifted** (`box-shadow: 0 2px 3px rgb(14 13 11 / 0.14), 0 26px 44px -20px rgb(14 13 11 / 0.55)`): the hero poster and endcap, photo prints, flyers and merch on hover.
- **Sticker** (`box-shadow: 0 1px 1px rgb(14 13 11 / 0.2), 0 8px 14px -8px rgb(14 13 11 / 0.5)`): price-gun stickers and tags.

### Named Rules
**The Off-The-Wall Rule.** Only physical objects cast shadows; panels, sections and booth surfaces do not.

## Shapes

Corners are nearly square (2px) on everything printed or molded: buttons, price tags, cards, toasts. Full circles appear only where the real object is round: round stickers, push pins, discs, the dock's play button, the video play button. Header cards, flyers, photo prints and stickers sit rotated between about -6deg and +14deg (header cards -1.5deg, flyers within 2deg). Borders are 2px solid ink or gold rules; dashed rules only on the tear-off tabs. The jewel case keeps a 7% hinge spine on its left edge.

## Components

### Buttons
Heavy, uppercase, shop-counter controls.
- **Shape:** near-square (2px), minimum height 3rem (play buttons to 3.5rem), padding 0 1.4rem, 0.6rem icon gap.
- **Red:** the play and book action; white text on red.
- **Ink:** gold text on ink; the default navigation call to action on the wall and gold bands.
- **Gold:** ink on gold; inside the open jewel-case tray and other booth contexts.
- **Line:** 2px inset currentColor stroke; fills ink on hover. A booth variant uses a half-opacity paper stroke and fills paper.
- **Hover / Focus / Active:** hover deepens or brightens the fill and adds the pinned shadow; active presses down 1px and scales to 0.985; focus is a 3px red outline offset 3px (gold inside booth surfaces). Transitions run 180ms on the quart ease-out.

### Header Card
The gold section title slapped on the wall: inline-block, gold ground, ink text, padding 0.18em 0.32em 0.1em, pinned shadow, rotated -1.5deg. The one shipped alternate is ink with gold text (the bulletin board band). Section header cards reveal with **pin**; only hero header cards (page h1s, the home "New release" card) enter with **slap**.

### Stickers and Price Tags
Price-gun stickers in condensed 900 at 70 width, uppercase, tight 0.92 leading, sticker shadow. Round stickers (6 to 7rem) carry short words ("Coming soon", "Sale"); rectangular tags carry prices in tabular numerals, rotated about -4deg. Stickers land with the **stamp** motion.

### Cards / Containers
- **Flyers and merch cards:** paper ground, pinned shadow, a push pin or a tape strip at top center, small rotation; hover lifts 6px and swaps to the lifted shadow.
- **Photo prints:** paper border with a deep bottom margin for a marker caption, taped at the top.
- **Corner Style:** none beyond 2px. **Internal Padding:** 1rem to 1.75rem.

### Jewel Case
The signature object. A square ink case with a hinge spine; the cover is a front panel that rotates -118deg on a left hinge over 900ms to reveal a booth-shelf tray holding the kind, year, a note and a gold buy button. An "Open"/"Close" line button controls it with aria-expanded; the tray's link is unfocusable while closed.

### Listening Station
A booth section: sticky left column with the open jewel case and a disc that slides out and spins while its track plays, a large red play button; right column is a numbered list of every single. The playing row grows its title, turns gold and shows a Booth Red equalizer with "Now playing". Every row is a toggle button with aria-pressed.

### Now Playing Dock
A booth bar fixed above the tab bar, 2px red top border, sliding up on first play. Cover thumbnail, Booth Red status with equalizer, condensed title, gold-filled range seek (desktop) or a 2px gold progress line (phones), round red play button, next and close icons.

### Navigation
- **Header:** sticky booth bar with a 2px gold bottom rule; the wordmark in condensed gold; label-style links in booth paper with a 2px underline that draws in on hover and stays on the active route (active turns gold); a red "Book Kat" button. An equalizer appears beside the wordmark while a preview plays.
- **Mobile:** a "Menu" toggle opens a full-screen booth list of 3.25rem condensed links, staggered in from the left 40ms apart. A fixed bottom tab bar (Home, Music, Shop, Shows, Book) with line icons and label text; active is gold.

### Motion
Entrances are named for what objects do on a wall: **up** (settle), **pin** (drop from above with a slight tilt), **slap** (scale 1.22 and -7deg, overshoot), **stamp** (scale 1.6 and -18deg, overshoot), **left**, **drop** (the hero poster). Expo ease-out for settle and pin (700 to 1000ms), an overshoot curve for slap and stamp (520ms). Above-the-fold elements use CSS-only entrances; below-the-fold elements reveal once via IntersectionObserver, stay visible without JavaScript, and a 2.5s failsafe shows them if hydration never happens. Scroll-linked parallax (hero poster, endcap, liner-notes year) and the crate dig respect reduced motion.

### Named Rules
**The First Paint Rule.** Nothing above the fold waits on hydration; its motion is pure CSS.

**The Still Wall Rule.** Under reduced motion, every reveal, entrance, parallax, spin and ticker stops; content simply appears in place.

## Do's and Don'ts

### Do:
- **Do** set every bright section on the pegboard and every listening or viewing room in the booth.
- **Do** title sections with a gold header card that pins in; reserve the slap entrance for hero header cards.
- **Do** use red only for play, live, now-playing, price, sale and soon stickers, and push pins; use Booth Red (red-on-booth) for red text on black.
- **Do** give paper objects the pinned shadow at rest and the lifted shadow on hover.
- **Do** keep every section one move from a play or a buy, and say plainly when a purchase hands off to the legacy store.
- **Do** run above-the-fold motion in CSS and gate all transforms behind reduced motion.

### Don't:
- **Don't** use gold as ornament: no gradients, metallic sheens, filigree frames or luxury trim.
- **Don't** put red on decorative type, chrome or section titles.
- **Don't** round corners past 2px on anything that is not a round object.
- **Don't** add a second display or body family; flex Archivo's width axis instead.
- **Don't** invent venues, dates, testimonials, press quotes or streaming numbers to fill a flyer or a board.
- **Don't** let motion delay the play button or the hero on a phone.
