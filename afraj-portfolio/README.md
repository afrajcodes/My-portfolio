# Afraj Portfolio

Animated full-stack developer portfolio built with Next.js (App Router) and TypeScript. No animation libraries, only React hooks and CSS.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit your content

Everything is in `lib/config.ts`: name, roles, orbiting stack chips, contact links and projects. Add `repo` and `demo` URLs to a project and the links appear on its card. The photo is embedded in `lib/photo.ts` (a data URI). To use a file instead, put it in `public/` and set `PHOTO` to its path, for example `"/afraj.jpg"`.

## Components

| Component | What it does |
| --- | --- |
| `Boot` | Short loading screen that clears itself with CSS |
| `Scramble` | Name settles letter by letter out of random glyphs |
| `Typewriter` | Types and deletes the rotating roles |
| `Sparkles` | Twinkling stars in two mouse-parallax layers |
| `OrbitCard` | Floating profile card with stack chips orbiting it |
| `Cursor` | Dot and trailing ring (mouse devices only) |
| `MagneticButton` | Button that leans toward the pointer |
| `Dock` | Bottom glass dock with magnifying icons |
| `Hero`, `Projects`, `About`, `Contact` | Page sections |

All motion respects `prefers-reduced-motion`, and the cursor, parallax and magnetic effects switch off on touch devices.

## Deploy

Push to GitHub and import the repo on Vercel. No environment variables are needed.

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, first 3 projects, about, contact |
| `/projects` | All projects |
| `/projects/[slug]` | Case study for one project (problem, features, role, links) |
| `/about` | Story and how I work |
| `/contact` | Email, GitHub, LinkedIn |

To add a project, add an entry to `projects` in `lib/config.ts`. Its page at `/projects/<slug>` is created automatically.

## Resume

Replace `public/resume.pdf` with your own resume (keep the file name). The "Download Resume" button on the home page and the Contact page open it.
