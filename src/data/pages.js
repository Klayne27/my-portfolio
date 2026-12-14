// What search engines, browser tabs and link previews say about each page.
// build/pageFiles.js writes this into the HTML when the site is built.

// PLACEHOLDER: the live address, such as 'https://example.com'. Link previews and the sitemap need it.
// Can stay null when Netlify builds the site, because Netlify tells the build its address.
export const siteUrl = null

const siteName = 'Wayne Austria'

export const pages = {
  home: {
    path: '/',
    title: 'Wayne Austria, self-taught developer',
    description:
      'I mostly make web apps for people I know. See what I’ve made, and who each one is for.',
    image: { src: '/share/home.jpg', alt: 'I’m Wayne. I built a study app for friends who study online.' },
  },
  notFound: { title: `Page not found | ${siteName}` },
  failed: { title: `This page didn’t load | ${siteName}` },
}

// One for each project that has a page, in the order "Next project" follows.
export const projectPages = {
  klayne: {
    path: '/work/klayne',
    title: `Klayne | ${siteName}`,
    description:
      'It started as a Twitter clone and became a place to study together. Why I built it, the hardest part, and what I’d change.',
    image: { src: '/share/klayne.jpg', alt: 'Klayne, with a list of five people studying at the same time.' },
  },
  chassets: {
    path: '/work/chassets',
    title: `Chassets | ${siteName}`,
    description: 'A budget app in Philippine pesos, made for two people. Accounts, budgets, bills and loans in one place.',
    image: { src: '/share/chassets.jpg', alt: 'Chassets, with a dashboard and a list of monthly budgets.' },
  },
    'b2b-billiards': {
    path: '/work/b2b-billiards',
    title: `B2B Billiards | ${siteName}`,
    description:
      'An unfinished demo for a real hall in Caloocan. Book a table from your phone, and see how two people are stopped from booking the same one.',
    image: { src: '/share/b2b-billiards.jpg', alt: 'B2B Billiards, with a grid of free and taken hours for each table.' },
  },
  ourverse: {
    path: '/work/ourverse',
    title: `Ourverse | ${siteName}`,
    description: 'A private app for two people, with a shared photo booth, sealed letters and a bucket list.',
    image: { src: '/share/ourverse.jpg', alt: 'Ourverse, with a photo strip and a letter closed with a wax seal.' },
  },
  'bar-exam-planner': {
    path: '/work/bar-exam-planner',
    title: `Bar exam planner | ${siteName}`,
    description: 'The Philippine bar exam syllabus as a checklist, with a countdown, a daily pace and flashcards.',
    image: { src: '/share/bar-exam-planner.jpg', alt: 'Bar exam planner, with a countdown to the exam.' },
  },
  'albion-market': {
    path: '/work/albion-market',
    title: `Albion market simulator | ${siteName}`,
    description:
      'Real market prices from the game Albion Online, with pretend silver to trade with. Search, buy, and sell again without risking anything.',
    image: { src: '/share/albion-market.jpg', alt: 'Albion market simulator, with a list of items and their prices.' },
  },
}
