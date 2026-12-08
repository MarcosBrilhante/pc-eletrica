---
name: PC Elétrica
description: Eletricista da Grande Recife contado como um folheto de cordel, com uma lâmpada gravada que acende.
colors:
  near-black: "#0e1111"
  charcoal: "#232b2b"
  graphite: "#353839"
  slate: "#3b444b"
  graphite-light: "#414a4c"
  text-primary: "#f5f7f7"
  text-secondary: "#c4cccd"
  text-muted: "#aab4b5"
  border-interactive: "#899596"
  lamp-light: "#ece6d6"
typography:
  display:
    fontFamily: "Zilla Slab, Georgia, serif"
    fontSize: "72px"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.024em"
  headline:
    fontFamily: "Zilla Slab, Georgia, serif"
    fontSize: "48px"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.018em"
  title:
    fontFamily: "Zilla Slab, Georgia, serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.2
  woodtype:
    fontFamily: "Zilla Slab Highlight, Zilla Slab, Georgia, serif"
    fontSize: "clamp(48px, 6.2vw, 96px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Rethink Sans, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: "30px"
  body:
    fontFamily: "Rethink Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "26px"
  label:
    fontFamily: "Rethink Sans, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: "16px"
rounded:
  none: "0px"
spacing:
  column-gap: "24px"
  gutter-phone: "24px"
  gutter-tablet: "48px"
  gutter-desktop: "80px"
  section-top: "120px"
  section-bottom: "72px"
  nav: "72px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.graphite-light}"
    textColor: "{colors.text-primary}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-secondary-hover:
    backgroundColor: "{colors.graphite-light}"
    textColor: "{colors.text-primary}"
  nav-bar:
    backgroundColor: "{colors.near-black}"
    textColor: "{colors.text-primary}"
    height: "{spacing.nav}"
  step-number:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.text-primary}"
    typography: "{typography.title}"
    size: "56px"
---

# Design System: PC Elétrica

## Overview

**Creative North Star: "O Folheto Aceso"**

The page is a cordel pamphlet from Pernambuco recut as a white-line woodcut: light cut lines on dark graphite stock, with one engraved light bulb that really switches on. Everything is a press artifact: printed rules, stamps, numbered plates, woodcut hatching. Hierarchy comes from scale and rule weight, never from colour; the only warm light anywhere is the lamp.

Density is a leaflet's: one section per screen, generous dark margins, big slab headlines, short reading columns. Sections alternate between a near-black main ground, a charcoal reading ground, and one lighter graphite band where the map of the served towns lights up; the hero opens on a subtle near-black-to-charcoal gradient. Illustrations are SVG woodcuts (stroke carries the form, a 45° hatch carries the tone); the 3D bulb is rendered through a screen-space hatching shader so it reads as the same engraving.

Motion is GSAP with Lenis smooth scroll. Things land like a block in the press: they descend slightly and settle flat. Every enter and exit lasts at least 0.6s on power3 or expo eases. Photographs stay in natural colour; on scroll they develop from a pale grey proof into full colour.

**Key Characteristics:**
- A predominantly dark graphite and blue-grey palette with light cool-grey neutrals; the warm-white lamp light is the single accent and means "light".
- Sharp corners everywhere; borders are printed rules from 1px to 3px.
- White-line woodcut illustration: light stroke plus hatch pattern on graphite stock.
- Slab serif display (Zilla Slab) over a plain grotesque body (Rethink Sans); woodblock wordmark in Zilla Slab Highlight.
- Flat surfaces, no shadows; depth only from rules, ground changes and the press-landing motion.

## Colors

Five dark printing stocks, three light cool-grey inks, one interactive rule tone, and the warm white of a lit lamp. No saturated hue anywhere.

### Primary
- **Slate** (slate): the stamp. Ground of the primary button and the step-number squares, with light text on top (9.2:1).

### Secondary
- **Lamp Light** (lamp-light): the only warm accent and it always means light: the lit glass of the bulb (3D and still print) and the town dots on the area map. Never a decorative fill, never text.

### Neutral
- **Near-Black** (near-black): the main ground (paper sections, nav, hero gradient start) and the browser theme colour.
- **Charcoal** (charcoal): the alternating reading ground (services, FAQ), the mobile menu sheet and action bar, the hero gradient end, and the dark filament inside the lit bulb.
- **Graphite** (graphite): the area band, photo-frame backing, the woodcut stock of the bulb and the hero cover's gradient surface.
- **Graphite Light** (graphite-light): subtle rules and separators (nav and action-bar rules, service rows, FAQ dividers, photo frames, inner cover frame, footer rule), the stamp's outer ring, and the hover fill of both buttons.
- **Text Primary** (text-primary): all headings and running text; 17.6:1 on near-black, 13.5:1 on charcoal, 11:1 on graphite. Also the verse underline bar and the map's coastline and wires.
- **Text Secondary** (text-secondary): the woodcut cut lines (service plates, bulb print and 3D bulb), cover masthead and cover title, muted text on the graphite band, the focus ring and the text-selection ground.
- **Text Muted** (text-muted): muted text on near-black (9:1) and charcoal (6.8:1).
- **Interactive Border** (border-interactive): every control's 2px border, the hero cover's outer frame, the fio and step wire, the bulb print's hatching, and the closing wordmark; 6.2:1 on near-black, 4.7:1 on charcoal.

### Named Rules
**The One Light Rule.** Lamp light appears only where something is lit: the bulb's glass and the towns on the map. If it is not light, it is a grey ink.

**The Three Grounds Rule.** A section sits on exactly one of near-black, charcoal or the graphite band; muted text switches with the ground (text-muted on the two dark grounds, text-secondary on graphite) and every inner stamp ring takes the ground it sits on.

**The Rule Tones Rule.** Separators that only divide are graphite light; anything a hand can press, plus the frames that carry the bulb and the wire that threads the page, is ruled in the interactive border tone.

## Typography

**Display Font:** Zilla Slab 400/500 (with Georgia, serif)
**Body Font:** Rethink Sans 400/500 (with system-ui, sans-serif)
**Wordmark Font:** Zilla Slab Highlight 700, the inverted woodblock cut

**Character:** A friendly slab with the weight of wood type, set at regular weight so scale does the shouting, over a neutral grotesque that stays out of the way on a phone.

### Hierarchy
- **Display** (400, 72px, 1.02; 40px on phones, 34px in the hero): the hero headline, word-by-word mask reveal.
- **Headline** (400, 48px, 1.08; 30px on phones): section heads, balanced wrapping.
- **Title** (400, 24px, 1.2; 20px on phones): service names, step names. FAQ questions use the display face at 22px/30px.
- **Woodtype** (Highlight 700, clamp 48px to 96px, 0.95): the cover title "PC ELÉTRICA", the nav wordmark (28px), and the giant closing word (clamp 56px to 158px, line-height 1.2, in the interactive-border tone).
- **Verse** (Zilla Slab 400, clamp 30px to 60px, 1.16, max 26ch): the cordel verse section, the key phrase underlined with a thick bar in text primary.
- **Lead** (400, 20px/30px, max 42ch; 17px on phones) and section intros (18px/28px, max 52ch).
- **Body** (400, 16px/26px): running text; FAQ answers cap at 62ch.
- **Label** (500, 13px/16px): cover masthead and footer column labels, sentence case, no tracking.

### Named Rules
**The Scale-Not-Weight Rule.** Display sizes stay at weight 400; emphasis comes from size and from the underline bar, never from bold.

**The Woodblock Is the Name Rule.** Zilla Slab Highlight is reserved for the brand name and the closing word. It is never used for headlines or UI.

## Layout

A 12-column grid with 24px column gaps inside a 1280px container, side gutters of 80px (desktop), 48px (tablet, under 1024px) and 24px (phone, under 640px). On desktop every section is exactly one viewport tall (100svh) with 120px top and 72px bottom padding; on tablet and phone sections grow to their content with a one-viewport minimum.

Recurring splits: text span-5 or span-6 on the left, an image or plate on columns 7 to 12 (hero cover, services photo, steps photo, area map, FAQ list). The work gallery is two full rows (4+8, then 6+6). Under 1024px everything stacks to one column, photos take fixed aspect ratios (4:3 or 16:10). On phones a fixed 72px action bar carries the WhatsApp stamp at full width, and every section's bottom padding grows by its height. The nav is a fixed 72px bar (64px on phones) on near-black with a 1px graphite-light bottom rule; under 1024px its links collapse into a full-screen charcoal menu sheet.

A decorative wire (the fio) in the interactive border tone runs down the left margin on desktop and draws itself with scroll, threading the sections; it is hidden under 1024px.

## Elevation & Depth

Flat. There are no drop shadows. Depth is conveyed by rules, by the switch between grounds (near-black, charcoal, the lighter graphite band), by the two quiet gradients (hero ground and cover surface), and by motion (the hero cover drifts up slower than the page; services plates sit in a light 3D perspective). The only box-shadow in the system is the stamp's second cut rule, a zero-offset ring, not a shadow.

### Shadow Vocabulary
- **Stamp cut rule** (`box-shadow: 0 0 0 3px <ground>, 0 0 0 4px <rule>`): a ring of the section's ground colour then a 1px ring around the primary button, so it reads as a double-ruled stamp. The inner ring always matches the ground; the outer ring is graphite light on near-black and charcoal, and the interactive border tone on the graphite band.

### Named Rules
**The No-Shadow Rule.** Nothing floats. If an element needs separation, give it a rule or a ground change.

## Shapes

Square corners throughout (0px). Form language is the printed rule: 2px for buttons, photo frames, service rows, FAQ dividers and the footer rule; 3px for the hero cover's outer frame; 1.5px for inner frames and masthead rules; 1px for the nav and action-bar rules and the step-number outline. The hero cover is a double frame (3px interactive outer, 10px gap, 1.5px graphite-light inner), like a pamphlet cover border. Step numbers are solid slate squares.

Illustration plates are 64-unit SVGs: 3.2px square-capped strokes, a 5px 45° hatch pattern for tone, and solid fill only for small dense details, all in the light cut-line tone. The bulb print and the 3D bulb follow the same rule at scale: hatch for midtones, cross-hatch for the darks.

## Components

### Buttons
Stamped, heavy, immediate.
- **Shape:** square (0px), 52px tall (48px full-width on phones, 44px in the nav), 2px interactive border, Rethink Sans 500 16px.
- **Primary (the stamp):** slate block with light text and the stamp cut rule; the inner ring takes the ground it sits on (near-black, charcoal or graphite), and on the graphite band the outer ring switches to the interactive border tone.
- **Secondary:** transparent with a 2px interactive border and light text.
- **Hover / Active:** both variants fill with graphite light on hover; the button lifts 2px and the trailing arrow slides 4px right (200ms, expo-out curve); active presses down 1px and scales to 0.98. These microstates are the only sub-0.6s motion in the system.
- **Focus:** 3px text-secondary outline offset 3px, on every ground.

### Links
- Inline nav and footer links carry no underline at rest; a 2px underline draws left to right on hover and focus (220ms). Minimum 44px hit height.

### Cards / Containers
There are no cards. Containers are ruled: photo frames (2px graphite-light border, graphite backing, image scales to 1.03 on hover), service rows (2px top rule, 48px plate plus text), FAQ rows (2px rules top and bottom of the list).

### Navigation
- Fixed near-black bar, 1px graphite-light bottom rule, three-column grid: woodblock wordmark left, links centred (28px gaps, 15px text under 1280px), the primary stamp right. Under 1024px a "Menu" secondary button opens a full-screen charcoal sheet with 34px display links and the stamp. On phones the bottom action bar repeats the stamp.

### Woodcut Plates (signature)
Small SVG engravings (house, breaker panel, tools, bulb, socket, building, clock) that number the services like pieces in a press tray. Stroke for form, hatch for tone, `currentColor` so they print in the light cut-line tone on any ground.

### The Engraved Bulb (signature)
A WebGL bulb rendered by a screen-space hatching shader as a white-line woodcut: light cut lines on graphite stock, the glass washed with warm lamp light when lit, a dark charcoal filament that reads against it, with rays behind. It enters dark, flickers twice and then lights fully (each beat 0.6s, the final swell 1.4s expo), then makes one slow turn on its axis (4.4s, power3.inOut) and rests, so no pause control is owed; the canvas stops rendering once the hero leaves the screen. Under reduced motion or without WebGL the still SVG print of the lit bulb (same palette, interactive-tone hatching) is shown instead, with every word visible.

### Step Numbers
56px slate squares with a 1px interactive outline and a 28px light numeral, joined by a 2px interactive-tone wire that grows downward on scroll.

### Area Map
An SVG coastline and wires drawn in text primary on the graphite band; towns light up one by one as lamp-light dots with a graphite ring as the wire reaches them. Town names drop on phones except the hub.

## Do's and Don'ts

### Do:
- **Do** keep every enter and exit at 0.6s or longer on power3 or expo eases, with Lenis smooth scroll driving GSAP ScrollTrigger.
- **Do** land entrances like a press block: a short drop (about 28px) with a slight scale-down to flat.
- **Do** show the still lit-bulb print, with all content visible, under prefers-reduced-motion.
- **Do** match the stamp's inner ring to the ground the button sits on.
- **Do** keep photographs in natural colour; the scroll develop from grey proof to colour is the only treatment.
- **Do** draw new illustrations as white-line woodcut plates: square-capped light strokes, a 45° hatch for tone.
- **Do** rule interactive controls in the interactive border tone (#899596 clears 4.7:1 on charcoal) and keep graphite light for dividers only.

### Don't:
- **Don't** use lamp light for anything that is not light.
- **Don't** introduce a saturated accent; the palette is graphite, blue-grey and cool light greys.
- **Don't** round a corner or add a drop shadow.
- **Don't** set display type bold; use scale and the underline bar.
- **Don't** use Zilla Slab Highlight for anything but the brand name and the closing word.
- **Don't** apply duotone or tint treatments to service photographs.
- **Don't** use linear, sine, back, elastic or power1/power2 eases, including in scrubbed and looping motion.
