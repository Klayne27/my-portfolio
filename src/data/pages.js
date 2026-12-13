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
  klayne: {
    path: '/work/klayne',
    title: `Klayne | ${siteName}`,
    description:
      'It started as a Twitter clone and became a place to study together. Why I built it, the hardest part, and what I’d change.',
    image: { src: '/share/klayne.jpg', alt: 'Klayne, with a list of five people studying at the same time.' },
  },
  b2b: {
    path: '/work/b2b-billiards',
    title: `B2B Billiards | ${siteName}`,
    description:
      'A concept for a real hall in Caloocan. Book a table from your phone, and see how two people are stopped from booking the same one.',
    image: { src: '/share/b2b-billiards.jpg', alt: 'B2B Billiards, with a grid of free and taken hours for each table.' },
  },
  notFound: { title: `Page not found | ${siteName}` },
  failed: { title: `This page didn’t load | ${siteName}` },
}
