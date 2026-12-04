# Homepage refresh brief (December 2026)

Mode: production. This is the live Rathore Group website (Next.js 15, deployed on Vercel from `main`).
Local dev server: http://127.0.0.1:3000 (homepage is `src/components/Home.tsx`; sections are in `src/components/Sections.tsx` and `src/components/ClientMarquee.tsx`; styles in `src/app/*.css`, loaded in the order listed in `src/app/layout.tsx`, with `site-consistency.css` last).

## What the client asked for (in their words, lightly tidied)

1. Spacing between sections needs to be consistent.
2. Cards in "Built for life. Engineered to last." (What we build) need square corners.
3. Our clientele needs the same gold dash eyebrow as every other section, for consistency through the homepage.
4. Too much gap between the "Who we are" eyebrow and "Three decades of engineering excellence." The three grid cards below it (featured project photo, Our vision, Our mission) don't look good; make them more attractive.
5. Every section heading should have a short description on the right, like "Who we are" does. Missing today on: Selected work ("Engineering what matters."), Our clientele, What we build ("Built for life. Engineered to last."), Our presence ("Many landscapes. One purpose."). Our clientele also has no proper heading, and its text size and feel differ from the other sections; bring it in line.
6. Selected work cards look flat and 2D. Make them pop and feel more interesting.
7. What we build: turn the cards into flip cards like `docs/reference/flip-card-reference.webp`. Front: full-bleed photo, title over a dotted rule at the bottom. Back: labelled rows (like Purpose / Location / Scope / Client / Year) and an "Explore" link with an underline.
8. Full width: one consistent left and right margin for every section, header and footer, with no max-width cap. Today the hero and clientele run edge to edge, "At a glance" sits at one inset and other sections at another, so margins jump in and out.
9. Colour: the page jumps between white, warm sand/golden and navy grounds with no pattern. Decided system: light sections alternate white and ONE soft off-white; navy only for three statement bands (At a glance, Our presence, Work with us); gold only as an accent (text, dashes, buttons), never as a section background.
10. The "Work with us" closing CTA could be better.

Also already done: a 20% black tint over the hero film (`src/app/tunnel.css`).

## Constraints

- Australian English, no em or en dashes, plain language (client copy).
- Only use facts already on the site or in `src/data/company.ts`. No new figures or claims.
- Match existing fonts and brand gold (#c5a55a) and navy.
- Works at 390px and 1440px (and 1920px) with no horizontal scroll.
