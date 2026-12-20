# Site Brief: Freesia Mae Masakayan Portfolio

Draft, December 9, 2026. This is the agreed plan. The code in this repo is still
the single-page **prototype**; the multi-page site is built step by step from
this brief (see "Workflow" at the end).

## 1. Goals

- Build approach: reuse the existing prototype and reorganize it into a multi-page site.
- Purpose, in order: (1) job applications, (2) freelance clients, (3) personal brand.
- Visitors: tech recruiters and hiring managers, real estate and photography/production
  contacts, small businesses, personal network. Local and remote.
- Title under the name: "Intelligent Systems Student Building Apps, AI, and Visuals"
- Launch: no deadline. All pages launch together once each one is approved.

## 2. Pages

| Page | Look | Notes |
|---|---|---|
| Home `/` | Dark | Hero, featured project, highlights |
| About `/about` | Dark | Playful first-person story (built Dec 10, 2026) |
| Projects `/projects` + `/projects/[slug]` | Dark | Filters and search, case studies (list page built Dec 11, 2026) |
| Experience `/experience` | Dark | Now & next cards, role map by school year (built Dec 12, 2026) |
| Credentials `/credentials` | Dark sticker | Cat badges, issuer/year/skill breakdowns (built Dec 14, 2026) |
| Skills `/skills` | Dark | 1–5 self-rated meters |
| Services `/services` | Dark sticker | 5 services, email inquiry templates |
| Creative `/creative` | Dark sticker | "Coming soon" with the illustration (built Dec 20, 2026) |
| Contact `/contact` | Dark sticker | Email, links, ready-made emails, booking (built Dec 17, 2026) |
| Notes `/notes` | – | Built, hidden until the first post |
| 404 | Dark sticker | Chaotic MingMing |

## 3. Look and feel

- Mix: dark pixel base for tech pages; dark "sticker" panels for friendly pages;
  yellow used sparingly. Dark only (no light mode). English only.
- Sticker panels (updated Dec 10, 2026): no large light-lavender areas, which were too bright.
  Friendly pages use a dark violet-tinted surface (#17131f) with lavender accents (outlines,
  filters, buttons) and black cat stickers with a lavender outline, matching MingMing.
- Card style: dark cards with original pixel-art night banners (riycreatess reference)
  for projects and other card sections. Banner art must be original.
- Mascot: **MingMing**, a black sticker cat. Moods change with page state and interaction:
  sleepy (loading, idle), curious guide (near buttons, end of page), playful (single click),
  grumpy (double click), chaotic gremlin (rapid clicks, 404), judgy (skipping key content).
  Reduced motion: expressions change, no movement. Lines never cover buttons or text.
- Effects (updated Dec 10, 2026): circuit + filament background on every page. Home keeps the
  full hero glow and the HUD text; other pages show the circuit field and fainter filaments
  behind the content. MingMing in fixed spots;
  sticker-style cursors; first-visit opening screen (below). No cursor-following cat, no page
  transitions. Visitors can switch effects off.
- Images: pixel full body (Home hero, purple portal); pixel bust (profile card, share image);
  real photo (About); anime illustration (Creative, Contact).

### Opening screen (first visit only; mix of boot, sticker and press start, mostly press start)

1. Boot (~1 s): dark screen, terminal lines ("BOOTING FM.EXE…"), pixel progress bar.
2. Monogram (~0.6 s): "FM" builds pixel by pixel, becomes a black sticker that slaps on with stars.
3. Press start: "PRESS START" blinks; MingMing sleeps in front of FM and opens one eye when the cursor is near.
4. Enter (~1 s): click, tap, Enter or Space; MingMing wakes, says "*yawn* …welcome!", the FM sticker peels away.
5. No click after about 6 s: MingMing wakes up on his own ("fine, I'll open it myself.") and the site opens.

Rules: Skip button always visible; Esc skips; reduced motion shows a still FM + MingMing with an
"Enter" button; returning visitors skip it; the page loads underneath the whole time.
Built Dec 20, 2026 as specified (boot log with counts, pixel progress bar, FM tiles → black
sticker with stars, MingMing peeks when the pointer is near). Any key, click or tap starts;
auto-opens at about 6.5 s. A script in <head> hides it before paint for return visitors.
Pending: Freesia sent an Instagram reel (leo.code.art) as a reference for the FM animation;
Instagram can't be opened from here, so it needs a screen recording or screenshots.

## 4. Content

**Home (above the fold):** name, title, pixel full body, MingMing, availability line,
"IT Specialist – AI" chip, buttons (View Projects, Hire Me, Request Resume), current status.

**About:** playful, first person. Shows city, school, year level, expected graduation,
languages, org roles. Not shown: hobbies list, address, phone, age.

**Projects** (updated Dec 11, 2026):
- CheckMuna. Roles: project lead, mobile UI/UX, Flutter development, dataset collection
  and annotation, model training and evaluation, web dashboard, research writing.
  Team named (Gandia, Tolentino) and adviser named. No accuracy numbers until the journal
  paper is published. Screenshots allowed, no real product data.
- CommuniKasyon (Filipino Alphabet Sign Language Translator): frontend developer and designer;
  academic HCI project, May 2026, same team as CheckMuna. Details from the HCI documentation PDF.
- Brain Burst Game: In Progress. C# math quiz (2024), now a Blazor WebAssembly web game with
  Review Mode (4 Philippine exam tracks). Repo: https://github.com/seyahhh/Brain-Burst-Game
  Live: https://brain-burst-bame.vercel.app/ . Next goal: topics up to master's level.
- Tala (Tala: CV & Resume Maker, formerly "Resume Builder"): In Progress. Step-by-step resume/CV
  website (HTML, CSS, JavaScript, Vercel); 20 formats (10 resume, 10 CV); works on phone and laptop;
  data stays in the browser. Solo project, 2026. Live: https://tala-cv-resume.vercel.app/
  Repo: https://github.com/seyahhh/tala-cv-resume
- Untold Diaries: layout design; 5-person team; academic project, 2025; features listed from the
  live site. Live: https://untold-diaries.vercel.app/ Repo: https://github.com/nathsuki73/untold-diaries
  (Nathaniel's). Card says "layout design" only, without mentioning the Nov 2026 redesign.
- Coming soon: 2 AI/ML and 2 Data Analyst cards, clearly labeled.
- Add a "Data Analysis" category; hide empty categories. Robot car removed.

**Experience:** education; HR Data Analyst Intern, company shown as "Confidential",
Jan 2027 – Apr 2027, "Upcoming · details coming soon"; one-line VA entry (no details);
8 org roles as separate entries:

| Organization | Role | Years |
|---|---|---|
| LSPU San Pablo COMELEC | Chairperson | 2025–2027 |
| LSPU San Pablo COMELEC | Public Information Officer | 2023–2025 |
| LSPU Federal COMELEC | Finance Manager | 2025–2027 |
| OCTA & ALGO COMELEC | Chairperson | 2025–2027 |
| OCTA | Class Representative (BSCS 2A, 3IS1, 4IS1) | 2024–2027 |
| ALGO | Class Representative (BSCS 2A, 3IS1, 4IS1) | 2024–2027 |
| LSPU San Pablo Computer Club | BSCS 1A Representative | 2023–2024 |
| Semicolon Club | Photographer | S.Y. 2023–2024 |

**Credentials:** 18 Credly badges (credly.com/users/xxia.fxr). 13 in the main view; the 5
basic Cisco digital-literacy badges in a collapsed "More badges" group. IT Specialist – AI
featured. No non-Credly certificates for now.

**Skills:** 1–5 meters labeled "self-rated"; Freesia rates each one. Badge skills included,
each labeled with its badge.

**Services:** UI/UX and layout design; websites; mobile apps (Flutter); AI and computer
vision prototypes; data cleaning, analysis, and dashboards. No prices. Each service has a
pre-formatted, copyable email inquiry template (Copy / Open in email), plus a booking link
(Cal.com or Calendly).

**Creative:** "Coming soon" screen until visuals exist.

**Contact:** masakayan.freesia30@gmail.com (plain text + copy button), LinkedIn
(linkedin.com/in/freesia-masakayan), GitHub (github.com/seyahhh), Credly. Email link only,
no form. No phone number.

**Resume:** by request only, through a "Request Resume" email template.

**Notes:** built, hidden until the first post.

## 5. Technical and process

- Next.js, TypeScript, Tailwind CSS. Content in commented TypeScript data files; editing
  guide in the README.
- GitHub: `seyahhh/portfolio`, public. Freesia pushes each approved step.
- Hosting: free Vercel address; Vercel Web Analytics on.
- Reviews: preview links (hosted pages for Phases 2–3; Vercel previews from Phase 4).
- Decisions: visual details decided and listed after each step; anything about Freesia
  (text, facts, what is shown) is always asked first.

## 6. Still needed (Phase 1)

1. Real photo for About (the page shows the pixel bust until it arrives)
2. ~~Expected graduation~~ done: 2027
3. ~~Home availability line and current status~~ done
4. Screenshots and repo/demo links: CheckMuna, CommuniKasyon; Brain Burst screenshots (links added)
5. ~~Project details~~ done Dec 13, 2026 (Brain Burst, CommuniKasyon, Untold Diaries, Tala)
6. 1–5 rating for every skill
7. Cal.com or Calendly booking link
8. Approval of email template wording
9. Updated resume (sent on request, kept off the site)
10. Vercel account linked to GitHub

## 7. To decide in Phase 2 (design)

- Credentials look: dark sticker sheet (current), dark banner cards, or a blend
- ~~About page: dark or lavender~~ decided: dark
- Original pixel banners per category; MingMing in them or not
- MingMing final design, mood details, English lines
- Sticker-style cursors and loading screen

## Workflow

Every phase ends with an approval gate.

0. Discovery (done) → this brief
1. Content inventory (section 6)
2. Design direction: style sheet + sample Home hero mockup
3. Site map and wireframes (desktop + mobile, every page)
4. Foundation: multi-page layout, nav, footer, shared components, data files
5. Pages one at a time: Home → Projects + case studies → About → Experience →
   Credentials → Skills → Services → Creative → Contact → 404/Notes.
   Per page: confirm content → wireframe → build → test → preview → revise → sign-off
6. Site-wide extras (each opt-in)
7. Full QA (build, links, responsive, accessibility, reduced motion, facts check)
8. Launch on Vercel
9. Handover guide

## About page (built Dec 10, 2026)

Built ahead of the page order because the content was ready.
- Sections: profile card (photo or pixel bust, school, links), intro with quick facts,
  "What I'm into" (3 focus cards), highlights, "Where I'm headed", next steps
  (see projects, request resume, say hi).
- MingMing says "she's cool, I approve." when the page opens.
- Home keeps a short About teaser with a "More about me" button; the nav About link opens /about.
- Copy lives in `src/data/about.ts`. To add the real photo, put it in `public/images/` and set
  `about.photo.src`.

## Projects page (built Dec 11, 2026)

- `/projects` lists every project with category filters, search, and a count by status.
  MingMing says "pick one. any one. I'll wait." when the page opens.
- Home keeps a teaser with the first four finished or in-progress projects and a
  "See all projects" button. The nav Projects link opens /projects and stays lit on case studies.
- To add a project: copy a file in `src/data/projects/`, fill it in, and list it in `index.ts`.

## Experience page (built Dec 12, 2026)

- `/experience`: stats (roles, organizations, serving since), "Now & next" cards for school and
  the upcoming internship, the VA one-liner, and a role map of the 8 leadership and organization
  roles drawn by school year with a "now" marker (solid = done, striped = still ahead).
- MingMing says "she runs elections. I run naps." when the page opens.
- Home keeps a teaser (school, internship, role count) with a "See full experience" button.
- Everything comes from `src/data/experience.ts`; the role map reads the years from each period.

## Project write-ups (Dec 13, 2026)

All five projects now have full case studies (overview, problem, solution, users, features,
process, challenges). Sources: CheckMuna from the thesis notes; CommuniKasyon from the HCI PDF;
Untold Diaries from the live site and its repo; Tala and Brain Burst from their repos and live sites.
Still missing for every project: screenshots.

## Credentials page (built Dec 14, 2026)

- `/credentials`: the full cat badge sheet (filters, featured certification, "More badges",
  details dialog with Credly verification), then "At a glance": badges by issuer, by year earned,
  and every skill the badges cover with a count.
- MingMing says "18 badges. I have zero. rude." (the number follows the badge count).
- Home keeps a teaser: the featured certification, six recent badges, and "See all 18 badges".
- New badges: add them to `src/data/credentials.ts`; the page, counts, and teaser update themselves.

## Project covers, backdrop, and secret bunny (Dec 14, 2026)

- Covers (pixel art supplied by Freesia, saved in `public/images/projects/<slug>/cover.webp`):
  Tala = starry night city, Untold Diaries = wall of screens, CheckMuna = hooded coder at monitors,
  CommuniKasyon and Brain Burst = their own title-screen art. CheckMuna, Untold Diaries and Tala
  have their titles added in the same glowing pixel-tile lettering (with dissolving pixels and a
  neon frame), so all five read as one set. Coming-soon cards keep the generated pixel covers.
  Pixel art is drawn crisp when scaled up and zooms slightly on hover. Case-study banners show
  covers at 16:9 so the lettering and frame are never cropped.
- The /projects header has the night city behind it, faded into the page.
- Project pages leave out empty fields (role, context, year, screenshots) instead of showing
  placeholder boxes, in local preview and live alike. Every project has a summary and a status.
- Secret bunny on every page: double-click an empty spot and it pops up there, then hops off;
  type "bunny" (outside a text field) and it hops across the bottom. MingMing comments each time.
  Double-clicks on text, links, buttons and fields are ignored. Reduced motion: it fades in and out.
- The Pinterest art (covers, backdrop, bunny) belongs to other artists: credit them if found.

## Contact page (built Dec 17, 2026)

- `/contact`: email (with a copy button), LinkedIn, GitHub, Credly, location, and time zone
  (Philippine time, UTC+8), plus four ready-made emails as tabs: Job or internship, Freelance
  project, Request resume, Just saying hi. Each can be copied, opened in Gmail, or opened in the
  email app. `/contact#freelance` (etc.) opens a specific one.
- No form: the old Formspree form, its environment variable, and its README section are removed.
- Booking button appears once `bookingUrl` is set in `src/data/contact.ts` (Cal.com or Calendly).
- MingMing says "send her an email. I'll guard the inbox."
- Home keeps the links plus shortcuts to each ready-made email. The Hero's Contact button, the About
  page's "Say hi", and the Projects page's "Get in touch" now open /contact.
- The resume request email is defined once in `src/data/contact.ts` and reused everywhere.

## Launch basics and quality check (Dec 20, 2026)

- Creative page (`/creative`): "Coming soon" with the illustrated portrait; it will hold photography
  and photo editing & design. The nav item is now "Creative"; Home's Side quests section links to it.
- Vercel Web Analytics is installed (`@vercel/analytics`). Turn it on once in the Vercel dashboard:
  Project → Analytics → Enable. No cookies.
- `sitemap.xml` (every public page and case study) and `robots.txt` (Notes stays out). The site's
  address comes from Vercel automatically; set NEXT_PUBLIC_SITE_URL only for a custom domain.
- Quality check on every page (desktop and phone): no broken internal links, no console errors, no
  sideways scrolling, one h1 per page, alt text on every image, and an automated accessibility scan
  (axe, WCAG 2.1 AA) with no serious issues left. Fixes made: a slightly deeper violet
  (`--color-violet-fill`, #8050f0) behind white text so it passes 4.5:1, brighter small grey text,
  the Credly link moved out of the stats list, and the email preview can be scrolled by keyboard.

