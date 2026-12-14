// Words for the page sections. Project words are in projects.js.

// The five keys that spell his name. Each line starts with its own letter.
export const nameKeys = {
  greeting: 'Hi, I’m',
  name: 'Wayne',
  hint: 'Press a letter.',
  keysLabel: 'The letters of my name',
  keys: [
    { letter: 'W', line: 'What I like most is when someone actually uses the thing I made.' },
    { letter: 'A', line: 'A simple Twitter clone turned into the biggest app I’ve made.' },
    { letter: 'Y', line: 'You can write to me if you have something in mind.' },
    { letter: 'N', line: 'Not always in a straight line. I stopped for months once, then came back.' },
    { letter: 'E', line: 'Each app was made for someone. Sometimes that someone is me.' },
  ],
  intro: 'Self-taught developer. I mostly make web apps for people I know.',
  action: 'See the work',
}

// The earlier hero, switched off in HomePage.jsx.
export const hero = {
  greeting: 'I’m Wayne.',
  // Joined with each project: "I built [what] for [who]."
  built: 'I built',
  join: 'for',
  // Tells screen readers what pressing the sentence does.
  next: 'Shows the next project',
  intro: 'Self-taught developer. I mostly make web apps for people I know.',
  action: 'See the work',
}

// Shown next to screenshots of projects that have demoData.
export const demoNote = 'Shown with demo data'

// Shown beside the mouse cursor. Each element picks one with data-cursor.
export const cursorLabels = {
  next: 'Next',
  view: 'View project',
  open: 'Open',
  copy: 'Copy',
  press: 'Press',
  drag: 'Drag',
}

export const themeTips = { dark: 'Switch to light', light: 'Switch to dark' }

export const projectsSection = {
  title: 'All projects',
  link: 'See the project',
  previous: 'Previous',
  next: 'Next',
}

// Shown next to the name, so nobody takes these for finished work for a client.
export const conceptLabels = { 'b2b-billiards': 'Concept for a real hall in Caloocan' }

// The project with its own section on the home page. Each scene's `view` is a screen from projects.js.
export const featured = {
  slug: 'klayne',
  title: 'Featured project',
  text: 'It’s my biggest project. I worked on it alone, ten hours a day, for about six months.',
  scenes: [
    { id: 'talk', view: 'home-feed', title: 'Talk', text: 'Posts, group chats, and a room for everyone.' },
    { id: 'study', view: 'live-sessions', title: 'Study together', text: 'Start a timer and see who else is at it.' },
    { id: 'level-up', view: 'wardrobe', title: 'Level up', text: 'Hours turn into levels, badges and new looks.' },
  ],
  storyLink: 'Read the story',
  liveLink: 'Visit Klayne',
}

export const about = {
  // The large line above the section. The second part is marked in lime.
  intro: 'This is me, away from',
  introMark: 'the keyboard.',
  // Stands in curly braces beside the photo card, on wide windows.
  braces: 'still learning',
  photoName: 'Wayne Austria',
  photoRole: 'Self-taught developer',
  photoAlt: 'A black and white photo of Wayne at a table, looking off to the right.',
  title: 'About',
  paragraphs: [
    'I taught myself to code by building things I wanted to use. In June 2025 I started Klayne, a place to study with friends online. I worked on it every day, stopped for five months, then came back and saw how much I had learned.',
    'Since then I’ve kept making things for people around me. I like the part where someone actually uses it.',
  ],
  note: '950 hours of focus time logged in my own app.',
}

export const toolsSection = {
  title: 'What I used, and where',
  intro: 'All of it sits on plain HTML and CSS.',
  // Read by screen readers in place of the squares.
  toolLabel: 'Tool',
  usedLabel: 'Used',
  unusedLabel: 'Not used',
  // "React in Klayne"
  join: 'in',
  // Phones choose a project first, then see its tools.
  pick: 'Pick a project to see what it uses.',
  listLabel: 'Tools in',
}

export const logoStrip = {
  label: 'Tools I work with',
  pause: 'Pause the moving logos',
  play: 'Move the logos again',
}

export const contact = {
  title: 'Have something in mind? Write to me.',
  copy: 'Copy email',
  copied: 'Copied',
  failed: 'Couldn’t copy',
  code: 'Scan to open this site on a phone.',
  codeTitle: 'QR code for this site',
}

export const pageError = {
  title: 'This page didn’t load.',
  reload: 'Try again',
}

export const projectPage = {
  close: 'Close',
  // Where Close leads, for screen readers.
  closeLabel: 'Close, back to my work',
  liveLink: 'Visit the site',
  codeLink: 'See the code',
  madeForLabel: 'Made for',
  stateLabel: 'State',
  toolsLabel: 'Tools',
  galleryLabel: 'Screens',
  next: 'Next project',
  // Shown under the name, on the home page and in the opening panel.
  leads: {
    klayne: 'It started as a Twitter clone. It became a place to study together.',
    'b2b-billiards': 'Book a table from your phone, and find it free when you get there.',
    chassets: 'A budget app for two people, with a PIN each.',
    ourverse: 'A private place for two people.',
    'bar-exam-planner': 'A huge syllabus, turned into a checklist.',
    'albion-market': 'Real game prices, pretend money.',
  },
}
