// Words for the page sections. Project words are in projects.js.

// Shown next to screenshots of projects that have demoData.
export const demoNote = 'Shown with demo data'

// Shown beside the mouse cursor. Each element picks one with data-cursor.
export const cursorLabels = {
  next: 'Next',
  view: 'View project',
  open: 'Open',
  copy: 'Copy',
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

// The welcome at the top of the home page, with the About text.
export const about = {
  // On its own line, in a quieter colour.
  greeting: 'Hi, I’m Wayne.',
  // The rest of the heading. Its last words are marked in lime.
  welcome: 'I build web apps from',
  welcomeMark: 'start to finish.',
  // In a larger size, before the rest.
  lead: 'A Grade 12 student and self-taught developer. I work in React, Node.js and MongoDB.',
  // On its own line after the lead, with a lime square like the one on the badge.
  status: 'I’m looking for an internship where I can learn from a team. I study online, so I can start anytime and work from anywhere.',
  paragraphs: [
    'In June 2025 I started Klayne, a place to study with friends online. I built all of it alone, and kept adding what its users asked for. At one point 20 people used it every day. When Klayne outgrew its first design, I tried a new one in a separate project first, then rebuilt the app around it.',
    'Most of what I build is for people I know, so I hear what works and what doesn’t, and I change it. I also make sure my work holds up: in a booking concept for a billiards hall, I sent 20 identical bookings at once, and the app accepted one and refused the rest. I like the part where someone actually uses what I made.',
  ],
  braces: 'still learning',
  note: '950 hours of focus time logged in Klayne, my own app.',
  action: 'See the work',
  contactAction: 'Email me',
  // Wayne's resume, in public/. He approved publishing the phone number in it (D77).
  resumeAction: 'My resume (PDF)',
  resumeFile: '/Kleavon-Wayne-Austria-Resume.pdf',
  photoName: 'Wayne Austria',
  photoRole: 'Student and developer',
  photoAlt: 'A black and white photo of Wayne at a table, looking off to the right.',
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

// Read out after links that open a project's site in a new tab.
export const newTabHint = 'opens in a new tab'
