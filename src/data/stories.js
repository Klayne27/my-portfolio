// DRAFTS for Wayne to revise. Every claim is supported by BLUEPRINT.md section 3.
// Keep Ourverse and the bar exam planner anonymous: never say who they were made for.
//
// Each story has an opening, three parts, and an optional closing line.
// Klayne and B2B Billiards have longer stories of their own in features/story/.

export const stories = {
  chassets: {
    opening: {
      title: 'What it’s for',
      paragraphs: [
        'Chassets keeps track of money for two people, me and someone I know. Each of us has our own profile, locked with a PIN.',
        'It works in Philippine pesos, and it can be installed on a phone like any other app.',
      ],
    },
    partsTitle: 'What it does',
    parts: [
      {
        title: 'Everything in one place',
        text: 'Cash, debit and credit sit side by side. You can attach a photo of the receipt to what you spend.',
      },
      {
        title: 'A warning in time',
        text: 'Set a budget and it will notify you when you’ve reached 80% of it through push notifications. It also reminds you before a bill is due.',
      },
      {
        title: 'Where it all went',
        text: 'A calendar shows what came in and went out each day, and charts show the rest. Loans and repeating bills are there too.',
      },
    ],
    closing: { title: 'A small extra', text: 'It comes in ten colours. Pink is the one you see most here.' },
  },

  ourverse: {
    opening: {
      title: 'What it’s for',
      paragraphs: [
        'Ourverse is a private app for two people. It’s one place for their memories, letters and plans.',
        'Because it’s private, I can’t show the real thing. The people, letters and plans on this page are made up.',
      ],
    },
    partsTitle: 'What’s inside',
    parts: [
      {
        title: 'A photo booth',
        text: 'Take photos together from two different places, then turn them into a photo strip.',
      },
      { title: 'Sealed letters', text: 'Letters arrive closed with a wax seal. You can only send one a day.' },
      {
        title: 'A bucket list',
        text: 'Either person can suggest an idea. It only joins the list once both of them like it.',
      },
    ],
    closing: {
      title: 'And the small things',
      text: 'There’s also a timeline, voice notes, a shared playlist and a calendar.',
    },
  },

  'bar-exam-planner': {
    opening: {
      title: 'What it’s for',
      paragraphs: [
        'The Philippine bar exam covers six subjects, and each one breaks down into a long list of topics. This app turns all of it into one checklist.',
        'I made it for someone preparing to take the exam.',
      ],
    },
    partsTitle: 'How it helps',
    parts: [
      {
        title: 'See what’s left',
        text: 'Each subject opens level by level, down to single topics. Tick one off and the progress charts follow.',
      },
      {
        title: 'Know the pace',
        text: 'It counts down to the exam, and works out how many topics a day it takes to finish in time.',
      },
      {
        title: 'Review it later',
        text: 'Make flashcards for a topic, then review a whole section at once. Notes and search are there too.',
      },
    ],
  },

  'albion-market': {
    opening: {
      title: 'What it’s for',
      paragraphs: [
        'Albion Online is a game I used to play, and its players buy and sell almost everything to each other. This site shows real prices from a specifc city’s marketplace.',
        'This site allows players to see and compare the prices of any item across different cities in Albion Online, making it easier to find the best deals, maximize profits, and make smarter trading decisions.',
      ],
    },
    partsTitle: 'How it works',
    parts: [
      {
        title: 'Look around',
        text: 'Search thousands of items, and narrow them down by city, tier, quality and type. You can see how long ago each price was posted.',
      },
      { title: 'Buy something', text: 'You start with ten billion pretend silver. What you buy lands in an inventory like the one in the game.' },
      { title: 'Sell it again', text: 'Anything in the inventory can be sold again, and it shows about how much everything is worth.' },
    ],
    closing: {
      title: 'Good to know',
      text: 'Nothing is saved. Reload the page and you start over with a full wallet.',
    },
  },
}
