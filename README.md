# Wayne Austria, portfolio

The personal website of Wayne Austria, a self-taught developer who mostly makes web apps for people he knows.

**Status: early development.** The colours, type and base styles are in place, shown on a temporary sample page. No real sections are built yet.

## Planned features

None of these exist yet.

- An interactive introduction that moves through the projects
- A project explorer that sorts work by who it was made for
- Longer stories about Klayne and B2B Billiards
- Dark and light themes
- Full keyboard, touch and reduced-motion support

## Technologies

**In use:** React 19, Vite 8, JavaScript, Tailwind CSS 4, ESLint, and the Schibsted Grotesk and Newsreader fonts.

**Planned:** React Router DOM, Framer Motion and React Tooltip.

## Setup

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/Klayne27/my-portfolio.git
cd my-portfolio
npm install
npm run dev
```

The site opens at `http://localhost:5173`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Checks the code with ESLint |

## Project structure

```text
index.html         page shell
src/main.jsx       starts React
src/App.jsx        temporary style sample
src/styles/        colours, type and base styles
vite.config.js     Vite settings
eslint.config.js   lint rules
BLUEPRINT.md       design, architecture, tasks and progress
CLAUDE.md          working rules for Claude
README.md          this file
```

The planned source structure is in [BLUEPRINT.md](BLUEPRINT.md#8-architecture).

## Future plans

Installing the site as an app (PWA) may be considered after launch.
