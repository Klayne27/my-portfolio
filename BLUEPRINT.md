# Portfolio blueprint

The single source of truth for design, architecture and progress. Read it before every task. Update it after every task.

**Current stage:** L12 (resume link) and L13 (platform icons, LinkedIn) are built and waiting for Wayne's review. Phases A to G and R, and tasks L1 to L6, are done and approved. The site is live on Vercel. L8 to L11 are done and approved.

Sections 4 to 9 describe the current site.

**Status words used here**
- **Proposed:** recommended, waiting for Wayne's approval.
- **Approved:** confirmed by Wayne. Changing it needs a new decision.
- **Open:** needs information.
- **Replaced by:** was approved, then changed by a later decision. It describes the current site until that task is built.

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
| D10 | Explorer is a list, a stage and notes, filtered by who each project was for | More personal than filtering by technology, still familiar to use | Replaced by D39, then D48 |
| D11 | Only Klayne and B2B Billiards get their own pages | Avoids thin pages | Replaced by D40 |
| D12 | The native cursor is never hidden | A custom cursor should not cost usability | Approved |
| D13 | No Zustand and no Immer | Only the theme and the explorer have shared state | Approved. Still true without the explorer |
| D14 | JavaScript, not TypeScript | Small site, and the preferred stack | Approved |
| D15 | No SKILL.md | CLAUDE.md and this file already cover the workflow | Approved |
| D16 | PWA is the last, optional phase | From the brief | Approved |
| D17 | Oathbreakers is left out of the portfolio | It is not deployed anywhere | Approved |
| D18 | Timeblocker is left out of the portfolio | Wayne's choice | Approved |
| D19 | Chassets appears under both "One person" and "Myself", so a project can have more than one `madeFor` value | It was made for Wayne and someone else | Approved |
| D20 | The "950 hours" note may be shown | Confirmed by Wayne | Approved |
| D21 | Wayne handles all commits, pushes and deployments. Remote: `https://github.com/Klayne27/my-portfolio.git` | Wayne's choice | Approved |
| D22 | The site links to the live Chassets app and shows demo screenshots | Wayne's choice | Approved |
| D23 | The Facebook link stays, although its address shows a different name | Wayne's choice | Approved |
| D24 | Klayne's source code link is a marked placeholder in `projects.js` until Wayne replaces its README screenshots | Privacy rules | Approved |
| D25 | The hero calls B2B Billiards "a booking concept", so the sentence does not suggest the hall hired Wayne | Follows D3 | Approved |
| D26 | The hero sentence ends with a small arrow, and the project name and demo note sit under the preview | Shows that the sentence can be pressed, also on touch screens. The note is required for demo data | Approved |
| D27 | On desktop the preview starts at the third line of the sentence, and the words wrap around it | Gives the overlap without text on a mat, and keeps the preview in view on laptops | Approved |
| D28 | Selected work may crop screenshots to the part that matters: both B2B screens, and Klayne's on phones | Whole desktop screens are too small to read at those sizes | Replaced by D39 and D41 |
| D29 | In the tools table, rows react to the pointer only. By keyboard, focusing a project name marks its tools instead | Rows do nothing when pressed, so making them focusable would add 13 empty stops for keyboard users. The table holds the same information without any highlight | Approved. Since R4 project names open the project page |
| D30 | The explorer's code loads separately, when a visitor gets within about 1000px of it. Its frame has a fixed height before and after | Keeps the first load under the limit without moving anything below it | Replaced by D39 |
| D31 | On phones the explorer also crops desktop screenshots to a square, using a `focus` point in `projects.js`. The booking grid and the bar exam countdown stay whole | Same reason as D28. Those two lose meaning when cropped | Replaced by D39 |
| D32 | The Klayne story follows the order it happened: why, the four areas, coming back after the break, the hardest part, what Wayne would change. Phones crop its screens to a square (as in D28), and the Wordle screen is always cropped to its middle column | Wayne's notes tell it that way: the break is when the hard part happened | Approved. The order and words stay. The picture layout is replaced by D41 |
| D33 | The B2B story shows each side as a pair on one mat, a wide screen beside a phone, and the owner's side mirrors the visitor's. Wide screens are cropped as in D28. The concept label sits above the page heading | Shows two sides of one booking, and keeps the page different from the Klayne story | Approved. The concept label stays. The picture layout is replaced by D41 |
| D34 | The page asks for the main font, and the first picture on the home and Klayne pages, before React starts. The picture's sizes are repeated in `index.html` and must match `HeroPreview.jsx` and `KlaynePage.jsx` | The first picture showed up to 2 seconds later without it | Approved. Since R2 the build adds this to every page, and the sizes are shared, so nothing has to be kept in step by hand |
| D35 | In high contrast mode the lime fills stay, and the selected project uses the system's highlight colour | Without them the tools table looked empty and nothing showed what was selected | Approved |
| D36 | A build script, `build/pageFiles.js`, writes one HTML file per page with its own title, description and share image, plus `404.html`, `robots.txt` and `sitemap.xml`. The catch-all `_redirects` rule is gone | Apps that show link previews do not run JavaScript. Unknown addresses now give a real 404 | Approved |
| D37 | Each page has its own share image, with its project on its mat. The icon is a dark W on a lime square | Uses the same idea as the site, and stays readable in a browser tab | Approved. The home page image shows the welcome heading and the photo card since D73 |
| D38 | Netlify builds the site from GitHub, using the settings in `netlify.toml` | Already used for other projects, it fills in the live address by itself, and nothing has to be typed in on its website | Replaced by D59 |
| D39 | All six projects are shown as an edge-to-edge wall, which replaces Selected work and the explorer. The "made for" filters go away | One strong section instead of three that show the same work. Wayne's choice | The wall is replaced by D48. Removing Selected work, the explorer and the filters still stands |
| D40 | Every project gets its own page | Wayne's choice. The wall needs somewhere to lead | Approved |
| D41 | A project page opens with a gallery that moves sideways as the visitor scrolls down. The story follows below it as a normal page | Wayne's choice. More people read the story than if it sat behind a button | Approved |
| D42 | The hero, About, Tools and Contact keep their words and layout, and each gets one scroll effect. Links get a hover effect | Makes the whole site feel like one piece. Wayne's choice | Approved |
| D43 | Smooth scrolling with `lenis`, only with a mouse and with motion allowed. It loads after the page shows | Wayne's choice. Phones already scroll smoothly | Approved |
| D44 | dhk.co.za is the reference for layout and behaviour. Its code, pictures, wording, bracket buttons and lowercase type are not copied | Inspiration, not a copy. The site keeps its own colours, fonts and mats | Approved |
| D45 | The motion rules in section 7 replace the old ban on parallax | The scroll effects need clear limits instead | Approved |
| D46 | B2B Billiards stays, and says plainly that it is an unfinished demo. It gets a "What I'd change" about the payment step, and no link to the live demo | Wayne let Claude decide. Stopping double bookings is the best engineering story on the site, and what hurt it was looking like finished work. | Approved |
| D47 | The words for Chassets, Ourverse, the bar exam planner and Albion in `src/data/stories.js` are drafts | Wayne asked for generic text now and will revise it | Approved as drafts |
| D48 | The projects are shown on a ring of six curved screens that turns as the visitor scrolls, like the one on valentin-chevalier.com. It replaces the wall | Wayne's choice. D44 applies here too: the look and behaviour are followed, with our own code, words, colours and fonts | Approved |
| D49 | The ring is made with CSS 3D and Framer Motion, without a new library | Wayne allowed a well-known library if one fits. No carousel library draws a curved ring. Three.js could, but it adds at least 135 kB to a 148 kB site, and the CSS version looks the same | Approved |
| D50 | Order of the home page: hero, About, Klayne as the featured project, the ring, Tools, Contact. "Work" in the header leads to Klayne | Wayne's choice | Approved. Since D73 the welcome with the About text comes first, then the logo strip |
| D51 | Klayne gets its own section with the three scenes from the old Selected work, and stays on the ring too, which is now called "All projects" | Wayne's biggest project. The section and the ring show different screens of it | Approved |
| D52 | A photo of Wayne, made into a card, starts beside an intro line and travels down to its place beside the About text. It crosses the page, turns over once and straightens | Wayne's idea and photo. It replaces the margin note effect planned in D42 | Replaced by D70 |
| D53 | Chassets comes before B2B Billiards everywhere | Wayne changed the order in `projects.js` and `pages.js` | Approved |
| D54 | The hero, Tools and Contact effects are CSS animations tied to the scroll, not JavaScript | Adds nothing to the first load and nothing for the processor. Browsers without this feature show the finished state, so nothing is lost | Approved |
| D55 | The hero shows Wayne's name as five keyboard keys, with no projects in it. It replaces the project sentence (D9, D25 to D27), which is commented out in `HomePage.jsx` and keeps its files | Wayne found the projects repetitive in every section, and left the idea to Claude. It leads into "away from the keyboard" | Replaced by D73 |
| D56 | A slow strip of single-colour logos sits under the hero, and can be held or dragged. This is the one exception to the rules against logo walls and content that moves by itself | Asked for by Wayne. It has a pause button, because anything that keeps moving must be possible to stop | Approved |
| D57 | On phones the tools section shows one project at a time, as a checklist of all 13 tools | Wayne found the long text list hard to read. The table stays on larger screens | Approved |
| D58 | The logo shapes come from simpleicons.org (CC0), copied into `public/logos.svg`. No package is added | One small file, and nothing added to the JavaScript | Approved |
| D59 | Vercel hosts the site, using the settings in `vercel.json`. `cleanUrls` lets `/work/klayne` open `work/klayne.html`. `netlify.toml` is deleted | Wayne deployed it there | Approved |
| D60 | A loading screen shows once per visit: the name typed on five small keys. It ends when the name is typed and the page and its fonts are ready, and after 6 seconds at the latest. An exception to the rule against loading screens | Asked for by Wayne | Approved |
| D61 | Faint skeleton lines of code lie behind the home page, and the ones near the mouse light up. Only the lines change colour, so there is no glow. The soft edge of the lit area is the one gradient | Wayne's idea | Approved |
| D62 | On phones the photo card flips all the way round once while it scrolls into view. On wide windows "{ still learning }" stands in the half the card leaves empty | Wayne found the phone version weak and the wide one empty, and left both to Claude | Replaced by D70 |
| D63 | Visitors can switch between six colours: lime, crimson, ember orange, signal yellow, antique gold and navy. Each has a dark and a light version. Lime is the start, and the other five are Wayne's. This widens the rule that the site itself is only charcoal, off-white and lime | Wayne's idea, values and button words. "Start over", the label on the last colour, is Claude's | Approved |
| D64 | The header shows "W." and the full name rises beside it on hover or keyboard focus | Wayne's idea. The link is always read out with the full name, and the footer shows it on phones | Approved |
| D65 | The featured project has no mat. Its screen sits on a plate like the keys in the hero, with the three names beside it. It opens with the home feed, under "Talk" | Wayne wanted the blue gone and the home feed shown, and left the look to Claude | Approved |
| D66 | Klayne shows its home feed on the ring, and the ring no longer leans towards the pointer | Wayne's choice | Approved |
| D67 | Links in the header land at once, also within the page. Gliding there was tried and taken out again | Wayne: passing the project ring on the way made it feel bad | Approved |
| D68 | `qrcode.react` draws a QR code for the site in the contact section. It loads separately and is always dark on light | Wayne's choice of library. Many phones cannot read a light code on a dark background | Approved |
| D69 | The photo card may pass over "{ still learning }" on wide windows while scrolling | Wayne set that timing and keeps it | Replaced by D70 |
| D70 | The photo card is the Lanyard from React Bits, drawn in 3D with `three`. It hangs beside the intro, falls, and drops in again beside the About text | Wayne chose the component and left the execution to Claude. D49 turned `three` down for the ring because of its size, so here it only loads after the first sign of a visitor | Approved. Since D73 it hangs in one place, beside the welcome. Since D74 it loads once the page has loaded |
| D71 | The component's code is in `src/vendor/`, with its licence and a list of what was changed. It may be used in this site, but not sold or shared on its own | Its licence is MIT with the Commons Clause | Approved |
| D72 | The hero keys look like real keycaps: sloped sides, a smaller top, and a hole in a keyboard plate that they sink into. The sides are flat tones mixed from the theme's own colours, with no gradients or shadows | Wayne wanted them realistic, also when pressed. Flat tones keep the design rules and follow every colour | Replaced by D73 before review |
| D73 | The hero and its name keys are gone, and so are the earlier hero's files. The home page opens with a welcome, "Hi, I'm Wayne. Welcome to my **portfolio.**", and the About text below it as one story that starts with "A self-taught developer." The lanyard hangs beside it | An employer Wayne knows found the hero unnecessary. A switch between a short and a full text was tried first, and Wayne preferred one story. It does not mention the break from Klayne, because it read as if he had stopped coding | Approved, including the look and words (2026-12-15) |
| D74 | The lanyard loads as soon as the page has loaded, without waiting for the visitor, and drops in as the loading screen fades. The band shows one "W.". The loading screen is quicker. The About text gets a calmer lead size, a line of its own for the internship, and an "Email me" link | Asked for by Wayne, who is applying for internships. Loading after the page keeps it out of the first load, but it may now count in Lighthouse's performance score | Approved |
| D75 | Links to a project's own site or code open in a new tab, with "opens in a new tab" for screen readers. Links within this site, the email and the contact links stay as they are | Wayne asked for it, so the portfolio stays open behind the project | Approved |
| D76 | Below tablet width the QR code is left out, and its code is not loaded. On phones the lanyard hangs between the internship line and the story, and the story starts a little higher so the space under the card is not empty. The planner's "All subjects" picture is back as its first picture, with `cover: 'countdown'` so the ring does not change | Asked for by Wayne. A phone has no use for a code to open the site on a phone, and the photo is seen before the long text | Approved |
| D77 | Wayne's resume is published as `public/Kleavon-Wayne-Austria-Resume.pdf`, linked as "My resume (PDF)" beside "Email me" in the welcome, opening in a new tab. It shows his phone number and city, which Wayne approved publishing on 2026-12-15 | Wayne asked for a direct link for recruiters, and chose to publish the file as it is, phone included | Proposed |
| D78 | The contact links are the platforms' marks instead of their names: GitHub, LinkedIn, YouTube, Facebook, Instagram and X. The shapes come from simpleicons.org (CC0) in `public/platforms.svg`, LinkedIn from version 8, the last that has it. Each name is read out to screen readers and shown as a tooltip with a mouse. No package is added | Asked for by Wayne, with his LinkedIn profile. Same approach as D58 | Proposed |

## 2. Open questions

| # | Question | Blocks |
|---|---|---|
| Q1 | Answered: `https://wayneaustria.vercel.app`, set as `siteUrl` in `src/data/pages.js` | Nothing |
| Q2 | Wayne's own words for Chassets, Ourverse, the bar exam planner and Albion, to replace the drafts (D47) | Nothing |

## 3. Project facts

Checked on 2026-12-13 against docs, dependencies, routes, data models and key screens. Not every file was read and no app was tested while logged in. Do not add a claim to the site that is not supported here or confirmed by Wayne.

**About Wayne, confirmed on 2026-12-15:** a Grade 12 student who studies online, looking for an internship. He can start anytime and work from anywhere. Most of his apps are for people he knows, and he changes them based on what they tell him.

| Project | Year | Made for | What it is | State |
|---|---|---|---|---|
| Klayne | 2025 to 2026 | A community | Social app for people who study | Live at `https://klayne.onrender.com` |
| B2B Billiards | 2026 | A business | Table booking for a 3-table billiards hall | Unfinished demo, says Wayne. Online at `https://b2bbilliards.netlify.app`, but not linked (D46) |
| Chassets | 2026 | Myself and one person | Budget app in Philippine pesos | Looks feature complete. Live at `https://chassets.netlify.app` |
| Ourverse | 2026 | One person | Private app shared by two people | Looks feature complete, shown as demo only |
| Bar exam planner | 2026 | One person | Study planner for the Philippine bar exam | Live, not linked (D2) |
| Albion market simulator | 2025 | Myself | Real game market prices with pretend trading | Live at `https://wayne-albion-market.netlify.app` |

### Verified features

- **Klayne:** posts with images, video, polls and scheduling. Direct, group and public chat with voice messages. Focus timer, live study sessions, streaks, levels, badges and leaderboards. Wardrobe of unlockable rings, fonts and nameplates. Todo lists, community board, daily Wordle, notifications, installable. Started June 2, 2025, paused about six months, then resumed.
  Confirmed by Wayne for the story: it began as a simple Twitter clone and grew over about six months of work, alone, ten hours a day. It once had 20 daily users (Wayne corrected this from 15 on 2026-12-15). Posts and comments had separate schemas, and were rebuilt after the break so that a comment is a post with its own page. He worked it out in another project first, and AI helped. It can be slow at times. He would change its look, which is still close to Twitter.
- **B2B Billiards:** live open or closed status and free tables. Booking without an account. GCash payment with screenshot upload and a countdown. Status page with a booking code. Owner panel for payments, today's schedule, walk-ins, refunds and settings. The database refuses a second booking for the same table and hour.
  Read in its source for the story: a booking is up to three hours, and an unpaid table is held for 15 minutes. The owner approves every payment by hand, and can add walk-ins, block a table, end a game early, and change prices, hours and closed days. Its progress log records the test: 20 identical bookings at once gave 1 booking and 19 refusals.
- **Chassets:** accounts, income, expenses and transfers. Budgets with alerts, repeating bills, loans, calendar, receipt photos, charts, PIN lock, up to ten profiles, ten colour themes, installable.
- **Ourverse:** memories, timeline, sealed letters, voice notes, shared playlist, calendar, and a bucket list where both people must agree. A photo booth two people can use from different places, with a photo strip editor. Installable.
- **Bar exam planner:** six law subjects as a syllabus that opens level by level and can be ticked off. Progress charts, search, notes, a countdown to the exam, and the number of topics a day needed to finish in time. Flashcards that can be reviewed for a whole section.
- **Albion market simulator:** search and filter by city, tier, quality and type. Buy and sell with pretend silver, starting with ten billion, and an inventory. It has no price history, so never call it a price tracker. Prices show how long ago they were posted. Nothing is saved, so reloading starts over.

### Public links

Provided or confirmed by Wayne for publishing. All responded on 2026-12-13.

| Label | Link |
|---|---|
| Email | `kleavonwayne6270@gmail.com` |
| GitHub | `https://github.com/Klayne27` |
| LinkedIn | `https://www.linkedin.com/in/wayne-austria-647691456/`, given by Wayne on 2026-12-15 |
| YouTube | `https://www.youtube.com/@wayne_austria` |
| Facebook | `https://www.facebook.com/kleavonwayne.dufourt` |
| Instagram | `https://www.instagram.com/weavon_klayne/` |
| X | `https://x.com/coVertKlayne` |
| Resume | `/Kleavon-Wayne-Austria-Resume.pdf` on this site. It includes his phone number and city, approved by Wayne for publishing on 2026-12-15 (D77) |

### Tools used where

From each project's package files.

| Tool | Klayne | Chassets | B2B | Ourverse | Bar planner | Albion |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| JavaScript | x | x | x | x | x | x |
| React | x | x | x | x | x | x |
| Tailwind CSS | x | x | x | x | x | x |
| TanStack Query | x | x | x | x | x | x |
| Node.js and Express | x | x | x | x | x | |
| MongoDB | x | x | x | x | x | |
| Cloudinary | x | x | x | x | | |
| Framer Motion | | x | x | x | x | |
| Zustand | x | x | | x | x | |
| Recharts | x | x | | | x | |
| Socket.IO | x | | | x | | |
| Firebase | x | | | | | |
| Redux Toolkit | | | | | | x |

Next.js, Supabase and PostgreSQL are tools Wayne says he uses. None of the six projects uses them, so they appear in the logo strip and not in the table.

## 4. Design direction

### Made for someone

Wayne mostly builds for specific people: study friends, a local hall, someone close to him, himself. The site is organized around that.

The site itself is charcoal, off-white and lime, until a visitor picks another colour (D63). **Other colour only enters through the projects.** Each screenshot sits on a flat mat in that project's own colour, like a print on coloured card. The mats change as visitors explore.

### Reference

Phase R follows the featured projects section of `https://www.dhk.co.za` and its project pages, such as `/projects/maison-grace`. Reviewed in a browser on 2026-12-13, on desktop and phone (D44).

| Part | What dhk does |
|---|---|
| Wall | Three columns with no gaps. One full-width tile, then two tiles and an empty cell, then an empty cell and two tiles |
| Hover on a tile | A bar with name and year slides up from the bottom in 200ms, and "view project" follows the cursor |
| Wall on a phone | One column, with name and year always visible |
| Project page | Full-height pictures side by side, with numbered captions. Scrolling down moves the row sideways. The last picture leads to the next project |
| Project page on a phone | The name in large type, then pictures stacked normally |
| Elsewhere | Smooth scrolling, text that travels down beside a picture, and a short fade between pages |

The project section follows `https://www.valentin-chevalier.com` instead (D48). Reviewed on 2026-12-14, on desktop and phone. Its ring is a Spline 3D scene: six curved screens, the far ones mirrored, turning as the page scrolls and tilting with the mouse. Below it the name lights up from left to right, with one line, "See more", Prev and Next. Phones get the same ring, and can swipe it.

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
| `--color-surface` | `#1C1D1A` | `#E6E8E0` | Theme switch body |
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

No text is placed on a mat. A tile's name sits on its own bar in the background colour. Dark mats get a `--color-frame` outline so they stay visible in the dark theme.

### Type

- **Schibsted Grotesk Variable:** headings, interface, body.
- **Newsreader Variable:** longer notes and project stories only.
- Until Schibsted Grotesk has loaded, Arial is shown scaled to the same measurements, so lines break in the same places and nothing jumps.

| Role | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Hero size | `clamp(2.5rem, 6vw, 5.5rem)` | 600 | 1.02 | -0.035em |
| Section heading | `clamp(1.875rem, 3.5vw, 3rem)` | 600 | 1.08 | -0.025em |
| Project title | `clamp(1.5rem, 2.5vw, 2.25rem)` | 600 | 1.15 | -0.02em |
| Lead (About) | `clamp(1.25rem, 1.9vw, 1.625rem)` | 500 | 1.35 | -0.012em |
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

Only the loading screen and the lanyard have an entrance. Scroll effects follow the rules in section 7.

## 6. Pages and sections

| Route | Page |
|---|---|
| `/` | Home |
| `/work/<slug>` | One page for each of the six projects. Unknown slugs show the not found page |
| `*` | Not found, with a link home |

Copy was approved in B1. The final words live in `src/data/`, so if this file differs, the data files win.

### Header and footer

"W." on the left, with a button beside it that changes the colours of the site. With a mouse or keyboard, "Wayne Austria" rises into view next to "W.", and stays open on the way to the button so the button does not move away. The button says "Try me", "Try again?", "Another one?", "How about this?", "OK, Last one" and "Start over", one for each colour. On phones it is left out of project pages, where there is no room. Work, About, Contact and the theme switch on the right. The header stays at the top and its bottom divider is the scroll progress bar. On project pages the header also shows the project name and a "Close" link, which returns to that project on the ring. On mobile "W.", the button and the switch stay visible and a menu button opens the three links at full width. The footer is one line: name, year, GitHub.

### Loading screen

Five small keys in the middle of the window, typed from W to E as they turn lime. Then the keys fade out and the site fades in, in about half a second. It shows on the first page of a visit, whichever page that is. On a fast connection that takes about one and a half seconds. If loading takes longer, the keys keep dipping. With reduced motion the keys stand still, and it ends as soon as the page is ready. The markup and script are in `index.html`, the styles in `loader.css`.

### Code background

Only on the home page. Rows of flat bars, like code seen from far away, that scroll with the page. With a mouse, the bars within about 230px of the pointer light up, dimmer over muted text so it stays readable. Phones see the faint bars only. Colours: `--raw-line` and `--raw-line-lit`.

### Welcome and About

The first section of the home page, with the id `about`. Words are in `about` in `site.js`.

- **Heading:** "Hi, I'm Wayne." on its own line in a quieter colour, then "I build web apps from **start to finish.**" in hero size. The last words are marked. From 1440px up the heading may reach a little past the text column, so it stays on three lines.
- **Lead:** "A Grade 12 student and self-taught developer. I work in React, Node.js and MongoDB." in the lead size, about 21em wide so it breaks after the first sentence.
- **Internship:** "I'm looking for an internship where I can learn from a team. I study online, so I can start anytime and work from anywhere." on its own line, with a small square in the accent used for text, like the one on the badge.
- **The story:** a line, then the two paragraphs below in the serif.
- **Under the text:** "950 hours of focus time logged in Klayne, my own app.", the links "See the work", "Email me" and "My resume (PDF)" (D77), and "{ still learning }" in heading size, which is left out on phones. Nothing here moves with the scroll.
- **Lanyard:** Wayne's photo as a badge on a lanyard, drawn in 3D. From tablet up it hangs in the middle of the right 41% of the section, from the header's line. It is drawn across the whole section, so it is not cut off when dragged over the text, but only the right 41% takes the pointer, so the text can still be selected. The card takes at most 60% of that width. On phones it hangs between the internship line and the story, across the full width, and the story starts 7rem higher so the space under the card is not empty. The story's text sits above the canvas there. It loads once the page has loaded, drops in as the loading screen fades if its place is in view, or later when it comes into view, and falls away when it leaves.
- **The badge:** photo, name and "Student and developer" on a light card, with "W." on the back. The band's picture is long, with one "W." near the card, so only one shows. The back, the band and the small square follow the colour a visitor has chosen. `badge.js` draws them.
- It can be dragged, and a press turns it over. A finger moving up or down on it still scrolls the page. It stops drawing once it hangs still.
- **Reduced motion, no WebGL, or code that does not load:** the photo as a still card in the same place.

> In June 2025 I started Klayne, a place to study with friends online. I built all of it alone, and kept adding what its users asked for. At one point 20 people used it every day. When Klayne outgrew its first design, I tried a new one in a separate project first, then rebuilt the app around it.
>
> Most of what I build is for people I know, so I hear what works and what doesn't, and I change it. I also make sure my work holds up: in a booking concept for a billiards hall, I sent 20 identical bookings at once, and the app accepted one and refused the rest. I like the part where someone actually uses what I made.

Written by Wayne, with wording suggested by Claude and chosen by him. The facts are in section 3.

### Logo strip

Right under the welcome. Fifteen small logos with their names, in muted text, moving left at 28px a second. Holding stops it, dragging moves it, and after letting go it glides back to its own speed. Up and down still scrolls the page on phones. The pause button at the right end is commented out, as Wayne chose. With reduced motion it is a plain list.

### All projects

Heading: "All projects". Six curved screens stand on a ring in the middle of the window. The section stays in place while the visitor scrolls, and the ring turns one project for every 70% of a window height.

- Order: Klayne, Chassets, B2B Billiards, Ourverse, bar exam planner, Albion.
- Each screen is the project's mat with its first picture, or its first three for phone apps. The far side shows the backs of the screens, mirrored.
- Under the ring: the name in hero size, the project's opening line, the year, "Shown with demo data" where it applies, and "See the project". B2B Billiards also keeps "Concept for a real hall in Caloocan" there.
- The name lights up from left to right as its screen arrives. Before that it is muted, never hidden.
- Pictures load after the rest of the page, so they never slow down the first one.

| Visitor | How it works |
|---|---|
| Mouse | Scroll, or press Previous and Next. Pressing a side screen brings it forward, and pressing the front one opens the project. The front screen grows slightly under the pointer, and the cursor tag says "View project" |
| Keyboard | Tab goes through the six links, and each one brings its project forward. Then Previous and Next |
| Touch | Scroll, swipe, tap, or use the buttons |
| Screen reader | A list of six projects, each with a name, a line and a link. The ring itself is skipped |
| Reduced motion, or a window under 34rem tall | A plain list: two columns from tablet up, one on phones |

`/#project-<slug>` leads to one project on the ring. "Close" on a project page uses it.

### Featured project

Klayne, with the heading "Featured project". Name in hero size, its summary, and "It's my biggest project. I worked on it alone, ten hours a day, for about six months." Links: Read the story, Visit Klayne.

Below it, one screen on a raised plate, in the colours of the site. It grows a little into its place while scrolling. Three names choose what it shows, by hover, focus or tap: Talk (home feed), Study together, Level up. On laptops they stand in a column beside the screen, and the two fit in the window together. Below that size they are under it.

### Tools

Heading: "What I used, and where". The table from section 3, with lime squares for the marks. Hovering a row highlights its projects. Hovering or focusing a project name highlights its tools (D29). Project names open that project's page. The squares fill in row by row, and from left to right, while scrolling. Their edges are always visible, so the table can be read before that. HTML and CSS are mentioned in one line above the table. On phones there are six project buttons instead, and a checklist of all 13 tools that shows what the chosen project uses.

### Contact

> Have something in mind? Write to me.

A QR code with the address of the site, and "Scan to open this site on a phone." beside it. It stands at the right on laptops and under the links on tablets. Phones do not show it (D76).

The email address in large type, always on one line, with a copy button that changes to "Copied" for two seconds and announces it to screen readers. If the browser refuses, it says "Couldn't copy". Below it, the platforms' marks in a row: GitHub, LinkedIn, YouTube, Facebook, Instagram, X (D78). Each is a 44px target, its name is read out, and a mouse shows it as a tooltip. There is no form. A lime line draws itself over a grey one under the email while scrolling, and thickens on hover.

### Project pages

The same four parts for every project:

1. **Opening panel.** The first item in the row: heading, summary, who it was for, year and links. The edge of the first screen shows beside it, as a hint. B2B Billiards keeps its concept label above the heading.
2. **Sideways gallery.** Every screen at full height on the project's mat, with its number and label under it. Phone screens make narrower slides. Scrolling down moves the row sideways.
3. **Story.** A normal page below the gallery, without repeating the pictures.
   - **Klayne:** why it exists, four areas (study, talk, level up, play), coming back after the break, the hardest part, what Wayne would change.
   - **B2B Billiards:** booking a table step by step, the owner's side, how two people are stopped from booking the same table, and what Wayne would change.
   - **Chassets, Ourverse, the bar exam planner and Albion:** what it is for, three parts, and a closing line. Drafts in `src/data/stories.js` (D47).
   - A strip of facts comes first on every page: made for, state, tools, and the demo note.
4. **Next project.** A full-width tile that leads to the next one, looping through all six in the order of the ring.

- The row moves sideways in windows at least 1024px wide and 640px tall, with motion allowed. The condition is written in three places that must match: `styles/gallery.css`, `styles/index.css` and `lib/gallery.js`.
- On phones, tablets and short windows, and with reduced motion, the screens are a normal vertical stack under the opening panel.
- The gallery's height is worked out in CSS, so nothing jumps while it loads and going back keeps the reader's place.
- The approved words of the Klayne and B2B stories stay as they are.
- Ourverse and the bar exam planner show demo screens and approved text only, with no links out (D2).

## 7. Interactions

| Feature | Behaviour | Touch | Reduced motion |
|---|---|---|---|
| Theme switch | Flat rocker switch that tips when pressed. The new theme wipes down the page in 420ms using View Transitions, with a short crossfade where that is unsupported | Same | Instant |
| Colour button | The next colour comes down the page the same way as a theme change, and the words on the button change. Dark or light stays as it was | Tap | Instant |
| Name in the header | Opens beside "W." in 240ms while the letters rise in 420ms | Not shown. The footer has it | Appears at once |
| Project previews (featured project) | Swap the mat and screen in 240ms with a small horizontal shift | Tap | 100ms fade |
| Scroll progress | 3px lime line filling the header divider. In light it rests on a dark rule | Same | No spring |
| Cursor tag | A 7px lime square trails below the native cursor and opens into a label: View project, Open, Press, Drag, Copy | Off | Off |
| Tooltips | Theme switch and the squares in the tools table | Not needed to understand anything | No movement |
| Project ring | Turns as the page scrolls. The front screen grows by 2.5% under the pointer | Same, and it can be swiped | A plain list |
| Project name | Lights up from left to right as its screen arrives | Same | Always lit |
| Lanyard | Drops in, swings and bounces when its place comes into view, and falls away when it leaves. Drag it, or press it to turn it over | Same, under the text. Drag sideways, scroll over it freely | A still photo card |
| Note in braces | The words slide in from the right, then the braces close around them | Left out on phones | Stands still |
| Loading screen | The name is typed once, then the keys fade and the site fades in over 850ms | Same | Still keys, no fade |
| Code background | Bars near the pointer light up and trail it a little | Faint bars only | Lights up without trailing |
| Featured screen | Grows into place while scrolling. Its three names choose the screen | Tap a name | Stays the same size |
| Logo strip | Moves slowly. Hold, drag or pause it | Drag sideways | A list that lies still |
| Tools squares | Fill in row by row while scrolling | Fill in when a project is chosen | Always full |
| Email line | Draws itself while scrolling, thickens on hover | Draws itself | Always complete |
| Sideways gallery | The row moves sideways as the visitor scrolls down | Vertical stack | Vertical stack |
| Smooth scrolling | The page glides after the mouse wheel. Links, keys, the scroll bar, back and forward end a glide at once | Off, phones do this themselves | Off |
| Links | A 2px line sweeps in from the left on hover or keyboard focus, and leaves to the right | None | Shows at once |
| Page change | 240ms crossfade, then focus moves to the page heading | Same | Instant |

**Motion rules (D45):**
- Text is never hidden while waiting for an animation. If scripts fail, everything can still be read.
- Only position, size and opacity move, and nothing around them shifts.
- With reduced motion there is no smooth scrolling, no drifting and no sideways gallery.
- Section links, back, forward, reload and keyboard focus must land in the right place with smooth scrolling on.
- Values that follow the scroll use motion values, not React state.
- One effect per section. If it does not help the work or guide the eye, leave it out.

**Cursor tag rules:** the native cursor always stays visible. The tag ignores pointer events, hides over plain text, and only runs on devices with hover and a precise pointer. Labels come from a `data-cursor` attribute, and the words are in `site.js`. Other links and buttons show the plain square. A thin edge in the background colour separates the tag from lime text. Its code loads only where it can run.

**Theme rules:** the first visit follows the system setting. A choice is saved in `localStorage` under `theme`. An inline script in `index.html` sets the theme before the first paint and still works if storage is blocked. The switch is a button with `role="switch"` and a clear label. The colour works the same way, under `palette` and in `data-palette`.

## 8. Architecture

| Area | Choice | Reason |
|---|---|---|
| App | React 19, Vite 8, JavaScript | Preferred stack |
| Styling | Tailwind CSS 4 with `@tailwindcss/vite` | Works directly with CSS variables |
| Routing | `react-router-dom` 7 | Preferred. Version 8 uses the `react-router` package, so a later upgrade is mostly an import change |
| Animation | `framer-motion` 15 with `LazyMotion` | Preferred, and loads only the features used |
| Scroll effects | `useScroll` and `useTransform` from `framer-motion`, and CSS `animation-timeline` in `styles/effects.css` | Already installed, so GSAP is not needed. See D54 |
| Project ring | CSS 3D transforms. Each screen is cut into 12 strips that bend around the ring | See D49 |
| Smooth scrolling | `lenis` 1.3, 6.4 kB compressed | The library dhk uses. Loaded separately (D43) |
| Tooltips | `react-tooltip` 6 | Preferred |
| QR code | `qrcode.react` 4, 6 kB compressed | Wayne's choice. Loaded separately (D68) |
| Lanyard | `three` 0.187, 152 kB compressed with the component | See D70. Loaded separately |
| Fonts | `@fontsource-variable/schibsted-grotesk`, `@fontsource-variable/newsreader` | Served from the site itself |
| Icons | A few local SVG components | Too few to need a library |
| Hosting | Vercel, set up in `vercel.json` | See D59 |

### State

| State | Where it lives |
|---|---|
| Theme and colour | `ThemeProvider` context, and the `data-theme` and `data-palette` attributes |
| Front project on the ring | The scroll position, so the scroll bar, buttons, links and Back always agree |
| Chosen project in Tools, mobile menu | Local component state |
| Cursor and scroll position | Motion values, so React does not re-render |

Add Zustand or Immer only if this table stops being enough, and ask first.

### Theme system

1. `tokens.css` holds raw values, for the lime colours and for sizes. Dark is on `:root`, light on `[data-theme="light"]`. `palettes.css` holds the other five colours, with the same names.
2. `index.css` maps them to Tailwind with `@theme inline`, giving utilities such as `bg-background` and `text-accent-text`. The Tailwind names must not refer to themselves, so raw values use a `--raw-` prefix and the names in section 5 are the public ones.
   `cramped` is for phones with very large text: the header shows only its controls there.
3. Components use only those utilities. No hex values and no `dark:` classes. Tailwind's own colours, text sizes, shadows and radii are removed, so classes such as `text-lg` or `bg-red-500` do nothing.
   Breakpoints are named `tablet`, `laptop` and `desktop`.
4. A mat is set with a `--project-mat` variable that comes from project data.

A new colour is a pair of blocks in `palettes.css` and a line in `data/palettes.js`.

### Folder structure

```text
index.html
vercel.json     clean addresses and caching for Vercel
build/
  pageFiles.js  one HTML file per page, 404, robots and sitemap
public/
  icon.svg, icon-96.png, apple-touch-icon.png
  logos.svg     shapes for the logo strip
  platforms.svg shapes for the contact links
  share/        link preview images, 1200 x 630
  projects/<slug>/
  about/        Wayne's photo in two sizes
src/
  main.jsx
  App.jsx
  styles/       index.css, tokens.css, palettes.css, base.css, transitions.css, gallery.css, carousel.css, meet.css, effects.css, loader.css
  data/         projects.js, tools.js, links.js, site.js (section copy), pages.js (titles, descriptions, live address), stories.js (drafts)
  context/      ThemeProvider.jsx, themeContext.js
  hooks/        useTheme.js, useMediaQuery.js, usePageMeta.js
  lib/          motion.js, gallery.js, carousel.js
  vendor/       Lanyard from React Bits, with its licence
  components/
    layout/     Layout, Header, HomeLink, ScrollProgress, CursorTag, SmoothScroll (these three loaded separately), Tooltips, Footer, PageError
    ui/         ThemeSwitch, PaletteButton, TextLink, Button, ProjectMat, Screenshot, Swap, CopyButton
  features/

    backdrop/   CodeLines (loaded separately)
    logos/      LogoStrip, MovingLogos (loaded separately), Logos
    tools/      ToolsTable, ToolsPicker (phones)
    contact/    Contact, SiteCode (loaded separately)
    about/      About, PhotoPrint, useLanyardDrop, PhotoLanyard and badge (these two loaded separately)
    featured/   FeaturedProject
    projects/   Projects, ProjectRing, RingScreens (loaded separately), ProjectText, ProjectList
    project/    ProjectGallery, ProjectIntro, ProjectFacts, NextProject
    story/      KlayneStory, B2BStory, ShortStory, and their parts: StorySection, StoryParts, StoryClosing, StoryNote
  pages/        HomePage, ProjectPage, NotFoundPage
```

### Changes in Phase R

The folder structure above and the tree below show the current site. They are updated as each task is built.

| | Files |
|---|---|
| Removed in R4 | `features/explorer/`, `features/selected-work/`, `useExplorerParams`, `explorerPath`, `getView`, the three highlights of each project, and their copy in `site.js` |

Addresses such as `/?project=chassets` stop working. Nothing is published yet, so no shared link breaks.

### Component tree

```text
App
  ThemeProvider
    Header (HomeLink, PaletteButton, ThemeSwitch, ScrollProgress)
    Pages, with the crossfade from the browser's View Transitions
      HomePage
        CodeLines
        About > PhotoLanyard > Lanyard, or PhotoPrint
        LogoStrip > MovingLogos > Logos
        FeaturedProject
        Projects > ProjectRing > RingScreens, ProjectText
        Projects > ProjectList > ProjectText (reduced motion and short windows)
        ToolsTable > ToolsPicker (phones)
        Contact > CopyButton, SiteCode
      ProjectPage (loaded separately) > ProjectGallery > ProjectIntro
        ProjectFacts, KlayneStory or B2BStory or ShortStory, NextProject
      NotFoundPage
    Footer
    CursorTag, SmoothScroll, Tooltips
```

`ProjectMat`, `Screenshot` and `Swap` (shows one screen at a time) are shared by the featured project, the project list and the project pages.

### Project data shape

```js
{
  slug: 'b2b-billiards',
  name: 'B2B Billiards',
  year: '2026',
  madeFor: ['business'],      // community, person, business, myself. One or more
  summary: '',
  tools: ['react', 'express'],
  state: '',
  mat: { background: '#0A0A0C', line: '#449BFF' },
  cover: 'booking',           // optional. The view shown on the ring, if it is not the first one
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

**Status: approved.** Every screen below is shown on its project's page. Desktop images are 16:10, from windows 1120 to 1440px wide so the text stays readable. Phone images are 390 x 844. All were captured at double resolution.

| Project | # | Screen | Size | Used in |
|---|---|---|---|---|
| Klayne | K1 | Focus timer, running, with a task | Desktop | Page |
| | K2 | Live sessions with five people studying | Desktop | Featured project, page |
| | K3 | Group chat with replies and reactions | Desktop | Page |
| | K4 | Study leaderboard | Desktop | Page |
| | K5 | Wardrobe | Desktop | Featured project, page |
| | K6 | Daily Wordle, solved | Desktop | Page |
| | K7 | Home feed with posts, a drawing and hashtags | Desktop | Featured project, ring, page |
| | K8 | Wayne's profile with a study calendar | Desktop | Page |
| B2B Billiards | B1 | Booking grid with some hours taken | Desktop | Ring, page |
| | B2 | Payment step with the countdown | Phone | Page |
| | B3 | The owner's day on one screen | Desktop | Page |
| | B4 | The owner approving a payment | Phone | Page |
| Chassets | C1 | Dashboard | Phone | Ring, page |
| | C2 | Budgets, one of them nearly used up | Phone | Ring, page |
| | C3 | Calendar | Phone | Ring, page |
| | C4 | Dashboard in another colour theme | Phone | Page |
| | C5 | Spending breakdown on the transactions screen (L10) | Phone | Page |
| Ourverse | O1 | Photo strip editor | Phone | Ring, page |
| | O2 | Sealed letter | Phone | Ring, page |
| | O3 | Bucket list | Phone | Ring, page |
| | O4 | Calendar of shared plans (L10) | Phone | Page |
| | O5 | Timeline of shared moments, with drawings (L10) | Phone | Page |
| Bar exam planner | P1 | Countdown and daily pace | Desktop | Ring, page |
| | P2 | One subject opened to single topics | Desktop | Page |
| | P3 | Flashcard | Desktop | Page |
| | P4 | All six subjects with their progress | Desktop | Page, first. Taken out by Wayne in 851cdfd and put back in L11 |
| Albion market simulator | A1 | Market list | Desktop | Ring, page |
| | A2 | Selling from the inventory | Desktop | Page |
| | A3 | Inventory after a few purchases | Desktop | Page |

The B2B home page is left out because its background photo shows a real person. The bar exam planner's home page is left out too (L10): its heading is the real person's name, with milestones from their life, and hiding them would mean changing the app. The Ourverse home page is left out because its header shows two real first names.

Changes from the approved list: Ourverse is a phone-shaped app even on wide screens, so it was captured as a phone. A2 shows selling, because the real buy window still contains "Lorem ipsum" placeholder text.

### How the captures are made

- Each app runs from a fresh copy of its public code in a temporary folder, with a temporary database and made-up keys. Wayne's project folders, `.env` files and live databases are never used. Albion is the exception: it has no accounts, so its live site is used.
- Invented people: Mika, Theo, June, Ari, Noel, Pia, Sol and Remy, with flat-colour avatars. Wayne appears by first name, without a photo.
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

### Phase R: Refactor

Asked for by Wayne before launch. Built after G2 and before G3. The order keeps the site working after every task.

- [x] **R1. Documents.** This file and CLAUDE.md. *Needs: the approved plan.* Accept: Wayne approves the updated blueprint.
- [x] **R2. Project page.** Opening panel, sideways gallery, story, close link and next project. Klayne, B2B Billiards, Chassets, Ourverse and the bar exam planner, each with all its screens, a title, a description and a share image. Wayne moved the last three here from R3. *Needs: R1.* Accept: both stories keep every approved word. Works by wheel, keyboard and touch.
- [x] **R3. Albion page.** With a story, a title, a description and a share image. *Needs: R2.* Accept: Wayne approves the new words. Privacy rules are met.
- [x] **R4. Project ring.** Was the project wall until D48. Selected work and the explorer are removed. *Needs: R3.* Accept: every project is reachable by mouse, keyboard and touch.
- [x] **R4b. Intro, photo card and featured project.** Asked for by Wayne before R5 (D50 to D52). *Needs: R4.* Accept: Wayne approves the new words, and the card covers no text on its way.
- [x] **R4c. Adjustments.** Klayne's home feed and profile added to its gallery, and a slower, smoother photo card. *Needs: R4b.* Accept: Wayne approves both pictures and the turn.
- [x] **R5. Smooth scrolling and section effects.** `lenis`, hero, Tools, Contact and links. About has its effect from R4b. *Needs: R4.* Accept: every motion rule in section 7 is met.
- [x] **R6. Recheck.** Accessibility, performance, link previews and the sitemap. *Needs: R5.* Accept: section 11 targets met again.

### Phase G: Launch

- [x] **G1. Accessibility and performance.** *Needs: A to F.* Accept: section 11 targets met.
- [x] **G2. SEO basics.** Titles, descriptions, favicon, share image, sitemap, robots. *Needs: F.* Accept: the share preview looks right.
- [x] **G3. Deploy.** *Needs: G1, G2, Phase R, and a separate approval.* Accept: every route works on the live site.
  Done on Vercel. Results are in the progress log. Previews inside Messenger and Facebook themselves were not tested.

### Phase L: After launch

- [x] **L1. New hero, logo strip and tools on phones.** Asked for by Wayne. *Needs: the live site.* Accept: Wayne approves the new words and the strip.
- [x] **L2. Loading screen, code background and photo card.** Asked for by Wayne. *Needs: L1.* Accept: Wayne approves the look of all three.
- [x] **L3. Name in the header, and colours to choose from.** Asked for by Wayne. *Needs: L2.* Accept: every colour works in dark and light, and is remembered.
- [x] **L4. Featured project and ring.** Asked for by Wayne. *Needs: L3.* Accept: Wayne approves the new look of the featured project.
- [x] **L5. Planner screen and QR code.** Asked for by Wayne. *Needs: L4.* Accept: Wayne approves the new picture, and the code can be read in every colour.
- [x] **L6. Lanyard.** Asked for by Wayne. *Needs: L5.* Accept: Wayne approves the look, and the first load stays under its limit.
- [x] **L7. Keycaps in the hero.** Asked for by Wayne. *Needs: L6.* Replaced by L8 before review.
- [x] **L8. Welcome instead of the hero.** Asked for by Wayne. *Needs: L7.* Accept: Wayne approves the look and the words. Approved by Wayne on 2026-12-15.
- [x] **L9. Lanyard on load, quicker loading screen, About layout.** Asked for by Wayne. *Needs: L8.* Accept: Wayne approves the look, and the first load stays under its limit. Approved by Wayne on 2026-12-15.
- [x] **L10. More project pictures, and links in a new tab.** Asked for by Wayne. *Needs: L9.* Accept: Wayne approves the new pictures. Approved by Wayne on 2026-12-15.
- [x] **L11. Planner home picture, no QR code on phones, lanyard on phones.** Asked for by Wayne. *Needs: L10.* Accept: Wayne approves the look on a phone. Approved by Wayne on 2026-12-15.
- [x] **L12. Resume link.** Asked for by Wayne. *Needs: L11.* Accept: Wayne approves the link and the published file.
- [x] **L13. Platform icons and LinkedIn.** Asked for by Wayne. *Needs: L12.* Accept: Wayne approves the icons.

### Phase H: Optional

- [ ] **H1. PWA.** Plan it, get approval, then add dependencies.

## 11. Quality targets

Checked with each interface task:
- `npm run lint` and `npm run build` pass.
- Checked at 360, 768, 1280 and 1600px, in both themes.
- Fully usable by keyboard, with visible focus.
- Checked with reduced motion turned on.
- Also checked in a short window, and by mouse wheel with smooth scrolling on.
- First-load JavaScript measured. If a task would go over the limit, stop and explain.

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
| 2026-12-13 | R1, documents | Wayne asked for a more interactive site before launch, modelled on the project wall and project pages of dhk.co.za. The site was reviewed on desktop and phone, and Wayne chose the direction (D39 to D45). Phase R added. CLAUDE.md's motion, hover and stack rules updated to match. No code changed |
| 2026-12-13 | R2, project page | One shared page for five projects. Scrolling moves a full-height row of screens sideways, then the story follows. All 20 of their screens are used. Klayne and B2B Billiards keep every approved word, checked by a script. B2B Billiards now says it is unfinished (D46). Found and fixed while testing: the row ended up to 5px short. Tested in Chrome: 459 new checks pass at 360, 768, 1280 and 1600px in both themes, by wheel, keyboard and touch, with reduced motion and in a short window, and axe finds nothing. All earlier checks still pass. The page is its own 9.9 kB file. First-load JavaScript is 144.7 kB compressed of 150 kB |
| 2026-12-14 | R3, Albion page | The sixth project page, with its three screens, a draft story checked against the app's source, a title, a description and a share image. "Next project" now loops through all six. Tested in Chrome: the page checks from R2 now cover all six pages, 545 in total, and all pass, as do all earlier checks. First-load JavaScript is 144.8 kB compressed of 150 kB |
| 2026-12-14 | R4, project ring | Wayne changed the plan from a wall to a turning ring like valentin-chevalier.com (D48). Built with CSS 3D and Framer Motion, no new dependency (D49). Selected work and the explorer are gone, and Close returns to the same project. Tested in Chrome at 360, 390, 768, 1024, 1280 and 1600px in both themes, by wheel, buttons, keyboard, mouse and real swipes, with reduced motion and in short windows: 663 of 665 new checks pass, axe finds nothing, and nothing shifts. The two that fail measure smoothness with the processor slowed four times: about 40 frames a second, where the check asked for 50. At normal speed it runs at full speed. Measure again in R6, and on a real phone. All earlier checks pass after removing the parts that tested the old sections. First-load JavaScript is 148.3 kB compressed of 150 kB, so R5 has under 2 kB unless something loads separately |
| 2026-12-14 | R4b, intro, photo card and featured project | New order for the home page (D50). Wayne's photo became a card that travels from the intro to the About text, and Klayne has its own section. The photo is saved in two sizes, 10 and 19 kB. Tested in Chrome at 320, 360, 390, 768, 1024, 1280, 1600 and 1920px in both themes: 435 new checks pass. They confirm the card covers no text on its way and stops exactly in its place, nothing shifts, and axe finds nothing. All earlier checks pass after updating them for the new order, except the two smoothness checks known from R4. The ring's screens now load separately. First-load JavaScript is 149.2 kB compressed of 150 kB, so R5 must load its effects separately or make room first |
| 2026-12-14 | R4c, adjustments | Two more Klayne screens, home feed and profile, so its gallery has eight. They were taken from a temporary copy of its public code with invented people, because the pictures in its repository show real users. The photo card now turns over almost its whole trip and glides after the scroll. With the same scrolling, its fastest moment is about seven times slower than before. Tested in Chrome: the 435 card and section checks, the 545 project page checks, and the image, hero, About and scroll progress checks all pass. First-load JavaScript is 149.4 kB compressed of 150 kB |
| 2026-12-14 | R5, smooth scrolling and section effects | `lenis` added, only with a mouse and motion allowed, loaded after the page. The hero picture drifts, the tools squares fill in, the email line draws itself and link lines sweep in. Found and fixed while testing: following a link in the middle of a glide let the old glide carry on, so the page ended up in the wrong place. Tested in Chrome: 176 new checks pass, including links, keys, back, reload and page changes during a glide, with `lenis` blocked, on phones and with reduced motion. All earlier checks pass after giving two of them time for the glide to finish, except the two smoothness checks known from R4. The new effects do not change those: 22 ms a frame with and without them. First-load JavaScript is 149.5 kB compressed of 150 kB, and `lenis` adds 6.4 kB later on computers |
| 2026-12-14 | R6, recheck | **Performance:** the home page had dropped to 90 on Lighthouse mobile. React now draws the first page in short steps, and phones load smaller pictures for the ring. Medians: home 95, Klayne 97, Chassets 97, B2B Billiards 97, Ourverse 97, bar exam planner 98, Albion 95. With the slowdown matched to this computer, home is 98. Accessibility, best practices and SEO are 100 on all seven pages, and layout shift is 0. **Accessibility:** 588 checks on all eight pages at 320 to 1600px in both themes, with the menu open, wider text spacing and double text size. axe finds nothing. Found and fixed: high contrast mode hid the ring's pictures and the line under the email, and double-size text pushed the header of project pages off the side on small phones. **Link previews and sitemap:** 88 checks pass, with seven addresses, each with its own title, description and picture. All outside links respond, except Facebook, which refuses automatic checks. All earlier checks pass, except the smoothness check with a slowed processor known from R4. First-load JavaScript is 149.5 kB compressed of 150 kB. Not tested: Safari, Firefox, real phones, a real screen reader and a live address |
| 2026-12-14 | L1, new hero, logo strip and tools on phones | The old hero is commented out, and its picture is no longer requested early. Tested in Chrome: 327 new checks pass at 320, 360, 768, 1280 and 1600px in both themes, with and without reduced motion. They cover every key and project button, dragging by mouse and touch, pausing, layout shift and axe. The test scripts of earlier tasks were not run again, and Lighthouse was not measured. First-load JavaScript is 149.8 kB compressed of 150 kB, so anything new must load separately. The strip's movement already does |
| 2026-12-14 | G3, deploy, part 2 | The site is on Vercel, where project pages opened directly gave a 404, and there was no sitemap or preview image. Added `vercel.json` and the live address. In the build, all seven pages have full canonical and share image addresses, every image exists, and the sitemap lists all seven. On a local server with clean addresses, all seven open directly and an unknown address gives a 404. Not deployed yet, so the live site still has the faults, and the headers are untested |
| 2026-12-14 | G3, deploy, part 3 | `netlify.toml` and the Netlify part of `build/pageFiles.js` are gone. The home page has a new share image with the name keys, and matching alt text. Lint and build pass, and the built home page points to the new image |
| 2026-12-14 | G3, deploy, part 4 | Checked on `https://wayneaustria.vercel.app`. All seven pages open directly, on reload and by clicking. Unknown addresses give a 404. The sitemap, preview images, cache and security headers are right. No broken pictures, no script errors, and axe finds nothing at 360 and 1280px in the light theme. All 11 links to other sites respond. Lighthouse mobile, median of five: home 99, Klayne 99, Chassets 99, B2B Billiards 99, Ourverse 100, bar exam planner 100, Albion 99. Accessibility, best practices and SEO are 100 on all seven, and layout shift is 0 |
| 2026-12-14 | L2, loading screen, code background and photo card | Tested in Chrome: 89 new checks and the 327 from L1 pass. They cover nine window sizes from 320 to 1920px, slow and failed loading, reduced motion and both themes. The card covers no text on its way, links to About land in the right place, the lit bars lie exactly on the faint ones, and axe finds nothing. Lighthouse mobile on this computer, which was running slowly: 89 for the home page, against 92 for the version before. The difference is the loading screen; the background and the card cost nothing. Measure again on the live site. First-load JavaScript is 149.5 kB compressed of 150 kB, because the photo card now loads separately |
| 2026-12-14 | L2, adjustments | Asked for by Wayne. The loading screen types slower and pauses on the full name: about two seconds in all, up from a little over one. On phones the photo card now starts with the photo and turns all the way round. The 89 L2 checks were run again: 88 pass, and the other one was the old 2.5 second limit for the loading screen, on the test browser's first page. Lighthouse still has to be measured on the live site |
| 2026-12-14 | L2, adjustments 2 | Asked for by Wayne. The loading screen now fades into the site. On wide windows the card's path, timing and space are back to what they were before L2, and the note in braces is the only addition, in heading size so it fits. On phones the card holds still for 25% of a window height instead of 80%, and flips as soon as it scrolls into view. 94 checks for L2 and 327 for L1 pass. With slow scrolling the card covers no text. With fast wheel scrolling it can pass over the note for a moment, because it glides after the scroll. Lighthouse still has to be measured on the live site |
| 2026-12-14 | L2, adjustments 3 | Asked for by Wayne: a shorter photo card section. On a 1280 x 720 window it went from 2.9 to 2.1 windows tall, and on a 390 x 780 phone from 2.4 to 1.6. The card follows the scroll more closely. Wayne's own size and height for the note in braces are kept. The 94 checks for L2 pass, and the 327 for L1 passed just before the last change to the height. With fast wheel scrolling the card can still pass over the note for about a third of a second. Lighthouse still has to be measured on the live site |
| 2026-12-14 | L2, live check | Lighthouse mobile on `https://wayneaustria.vercel.app`, median of five: home 99, the six project pages 100. Accessibility, best practices and SEO are 100 on all seven, and layout shift is 0. Three of the 35 runs were lower (84, 91 and 96), each on a different page. All seven pages open directly, and an unknown address gives a 404. Lighthouse counts the page as shown while the loading screen is still over it, so these scores do not include that wait |
| 2026-12-14 | L3, name in the header and colours | Wayne approved everything in L1 and L2. `tokens.css` held six full copies of the file, so the last one always won. It is now split into `tokens.css` and `palettes.css`, with all 264 values unchanged. Text contrast is high enough in all twelve versions. 172 new checks pass: every label and colour in both themes with axe, quick presses, reload, keyboard, reduced motion, and the header at five widths from 320px. The 327 checks for L1 pass. Of the 94 for L2, 4 fail: the card passes over the note in braces, because of the timing Wayne set himself. First-load JavaScript is 149.97 kB compressed of 150 kB, after loading the scroll line and the not found page separately. The next addition needs a bigger saving first |
| 2026-12-14 | L4, featured project and ring | 244 new checks pass at six widths from 320 to 1600px, in both themes, with and without reduced motion: the pictures, choosing by mouse and touch, nothing overlaps, the ring does not tilt, the front screen still grows, and axe. The 172 checks for L3 and the 327 for L1 pass. For L2, 89 pass and 5 fail, all for the card passing over the note in braces, which follows from the timing Wayne set. First-load JavaScript is 149.1 kB compressed of 150 kB |
| 2026-12-14 | L5, planner screen, gliding links and QR code | The picture comes from a fresh copy of the public code, with invented progress that adds up to the numbers on the other planner screens. Only that one answer was made up, so no database was needed. Its header, which has a name in it, is cropped out. 128 new checks pass: every header link and the name land in the right place on a phone and a laptop, back is still instant, reduced motion jumps, a wheel glide does not get in the way, and the QR code was read from screenshots in all six colours and both themes. Fixed on the way: the end of an earlier scroll could cancel the next glide. The 244 checks for L4, 172 for L3 and 327 for L1 pass. Of the 94 for L2, 5 fail because of D69, and one failed once: the light behind the page had not loaded yet when the test moved the mouse. It then passed 20 times out of 20. First-load JavaScript is 149.4 kB compressed of 150 kB |
| 2026-12-14 | L5, adjustments | Asked for by Wayne. Links within the page land at once again, and `lib/glide.js` is gone. The email address is slightly smaller on phones, so it stays on one line. 25 checks pass: the address on one line at 13 widths from 320 to 1600px, and every header link and the name landing at once in the right place at three widths. First-load JavaScript is 149.4 kB compressed of 150 kB |
| 2026-12-14 | L6, lanyard | Replaces the photo card and its scroll animation. On a 1280 x 720 window the two sections went from 2.1 to 1.9 windows tall. 77 new checks pass at seven sizes from 320 to 1920px: it hangs inside its space, drag, press, colours, quick scrolling back and forth, a finger scrolling over it, axe, no layout shift, and the still card with reduced motion, without WebGL and with blocked code. Changed in the component: dropping in and falling out, scrolling by touch, and stopping when still, which it never did. The 172 checks for L3, 244 for L4 and 327 for L1 pass. The old card checks no longer apply. Nothing of it loads before a visitor moves, scrolls or types. First-load JavaScript is 149.9 kB compressed of 150 kB. Lighthouse and a real phone still have to be checked |
| 2026-12-14 | L6, live check | Wayne approved L3, L5 and L6. Lighthouse mobile on the live site: accessibility, best practices and SEO are 100 on all seven pages, and layout shift is 0. The computer ran about five times slower than at the L2 check for part of the test, so performance looked lower there: home 88, Albion 88, the planner 93, and the other four 98 to 100. With the simulated slowdown adjusted, home is 99 and Albion 100, median of five. The lanyard does not load during the test, so its cost is not in these scores |
| 2026-12-14 | L7, keycaps in the hero | Only the keys' styles and markup changed. Tested in Chrome: 27 new checks pass, for the press, hover, hold, typing, reduced motion and all twelve colour versions with axe. They were also looked at from 320 to 1600px and in high contrast mode. Of the 326 L1 checks run, 324 pass. One measured a key while the tap still held it. The other is the logo strip not returning to its speed after a hold or throw, which comes from commit 851cdfd and not from this task. That commit also took out the pause button that D56 describes. First-load JavaScript is 149.9 kB compressed of 150 kB |
| 2026-12-15 | L8, welcome instead of the hero | The name keys, the keycaps from L7, the earlier hero's three files, `heroSizes.js`, `keys.css`, the `hero` field of each project and the hero's scroll effect are deleted. The welcome and the About text are one section at the top, with a short and a full version. The lanyard hangs in one place, so the fall between two places is gone. The note in braces no longer moves with the scroll, because at the top of the page it could start half out of view. New share image for the home page. Tested in Chrome: 384 new checks pass at seven widths from 320 to 1920px, both themes, with and without reduced motion. They cover the heading, the switch by mouse, touch and keyboard, the lanyard waiting for a visitor and staying clear of the text, the still card without WebGL or with blocked code, the header link to About, layout shift and axe. The 172 colour checks pass. Of the 244 featured project checks, 24 fail: commit 851cdfd took out the chosen ring picture of Klayne and the planner, so the ring shows their first screen. The L1 checks were not run, because they are built around the keys. First-load JavaScript is 149.1 kB compressed of 150 kB |
| 2026-12-15 | L8, adjustments | Asked for by Wayne. The logo strip goes back to its own speed after a hold or a throw again: the line was commented out together with the pause button, which stays out. The length switch is gone, and the About text is one story without the break. The badge is about a fifth smaller. The lanyard is drawn across the whole section, so dragging it over the text no longer cuts it off, and a new `grabClassName` and `fill` in the component keep the pointer and the card's size to the right 41%. Tested in Chrome: 328 checks for the welcome pass at seven widths in both themes, with and without reduced motion, and text under the lanyard can still be selected. The strip was measured with a mouse and a finger: about 28px a second again within three seconds of a hold or a throw. First-load JavaScript is 149.0 kB compressed of 150 kB |
| 2026-12-15 | L8, adjustments 2 | Asked for by Wayne: the two About paragraphs written for employers. The rebuild of Klayne's posts and comments is left out. They now name what he built alone in Klayne, its 15 daily users at one point, and the booking test with 20 identical bookings. All three are in section 3. Lint and build pass |
| 2026-12-15 | L9 | Asked for by Wayne. The lanyard loads after the page's load event and drops in as the loading screen fades, with no input needed. The band's picture is three times longer with one "W." near the card, so one shows instead of two. The loading screen types faster (110ms a letter instead of 180ms), pauses 120ms instead of 250ms and fades in about half a second, so it ends about 0.9 seconds sooner. The About text has a new lead size, the internship on its own line, the greeting on its own line in a quieter colour, a line above the story, and an "Email me" link from Wayne's new `contactAction`. Wayne's own words are kept. Tested in Chrome: 356 checks for the welcome pass at seven widths in both themes, with and without reduced motion, including the lanyard arriving without input, the email link, the still card fallbacks, layout shift and axe. Dragging works and the heading can still be selected. The heading is three lines from 768 to 1920px. Lighthouse was not run. First-load JavaScript is 149.2 kB compressed of 150 kB |
| 2026-12-15 | L9, wording | Asked for by Wayne. He confirmed 20 daily users, Grade 12 online, and that he can start anytime and work from anywhere; section 3 records all three. The Klayne paragraph says it outgrew its first design instead of naming comments and posts. The booking test is back in the second paragraph. The internship line adds when and where he can work. New share image for the home page with the new heading, and its alt text. Tested in Chrome: the 356 welcome checks pass again. First-load JavaScript is 149.3 kB compressed of 150 kB |
| 2026-12-15 | L8 and L9, approved | Wayne approved both. The second About paragraph is now about how he works: feedback from the people he builds for, and the booking test. Wayne chose this version and confirmed its claim. Lint and build pass |
| 2026-12-15 | L10 | Asked for by Wayne. Ourverse gets a calendar of plans and a timeline (O4, O5), and Chassets its spending breakdown (C5). They were captured as before: fresh copies of the public code, a temporary database, made-up keys, and the invented people Mika, June and Theo. The timeline's photos are four simple drawings made for the demo. The new pictures come after the others, so the ring does not change. The planner's home page was not captured, because it shows the real person's name, and the Ourverse home page shows two real first names; neither capture is kept. Links to a project's site or code now open in a new tab (D75), through a new `newTab` option on `TextLink`. Tested in Chrome: 30 checks pass on four project pages at 1280 and 390px, covering the new pictures, no broken pictures, every outside link opening in a new tab and a real click keeping the portfolio open. The galleries were looked at on desktop and phone. Lint and build pass. First-load JavaScript is 149.5 kB compressed of 150 kB |
| 2026-12-15 | L11 | Asked for by Wayne. The planner's "All subjects" screen (P4), the study home that shows every subject, is its first picture again from the existing files, with `cover: 'countdown'` brought back so the ring is unchanged. The QR code is not drawn below 48rem, so phones do not load it. On phones the lanyard's place is now inside the text column, between the internship line and the story; a shorter place was tried first, but the card shrinks with it, so the story is pulled up 7rem instead. Formatting: a default Prettier run changed the quotes in About and Contact; both were put back in the project's style, with only the real changes left. Tested in Chrome: 356 welcome checks pass at seven widths, both themes, with and without reduced motion. 42 new checks pass at 320 to 1280px: the photo or still card sits between the internship line and the story on phones, the lanyard is full width, no QR code on phones and one from tablet up, no sideways scrolling, and the planner page shows four pictures with All subjects first. The ring cover was checked in the data. First-load JavaScript is 149.6 kB compressed of 150 kB |
| 2026-12-15 | L10 and L11, approved | Wayne approved both, with D75 and D76 |
| 2026-12-15 | L12 | Asked for by Wayne. His own resume PDF is copied unchanged to `public/Kleavon-Wayne-Austria-Resume.pdf`, and "My resume (PDF)" sits after "Email me" in the welcome, using `newTab`. The file and link text live in `about` in `site.js`. Wayne approved publishing the phone number and city in it. Tested in Chrome at 390 and 1280px: the file is served as a PDF of the right size, the link is visible, says "opens in a new tab" to screen readers, and a click opens the PDF in a new tab while the home page stays. Lint and build pass. First-load JavaScript is 149.7 kB compressed of 150 kB |
| 2026-12-15 | L13 | Asked for by Wayne. LinkedIn is added to `links.js` after GitHub. The contact links show each platform's mark from `public/platforms.svg`, with the name as hidden text and as the page's one tooltip. The footer's GitHub link stays as text. Tested in Chrome at 360 and 1280px in both themes: 26 checks pass, covering all six links in order with the right addresses, 44px targets, every icon drawn, the sprite holding all six shapes, the LinkedIn tooltip on hover, axe on the contact section, and no errors or missing files. Lint and build pass. First-load JavaScript is 149.7 kB compressed of 150 kB |
