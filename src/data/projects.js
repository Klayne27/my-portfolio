// Every claim here must be supported by BLUEPRINT.md section 3.
// Ourverse and the bar exam planner stay anonymous: no names, photos, or links to the real thing.

// Filters for the project explorer, in display order. A project can match more than one.
export const audiences = [
  { id: 'everyone', label: 'Everyone' },
  { id: 'community', label: 'A community' },
  { id: 'person', label: 'One person' },
  { id: 'business', label: 'A business' },
  { id: 'myself', label: 'Myself' },
]

/*
 * hero     fills the sentence "I built [what] for [who]." Only projects that have it appear there.
 * mat      flat colour behind screenshots. This file is the only place in JavaScript for hex values.
 * views    screenshots in public/projects/<slug>/<id>-<width>.avif and .webp.
 *          Desktop ones are 800 and 1600px wide (16:10). `device: 'phone'` ones are 390 and 780px (390:844).
 *          `focus` is where to centre a square crop, from 0% (left) to 100% (right). Without it, show it whole.
 * demoData true when screenshots show invented people and numbers. Pages must say so.
 * links    live site, source code, and the story page on this site.
 */
export const projects = [
  {
    slug: 'klayne',
    name: 'Klayne',
    year: '2025 to 2026',
    madeFor: ['community'],
    hero: { what: 'a study app', who: 'friends who study online' },
    summary: 'A social app for people who study. Post, chat, and keep each other company while you work.',
    highlights: [
      'A focus timer that shows who else is studying right now.',
      'Posts, group chats, voice messages and a public room.',
      'Study time earns levels, and levels unlock new looks for your profile.',
    ],
    tools: [
      'javascript',
      'react',
      'tailwind',
      'tanstack-query',
      'node-express',
      'mongodb',
      'cloudinary',
      'zustand',
      'recharts',
      'socket-io',
      'firebase',
    ],
    state: 'Live',
    mat: { background: '#1d9bf0' },
    demoData: true,
    views: [
      {
        id: 'focus-timer',
        label: 'Focus timer',
        alt: 'A focus timer with 31 minutes left, and the task “Read chapter 4 and take notes” below it.',
        focus: '50%',
      },
      {
        id: 'live-sessions',
        label: 'Studying now',
        alt: 'A list of five people studying at the same time, each with their own timer and a decorated nameplate.',
        focus: '50%',
      },
      {
        id: 'group-chat',
        label: 'Group chat',
        alt: 'A group chat where five friends plan a study session, with replies and reactions.',
        focus: '100%',
      },
      {
        id: 'wardrobe',
        label: 'Wardrobe',
        alt: 'A wardrobe of colourful nameplates that unlock at higher levels, next to a preview of the profile.',
        focus: '100%',
      },
      {
        id: 'leaderboard',
        label: 'Leaderboard',
        alt: 'An all-time leaderboard of six people ranked by hours studied.',
        focus: '50%',
      },
      {
        id: 'wordle',
        label: 'Daily Wordle',
        alt: 'The daily Wordle, solved on the third guess with the word “story”.',
        focus: '50%',
      },
    ],
    links: {
      live: 'https://klayne.onrender.com',
      // PLACEHOLDER: use 'https://github.com/Klayne27/klayne' once Wayne has replaced the README images.
      code: null,
      story: '/work/klayne',
    },
  },
  {
    slug: 'b2b-billiards',
    name: 'B2B Billiards',
    year: '2026',
    madeFor: ['business'],
    hero: { what: 'a booking concept', who: 'a real billiards hall' },
    summary: 'A booking demo for a three-table hall in Caloocan. It isn’t finished, and the hall didn’t hire me or use it.',
    highlights: [
      'Pick a table and a time, pay by GCash, and send the receipt. No account needed.',
      'The owner approves payments and runs the day from a phone.',
      'Two people can never book the same table for the same hour.',
    ],
    tools: [
      'javascript',
      'react',
      'tailwind',
      'tanstack-query',
      'node-express',
      'mongodb',
      'cloudinary',
      'framer-motion',
    ],
    state: 'Unfinished demo',
    mat: { background: '#0a0a0c', line: '#449bff' },
    demoData: true,
    views: [
      {
        id: 'booking',
        label: 'Booking a table',
        alt: 'A booking page with a row of dates and a grid of hours for three tables. Some hours are marked as taken.',
      },
      {
        id: 'owner-day',
        label: 'The owner’s day',
        alt: 'The owner’s schedule for one day, with bookings drawn as blocks on three tables.',
        focus: '41%',
      },
      {
        id: 'payment',
        label: 'Paying',
        alt: 'A payment step on a phone, with a countdown and the amount to send by GCash.',
        device: 'phone',
      },
      {
        id: 'approval',
        label: 'Approving a payment',
        alt: 'The owner’s payment screen on a phone, showing a demo receipt to check.',
        device: 'phone',
      },
    ],
    links: {
      // Online at https://b2bbilliards.netlify.app, but not linked, because it is unfinished.
      live: null,
      code: 'https://github.com/Klayne27/b2bbilliards',
      story: '/work/b2b-billiards',
    },
  },
  {
    slug: 'chassets',
    name: 'Chassets',
    year: '2026',
    madeFor: ['person', 'myself'],
    hero: { what: 'a budget app', who: 'me and someone I know' },
    summary: 'A budget app in Philippine pesos, made for two people. Each has their own profile and PIN.',
    highlights: [
      'Cash, debit and credit in one place, with receipts attached.',
      'It warns you at 80% of a budget, and before a bill is due.',
      'Loans, repeating bills and a calendar of where the money went.',
    ],
    tools: [
      'javascript',
      'react',
      'tailwind',
      'tanstack-query',
      'node-express',
      'mongodb',
      'cloudinary',
      'framer-motion',
      'zustand',
      'recharts',
    ],
    state: 'Live, shown here with demo data',
    mat: { background: '#f8d2e0' },
    demoData: true,
    views: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        alt: 'A pink dashboard with the total balance, accounts, and this month’s income and spending.',
        device: 'phone',
      },
      {
        id: 'budgets',
        label: 'Budgets',
        alt: 'Monthly budgets with progress bars. Food is at 87 percent and has turned yellow.',
        device: 'phone',
      },
      {
        id: 'calendar',
        label: 'Calendar',
        alt: 'A month calendar showing how much came in or went out each day.',
        device: 'phone',
      },
      {
        id: 'mint-theme',
        label: 'Another colour',
        alt: 'The same dashboard in the mint green theme.',
        device: 'phone',
      },
    ],
    links: {
      live: 'https://chassets.netlify.app',
      code: 'https://github.com/Klayne27/chassets',
      story: '/work/chassets',
    },
  },
  {
    slug: 'ourverse',
    name: 'Ourverse',
    year: '2026',
    madeFor: ['person'],
    hero: null,
    summary: 'A private app for two people to keep their memories, letters and plans.',
    highlights: [
      'A photo booth you can share from two different places.',
      'Letters arrive sealed, and you can only send one a day.',
      'An idea joins the bucket list once you both like it.',
    ],
    tools: [
      'javascript',
      'react',
      'tailwind',
      'tanstack-query',
      'node-express',
      'mongodb',
      'cloudinary',
      'framer-motion',
      'zustand',
      'socket-io',
    ],
    state: 'Private, shown here with demo content',
    mat: { background: '#d8c7ef' },
    demoData: true,
    views: [
      {
        id: 'photo-strip',
        label: 'Photo booth',
        alt: 'A photo strip with three drawings of two friends posing, and a choice of templates and filters.',
        device: 'phone',
      },
      {
        id: 'letters',
        label: 'Letters',
        alt: 'A list of letters shown as envelopes. The newest one is closed with a wax seal.',
        device: 'phone',
      },
      {
        id: 'bucket-list',
        label: 'Bucket list',
        alt: 'A bucket list of three ideas that both people have liked.',
        device: 'phone',
      },
    ],
    links: { live: null, code: null, story: '/work/ourverse' },
  },
  {
    slug: 'bar-exam-planner',
    name: 'Bar exam planner',
    year: '2026',
    madeFor: ['person'],
    hero: null,
    summary: 'The Philippine bar exam syllabus as a checklist, made for someone preparing to take it.',
    highlights: [
      'Six subjects that open level by level, down to single topics.',
      'It counts down to the exam and works out how many topics a day it takes to finish.',
      'Make flashcards for a topic, then review a whole section at once.',
    ],
    tools: [
      'javascript',
      'react',
      'tailwind',
      'tanstack-query',
      'node-express',
      'mongodb',
      'framer-motion',
      'zustand',
      'recharts',
    ],
    state: 'Private, shown here with demo content',
    mat: { background: '#0a1628', line: '#c9a84c' },
    demoData: true,
    views: [
      {
        id: 'countdown',
        label: 'Countdown and pace',
        alt: 'A countdown of 265 days to the exam, above a calculator that shows the finish date at ten topics a day.',
      },
      {
        id: 'syllabus',
        label: 'Syllabus',
        alt: 'The Criminal Law syllabus opened to single topics, with finished ones crossed out and a progress chart.',
        focus: '19%',
      },
      {
        id: 'flashcard',
        label: 'Flashcards',
        alt: 'A flashcard asking who is bound by Philippine penal laws, next to a list of topics.',
        focus: '100%',
      },
    ],
    links: { live: null, code: null, story: '/work/bar-exam-planner' },
  },
  {
    slug: 'albion-market',
    name: 'Albion market simulator',
    year: '2025',
    madeFor: ['myself'],
    hero: { what: 'a market simulator', who: 'a game I play' },
    summary: 'Real market prices from Albion Online, and a pretend wallet to trade with.',
    highlights: [
      'Search thousands of items by city, tier, quality and type.',
      'Buy and sell without risking anything. You start with ten billion pretend silver.',
      'Everything you buy lands in an inventory, ready to sell again.',
    ],
    tools: ['javascript', 'react', 'tailwind', 'tanstack-query', 'redux-toolkit'],
    state: 'Live',
    mat: { background: '#212a55' },
    demoData: false,
    views: [
      {
        id: 'market',
        label: 'Market',
        alt: 'A game market listing horses and other items with their prices, styled like an old wooden shop.',
        focus: '8%',
      },
      {
        id: 'selling',
        label: 'Selling',
        alt: 'A list of owned items, each with a sell button.',
        focus: '8%',
      },
      {
        id: 'inventory',
        label: 'Inventory',
        alt: 'Potions for sale, next to an inventory holding eight items bought earlier.',
        focus: '100%',
      },
    ],
    links: {
      live: 'https://wayne-albion-market.netlify.app',
      code: 'https://github.com/Klayne27/albion-marketplace-sim-tracker',
      story: '/work/albion-market',
    },
  },
]

export const getProject = (slug) => projects.find((project) => project.slug === slug)

export const getView = (project, id) => project.views.find((view) => view.id === id)

export const explorerPath = (slug) => `/?project=${slug}#explorer`
