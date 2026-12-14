// Words for the page sections. Project words are in projects.js.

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
}

export const themeTips = { dark: 'Switch to light', light: 'Switch to dark' }

export const projectsSection = {
  title: 'Projects',
  link: 'See the project',
  previous: 'Previous',
  next: 'Next',
}

// Shown next to the name, so nobody takes these for finished work for a client.
export const conceptLabels = { 'b2b-billiards': 'Concept for a real hall in Caloocan' }

export const about = {
  title: 'About',
  paragraphs: [
    'I taught myself to code by building things I wanted to use. In June 2025 I started Klayne, a place to study with friends online. I worked on it every day, stopped for six months, then came back and saw how much I had learned.',
    'Since then I’ve kept making things for people around me. I like the part where someone actually uses it.',
  ],
  note: '590 hours of focus time logged in my own app.',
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
}

export const contact = {
  title: 'Have something in mind? Write to me.',
  copy: 'Copy email',
  copied: 'Copied',
  failed: 'Couldn’t copy',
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
