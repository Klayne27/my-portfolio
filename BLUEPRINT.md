# Portfolio blueprint

The single source of truth for design, architecture and progress. Read it before every task. Update it after every task.

**Current stage:** Phases A to F, G1 and G2 are done and approved. G3 is prepared, and waits for Wayne to deploy. The live site still has to be tested.

**Status words used here**
- **Proposed:** recommended, waiting for Wayne's approval.
- **Approved:** confirmed by Wayne. Changing it needs a new decision.
- **Open:** needs information.

The whole blueprint was approved on 2026-12-13. Approving the blueprint does not start any task: each task in section 10 still needs its own go-ahead. Copy drafts are approved in B1 and images in B2.

## Contents

1. [Decision log](#1-decision-log)
2. [Open questions](#2-open-questions)
3. [Project facts](#3-project-facts)
4. [Design direction](#4-design-direction)
5. [Design tokens](#5-design-tokens)
6. [Pages and sections](#6-pages-and-sections)
7. [Interactions](#7-interactions)
8. [Architecture](#8-architecture)
9. [Images](#9-images)
10. [Implementation phases](#10-implementation-phases)
11. [Quality targets](#11-quality-targets)
12. [Progress log](#12-progress-log)

---

## 1. Decision log

| # | Decision | Reason | Status |
|---|---|---|---|
| D1 | The site introduces him as Wayne Austria | Easy to find, and keeps "Klayne" as the name of the app | Approved |
| D2 | Ourverse and the bar exam planner are anonymized: demo content, no names or photos, no links to live sites or repos | They were made for a real person | Approved |
| D3 | B2B Billiards is labelled a concept for a real hall | It was not commissioned | Approved |
| D4 | Contact shows GitHub, email, YouTube, Facebook, Instagram and X | Wayne's choice | Approved |
| D5 | Dark editorial look, off-white text, lime accent, full light theme | From the brief | Approved |
| D6 | "Made for someone" is the organizing idea, and project mats are the only other colour | True of nearly every project, and it keeps decoration out | Approved |
| D7 | Colour tokens in section 5 | Text contrast checked in both themes | Approved |
| D8 | Schibsted Grotesk and Newsreader | Editorial, readable, self-hosted | Approved |
| D9 | Hero is an interactive sentence | Introduces Wayne and the work in one move | Approved |
| D10 | Explorer is a list, a stage and notes, filtered by who each project was for | More personal than filtering by technology, still familiar to use | Approved |
| D11 | Only Klayne and B2B Billiards get their own pages | Avoids thin pages | Approved |
| D12 | The native cursor is never hidden | A custom cursor should not cost usability | Approved |
| D13 | No Zustand and no Immer | Only the theme and the explorer have shared state | Approved |
| D14 | JavaScript, not TypeScript | Small site, and the preferred stack | Approved |
| D15 | No SKILL.md | CLAUDE.md and this file already cover the workflow | Approved |
| D16 | PWA is the last, optional phase | From the brief | Approved |
| D17 | Oathbreakers is left out of the portfolio | It is not deployed anywhere | Approved |
| D18 | Timeblocker is left out of the portfolio | Wayne's choice | Approved |
| D19 | Chassets appears under both "One person" and "Myself", so a project can have more than one `madeFor` value | It was made for Wayne and someone else | Approved |
| D20 | The "590 hours" note may be shown | Confirmed by Wayne | Approved |
| D21 | Wayne handles all commits, pushes and deployments. Remote: `https://github.com/Klayne27/my-portfolio.git` | Wayne's choice | Approved |
| D22 | The site links to the live Chassets app and shows demo screenshots | Wayne's choice | Approved |
| D23 | The Facebook link stays, although its address shows a different name | Wayne's choice | Approved |
| D24 | Klayne's source code link is a marked placeholder in `projects.js` until Wayne replaces its README screenshots | Privacy rules | Approved |
| D25 | The hero calls B2B Billiards "a booking concept", so the sentence does not suggest the hall hired Wayne | Follows D3 | Approved |
| D26 | The hero sentence ends with a small arrow, and the project name and demo note sit under the preview | Shows that the sentence can be pressed, also on touch screens. The note is required for demo data | Approved |
| D27 | On desktop the preview starts at the third line of the sentence, and the words wrap around it | Gives the overlap without text on a mat, and keeps the preview in view on laptops | Approved |
| D28 | Selected work may crop screenshots to the part that matters: both B2B screens, and Klayne's on phones | Whole desktop screens are too small to read at those sizes | Approved |
| D29 | In the tools table, rows react to the pointer only. By keyboard, focusing a project name marks its tools instead | Rows do nothing when pressed, so making them focusable would add 13 empty stops for keyboard users. The table holds the same information without any highlight | Approved |
| D30 | The explorer's code loads separately, when a visitor gets within about 1000px of it. Its frame has a fixed height before and after | Keeps the first load under the limit without moving anything below it | Approved |
| D31 | On phones the explorer also crops desktop screenshots to a square, using a `focus` point in `projects.js`. The booking grid and the bar exam countdown stay whole | Same reason as D28. Those two lose meaning when cropped | Approved |
| D32 | The Klayne story follows the order it happened: why, the four areas, coming back after the break, the hardest part, what Wayne would change. Phones crop its screens to a square (as in D28), and the Wordle screen is always cropped to its middle column | Wayne's notes tell it that way: the break is when the hard part happened | Approved |
| D33 | The B2B story shows each side as a pair on one mat, a wide screen beside a phone, and the owner's side mirrors the visitor's. Wide screens are cropped as in D28. The concept label sits above the page heading | Shows two sides of one booking, and keeps the page different from the Klayne story | Approved |
| D34 | The page asks for the main font, and the first picture on the home and Klayne pages, before React starts. The picture's sizes are repeated in `index.html` and must match `HeroPreview.jsx` and `KlaynePage.jsx` | The first picture showed up to 2 seconds later without it | Approved |
| D35 | In high contrast mode the lime fills stay, and the selected project uses the system's highlight colour | Without them the tools table looked empty and nothing showed what was selected | Approved |
| D36 | A build script, `build/pageFiles.js`, writes one HTML file per page with its own title, description and share image, plus `404.html`, `robots.txt` and `sitemap.xml`. The catch-all `_redirects` rule is gone | Apps that show link previews do not run JavaScript. Unknown addresses now give a real 404 | Approved |
| D37 | Each page has its own share image, with its project on its mat. The icon is a dark W on a lime square | Uses the same idea as the site, and stays readable in a browser tab | Approved |
| D38 | Netlify builds the site from GitHub, using the settings in `netlify.toml` | Already used for other projects, it fills in the live address by itself, and nothing has to be typed in on its website | Proposed |

## 2. Open questions

| # | Question | Blocks |
|---|---|---|
| Q1 | What is the live address? It goes into `siteUrl` in `src/data/pages.js`. It can stay empty if Netlify runs the build, because Netlify tells the build its address. Without either, link previews have no image and there is no sitemap | Launch (G3) |

## 3. Project facts

Checked on 2026-12-13 against docs, dependencies, routes, data models and key screens. Not every file was read and no app was tested while logged in. Do not add a claim to the site that is not supported here or confirmed by Wayne.

| Project | Year | Made for | What it is | State |
|---|---|---|---|---|
| Klayne | 2025 to 2026 | A community | Social app for people who study | Live at `https://klayne.onrender.com` |
| B2B Billiards | 2026 | A business | Table booking for a 3-table billiards hall | Core build complete. Live at `https://b2bbilliards.netlify.app` |
| Chassets | 2026 | Myself and one person | Budget app in Philippine pesos | Looks feature complete. Live at `https://chassets.netlify.app` |
| Ourverse | 2026 | One person | Private app shared by two people | Looks feature complete, shown as demo only |
| Bar exam planner | 2026 | One person | Study planner for the Philippine bar exam | Live, not linked (D2) |
| Albion market simulator | 2025 | Myself | Real game market prices with pretend trading | Live at `https://wayne-albion-market.netlify.app` |

### Verified features

- **Klayne:** posts with images, video, polls and scheduling. Direct, group and public chat with voice messages. Focus timer, live study sessions, streaks, levels, badges and leaderboards. Wardrobe of unlockable rings, fonts and nameplates. Todo lists, community board, daily Wordle, notifications, installable. Started June 2, 2025, paused about six months, then resumed.
  Confirmed by Wayne for the story: it began as a simple Twitter clone and grew over about six months of work, alone, ten hours a day. It once had 15 daily users. Posts and comments had separate schemas, and were rebuilt after the break so that a comment is a post with its own page. He worked it out in another project first, and AI helped. It can be slow at times. He would change its look, which is still close to Twitter.
- **B2B Billiards:** live open or closed status and free tables. Booking without an account. GCash payment with screenshot upload and a countdown. Status page with a booking code. Owner panel for payments, today's schedule, walk-ins, refunds and settings. The database refuses a second booking for the same table and hour.
  Read in its source for the story: a booking is up to three hours, and an unpaid table is held for 15 minutes. The owner approves every payment by hand, and can add walk-ins, block a table, end a game early, and change prices, hours and closed days. Its progress log records the test: 20 identical bookings at once gave 1 booking and 19 refusals.
- **Chassets:** accounts, income, expenses and transfers. Budgets with alerts, repeating bills, loans, calendar, receipt photos, charts, PIN lock, up to ten profiles, ten colour themes, installable.
- **Ourverse:** memories, timeline, sealed letters, voice notes, shared playlist, calendar, and a bucket list where both people must agree. A photo booth two people can use from different places, with a photo strip editor. Installable.
- **Bar exam planner:** six law subjects as a syllabus that opens level by level and can be ticked off. Progress charts, search, notes, a countdown to the exam, and the number of topics a day needed to finish in time. Flashcards that can be reviewed for a whole section.
- **Albion market simulator:** search and filter by city, tier, quality and type. Buy and sell with pretend silver, starting with ten billion, and an inventory. It has no price history, so never call it a price tracker.

### Public links

Provided or confirmed by Wayne for publishing. All responded on 2026-12-13.

| Label | Link |
|---|---|
| Email | `weavonklayne@gmail.com` |
| GitHub | `https://github.com/Klayne27` |
| YouTube | `https://www.youtube.com/@wayne_austria` |
| Facebook | `https://www.facebook.com/kleavonwayne.dufourt` |
| Instagram | `https://www.instagram.com/weavon_klayne/` |
| X | `https://x.com/coVertKlayne` |

### Tools used where

From each project's package files.

| Tool | Klayne | B2B | Chassets | Ourverse | Bar planner | Albion |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| JavaScript | x | x | x | x | x | x |
| React | x | x | x | x | x | x |
| Tailwind CSS | x | x | x | x | x | x |
| TanStack Query | x | x | x | x | x | x |
| Node.js and Express | x | x | x | x | x | |
| MongoDB | x | x | x | x | x | |
| Cloudinary | x | x | x | x | | |
| Framer Motion | | x | x | x | x | |
| Zustand | x | | x | x | x | |
| Recharts | x | | x | | x | |
| Socket.IO | x | | | x | | |
| Firebase | x | | | | | |
| Redux Toolkit | | | | | | x |

## 4. Design direction

### Made for someone

Wayne mostly builds for specific people: study friends, a local hall, someone close to him, himself. The site is organized around that.

The site itself is charcoal, off-white and lime. **Other colour only enters through the projects.** Each screenshot sits on a flat mat in that project's own colour, like a print on coloured card. The mats change as visitors explore.

### Principles

1. Layout, type, spacing and borders create interest. Decoration does not.
2. Every interaction reveals something about the work or gives feedback.
3. Sections have different compositions. Content often starts at column 4 or 5, with the left side used for notes.
4. Show, then say. Short text beside real screens.

The list of banned patterns and the copy rules live in [CLAUDE.md](CLAUDE.md).

## 5. Design tokens

### Colour

| Token | Dark | Light | Use |
|---|---|---|---|
| `--color-background` | `#141513` | `#F0F1EC` | Page |
| `--color-surface` | `#1C1D1A` | `#E6E8E0` | Explorer panels |
| `--color-surface-raised` | `#262822` | `#FBFCF9` | Mobile menu |
| `--color-text-primary` | `#EFEFE8` | `#171814` | Headings, body |
| `--color-text-secondary` | `#BDBEB4` | `#44473E` | Supporting text |
| `--color-text-muted` | `#92948A` | `#5F6357` | Years, captions |
| `--color-border` | `#31332D` | `#CDD0C4` | Decorative dividers only |
| `--color-border-strong` | `#6B6F63` | `#7F8475` | Edges of controls, on background or surface |
| `--color-accent` | `#B8F135` | `#B8F135` | Lime fills |
| `--color-accent-hover` | `#CBF95C` | `#A9E022` | Hovered lime fills |
| `--color-accent-text` | `#B8F135` | `#456300` | Accent text and links |
| `--color-on-accent` | `#141513` | `#171814` | Text on lime |
| `--color-hover` | `#232520` | `#DCDFD4` | Hovered rows and controls |
| `--color-pressed` | `#2C2F28` | `#D0D4C6` | Pressed controls |
| `--color-focus` | `#B8F135` | `#171814` | Focus ring, 2px with a 3px offset |
| `--color-tooltip` | `#EFEFE8` | `#171814` | Tooltip background |
| `--color-on-tooltip` | `#141513` | `#F0F1EC` | Tooltip text |
| `--color-frame` | `#3A3D35` | `#171814` | 1px line around screenshots |

Rules:
- In dark, lime may be text, a line or a fill.
- In light, lime is only a fill behind dark text. On the light background it has a contrast of 1.18:1, so it is never text or a thin line there.
- Emphasised words in large headings use the `highlight` utility: lime text in dark, a flat lime fill in light. Do not build this by hand, because a plain background covers the letters on the line above.
- Muted text is not used on pressed backgrounds.
- No shadows. No form tokens until the site has a form.

### Project mats

| Project | Mat | Source |
|---|---|---|
| Klayne | `#1D9BF0` | Its Tailwind config |
| B2B Billiards | `#0A0A0C` with a `#449BFF` line | Its stylesheet |
| Chassets | `#F8D2E0` | Its stylesheet |
| Ourverse | `#D8C7EF` | Its stylesheet |
| Bar exam planner | `#0A1628` with a `#C9A84C` line | Its Tailwind config |
| Albion market simulator | `#212A55` | Its source |

No text is placed on a mat. Dark mats get a `--color-frame` outline so they stay visible in the dark theme.

### Type

- **Schibsted Grotesk Variable:** headings, interface, body.
- **Newsreader Variable:** longer notes and project stories only.
- Until Schibsted Grotesk has loaded, Arial is shown scaled to the same measurements, so lines break in the same places and nothing jumps.

| Role | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Hero sentence | `clamp(2.5rem, 6vw, 5.5rem)` | 600 | 1.02 | -0.035em |
| Section heading | `clamp(1.875rem, 3.5vw, 3rem)` | 600 | 1.08 | -0.025em |
| Project title | `clamp(1.5rem, 2.5vw, 2.25rem)` | 600 | 1.15 | -0.02em |
| Story text (Newsreader) | 1.25rem | 400 | 1.55 | 0 |
| Body | 1.0625rem | 400 | 1.55 | 0 |
| Small | 0.875rem | 450 | 1.4 | 0 |

Text lines stay under 62 characters, using the `measure` utility for body text and `measure-story` for Newsreader. Sentence case everywhere.

### Space and shape

- Scale in px: 4, 8, 12, 16, 24, 32, 48, 72, 112, 168.
- Section spacing: 112 to 168 on desktop, 72 on mobile.
- Grid: 12 columns, 1360px maximum. Page gutters: 20 mobile, 32 tablet, 48 desktop.
- Breakpoints: mobile under 768, tablet 768 to 1023, laptop 1024 to 1439, desktop from 1440.
- Radius: 2px for frames, 4px for controls.

### Motion

| Token | Value | Use |
|---|---|---|
| `--duration-feedback` | 140ms | Hover, press |
| `--duration-change` | 240ms | Swapping words, screens, panels |
| `--duration-scene` | 420ms | Theme wipe, page change |
| `--ease-standard` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Everything except the scroll spring |

Only the hero has an entrance animation. Other sections do not animate in on scroll.

## 6. Pages and sections

| Route | Page |
|---|---|
| `/` | Home |
| `/work/klayne` | Klayne story |
| `/work/b2b-billiards` | B2B Billiards story |
| `*` | Not found, with a link home |

Copy was approved in B1. The final words live in `src/data/`, so if this file differs, the data files win.

### Header and footer

"Wayne Austria" on the left. Work, About, Contact and the theme switch on the right. The header stays at the top and its bottom divider is the scroll progress bar. On mobile the name and switch stay visible and a menu button opens the three links at full width. The footer is one line: name, year, GitHub.

### Hero

> I'm Wayne. I built **a study app** for **friends who study online**.

The two marked parts are one button. Pressing it moves to the next project, changing the words, mat and screenshot together.

| Project | What | For |
|---|---|---|
| Klayne | a study app | friends who study online |
| B2B Billiards | a booking concept | a real billiards hall |
| Chassets | a budget app | me and someone I know |
| Albion | a market simulator | a game I play |

- Supporting line: "Self-taught developer. I mostly make web apps for people I know."
- Link: "See the work"
- It never changes by itself.
- Desktop: the sentence spans columns 1 to 8 and the preview overlaps columns 7 to 12. Mobile and tablet: the preview sits below the sentence.
- The preview starts at the third line. The first two lines may use all 8 columns, and the rest wrap before the mat.
- A small arrow ends the sentence and belongs to the button.
- Space for the longest sentence is reserved so nothing below moves.

### Selected work

Three different layouts.

1. **Klayne.** Full width, with one large screen on its mat. Three names change the screen on hover, focus or tap: "Study together", "Talk", "Level up". Links: "Read the story", "Visit Klayne".
   The names sit under the screen, and both fit in one laptop window. The last one shown stays.
2. **B2B Billiards.** Columns 4 to 12. The booking grid beside the owner's view. Label: "Concept for a real hall in Caloocan". Link: "Read the story".
3. **Chassets.** Text in columns 1 to 5, two phone screens in columns 7 to 11. Link: "Open in the explorer".

### Project explorer

Heading: "Everything I've made, by who it's for".

One framed workspace with three parts.

- **List:** filters, then project names with their year. Filters: Everyone, A community, One person, A business, Myself. A project can appear under more than one.
- **Stage:** the mat, the screenshot and numbered buttons for more views.
- **Notes:** what it is, who it was for, three highlights, tools, state, links.

| Action | Result |
|---|---|
| Hover or focus a name | Shows that project after 120ms, without selecting it |
| Click, Enter or Space | Selects it and updates the URL |
| Leave the list | Returns to the selected project |
| Up and Down, Home and End | Move through the list |
| Choose a filter | Shortens the list. If the selected project is hidden, the first visible one is selected |

- First visit shows Klayne selected.
- The URL holds the state: `/?project=chassets&for=myself`. Unknown values fall back to the default. Selecting a project or a filter adds a history entry, and peeking does not.
- A shared link such as `/?project=chassets` opens at the explorer. Reloading or going back keeps the reader's place.
- Each project remembers which of its screens was open, until the page is reloaded or left.
- **Desktop and laptop:** three columns, about 3 / 6 / 3.
- **Tablet:** list beside the stage, notes below.
- **Mobile:** an accordion. Tapping a name opens its swipeable screens and notes under it. One open at a time, and tapping the open one closes it. The tapped name stays in place on the screen.
- Desktop and tablet use the vertical tabs pattern with manual activation. Mobile uses buttons with `aria-expanded`.

### About

Text in columns 5 to 10, with a margin note on the left. On mobile and tablet the note follows the text.

> I taught myself to code by building things I wanted to use. In June 2025 I started Klayne, a place to study with friends online. I worked on it every day, stopped for six months, then came back and saw how much I had learned.
>
> Since then I've kept making things for people around me. I like the part where someone actually uses it.

Margin note: "590 hours of focus time logged in my own app."

### Tools

Heading: "What I used, and where". The table from section 3, with lime squares for the marks. Hovering a row highlights its projects. Hovering or focusing a project name highlights its tools (D29). Project names open that project in the explorer. HTML and CSS are mentioned in one line above the table. On mobile each tool lists its project names as text.

### Contact

> Have something in mind? Write to me.

The email address in large type with a copy button that changes to "Copied" for two seconds and announces it to screen readers. If the browser refuses, it says "Couldn't copy". Below it, a text list: GitHub, YouTube, Facebook, Instagram, X. There is no form.

### Project pages

- **Klayne:** what it is, why it exists, four areas (study, talk, level up, play), one hard part explained in plain words, what Wayne would change.
- **B2B Billiards:** booking a table step by step, the owner's side, how two people are stopped from booking the same table.
- Wayne supplies or confirms the personal parts. Each page ends with a link to the other, and one back to the work section.
- In "Level up", two names switch between the wardrobe and the leaderboard, by hover, focus or tap, as in selected work.
- Story pages load separately. The old page stays until the new one is ready. If it cannot load, a short message offers to try again.

## 7. Interactions

| Feature | Behaviour | Touch | Reduced motion |
|---|---|---|---|
| Theme switch | Flat rocker switch that tips when pressed. The new theme wipes down the page in 420ms using View Transitions, with a short crossfade where that is unsupported | Same | Instant |
| Project previews | Swap the mat and screen in 240ms with a small horizontal shift | Tap | 100ms fade |
| Scroll progress | 3px lime line filling the header divider. In light it rests on a dark rule | Same | No spring |
| Cursor tag | A 7px lime square trails below the native cursor and opens into a label: Peek, Open, Next, Copy | Off | Off |
| Tooltips | Theme switch, numbered screen buttons and the squares in the tools table | Not needed to understand anything | No movement |
| Page change | 240ms crossfade, then focus moves to the page heading | Same | Instant |

**Cursor tag rules:** the native cursor always stays visible. The tag ignores pointer events, hides over plain text, and only runs on devices with hover and a precise pointer. Labels come from a `data-cursor` attribute, and the words are in `site.js`. Other links and buttons show the plain square. A thin edge in the background colour separates the tag from lime text. Its code loads only where it can run.

**Theme rules:** the first visit follows the system setting. A choice is saved in `localStorage` under `theme`. An inline script in `index.html` sets the theme before the first paint and still works if storage is blocked. The switch is a button with `role="switch"` and a clear label.

## 8. Architecture

| Area | Choice | Reason |
|---|---|---|
| App | React 19, Vite 8, JavaScript | Preferred stack |
| Styling | Tailwind CSS 4 with `@tailwindcss/vite` | Works directly with CSS variables |
| Routing | `react-router-dom` 7 | Preferred. Version 8 uses the `react-router` package, so a later upgrade is mostly an import change |
| Animation | `framer-motion` 15 with `LazyMotion` | Preferred, and loads only the features used |
| Tooltips | `react-tooltip` 6 | Preferred |
| Fonts | `@fontsource-variable/schibsted-grotesk`, `@fontsource-variable/newsreader` | Served from the site itself |
| Icons | A few local SVG components | Too few to need a library |
| Hosting | Netlify, set up in `netlify.toml` | See D38 |

### State

| State | Where it lives |
|---|---|
| Theme | `ThemeProvider` context and the `data-theme` attribute |
| Explorer selection and filter | URL search parameters |
| Explorer peek, hero position, mobile menu | Local component state |
| Cursor and scroll position | Motion values, so React does not re-render |

Add Zustand or Immer only if this table stops being enough, and ask first.

### Theme system

1. `tokens.css` holds raw values. Dark is on `:root`, light on `[data-theme="light"]`.
2. `index.css` maps them to Tailwind with `@theme inline`, giving utilities such as `bg-background` and `text-accent-text`. The Tailwind names must not refer to themselves, so raw values use a `--raw-` prefix and the names in section 5 are the public ones.
3. Components use only those utilities. No hex values and no `dark:` classes. Tailwind's own colours, text sizes, shadows and radii are removed, so classes such as `text-lg` or `bg-red-500` do nothing.
   Breakpoints are named `tablet`, `laptop` and `desktop`.
4. A mat is set with a `--project-mat` variable that comes from project data.

A new theme is one more block in `tokens.css`.

### Folder structure

```text
index.html
netlify.toml    build settings and caching
build/
  pageFiles.js  one HTML file per page, 404, robots and sitemap
public/
  icon.svg, icon-96.png, apple-touch-icon.png
  share/        link preview images, 1200 x 630
  projects/<slug>/
src/
  main.jsx
  App.jsx
  styles/       index.css, tokens.css, base.css, transitions.css
  data/         projects.js, tools.js, links.js, site.js (section copy), pages.js (titles, descriptions, live address)
  context/      ThemeProvider.jsx, themeContext.js
  hooks/        useTheme.js, useExplorerParams.js, useMediaQuery.js, usePageMeta.js
  lib/          motion.js
  components/
    layout/     Layout, Header, ScrollProgress, CursorTag, Tooltips, Footer, PageError
    ui/         ThemeSwitch, TextLink, Button, ProjectMat, Screenshot, Swap, CopyButton
  features/
    hero/  selected-work/  explorer/  about/  tools/  contact/
    story/      StorySection, StoryScreen, ScreenPair, NextStory (for the project pages)
  pages/        HomePage, KlaynePage, B2BPage, NotFoundPage
```

### Component tree

```text
App
  ThemeProvider
    Header (ThemeSwitch, ScrollProgress)
    Pages, with the crossfade from the browser's View Transitions
      HomePage
        Hero > HeroSentence, HeroPreview
        SelectedWork > KlayneFeature, B2BFeature, ChassetsFeature
        ExplorerSection > Explorer > ExplorerTabs or ExplorerAccordion
          ExplorerTabs > ExplorerFilters, ExplorerList, ExplorerStage, ExplorerNotes
          ExplorerAccordion > ExplorerFilters, ExplorerSwipe, ExplorerNotes
        About
        ToolsTable
        Contact > CopyButton
      KlaynePage (loaded separately) > StorySection, StoryScreen, NextStory
      B2BPage (loaded separately) > StorySection, ScreenPair, NextStory
      NotFoundPage
    Footer
    CursorTag, Tooltips
```

`ProjectMat`, `Screenshot` and `Swap` (shows one screen at a time) are shared by the hero, selected work, explorer and project pages.

### Project data shape

```js
{
  slug: 'b2b-billiards',
  name: 'B2B Billiards',
  year: '2026',
  madeFor: ['business'],      // community, person, business, myself. One or more
  hero: { what: 'a booking site', who: 'a billiards hall' },
  summary: '',
  highlights: ['', '', ''],
  tools: ['react', 'express'],
  state: '',
  mat: { background: '#0A0A0C', line: '#449BFF' },
  demoData: true,             // pages must then show "Shown with demo data"
  views: [{ id: 'booking', label: '', alt: '' }],   // add device: 'phone' for phone screens, or focus: '50%' for a square crop
  links: { live: 'https://b2bbilliards.netlify.app', code: null, story: '/work/b2b-billiards' },
}
```

This is the one place in JavaScript where hex values are allowed.

## 9. Images

- Capture new screens with demo accounts and invented content.
- Never show real users, their messages, names or faces, or any private photo.
- Of Klayne's existing screenshots, only the focus timer and wardrobe screens may be reused, because they show only Wayne.
- AVIF with a WebP fallback. Desktop 800 and 1600px wide, phone 390 and 780px wide. Files are named `<id>-<width>.avif`. Always set width, height and alt text. Load lazily below the first screen.
- If a project cannot be captured honestly, leave the image out and say so. Never fake a screen.

### Capture list

**Status: approved.** Desktop images are 16:10, from windows 1120 to 1440px wide so the text stays readable. Phone images are 390 x 844. All were captured at double resolution.

| Project | # | Screen | Size | Used in |
|---|---|---|---|---|
| Klayne | K1 | Focus timer, running, with a task | Desktop | Hero, selected work (Study together), explorer, story |
| | K2 | Live sessions with five people studying | Desktop | Selected work (Study together), story |
| | K3 | Group chat with replies and reactions | Desktop | Selected work (Talk), explorer, story |
| | K4 | Study leaderboard | Desktop | Story |
| | K5 | Wardrobe | Desktop | Selected work (Level up), explorer, story |
| | K6 | Daily Wordle, solved | Desktop | Story |
| B2B Billiards | B1 | Booking grid with some hours taken | Desktop | Hero, selected work, explorer, story |
| | B2 | Payment step with the countdown | Phone | Explorer, story |
| | B3 | The owner's day on one screen | Desktop | Selected work, explorer, story |
| | B4 | The owner approving a payment | Phone | Story |
| Chassets | C1 | Dashboard | Phone | Hero, selected work, explorer |
| | C2 | Budgets, one of them nearly used up | Phone | Selected work, explorer |
| | C3 | Calendar | Phone | Explorer |
| | C4 | Dashboard in another colour theme | Phone | Explorer |
| Ourverse | O1 | Photo strip editor | Phone | Explorer |
| | O2 | Sealed letter | Phone | Explorer |
| | O3 | Bucket list | Phone | Explorer |
| Bar exam planner | P1 | Countdown and daily pace | Desktop | Explorer |
| | P2 | One subject opened to single topics | Desktop | Explorer |
| | P3 | Flashcard | Desktop | Explorer |
| Albion market simulator | A1 | Market list | Desktop | Hero, explorer |
| | A2 | Selling from the inventory | Desktop | Explorer |
| | A3 | Inventory after a few purchases | Desktop | Explorer |

The B2B home page is left out because its background photo shows a real person.

Changes from the approved list: Ourverse is a phone-shaped app even on wide screens, so it was captured as a phone. A2 shows selling, because the real buy window still contains "Lorem ipsum" placeholder text.

### How the captures are made

- Each app runs from a fresh copy of its public code in a temporary folder, with a temporary database and made-up keys. Wayne's project folders, `.env` files and live databases are never used. Albion is the exception: it has no accounts, so its live site is used.
- Invented people: Mika, Theo, June, Ari and Noel, with flat-colour avatars. Wayne appears by first name, without a photo.
- All numbers are invented. Pages that show them say "Shown with demo data".
- The app itself is never changed to look better. Cropping is allowed, and is used on the bar exam planner to leave out its header and footer, which contain a personal name.
- Photos inside Ourverse are simple drawings made for the demo.
- Target: under 150 kB for each 1600px AVIF.

## 10. Implementation phases

One task at a time. Every task needs approval before it starts and ends with a report. Tick a box only after the task is verified.

### Phase A: Base

- [x] **A1. Scaffold.** Vite, React, linting, git. *Needs: blueprint approval.*
  Accept: dev server, lint and build all run. README has working commands.
- [x] **A2. Tokens and type.** `tokens.css`, Tailwind mapping, fonts, base styles. *Needs: A1.*
  Accept: every token in section 5 exists in both themes. Fonts load from the site itself.
- [x] **A3. Theme.** Provider, inline script, theme switch, wipe. *Needs: A2.*
  Accept: follows the system first, remembers a choice, no flash on reload, works by keyboard.
- [x] **A4. Shell.** Routes, header, mobile menu, footer, 404. *Needs: A3.*
  Accept: every route opens directly and on reload. There is a skip link.

### Phase B: Content

- [x] **B1. Data and copy.** `projects.js`, `tools.js`, `links.js`. *Needs: A1.*
  Accept: Wayne approves every sentence. Every claim matches section 3.
- [x] **B2. Images.** Agree on a capture list, then capture and optimize. *Needs: B1.*
  Accept: Wayne approves every image. Section 9 rules are met.

### Phase C: Home

- [x] **C1. Hero.** *Needs: A4, B1, B2.* Accept: changes by click, tap and keyboard without moving the page below.
- [x] **C2. Selected work.** *Needs: B2.* Accept: three distinct layouts, and all screens reachable by tap.
- [x] **C3. About.** *Needs: B1.* Accept: final text approved.
- [x] **C4. Tools.** *Needs: B1.* Accept: matches section 3 and is a real table for screen readers.
- [x] **C5. Contact.** *Needs: B1.* Accept: all links work and copying is announced.

### Phase D: Project explorer

- [x] **D1. Workspace.** List, filters, stage, notes. *Needs: B1, B2.* Accept: all projects show correct content.
- [x] **D2. Peek, keys and URL.** *Needs: D1.* Accept: every action in section 6 works, including back and forward.
- [x] **D3. Tablet and mobile.** *Needs: D2.* Accept: all information is reachable by touch at 360px.

### Phase E: Details

- [x] **E1. Scroll progress.** *Needs: A4.* Accept: visible in both themes, smooth, no layout shift.
- [x] **E2. Cursor tag.** *Needs: C1, D2.* Accept: follows every cursor rule in section 7.
- [x] **E3. Tooltips and page transitions.** *Needs: A4, C4.* Accept: focus lands on the new page heading.

### Phase F: Project pages

- [x] **F1. Klayne.** *Needs: B2.* Accept: Wayne approves the story.
- [x] **F2. B2B Billiards.** *Needs: B2.* Accept: Wayne approves the story. The concept label is visible.

### Phase G: Launch

- [x] **G1. Accessibility and performance.** *Needs: A to F.* Accept: section 11 targets met.
- [x] **G2. SEO basics.** Titles, descriptions, favicon, share image, sitemap, robots. *Needs: F.* Accept: the share preview looks right.
- [ ] **G3. Deploy.** *Needs: G1, G2, and a separate approval.* Accept: every route works on the live site.
  Prepared: `netlify.toml`, and a trial install and build from a clean copy. Left: Wayne deploys, then test every route, the 404 response, link previews, the sitemap and Lighthouse on the live address.

### Phase H: Optional

- [ ] **H1. PWA.** Plan it, get approval, then add dependencies.

## 11. Quality targets

Checked with each interface task:
- `npm run lint` and `npm run build` pass.
- Checked at 360, 768, 1280 and 1600px, in both themes.
- Fully usable by keyboard, with visible focus.
- Checked with reduced motion turned on.

Checked before launch:
- Lighthouse mobile: performance 95 or more, accessibility 100.
- Under 150 kB of compressed JavaScript on first load.
- Layout shift under 0.05.
- No broken links.

Lighthouse scores change from run to run, so use the median of five, on a compressed build. Check the speed benchmark it reports too: on a slow computer the simulated phone is slower than intended. Measure again on the live site in G3.

## 12. Progress log

| Date | Task | Result |
|---|---|---|
| 2026-12-13 | Phase 1, inspection | Portfolio folder empty. Seven project repositories inspected |
| 2026-12-13 | Phases 2 and 3, design and architecture | Plan presented and accepted as the basis for the documents |
| 2026-12-13 | Phase 4, documents | CLAUDE.md, README.md and BLUEPRINT.md written |
| 2026-12-13 | Phase 5, review | Blueprint approved. Open questions answered. Oathbreakers and Timeblocker left out |
| 2026-12-13 | A1, scaffold | React 19, Vite 8, ESLint 10 and a local git repo with the remote set. Lint and build pass, and the dev and production pages render in Chrome. Nothing committed |
| 2026-12-13 | A2, tokens and type | Tailwind 4, both palettes, two self-hosted fonts, base styles. `App.jsx` holds a temporary sample until A4. Checked at 360, 768, 1280 and 1600px: no sideways scrolling, no external requests. No favicon yet, so the browser logs one 404. It belongs to G2 |
| 2026-12-13 | A3, theme | Inline script, provider, rocker switch, wipe and fallback fade. Until a choice is made the site also follows live system changes, and open tabs stay in step. Tested in Chrome: 32 checks pass, including blocked storage, keyboard, quick repeated presses and reduced motion |
| 2026-12-13 | A4, shell | React Router 7, four routes, sticky header, mobile menu, footer, skip link and the finished 404 page. Home and project pages are placeholders. Tested in Chrome: 43 new checks pass, and the 32 theme checks still pass. First-load JavaScript is 102 kB compressed of a 150 kB limit, before Framer Motion and React Tooltip. Load the project pages separately in Phase F, and measure again in C1 and E3 |
| 2026-12-13 | B1, data and copy | Written and checked against section 3 and the source code of each project. All links respond. Copy approved by Wayne |
| 2026-12-13 | B2, images, part 1 | Checked how each app starts and which settings it needs. Capture list of 23 screens proposed and approved |
| 2026-12-13 | B2, images, part 2 | 23 screens captured from temporary copies with invented data, saved as 92 files, 2.6 MB in total. The largest 1600px AVIF is 65 kB. Connected in `projects.js` with alt text. The photo strip was retaken with a neutral template. Images approved by Wayne |
| 2026-12-13 | C1, hero | Sentence button, project preview, and the shared `ProjectMat`, `Screenshot` and `lib/motion.js`. Framer Motion added with its smallest feature set (`domMin`). Tested in Chrome: 58 new checks pass at 360, 768, 1280 and 1600px in both themes, by mouse, touch and keyboard, and with reduced motion. Nothing below moves on a change. The theme, shell, scroll and data checks still pass. First-load JavaScript is 137 kB compressed of the 150 kB limit, so about 13 kB is left for Phases C to E. Plan to load the explorer and tooltips separately |
| 2026-12-13 | C2, selected work | Three layouts. Klayne's screens change by hover, focus and tap, and scrolling past on a phone does not change them. The swap animation moved from the hero into the shared `Swap`. Tested in Chrome: 64 new checks pass at 360, 768, 1280 and 1600px in both themes. The hero, theme, shell, scroll and data checks still pass. First-load JavaScript is 138.5 kB compressed of 150 kB. "Open in the explorer" already carries the project in its address, but the explorer itself arrives in D1 and D2 |
| 2026-12-13 | C3, about | The two approved paragraphs in Newsreader, with the margin note. Tested in Chrome: 35 new checks pass at 360, 768, 1280 and 1600px in both themes. All earlier checks still pass. First-load JavaScript is 138.8 kB compressed of 150 kB |
| 2026-12-13 | C4, tools | A real table from tablet up and a list on phones. In the light theme the squares have a dark green edge, because lime alone is too pale there. Tested in Chrome: 49 new checks pass, including all 78 cells against section 3, at 360, 768, 1280 and 1600px in both themes. All earlier checks still pass. First-load JavaScript is 139.6 kB compressed of 150 kB |
| 2026-12-13 | C5, contact | Email in the largest type size, copy button and five links. Tested in Chrome with a stand-in clipboard: 67 new checks pass at 360, 768, 1280 and 1600px in both themes, by mouse, touch and keyboard. All earlier checks still pass. The links are the ones checked in B1. First-load JavaScript is 140.1 kB compressed of 150 kB, so load the explorer separately in D1 |
| 2026-12-13 | D1, explorer workspace | List, filters, stage with numbered screens, and notes, for all six projects. Below 1024px the parts are stacked until D3, so D3 must set the reserved heights in `ExplorerSection.jsx` again. The contact heading now matches the other headings. Tested in Chrome: 80 new checks pass at 360, 768, 1280 and 1600px in both themes, including all 23 screens, slow connections and a failed load. All earlier checks still pass. First-load JavaScript is 141.2 kB compressed of 150 kB, and the explorer adds 1.7 kB later. Found an older fault in `Layout.jsx`: opening the site twice in one tab, at two different sections, lands at the first one's scroll position. Fix proposed for D2 |
| 2026-12-13 | D2, peek, keys and address | Hover and focus peek after 120ms, arrow keys, Home and End, and `useExplorerParams.js` for the address. The list is now vertical tabs at every width until D3. Fixed the older scroll fault in `Layout.jsx`: saved positions now belong to the full address. Tested in Chrome: 83 new checks pass, including back, forward, reload, shared links and unknown values. All earlier checks still pass. First-load JavaScript is 141.6 kB compressed of 150 kB, and the explorer adds 2.4 kB later |
| 2026-12-13 | D3, tablet and mobile | List beside the stage with notes below on tablets, and an accordion with swipeable screens on phones. Fixed a fault from D1: if a visitor reached the explorer just as the page loaded, it sometimes never appeared (6 of 36 tries, and 0 of 90 after the fix). Tested in Chrome: 77 new checks pass at 320, 360, 430, 767, 768 and 1023px, including real swipes, turning the phone and a closed project. All earlier checks still pass. First-load JavaScript is 141.7 kB compressed of 150 kB, and the explorer adds 3.5 kB later |
| 2026-12-13 | E1, scroll progress | A 3px lime line on the header divider, with a thin dark line under it, drawn over the page so nothing shifts. It also follows changes in page height. Tested in Chrome: 47 new checks pass at 360, 768, 1280 and 1600px in both themes, and with reduced motion. All earlier checks still pass. First-load JavaScript is 143.1 kB compressed of 150 kB, so about 7 kB is left. Load the cursor tag (E2) and the tooltips (E3) separately |
| 2026-12-13 | E2, cursor tag | Next on the hero sentence, Peek on explorer names, Open on project, tools and contact links, Copy on the copy button. Klayne's three names keep the plain square, because hovering already shows their screen. `useMediaQuery` does the job planned for `usePointerType`, so that hook is dropped. Tested in Chrome: 71 new checks pass at 768, 1280 and 1600px in both themes, and it never loads on phones or with reduced motion. All earlier checks still pass. First-load JavaScript is 143.3 kB compressed of 150 kB, plus 0.9 kB on devices with a mouse |
| 2026-12-13 | E3, tooltips and page transitions | A 240ms crossfade using View Transitions through React Router, so no `PageTransition` component is needed. Browsers without it change page at once. Focus moves to the new heading, or to the section in the link. React Tooltip loads on the first mouse move or key press, only on devices with a mouse. Story pages loaded separately in Phase F must keep the focus move working. Tested in Chrome: 83 new checks pass at 360, 768, 1280 and 1600px in both themes, and with reduced motion. All earlier checks still pass. First-load JavaScript is 143.8 kB compressed of 150 kB. React Tooltip adds 15.1 kB later |
| 2026-12-13 | F1, Klayne story | Written from Wayne's own notes, with all six approved screens. The page is its own 3.0 kB file, so first-load JavaScript stays at 143.9 kB compressed of 150 kB. While testing, reloading halfway down lost the reader's place, because the saved position was used before the page had loaded. Fixed in `App.jsx`: a separately loaded page that is opened directly now appears all at once. Use the same setup for F2. Tested in Chrome: 153 new checks pass at 360, 768, 1280 and 1600px in both themes, by mouse, touch and keyboard, with reduced motion, on a slow connection and with a failed load. All earlier checks still pass. Story approved by Wayne |
| 2026-12-13 | F2, B2B Billiards story | Four booking steps, the owner's side, and how double bookings are refused, using all four approved screens. Every claim was checked in the project's source. The page is its own 2.2 kB file, and first-load JavaScript is 144.0 kB compressed of 150 kB. The closing links moved into a shared `NextStory`. Tested in Chrome: 159 new checks pass at 360, 768, 1280 and 1600px in both themes, by mouse, touch and keyboard, with reduced motion, on a slow connection and with a failed load. All earlier checks still pass. Story approved by Wayne |
| 2026-12-13 | G1, accessibility and performance | **Performance:** the home page scored 84 and Klayne 88 at first, because the font and the first picture were requested late. Lighthouse mobile, median of five: home 96, Klayne 97, B2B 95, not found 95. Single runs went as low as 83, because this computer is about half as fast as Lighthouse expects. With the slowdown set to match, the medians are 99, 99, 99 and 100. **Accessibility:** 100 on every page. axe found no real faults on any page at 320, 360, 768, 1280 and 1600px in both themes, with the menu open and with each project open. **Fixed:** larger phone text pushed the explorer sideways, and high contrast mode hid what was used or selected. **Also met:** layout shift 0, first-load JavaScript 144.0 kB of 150 kB, all links respond. Left for G2: the missing favicon and page descriptions. Not tested: Safari, Firefox, real phones and a real screen reader. All earlier checks still pass |
| 2026-12-13 | G2, SEO basics | Titles, descriptions, icon, three share images, robots and sitemap. Tested on a local server that works like Netlify: 34 new checks pass, and all earlier checks still pass. Lighthouse now gives 100 for accessibility, best practices and SEO on all three pages. Performance is unchanged: side by side on the same busy computer, the home page scored 93 to 94 both before and after, and 99 with the slowdown set to match. First-load JavaScript is 144.2 kB compressed of 150 kB. The live address is still open (Q1), so real previews in Messenger and Facebook must be checked in G3 |
| 2026-12-13 | G3, deploy, part 1 | `netlify.toml` added. A clean copy installs and builds with the settings Netlify uses, and fills in the live address, share images and sitemap. No secrets or private names in the files or the git history. All four linked live sites respond. Not deployed yet, so nothing has been tested on a live address |
