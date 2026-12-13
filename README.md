# Wayne Austria, portfolio

The personal website of Wayne Austria, a self-taught developer who mostly makes web apps for people he knows.

**Status: early development.** The home page and five project pages work at every size. The site is not launched yet.

## Working features

- An interactive introduction. Pressing the sentence moves through four projects and their screenshots
- Selected work: Klayne with three screens to switch between, B2B Billiards and Chassets
- A project explorer that filters six projects by who they were made for, with previews on hover, arrow keys, shareable addresses and swipeable screens on phones
- A short about section
- A table of which tools each project uses
- A page for five projects. Scrolling down moves a row of full-height screens sideways, and the story follows below it. On phones, and with reduced motion, the screens are stacked
- Contact links, with a button that copies the email address
- A line under the header that shows how far down the page you are
- A small label beside the mouse cursor that says what a click does. The normal cursor always stays visible
- Short tooltips, and a quick fade between pages
- Dark and light themes. The first visit follows the system setting, and a choice is remembered
- Works by keyboard, touch and mouse, and respects the reduced motion and high contrast settings
- Every page has its own title, description and share image for search engines and link previews
- Page navigation with a mobile menu, a skip link and a "not found" page

## Planned features

- A page for the Albion market simulator
- A wall of projects on the home page, in place of the selected work and the explorer
- Smooth scrolling and more scroll effects
- The live site

## Technologies

**In use:** React 19, Vite 8, JavaScript, Tailwind CSS 4, React Router DOM 7, Framer Motion 15, React Tooltip 6, ESLint, and the Schibsted Grotesk and Newsreader fonts.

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

## Publishing

Connect the GitHub repository to Netlify. The settings are in `netlify.toml`, so nothing has to be changed on its website. Every push to `main` then publishes the site.

On another host, set `siteUrl` in `src/data/pages.js` to the live address first. Link previews and the sitemap need it. Netlify fills it in by itself.

The build writes one HTML file per page and a `404.html`, so the host needs no redirect rules.

## Project structure

```text
index.html         page shell
src/main.jsx       starts React
src/App.jsx        routes
src/pages/         one file per page
src/components/    layout and shared parts
src/features/      sections of the home page, and shared parts of the project stories
src/context/       theme state
src/data/          all project content, section copy and links
src/hooks/         shared React hooks
src/lib/           shared animation values
src/styles/        colours, type and base styles
build/             writes one HTML file per page when the site is built
public/            files served as they are, including screenshots, icons and share images
netlify.toml       build settings and caching for Netlify
vite.config.js     Vite settings
eslint.config.js   lint rules
BLUEPRINT.md       design, architecture, tasks and progress
CLAUDE.md          working rules for Claude
README.md          this file
```

The planned source structure is in [BLUEPRINT.md](BLUEPRINT.md#8-architecture).

## Future plans

Installing the site as an app (PWA) may be considered after launch.
