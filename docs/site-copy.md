# Site copy: replacing the slogan headings (December 2026)

**Reader:** tender officers, engineers at municipal corporations and state agencies, and partners deciding whether R & B Infra can deliver their kind of work.
**What they must do:** see quickly that this contractor has built work like theirs, for clients like them, then send a tender or a brief.
**Message for the whole site:** a Mumbai contractor, working since 1994, that builds roads, water systems, public buildings and waste works for municipal and government clients, mostly in Maharashtra and as far as Ladakh.

**How to read the tables.** "Current" is the exact string in the code. ` / ` marks a `<br />` or `rt-br` line break. In "New", the text after ` / ` goes in the gold `serif-accent` span, where the current heading has one. Every new heading reads as one sentence or one noun phrase.

**Facts used.** Only the brief's verified figures, `company.ts` and `legacy.ts`. I checked the client counts against `company.ts` (Thane 10, MCGM 5, MMRDA 3), and the equipment (12), client roster (34) and certificate lists. I did not use `company.metrics`.

**Counts in headings.** Build these from the data (`projects.length`, `filter(status)`, `equipment.length`, `clientGroups`), not as fixed text, so they stay in step when a project is added.

---

## Homepage hero: `src/components/ScrollJourney.tsx` (`chapters`)

The hero film shows a highway being built, so the chapters follow it: who we are, roads, disciplines, plant, the four areas.

| Current | New | Fact relied on |
|---|---|---|
| eyebrow `ENGINEERING INDIA. SINCE 1994.` | `R & B INFRA PROJECT LIMITED. SINCE 1994.` | legalName, founded 1994 |
| h1 `WHERE VISION` / `BECOMES LEGACY.` | `ROADS, WATER, HOSPITALS` / `FROM MUMBAI TO LADAKH.` | Sectors; Kanjurmarg hospital (Mumbai); Ladakh roads |
| `We build the infrastructure that moves a nation forward.` | `Public infrastructure for municipal corporations, state boards and national agencies across India.` | Client groups in TrustSection |
| `DISTANCE.` / `REDEFINED.` | `ROADS FROM THANE` / `TO PANGONG LAKE.` | 10 Thane road projects; Lukung-Chartse Road, Pangong Lake |
| `Connecting communities. Opening possibilities.` | `Road widening for Thane, the Western Express Highway for MMRDA, NH-244 in Jammu & Kashmir and the Lukung-Chartse road in Ladakh.` | Project list and clients |
| eyebrow `02 / ENGINEERING WITH PURPOSE`, title `BUILT WITH` / `PURPOSE.` | eyebrow `02 / THREE DISCIPLINES`, title `CIVIL, MECHANICAL` / `AND ELECTRICAL.` | About intro: civil, mechanical and electrical engineering |
| `Precision in every detail. People at the heart of every decision.` | `Storm water drains and solid waste vehicles for MCGM, and electrical supply and erection in Bundi, Rajasthan.` | ₹126.42 Cr SWD (2011); ₹138 Cr vehicles (2018); DDUGJY Bundi |
| eyebrow `03 / QUALITY. SAFETY. RESPONSIBILITY.`, title `PROGRESS.` / `WITH RESPONSIBILITY.` | eyebrow `03 / PLANT AND EQUIPMENT`, title `OUR OWN ASPHALT` / `AND CONCRETE PLANTS.` | legacy.ts plant division |
| `Creating lasting value for communities and generations to come.` | `A 120 TPH hot mix asphalt plant, a CP-45 ready mix concrete plant, and our own pavers, compactors and milling machines.` | legacy.ts; `equipment` |
| eyebrow `FOUR CAPABILITIES. ONE COMMITMENT.`, title `BUILDING A LEGACY.` / `ENGINEERING THE FUTURE.` | eyebrow `FOUR AREAS OF WORK`, title `BUILDINGS, ROADS,` / `WATER AND WASTE.` | `capabilities` |

## Site metadata: `src/app/layout.tsx`

| Current | New | Fact relied on |
|---|---|---|
| `Rathore Group — Where Vision Becomes Legacy` (default title and openGraph title; it also has an em dash) | `Rathore Group \| Public infrastructure contractor, Mumbai` | Head office, sector |
| `Building a legacy. Engineering the future. Infrastructure expertise since 1994.` | `R & B Infra Project Limited, Mumbai. Roads, water, drainage, public buildings and waste works for government clients since 1994.` | company.ts, capabilities |

## Homepage clientele: `src/components/ClientMarquee.tsx`

"Public clients. / Public works." goes. It is the couplet pattern the owner objects to, and any public works contractor could use it.

| Current | New | Fact relied on |
|---|---|---|
| `Public clients.` / `Public works.` | `Municipal corporations` / `from Thane to Jodhpur.` | Thane MC, Jodhpur Nagar Nigam in client roster |
| `Government bodies, municipal corporations and public enterprises across India, including NHAI, Indian Railways and the Municipal Corporation of Greater Mumbai.` | `Thane Municipal Corporation is the client on 10 of the projects listed on this site, the Municipal Corporation of Greater Mumbai on 5 and MMRDA on 3. National clients include NHAI and Indian Railways.` | Client counts; clientLogos |

## At a glance: `src/components/Home.tsx` (`Stats`, homepage and About)

| Current | New | Fact relied on |
|---|---|---|
| `A legacy,` / `measured in impact.` | If the figures are swapped for verified ones (recommended, see below): `42 projects completed,` / `9 under way.` If `company.metrics` stays: `Since 1994,` / `in numbers.` | Project status counts |

## Sections: `src/components/Sections.tsx`

| Section | Current | New | Fact relied on |
|---|---|---|---|
| Who we are h2 | `Three decades of` / `engineering excellence.` | `Based in Mumbai since 1994,` / `with projects in nine states and territories.` | 1994; nine states and UTs in project list |
| Who we are lead (About only) | `Built with purpose. Defined by the things that last.` | `34 of the 51 projects on this site are in Maharashtra.` | Projects by state |
| Vision h3 (home and About) | `A larger vision.` / `A lasting difference.` | `A group across construction,` / `waste and drainage.` | Vision statement; groupCompanies |
| Mission h3 (home and About) | `Quality in every detail.` / `Purpose in every project.` | `Deliver well, work efficiently` / `and grow beyond India.` | Mission statement; exports in legacy.ts |
| Our journey h2 (About) | `Three decades,` / `one direction.` | `From a proprietorship` / `to six group companies.` | Timeline 1994; groupCompanies |
| Selected work h2 | `Engineering` / `what matters.` | `From Sirohi` / `to Pangong Lake.` | Sirohi medical college; Lukung-Chartse Road |
| Selected work text | `Completed and ongoing projects, from medical colleges in Rajasthan to national highways in Jammu & Kashmir and water supply schemes in Maharashtra. Public infrastructure, built for everyday use.` | `Medical colleges in Rajasthan, national highways in Jammu & Kashmir and water supply schemes in Maharashtra. 42 projects completed and 9 under way.` | Project list; status counts |
| What we build h2 | `Built for life.` / `Engineered to last.` | `From hospitals` / `to waste plants.` | Card projects: Kanjurmarg hospital to Badlapur waste plant |
| What we build text | `We build across four areas: buildings, roads and transportation, water infrastructure, and waste and renewables. Each card shows one of our projects.` | `Roads make up 23 of the 51 projects on this site, water 11 and buildings 9. Each card shows one of our projects.` | Sector counts |
| Our presence h2 | `Many landscapes.` / `One purpose.` | `Based in Maharashtra,` / `working as far as Ladakh.` | 34 Maharashtra; 2 Ladakh |
| The way we build h2 | `The foundation of` / `execution excellence.` | `Why municipal clients` / `come back.` | Thane 10, MCGM 5 |
| Strength 1 title / text | `Proven execution excellence` / `Multi-sector expertise backed by robust systems, streamlined processes and a commitment to quality.` | `51 projects across seven sectors` / `Roads, water, buildings, waste, renewables, electrical and civil works for municipal, state and national clients.` | Sector counts |
| Strength 2 title / text | `An in-house equipment bank` / `Owned construction machinery supporting operational efficiency and timely delivery.` | `Our own asphalt and concrete plants` / `A 120 TPH asphalt plant, a CP-45 concrete plant and owned site machinery, from piling machines to sensor pavers.` | legacy.ts; equipment |
| Strength 3 title / text | `Experienced leadership` / `A management team with experience in the delivery of complex infrastructure projects.` | `Led by the founder since 1994` / `Mr. Ratansingh M. Rathore, with more than four decades in infrastructure, still chairs the group.` | leadership[0] |
| Strength 4 title / text | `Consistent financial growth` / `Disciplined project execution with a long-term approach to sustainable business growth.` | `Financials on the record` / `Annual reports, returns and offer documents are published on our Investors page.` | investorGroups |
| Equipment h2 | `Our strength.` / `On the ground.` | `12 machines and plants` / `we own and run.` | `equipment.length` |
| Equipment intro | `A capable in-house equipment bank. The right tools to turn engineering ambition into on-site progress.` | `From dumpers and transit mixers to a Wirtgen milling machine and full-depth reclamation unit, owned by R & B Infra.` | equipment |
| Leadership h2 (home) | `Leadership that builds` / `the future.` | `Led by the founder` / `who started it in 1994.` | leadership[0] |
| Group h2 (About) | `One vision.` / `Many possibilities.` | `Six companies,` / `from construction to power.` | groupCompanies |
| Group text | `A connected group of companies working across infrastructure, environmental services and energy.` | `R & B Infra Project Limited builds. The other five companies cover waste management, environmental projects, green technology, green gas and power.` | groupCompanies |
| Trust h2 (Clientele) | `Trusted to build` / `public value.` | `34 public clients,` / `grouped by who they are.` | clientGroups: 13 + 8 + 13 |
| Trust text | `Working with public institutions` / `to deliver essential infrastructure.` | `Municipal corporations from Thane to Surat, state boards in Rajasthan, Gujarat and Karnataka, and national agencies including NHAI, BRO and NHIDCL.` | clientGroups |
| Responsibility h2 | `A stronger tomorrow.` / `Starts with care.` | `Safety and environment,` / `certified to ISO 45001 and 14001.` | certificates in CredentialsGallery |
| Responsibility card 1 | `Safety. At every step.` | `Every incident reported and investigated` | Card text |
| Responsibility card 2 | `Progress. With purpose.` | `Communities, environment and staff` | Card text |
| Work with us h2 | `Have a project in mind?` / `Let’s build it.` | `Send us a tender` / `or a project brief.` | Contact page enquiry types |

## Credentials: `src/components/CredentialsGallery.tsx`

| Current | New | Fact relied on |
|---|---|---|
| `Certified to the` / `standards that matter.` | `ISO 14001, ISO 45001,` / `SA8000 and CMMI Level 3.` | certificates array |

## Page headings: `src/app/[section]/page.tsx` (`pages`)

`description` is also the page's meta description.

| Page | Current title / description | New title / description | Fact relied on |
|---|---|---|---|
| About | `Built on trust. Engineered to last.` / `Three decades of purpose, expertise and the determination to make a lasting difference.` | `A Mumbai contractor for public works since 1994.` / `Rathore Group started as a Mumbai proprietorship in 1994. It is now six companies working in civil, mechanical and electrical engineering.` | Timeline; groupCompanies |
| Capabilities | `The expertise behind the impact.` / `Civil, mechanical and electrical engineering across the infrastructure that matters most.` | `Buildings, roads, water and waste.` / `Civil, mechanical and electrical engineering for municipal, state and national clients.` | capabilities; client groups |
| Projects | `A legacy you can see.` / `Explore our completed work and the projects shaping our next chapter.` | `51 public works projects.` / `Filter by sector and status. 42 of them carry a documented value, totalling ₹1,643.96 Cr.` | Brief figures |
| Our presence | `One purpose. Across India.` / `Engineering expertise across cities, states and challenging landscapes.` | `Projects in nine states and territories.` / `From Thane and Mumbai to Bhind, Mount Abu, Jammu & Kashmir, Ladakh and Arunachal Pradesh.` | Projects by state |
| Leadership | `Vision that moves us forward.` / `Meet the people guiding Rathore Group and its commitment to lasting value.` | `Led by its founder since 1994.` / `The founder and chairman, and the two directors who work on client relationships, design and project execution.` | leadership |
| Contact | `Let’s build what matters.` / `Your next project begins with a conversation. We would like to hear from you.` | `Tenders, projects and partnerships.` / `Send tender documents to tender@rathoregroup.co, or call our Borivali office on 022-28957474.` | company.ts |
| Privacy | `Your information. Handled with care.` | `We see your enquiry only when you email it.` | Form note in Contact.tsx |

## Other pages

| File | Current | New | Fact relied on |
|---|---|---|---|
| `src/app/clientele/page.tsx` title | `Our clients.` | `From Thane Municipal Corporation to NHAI.` | Client roster |
| `src/app/clientele/page.tsx` description | `Government bodies, municipal corporations and public enterprises across India.` | `Thane Municipal Corporation is our most frequent client, with 10 listed projects, followed by MCGM with 5 and MMRDA with 3.` | Client counts |
| `src/app/services/page.tsx` title | `What we do.` | `Construction, plant, solar, CCTV and exports.` | services |
| `src/app/services/page.tsx` description | `Infrastructure, civil construction, solar, security, plant and exports under one group.` | `Civil construction is our main business. We also run our own asphalt and concrete plants, and supply solar systems, CCTV and agricultural exports.` | legacy.ts |
| `src/app/projects/buildings/page.tsx` description | `Hospitals, hostels, colleges, secretariats and public buildings built for government departments.` | `Hospitals at Pali and Tembha, the District Secretariat at Silvassa, Thane Auditorium, police housing and the medical college buildings at Sirohi.` | governmentBuildings |
| `src/app/investors/page.tsx` title | `Investor information.` | Keep. It names exactly what the page holds. | |
| `src/app/not-found.tsx` | `Let’s get you back to the infrastructure that matters.` | `Go back to the homepage or browse our projects.` | |

## Capability cards: `src/data/company.ts` (`capabilities`)

These show on /capabilities/ and on the backs of the homepage flip cards.

| Area | Current subtitle / description | New subtitle / description | Fact relied on |
|---|---|---|---|
| Buildings | `Spaces that move society forward.` / `From the hospitals that care for our communities to the institutions that shape tomorrow, we build places with a lasting purpose.` | `Including the medical colleges at Sirohi and Pali.` / `Hospitals, medical colleges, hostels, police housing and administrative buildings for government departments, including the ₹86.26 Cr medical college and hospital at Pali.` | Pali ₹86.26 Cr |
| Roads | `Connecting places. Creating possibilities.` / `Roads, bridges and flyovers engineered to connect people, support commerce and open up new possibilities across challenging terrain.` | `City roads in Thane to mountain roads in Ladakh.` / `Road widening in Thane, the Western Express Highway in Mumbai, ₹92.65 Cr of roads in Jammu & Kashmir and two roads in Ladakh.` | Project list; J&K value |
| Water | `Essential systems. Everyday impact.` / `Reliable water supply, treatment and drainage infrastructure that supports healthier communities and more resilient cities.` | `Storm water drains for Mumbai and Mira Bhaindar.` / `Water supply schemes, sewage networks and storm water drains, including ₹126.42 Cr of drains for MCGM and an ₹86.51 Cr sewage network in Bhind.` | MCGM 2011; Bhind |
| Waste | `Engineering a more circular future.` / `Integrated waste management and resource recovery solutions, with a focus on the next chapter of sustainable urban development.` | `From collection fleets to biogas and biomining.` / `Solid waste collection for MCGM and Nanded, the Badlapur waste plant, and waste-to-energy, biogas and biomining work from 2026.` | ₹138 Cr MCGM vehicles; Nanded; timeline 2026 |

## Service taglines: `src/data/legacy.ts` (`services`)

| Service | Current tagline | New tagline | Fact relied on |
|---|---|---|---|
| Infrastructure | `From concept to creation` | `Roads, water, drainage and buildings` | Sectors list |
| Infrastructure summary | `An Indian firm serving the civil construction industry, with several civil construction projects successfully completed.` | `Roads, water supply, storm water drains, sewerage, solid waste and buildings for government and private clients.` | Sectors list; intro |
| Solar | `Electricity is free with solar` | `Solar lighting, pumping and rooftop systems` | Blocks |
| CCTV | `No place to hide under CCTV` | `CCTV supplied and serviced from Mumbai` | Intro: in-house team in Mumbai |
| Plant | `Asphalt plant division` | `120 TPH asphalt and CP-45 concrete` | Blocks |
| Exports | `Simplifying worldwide trade` | `Produce to Dubai, Singapore and Malaysia` | Where we export |

---

## Facts to confirm [CHECK]

1. **Stats figures.** The At a glance band still shows `company.metrics` (₹3000 Cr, 100+ clients, 100 completed projects), and these are unverified. They also clash with "42 completed" elsewhere. I recommend replacing them with 51 listed / 42 completed / 9 ongoing / ₹1,643.96 Cr documented / 17 regions. This is a data change, so the owner needs to decide.
2. **"51 projects" is the site list, not the full company record.** Where a heading uses the count, I say "on this site" or "listed". The owner should confirm they are happy to lead with 51 if the real total is higher.
3. **Certificates are current.** The ISO 45001, ISO 14001 and SA8000 claims in the Responsibility and Credentials headings rely on the scans. Check the expiry dates.
4. **"Every incident reported and investigated."** This restates the card text ("incident reporting and investigation") as a heading. The owner must be able to defend "every".
5. **Strength 3 "still chairs the group".** The role is "Founder / Chairman / Managing Director". Confirm this is current.
6. **NHAI and Indian Railways named first.** This is carried from the earlier copy note and is still unconfirmed.
7. **R & B Greengas & Renewables** is described as "green gas". Confirm what the company actually does.

## Cut, and why

- Every two-slogan couplet (hero, About, What we build, Presence, Group, Responsibility, Stats). Each one could belong to any contractor.
- "Excellence", "legacy", "lasting", "purpose", "matters". These are the AI-sounding words the owner flagged.
- `Consistent financial growth`. It cannot be defended without figures, so it is replaced with a pointer to the published financials.
- `Electricity is free with solar`. It is not true and would not survive a sceptical buyer.
- `Public clients. Public works.`. It is still a couplet, and a competitor could use it word for word.

## Noticed, not changed

- The `full` branch description in `ProjectShowcase` ("our work creates value that outlasts the build") never renders, because it sits inside `!full &&`. It is dead copy.
- The `legacy.ts` intros still have filler ("world-class technology", "benchmark solar projects", "high-tech CCTV"). They are outside this pass.
- Spelling clash: "Ambarnath Municipal Corporation" (project client) and "Ambarnath Municipal Council" (roster) and "Ambernath" (buildings gallery).
- `SectionLabel number=` props ("03 / PROOF IN EVERY PROJECT", "05 / THE PEOPLE BEHIND THE PURPOSE") are not rendered (`void number`). They can be ignored or deleted.
