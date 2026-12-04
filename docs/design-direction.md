# Design direction: homepage refresh (December 2026)

Scope: the ten items in `docs/homepage-refresh-brief.md`. Builds on the existing brand (Manrope, Inter, gold #c5a55a, navy #0f2440). Values below replace the scattered per-section values in `redesign.css`, `experience.css`, `theme.css`, `story.css`, `home-sections.css` and `client-marquee.css`; put the tokens in one place (`site-consistency.css`, loaded last) and delete the overridden rules rather than stacking more overrides.

**Feeling:** a serious engineering firm with thirty years of public works behind it; calm, exact, nothing shouting.
**Idea:** *the engineering drawing.* One fixed margin, one grid, hairlines, labelled data, square corners. Every section is set like a sheet in the same drawing set: same title block (eyebrow, two-line heading, note on the right), same margins.

## 1. Tokens

| Token | Value | Job |
|---|---|---|
| `--white` | `#ffffff` | Light ground A; cards on the off-white ground |
| `--offwhite` | `#f6f3ec` | Light ground B, the ONLY off-white. Retire `#f7f7f5`, `#f6f5f0`, `#f1ebdf`, `#e9e8df`, `#e2ded3`, `#f4f3ed`; alias `--warm-ivory`, `--warm-sand`, `--theme-white-alt` to this |
| `--navy` | `#0f2440` | The three statement bands; all heading and body ink on light grounds |
| `--navy-deep` | `#0a1a30` | Footer only |
| `--ink-soft` | `#4a5a70` | Secondary text on light |
| `--gold` | `#c5a55a` | Accent: dashes, rules, primary button fill, gold text on navy (6.6:1) |
| `--gold-text` | `#7a6132` | Gold-toned text on light grounds (eyebrows, line 2 of headings, category labels). Replaces `#8a6e3a`, which is 4.3:1 on the off-white and fails AA for 11px text |
| `--line` | `#0f24401a` | Hairlines and card borders on light. Retire the gold-tinted `#e3dac7` |
| `--line-dark` | `#ffffff1f` | Hairlines on navy |

`#c5a55a` is never used for text on a light ground (2.4:1) and never as a section background.

**Type** (two faces only). Manrope for headings and figures, Inter for everything else. The hero's `ui-monospace` labels in `tunnel.css` are a third face; out of scope here, flag for later.

| Role | Face | Size | Weight / tracking / leading |
|---|---|---|---|
| Section heading h2 | Manrope | `clamp(36px, 4.4vw, 64px)` (390px: 36px) | 500 / -0.045em / 1.04 |
| CTA heading | Manrope | `clamp(44px, 6vw, 104px)` | 500 / -0.05em / 1.0 |
| Card title h3 | Manrope | `clamp(20px, 1.6vw, 26px)` | 500 / -0.02em / 1.2 |
| Section description | Inter | 16px | 400 / 0 / 1.7, max 44ch |
| Body in cards | Inter | 14px | 400 / 0 / 1.6 |
| Eyebrow, labels | Inter | 11px (10px under 680px) | 600 / 0.2em / uppercase |

Line 2 of every two-line heading: same size and weight, colour `--gold-text` on light, `--gold` on navy. No serif, no italic.

**Spacing:** base unit 8px. Allowed steps: 8, 16, 24, 32, 48, 64, 96, 112. Corners: `border-radius: 0` on every card, tile, image, badge, tab count, button and arrow control on the homepage. Only exception: map markers. Remove the 999px pills and 50% round buttons.

## 2. Layout system

- **Gutter:** `--gutter: clamp(20px, 6vw, 112px)` (390px: 23px; 1440px: 86px; 1920px: 112px). Applied as `padding-inline` on `.container`, the header bar, the footer, the clientele head, At a glance, and the CTA. `.container { max-width: none; }`. Remove the 1408px, 1440px and 1600px caps and the `(100% - 1440px) / 2` maths in `.project-track`.
- **Rails** (Selected work; What we build under 1024px) start at the gutter and bleed off the right edge: `padding-inline: var(--gutter)`, `scroll-padding-left: var(--gutter)`. This is the one deliberate break of the right margin.
- **Grid:** 12 columns, gap `clamp(16px, 1.67vw, 24px)`.
- **Section padding:** one value, top and bottom, every section including clientele, At a glance and the CTA: `--section-pad: clamp(64px, 6.67vw, 112px)` (390px: 64px; 1440px: 96px). No per-section overrides. Remove the clientele top and bottom borders.
- **Section header (every section, including clientele):**
  - Eyebrow: 32px x 1px `--gold` dash, 12px gap, label. `margin: 0 0 16px`. Same at all widths.
  - Head row: `display: grid; grid-template-columns: repeat(12, 1fr); align-items: start;` heading in columns 1 to 7, description in columns 9 to 12. h2 `margin: 0`.
  - Description: 16px Inter, `--ink-soft` on light, `#c9ced6` on navy, `padding-top: 8px` so its first line sits on the heading's cap height. Optional link 24px below it. No gold left border.
  - Head row to content: `clamp(32px, 3.33vw, 48px)`.
  - Under 1024px: one column, description 16px below the heading, max-width 560px.
  - **Why "Who we are" has the big gap:** `.story-head` uses `align-items: end`, and the intro column (paragraph plus link) is taller than the heading, so the heading drops away from the eyebrow. `align-items: start` fixes it everywhere.
- **Descriptions to add** (existing site copy; copywriter to confirm):
  - Clientele: heading "Trusted to build / public value." Description: "Trusted by government bodies, municipal corporations and public enterprises across India." (the current h2 text).
  - Selected work: "From critical public infrastructure to urban development, our work creates value that outlasts the build." plus "View all projects".
  - What we build: "From the places we gather to the systems we depend on. We build the infrastructure that moves everyday life forward."
  - Our presence: "From growing cities to demanding terrain, we bring engineering expertise where it matters." The stats `dl` sits 24px below it.

## 3. Section grounds

| # | Section | Ground |
|---|---|---|
| 1 | Hero | film, unchanged (20% tint) |
| 2 | Our clientele | `#ffffff` |
| 3 | At a glance | navy `#0f2440` |
| 4 | Who we are | `#ffffff` |
| 5 | Selected work | `#f6f3ec` (white cards sit on it) |
| 6 | What we build | `#ffffff` |
| 7 | Our presence | navy `#0f2440` |
| 8 | The way we build | `#ffffff` |
| 9 | Leadership | `#f6f3ec` (white cards sit on it) |
| 10 | Responsibility | `#ffffff` |
| 11 | Work with us | navy `#0f2440` |
| | Footer | `#0a1a30` |

Rhythm: dark film, a white clientele band, then navy. Clientele works as the white "mat" between two darks, so keep it white (not off-white) and give it the full section padding so it does not read as a thin strip. Between the navy bands the light runs are symmetrical: white, off-white, white. Off-white is used only where white cards need a ground to sit on. Remove the blueprint grid textures (`.story-section::before`, `.leadership-section--compact::before`).

Clientele logos: square tiles 176 x 104px (390px: 128 x 80), `#fff`, 1px `--line` border, no shadow, no hover lift; 16px gap. The tiles need a border because the ground is now white.

## 4. Who we are: photo plus one panel

Replace three equal tiles with two parts on the 12-column grid:
- **Photo**, columns 1 to 7, `aspect-ratio: 16 / 10`. Caption bottom-left over a scrim `linear-gradient(to top, #0a1a30cc, transparent 55%)`: "Featured project" 11px eyebrow in `--gold`, "Medical College, Sirohi" Manrope 24px white. Remove the "30+ years" badge: the heading already says three decades, and the badge competes with the caption.
- **Panel**, columns 8 to 12, stretches to the photo's height. Ground `--offwhite`, 2px `--gold` top rule, padding 40px (390px: 24px). Two blocks split by a 1px `--line` rule with 32px either side: label ("Our vision", "Our mission") 11px `--gold-text`, h3 Manrope 24px two lines, paragraph 14px `--ink-soft`.
- Under 1024px: photo full width at 4:3, panel below.

One image and one text object read as a composition; three same-sized boxes read as a template.

## 5. Selected work cards

Depth comes from a white card on the off-white ground, a real shadow and stronger content, not effects.
- Card: `#fff`, 1px `--line`, radius 0, resting shadow `0 1px 2px #0f24400f, 0 16px 32px -24px #0f244040`. Width `clamp(288px, 24vw, 440px)`.
- Image 4:3, `overflow: hidden`. Remove the top gradient scrim and backdrop blur. Status label: square, `#0f2440`, white 10px, 600, 0.14em, padding 6px 10px, 6px square gold dot, 16px from top-left. Open control: a 40px square navy tile top-right with a white arrow. On hover it fills `--gold` with a navy arrow. No rotation.
- Body padding 24px: category 11px `--gold-text`; title h3 at the card-title size, min 2 lines; 16px; hairline; meta row 16px tall padding: location 13px `--ink-soft` on the left, value in Manrope 22px navy (with "Cr" at 13px) on the right. Where a client exists in the data, add "Client: ..." 13px `--ink-soft` under the title.
- Hover (`@media (hover: hover)`) and `:focus-visible`: `translateY(-4px)` 300ms, shadow `0 2px 4px #0f24400f, 0 32px 48px -24px #0f244066`, 2px gold top rule `scaleX(0 to 1)` 400ms, image `scale(1.04)` 600ms, easing `cubic-bezier(.2,.8,.2,1)`. Focus ring 2px `--gold`, offset 3px.
- Reduced motion: no translate or scale; shadow and rule change only.
- Not in the brief, flag to the client: the rail's constant auto-drift is decorative motion. Recommend stopping it and keeping arrows, drag and swipe.

## 6. What we build: flip cards

Layout: 4 columns from 1280px; 2 x 2 from 1024px to 1279px; under 1024px a horizontal rail with cards at 80vw. Aspect `5 / 8` in the 4-column layout and the rail (matches the reference); `4 / 5` in the 2 x 2 layout. Square corners, no border.

**Front:** full-bleed photo (`capabilityProjects` image), `object-fit: cover`. Scrim `linear-gradient(to top, #0a1a30d9, transparent 60%)`. Number ("01") top-left, 11px Inter 600 0.2em white. Bottom block, padding 32px (390px: 24px): a 2px dotted rule `#ffffffa6` across the full content width, 20px gap, then the title in Manrope 500 `clamp(24px, 2vw, 32px)`, -0.03em, white. On touch devices only (`@media (hover: none)`), add "Tap for details" in 11px `#ffffffb3` under the title.

**Back:** ground `--offwhite`, padding 32px, flex column. Top: "01 / Buildings" 11px eyebrow in `--gold-text`, 24px below it. Labelled rows from existing data, 16px apart:
- **Purpose** (stacked: label above value): `subtitle`
- **Scope** (stacked, one item per line): `items`
- **Example** (label column 88px, value column): project title
- **Location** (same two-column row): project location

Label: Inter 13px 600 navy. Value: Inter 14px 400 `--ink-soft`, line-height 1.5. Pushed to the bottom with `margin-top: auto`: a 2px dotted `--gold` rule, 20px, then the link "Explore buildings" (`/capabilities/#id`) in Inter 14px 600 navy, `text-decoration: underline 2px --gold`, `text-underline-offset: 6px`; on hover the text turns `--gold-text`. Check: the Waste and renewables back (longest scope) must fit without clipping at 1280px, 1440px and in the 390px rail.

**Behaviour:**
- Markup: `article` > inner (`transform-style: preserve-3d`) > front face and back face (`backface-visibility: hidden`). The front holds a full-face `button` ("Buildings, show details", `aria-expanded`). The back holds the rows and the link.
- Desktop (`hover: hover` and `pointer: fine`): flips on `:hover` and `:focus-within`. Tabbing to the button flips the card; the next Tab lands on the Explore link on the back, and the card stays flipped while focus is inside.
- Touch: tapping the button toggles `.is-flipped`; only one card flipped at a time; tapping the back (outside the link) flips it back. Enter or Space toggles too; Escape unflips and returns focus to the button.
- Motion: `rotateY(180deg)`, 600ms, `cubic-bezier(.2,.8,.2,1)`, `perspective: 1600px` on the card.
- `prefers-reduced-motion: reduce`: no rotation. Faces are stacked and the back fades in with a 150ms opacity change.
- Focus ring: 2px `--gold`, offset 3px, on the card outline.

## 7. Work with us

Drop the faded road photo and its gradient shade: a washed-out image under a gradient is the most template-looking element on the page, and the sections above already carry the real photography. Make the close typographic and useful.
- Navy band, standard section padding. 12-column grid, `align-items: end`.
- Columns 1 to 7: eyebrow, then "Let's build / what matters." at the CTA heading size, line 2 in `--gold`. It is the largest type below the hero, on purpose.
- Columns 9 to 12: the existing sentence (16px, `#c9ced6`), 32px, then three contact rows from `company.ts`, each `grid-template-columns: 88px 1fr`, 16px vertical padding, 1px `--line-dark` top border: "Email" rmr@rathoregroup.co, "Tenders" tender@rathoregroup.co, "Phone" 022-28957474 (`mailto:`/`tel:` links, 16px white, underline on hover). 32px, then the actions: gold button "Get in touch", 56px tall, padding 0 32px, square, navy 14px 600, with arrow; then the text link "Our capabilities", white 14px, 1px underline, offset 6px, 32px to the right.
- Under 1024px: stacked, 48px between the heading and the right column; the button is full width at 390px.
- The gold button is the single strongest accent on the page. No other filled gold button sits in the same viewport.

## 8. Imagery and motion

Real project photographs only (from `/images/projects/`). No stock, no icons in circles, no emoji. Motion is limited to state changes the user causes (hover, focus, flip, tab). Durations 150 to 600ms. Everything honours `prefers-reduced-motion`.

## 9. References

- **Foster + Partners** project index: full-bleed square-cropped photos with the title set low. Borrow for the flip-card fronts.
- **Arup** project pages: plain labelled data (client, location, year) in a quiet grid. Borrow for the flip-card backs and the CTA contact rows.
- **Herzog & de Meuron** site: one strict margin, no decoration, type carries everything. Borrow for the gutter discipline.

## 10. Never

Rounded cards or pill badges; a second off-white; gold section grounds; gold text on white; blueprint or gradient textures; gradient blobs; purple or blue gradients; rows of identical icon cards; emoji as icons; rotating or bouncing decorative motion; "Learn more" links; a third typeface; per-section padding or gutter overrides; a heading row with no description.
