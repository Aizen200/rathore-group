# Homepage copy (December 2026 refresh)

Copy for items 5, 7 and 10 of `docs/homepage-refresh-brief.md`. Every fact below is already on the site or in `src/data/company.ts`; the source is noted against each one.

Voice and length follow the "Who we are" intro (41 words). It has one plain factual sentence, then a "From X to Y" line about everyday use. Every description below is between 25 and 40 words.

Homepage order, for context: hero, Our clientele, At a glance, Who we are, Selected work, What we build, Our presence, and later Work with us.

---

## 1. Selected work

Eyebrow and heading stay as they are: SELECTED WORK / "Engineering / what matters."

**Description (33 words)**

> Completed and ongoing projects across India, from medical colleges in Rajasthan to high-altitude roads in Ladakh and water supply schemes in Maharashtra. Public infrastructure that people use every day, long after the build.

**Link label:** keep "View all projects". It already names the next step.

Sources: Sirohi and Pali medical colleges, Ladakh roads (Lukung-Chartse, Sumdo-Nidder-Rhongo) and the Parbhani and Latur water schemes all come from `projects`. The "long after the build" idea adapts the inner-page line "our work creates value that outlasts the build".

---

## 2. Our clientele

**Eyebrow:** Our clientele (use the shared `SectionLabel` gold dash, item 3)

**Heading**

- Line 1 (plain): Trusted by public bodies.
- Line 2 (gold accent): Built for the people they serve.

Alternative if the client wants it shorter: "Public clients. / Public works."

**Description (36 words)**

> Our clients include government bodies, municipal corporations and public enterprises across India, among them NHAI, Indian Railways and the Municipal Corporation of Greater Mumbai. For them we build roads, bridges, water systems, drainage and public buildings.

This keeps the current line ("Trusted by government bodies, municipal corporations and public enterprises across India"). The "Trusted by" moves into the heading and the rest goes into the description.

Sources: client names come from `clientLogos` (p. 16 of the corporate profile). The types of work come from `capabilities`.

I left out "100+ institutional clients" on purpose. At a glance sits directly below this section and already shows that figure. If the client wants the number here anyway, replace the second sentence with: "More than 100 institutions, from city drainage to national highways." (34 words in total).

---

## 3. What we build

Eyebrow and heading stay as they are: WHAT WE BUILD / "Built for life. / Engineered to last."

**Description (35 words)**

> From the places we gather to the systems we depend on, we build across four areas: buildings, roads and transportation, water infrastructure, and waste and renewables. Turn a card to see a project in each.

This adapts the existing inner-page `expertise-intro` line. Sources: the four areas come from `capabilities`.

Check with the build: "Turn a card" only works if the flip responds to both tap and hover. If the flip is hover-only on desktop and stays open on mobile, use "Each card shows one of our projects." instead (33 words in total).

---

## 4. Our presence

Eyebrow and heading stay as they are: Our presence / "Many landscapes. / One purpose."

**Description (29 words)**

> From our base in Mumbai to the high-altitude roads of Ladakh, we have a documented presence in 17 regions of India. Select a region to see our projects there.

Sources: "Mumbai, Home base" and the Ladakh region caption ("High-altitude roads connecting remote communities") come from `PresenceSection`. The figure 17 is `regions.length`.

Notes for the build:
- The 17 must come from `regions.length` and not be hardcoded, so it always matches the stat beside it.
- I wrote "documented presence" on purpose. The section's own disclaimer says presence does not imply an active project, so "our work spans 17 regions" would overclaim.
- Today the inner-page intro ("From growing cities to demanding terrain...") is hidden on the homepage (`!home`). This description replaces it on the homepage only.

---

## 5. Work with us (FinalCTA)

The current heading "Let's build / what matters." repeats "what matters" from Selected work ("Engineering what matters.") earlier on the same page. I suggest replacing it.

**Heading**

- Line 1 (plain): Have a project in mind?
- Line 2 (gold accent): Let's build it.

If the client prefers to keep the current heading, it still works. The repetition is the only problem with it.

**Supporting sentence**

> Send us the details of your project, tender or partnership, or call our Mumbai office on 022-28957474.

**Actions**

- Primary (gold button, `/contact/`): **Discuss a project**. This label is already used on the capabilities page.
- Secondary (text link, `mailto:tender@rathoregroup.co`): **Send a tender opportunity**

This changes the current secondary link, "Our capabilities". Someone who has reached the closing band is ready to act, and the people who tender public work are a core audience. If the client would rather keep a browse link, use **See what we build** (`/capabilities/`).

Sources: the phone number and tender email come from `company` in `company.ts`. "Project enquiries, tenders and partnership opportunities" is how the contact page describes them.

---

## 6. What we build flip cards: back-of-card labels

These follow the reference layout: bold labels on the left, values on the right, and an underlined link at the bottom.

| Label | Value shown |
|---|---|
| **Purpose:** | `capability.description` (e.g. "Reliable water supply, treatment and drainage infrastructure that supports healthier communities and more resilient cities.") |
| **Includes:** | `capability.items`, one per line |
| **Featured project:** | `capabilityProjects[i].title` |
| **Location:** | `capabilityProjects[i].location` |

**Link label:** "Explore {capability title}", e.g. "Explore water infrastructure" or "Explore roads & transportation". It links to `/capabilities/#{id}` as it does today. It names the destination and stays close to the reference's "Explore Project". If one fixed label is easier, keep the existing "Explore this capability".

**Front of card** (per item 7): show the capability title over the dotted rule (e.g. "Water infrastructure"). The project name belongs on the back, so the front stays clear.

---

## Facts to confirm with the client

- **Dashes inside project names.** Two of the `capabilityProjects` titles that will show on card backs contain en dashes: "Mother–Child Hospital" and "Lukung–Chartse Road". The brief rules out en dashes. Suggested fix: "Mother and Child Hospital" (this matches the site's history line) and "Lukung-Chartse Road" with a hyphen. Someone with access to the data should change these. I have not edited the code.
- **NHAI and Indian Railways in the clientele description.** Both names come from the corporate profile's client page. Please confirm the client is happy to name them first.
- **Phone number in the CTA.** Please confirm that 022-28957474 is the number the client wants on the homepage. The alternative is 022-28958787.

## Unrelated issues I noticed (not fixed)

- `ResponsibilitySection` (inner page only) has an em dash: "beyond the structures we build—to our people".
- The addresses in `company.ts` contain en dashes ("Mumbai – 400 092").
