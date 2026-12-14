# Wayne Austria, portfolio

The personal website of Wayne Austria, a self-taught developer who mostly makes web apps for people he knows.

**Live at [wayneaustria.vercel.app](https://wayneaustria.vercel.app).** The home page and all six project pages work at every size.

## Working features

- A short loading screen on the first page of a visit
- Faint lines of code behind the home page that light up near the mouse
- An introduction with my name as five keyboard keys. Each letter shows a short line about me
- A slow strip of logos of the tools I work with. It can be held, dragged or paused
- A ring of six curved project screens that turns as you scroll. It also works with buttons, the keyboard and swipes, and becomes a plain list with reduced motion
- My photo on a 3D lanyard that can be dragged and turned over. On larger screens it falls from the intro and drops in beside the about text
- A section for Klayne, the biggest project, with three screens to switch between
- A table of which tools each project uses. On phones, pick a project to see its tools
- A page for each of the six projects. Scrolling down moves a row of full-height screens sideways, and the story follows below it. On phones, and with reduced motion, the screens are stacked
- Contact links, with a button that copies the email address, and a QR code that opens the site on a phone
- Smooth scrolling with a mouse wheel, and small scroll effects in the tools table and the contact section
- A line under the header that shows how far down the page you are
- A small label beside the mouse cursor that says what a click does. The normal cursor always stays visible
- Short tooltips, and a quick fade between pages
- Dark and light themes. The first visit follows the system setting, and a choice is remembered
- Six colours to choose from with a button in the header, each with a dark and a light version
- Works by keyboard, touch and mouse, and respects the reduced motion and high contrast settings
- Every page has its own title, description and share image for search engines and link previews
- Page navigation with a mobile menu, a skip link and a "not found" page

## Technologies

**In use:** React 19, Vite 8, JavaScript, Tailwind CSS 4, React Router DOM 7, Framer Motion 15, React Tooltip 6, Lenis 1.3, qrcode.react 4, three.js, ESLint, and the Schibsted Grotesk and Newsreader fonts.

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

The site is on Vercel, connected to the GitHub repository. The settings are in `vercel.json`. Every push to `main` publishes the site.

If the address changes, update `siteUrl` in `src/data/pages.js`. Link previews and the sitemap need it.

The build writes one HTML file per page and a `404.html`, so the host needs no redirect rules. It does need to open `/work/klayne` from `work/klayne.html`, which `cleanUrls` does on Vercel.

## Project structure

```text
index.html         page shell
src/main.jsx       starts React
src/App.jsx        routes
src/pages/         one file per page
src/components/    layout and shared parts
src/features/      sections of the home page, and shared parts of the project stories
src/context/       theme and colour state
src/data/          all project content, section copy and links
src/hooks/         shared React hooks
src/lib/           shared animation values
src/vendor/        the Lanyard component from React Bits, with its licence
src/styles/        colours, type and base styles
build/             writes one HTML file per page when the site is built
public/            files served as they are, including screenshots, icons and share images
vercel.json        clean addresses and caching for Vercel
vite.config.js     Vite settings
eslint.config.js   lint rules
BLUEPRINT.md       design, architecture, tasks and progress
CLAUDE.md          working rules for Claude
README.md          this file
```

The planned source structure is in [BLUEPRINT.md](BLUEPRINT.md#8-architecture).

## Credits

The lanyard is [Lanyard from React Bits](https://reactbits.dev/components/lanyard) by David Haz, with small changes. The logos come from [Simple Icons](https://simpleicons.org).

## Future plans

Installing the site as an app (PWA) may be considered after launch.
