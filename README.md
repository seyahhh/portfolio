# Freesia Mae Masakayan — Portfolio

Personal portfolio site: near-black with electric violet, pixel-art details, and editorial type.
Built with **Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide**.

---

## Quick start

Requires **Node.js 18.18+** (20 or 22 recommended).

```bash
npm install          # install dependencies
npm run dev          # dev server at http://localhost:3000
npm run build        # production build (run this before pushing)
npm run start        # serve the production build locally
npm run lint         # ESLint
npm run typecheck    # TypeScript check
```

### Dev vs production

`npm run dev` shows **yellow "ADD:" placeholders** and **"TO SUPPLY" checklists** wherever information is missing,
and shows **draft** projects with a DRAFT badge. None of that appears in a production build: missing links and buttons
are simply left out, and drafts are hidden. So nothing unfinished can ship looking like real content.

---

## Editing content (no component changes needed)

All content lives in `src/data/`:

| File | What it controls |
|---|---|
| `profile.ts` | Name, intro, About text, education, interests, email, social links, resume path, photo, hero status line |
| `skills.ts` | Skill categories and entries. Add `level: 1–5` to show a meter. `usedIn` says where you used each skill |
| `projects.ts` | Every project: card data and the full case-study page |
| `experience.ts` | Timeline entries (education, work, leadership, orgs, training, certifications) |
| `beyond.ts` | "Beyond Technology" cards, with optional photo galleries |
| `notes.ts` | Blog/notes posts. **The whole Notes section stays hidden while this is empty** |
| `site.ts` | Navigation order |

### Add a project

1. Add an object to the `projects` array in `src/data/projects.ts` (see the `Project` type in `src/lib/types.ts`).
2. Optional images: put them in `public/images/projects/<slug>/` and reference them as
   `thumbnail: { src: "/images/projects/<slug>/cover.png", alt: "..." }` and/or `screenshots: [...]`.
3. Set `status` to `Concept`, `Planning`, `In Progress`, or `Completed`.
4. Use `draft: true` while details are incomplete.

The gallery, category filters, search, and the `/projects/<slug>` page all update automatically.

### Add your resume

Put the PDF in `public/resume/` and set `resumeUrl: "/resume/your-file.pdf"` in `profile.ts`.
The **Download Resume** button appears only once this is set.

### Use a real photo

Put it in `public/images/` and set `photoUrl` in `profile.ts`. Otherwise the pixel-art avatar is used.

---

## Contact form

The form validates in the browser. To actually deliver messages it needs a form endpoint:

1. Create a free form at [formspree.io](https://formspree.io) (or any service that accepts JSON POSTs).
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://formspree.io/f/xxxxxx`.
3. On Vercel, add the same variable under **Project → Settings → Environment Variables**, then redeploy.

Without the variable, the form says plainly that it isn't connected and offers your email instead. It never shows a
fake "sent" message.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | No | Form submission URL (e.g. Formspree) |
| `NEXT_PUBLIC_SITE_URL` | No | Your deployed URL, used for metadata/Open Graph |

Never commit `.env.local`; it's already in `.gitignore`.

---

## Deploy

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### 2. Import on Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. **Add New → Project** → pick the repository.
3. Framework preset: **Next.js** (auto-detected). Leave build settings at their defaults.
4. Add the environment variables above if you're using them.
5. **Deploy.** Every later push to `main` redeploys automatically, and pull requests get preview URLs.

### Static export (optional)

`STATIC_EXPORT=1 npm run build` writes a plain static site to `out/`, for hosts other than Vercel. Image optimization is
turned off in that mode.

---

## Project structure

```
src/
  app/                  routes: home, /projects/[slug], /notes, 404, favicon
  components/
    layout/             Navbar, Footer, EasterEgg
    sections/           Hero, About, Skills, Projects, Experience, Beyond, NotesTeaser, Contact(+Form)
    projects/           ProjectGallery (filters + search), ProjectCard, ProjectCover, StatusBadge
    ui/                 Button, Section/Reveal, pixel primitives, PixelAvatar, Placeholder, brand icons
  data/                 ← all editable content
  lib/                  types and small helpers
public/
  images/projects/      project screenshots and thumbnails
  resume/               your resume PDF
```

## Design system

Tokens are defined once in `src/app/globals.css` (`@theme`): `ink` backgrounds, `violet` primary, `lavender` secondary,
`paper`/`mute` text, and `volt` (yellow) / `cobalt` (blue) used only in the hero. Fonts are self-hosted via Fontsource:
**Silkscreen** (pixel headings), **Space Grotesk** (body), **JetBrains Mono** (labels).

## Accessibility notes

Semantic landmarks, a skip link, keyboard-reachable nav and filters (`aria-pressed`), labeled form fields with
`aria-invalid` and live status messages, `prefers-reduced-motion` respected (animations off, content always visible),
and text colors chosen for AA contrast on the dark background.

## Interactive background

`src/components/background/CircuitFilaments.tsx` is an original canvas effect (no extra dependencies) combining two ideas:

- **Circuit field:** drifting dot-matrix regions, twinkling cells, signals running along the rows, and a tracking HUD (points, rays, sector boxes, a reticle that follows your pointer and locks on when you rest).
- **Luminous filaments:** a glowing fiber bundle hanging from the top, swaying and twisting, with light pulses travelling down. Pulses that reach the ends plug into the circuit as signals.

Hover the fibers to light them up. Click anywhere to send a burst of signals and a surge down the fibers.

All the knobs (colors, density, speed, fiber count, spread, HUD labels, the "reading shield" behind the hero text) are in
`FX_DEFAULTS` at the top of that file. It shows a still frame for reduced-motion users, pauses in background tabs,
lowers quality automatically on slow devices, and visitors can turn it off with **FX: off** in the footer.

## MingMing & cursors

**MingMing** (`src/components/mascot/MingMing.tsx`) sits in the bottom-right corner and reacts:
wakes up on page load, naps after 15 seconds idle, gets curious on hover, playful on one click,
grumpy on a double click, and gets the zoomies after 4+ fast clicks. His eyes follow the cursor.
Visitors can switch him off with **MingMing: off** in the footer.

The cursor is a cat paw everywhere, with violet beans on clickable things, and it inverts while the
mouse button is held (`src/components/layout/PawCursor.tsx`). The images are generated by
`scripts/make-cursors.py`. Both are skipped on touch screens; reduced-motion visitors still see
MingMing's expressions, without movement.

## Easter egg

Try the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A.
