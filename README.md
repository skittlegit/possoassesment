# PossoBuild Assess

A clickable prototype of an assessment-centre platform. It has three areas:

- **Participant portal** (`/portal`): take the assessments, book live sessions, see the schedule and results.
- **Assessor workspace** (`/assessor`): scoring queue, live sessions, AI-score review and calibration.
- **Admin console** (`/admin`): clients, engagements, participants, weights, scoring rules, reports and the audit log.

There is no backend. All data is mock data in [`lib/`](lib/), and anything you change in the app (answers, bookings, weights) lives in memory and resets when the page reloads. There is no sign-in: the login pages go straight through, and the account menu switches between the three roles.

## Run it

Requires Node 26.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests (Vitest) |

## Where things are

| Path | Contents |
| --- | --- |
| `app/(site)` | Landing page, staff login, help, and `/extras` (features beyond the requirements) |
| `app/portal` | Participant portal. `(focus)/attempt/[tool]` holds the full-screen assessment players |
| `app/assessor` | Assessor workspace |
| `app/admin` | Admin console |
| `components/ui.tsx` | Shared UI kit: buttons, tables, dialogs, menus, form controls |
| `components/player.tsx` | Shared parts of the assessment players, including timers and auto-submit |
| `lib/data.ts` | Tools, competencies and assessment content |
| `lib/org.ts` | Clients, engagements, rosters, staff, calibration flags and activity |
| `lib/scoring.ts` | Weights matrix, composite score and bands. Tested in `lib/scoring.test.ts` |
| `docs/suggestions.md` | Behaviours from the HTML prototype that are not built yet |

## The demo story

The main thread is one engagement, the Junior Managers Assessment Centre (Cohort 3), followed through one participant, Ananya Rao (`P-1241`). She is the only participant with tool-level scores, so the weights preview and the "evidence by tool" section of the report use her data. Other participants have composite scores only.

## Scoring

Each competency score is a weighted average of the tools that measure it, re-weighted over the tools that have actually been scored. The overall score is the mean of the competency scores. Bands: Strength from 4.00, Meets from 3.25, Developing from 2.75, Development need below that.

## Next.js version

This project runs on a recent Next.js with breaking changes from earlier versions. Read [AGENTS.md](AGENTS.md) and the guides in `node_modules/next/dist/docs/` before changing framework-level code.
