# Commit Plan

Small, real commits, 3–5 per working day, following the Site Brief workflow
(`docs/SITE_BRIEF.md`). "Day" means a working session, not a calendar date:
a day only starts once the previous step is approved, so the pace follows your reviews.

## How each day works

1. Claude sends one zip for the day, named like `day-05_design-tokens.zip`.
   Files are at the top level of the zip.
2. Extract it into your repo folder and allow it to overwrite files.
   If a file must be deleted, the message names it.
3. Run the commits in order. Each one only stages the files that belong to it:

```
git add <files listed for commit 1>
git commit -m "<message for commit 1>"

git add <files listed for commit 2>
git commit -m "<message for commit 2>"

git push
```

You can push after every commit, or once at the end of the day; both are fine.
Every commit contains a real change. There are no empty commits made just to fill the graph.

## Commit message style

| Prefix | Used for |
|---|---|
| `chore:` | Setup, configuration, tooling |
| `docs:` | Plans, briefs, wireframes, README |
| `content:` | Your text and data (projects, badges, skills, experience) |
| `assets:` | Images, portraits, screenshots, icons |
| `style:` | Colors, fonts, spacing, visual polish |
| `feat:` | New pages, components, features |
| `refactor:` | Reorganizing code without changing what it does |
| `fix:` | Bug fixes |
| `perf:` | Speed and loading improvements |

## Phase 0: Discovery (Day 1)

1. `chore: import prototype and site brief`
2. `docs: add commit plan`
3. `docs: add content inventory checklist` (Phase 1 kickoff)

## Day 2 (requested changes, done early)

Pulled forward from Phase 2 at Freesia's request:

- `style: replace arrow cursor with cat paw cursors`
- `feat: invert paw cursor while clicking`
- `feat: add MingMing mascot with mood reactions`
- `refactor: replace cursor-following cat with stationary MingMing`
- `style(home): make hero wordmark consistent`
- `docs: add setup guide and update plan`

The day numbers below already include this shift. Commits 19 and 20
(MingMing component, sticker cursors) become refinements of today's work.

## Phase 1: Content inventory (Days 3–5)

Day 3
4. `content: update profile with graduation date, availability, and status`
5. `content: add contact details and links`
6. `content: update CheckMuna roles, team credits, and status`
7. `content: add Untold Diaries with live link and layout role`

Day 4
8. `content: add upcoming HR Data Analyst internship`
9. `content: list eight organization roles as separate entries`
10. `content: add coming-soon AI/ML and data analyst project cards`
11. `content: group basic Cisco badges under More badges`

Day 5
12. `content: add skills with self-rated 1–5 levels`
13. `content: add services and email inquiry templates`
14. ~~`assets: add pixel portraits with transparent backgrounds`~~ done in the About page batch
15. `assets: add project screenshots`

## Phase 2: Design direction (Days 6–7)

Day 6
16. `docs: add style sheet (colors, type, spacing, stickers)`
17. `style: update design tokens for dark and lavender themes`
18. `docs: add MingMing character sheet and mood map`

Day 7
19. `feat: add MingMing sticker component with mood states`
20. `style: add sticker-style cursors`
21. `docs: add Home hero mockup`

## Phase 3: Site map and wireframes (Days 8–9)

Day 8
22. `docs: add site map and navigation labels`
23. `docs: add wireframes for Home, Projects, and case study`
24. `docs: add wireframes for About, Experience, and Credentials`

Day 9
25. `docs: add wireframes for Skills, Services, and Creative`
26. `docs: add wireframes for Contact, 404, and mobile layouts`

## Phase 4: Foundation (Days 10–11)

Day 10
27. `refactor: split single page into app routes`
28. `feat: add multi-page navigation with mobile menu`
29. `feat: add dark and lavender page shells`

Day 11
30. `feat: add footer with links and effect toggles`
31. `chore: add Vercel Web Analytics`
32. `feat: add cat-themed 404 page shell`

## Phase 5: Pages (Days 12–26)

Home (Days 12–13)
33. `feat(home): add hero layout with name and title`
34. `feat(home): add purple portal with pixel portrait`
35. `feat(home): add availability, status, and certification chip`
36. `feat(home): add View Projects, Hire Me, and Request Resume buttons`
37. `feat(home): add featured project and highlights`

Projects (Days 14–16; list page and two project updates done early, Day 7)
38. `feat(projects): add banner card component`
39. `assets: add original pixel night banners per category`
40. `feat(projects): add gallery with filters, search, and Data Analysis category`
41. `feat(projects): add coming-soon cards`
42. `feat(projects): add case study page template`
43. `content(projects): write CheckMuna case study`
44. `content(projects): write CommuniKasyon case study`
45. `content(projects): write Brain Burst and Untold Diaries case studies`

About (built early, Days 5–6; see the note below)
46. ~~`feat(about): add playful intro and real photo`~~ done as the About page batch
47. ~~`feat(about): add education and quick facts`~~ done
48. ~~`feat(about): add career direction and org highlights`~~ done
    Still to come: `content(about): add real photo` once the photo arrives.

Experience (built early, Day 8; see the note below)
49. ~~`feat(experience): add timeline component`~~ done
50. ~~`content(experience): add education, internship, and VA entries`~~ done
51. ~~`content(experience): add organization and leadership entries`~~ done

Credentials (built early, Day 11; see the note below)
52. `refactor(credentials): move badge sheet to its own page`
53. `style(credentials): apply final design from Phase 2`
54. `feat(credentials): add collapsible More badges group`
55. `fix(credentials): polish details dialog and verify links`

Skills (Day 21)
56. `feat(skills): add 1–5 skill meter component`
57. `feat(skills): add skill groups with source labels`
58. `content(skills): label badge-derived skills`

Services (Days 22–23)
59. `feat(services): add service cards`
60. `feat(services): add copyable email inquiry templates`
61. `feat(services): add Open in email and booking link`

Creative, Contact, Notes (Days 24–25)
62. `feat(creative): add coming-soon page with MingMing`
63. `feat(contact): add contact page with copy-email button`
64. `feat(contact): add Request Resume email template`
65. `feat(notes): add hidden notes page`

404 (Day 26)
66. `feat(404): add chaotic MingMing scene`

## Phase 6: Site-wide extras (Days 27–29)

67. `feat: add MingMing mood engine (click, double click, idle, scroll)`
68. `feat: add first-visit loading screen`
69. `refactor: limit background effect to dark pages`
70. `feat: add page titles, descriptions, and share image`
71. `assets: add favicon and app icons`

## Phase 7: QA (Days 30–31)

72. `fix: issues from responsive testing`
73. `fix: accessibility issues (keyboard, labels, contrast)`
74. `perf: optimize images and loading`
75. `content: corrections from final facts check`

## Phase 8–9: Launch and handover (Day 32)

76. `docs: update README with editing guide`
77. `chore: release v1.0.0`

## Notes

- This plan is a guide. If a step changes after review, commit messages change with it.
- Revision rounds after your reviews become extra `fix:` or `style:` commits on the same day.
- Some days may have 2 commits or 6; the aim is steady progress, not an exact count.
- Dec 10, 2026: the About page was built ahead of schedule (commits C1–C8 of the About batch,
  split across Days 5 and 6). The circuit background now shows on every page. Later days keep
  their numbers; the freed About day (Day 17) becomes a buffer for revisions.
- Dec 11, 2026: the Projects list page was built early (Day 7 batch, commits P1–P6), with
  Brain Burst moved to In Progress (web version) and Resume Builder added. Days 14–16 now
  cover banners, screenshots, and case study write-ups.
- Dec 12, 2026: the Experience page was built early (Day 8 batch), the Resume Builder card was
  renamed to Tala, and the practice file menu.txt was removed. The freed Experience day (Day 18)
  becomes a buffer.
- Dec 14, 2026: the Credentials page was built early (Day 11 batch). Days 19–20 become buffer days.
- Dec 14, 2026 (Day 12): project covers, Projects backdrop, empty-field cleanup, and the secret bunny.
- Dec 17, 2026: the Contact page was built (Day 13 batch, part 1 of the day).
- Dec 20, 2026 (Day 14): Creative page, sitemap and robots, Vercel Web Analytics, the opening screen,
  and quality-check fixes.
