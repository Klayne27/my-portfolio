import StoryClosing from './StoryClosing.jsx'
import StoryNote from './StoryNote.jsx'
import StoryParts from './StoryParts.jsx'
import StorySection from './StorySection.jsx'

const parts = [
  {
    title: 'Study',
    text: 'Pick a task, start a timer, and see who else is studying right now. Klayne keeps your to-do lists, your hours and your streak.',
  },
  {
    title: 'Talk',
    text: 'Post photos, videos and polls, now or on a schedule. Chat with one person, with a group, or in a room that’s open to everyone. Voice messages work too.',
  },
  {
    title: 'Level up',
    text: 'Study time earns levels. Levels unlock rings, fonts and nameplates for your profile, and the leaderboard shows who has put in the most hours.',
  },
  { title: 'Play', text: 'There’s a Wordle every day, for when you need a break.' },
]

const postChange = [
  { when: 'Before', text: 'Posts and comments were two separate things.' },
  { when: 'After', text: 'A comment is a post too, with its own page.' },
]

export default function KlayneStory() {
  return (
    <>
      <StorySection
        id="why"
        title="Why I built it"
        note={<StoryNote>At one point, 15 people were using it every day.</StoryNote>}
      >
        <p className="measure-story">
At first, Klayne was just a simple Twitter clone. But as I worked on it, I kept coming up with new ideas and getting suggestions from my users, which I continued to add. This went on for six months.
        </p>
        <p className="measure-story">
          In the end I wanted it to be a good place to learn, with a community where students can hang out.
        </p>
      </StorySection>

      <StoryParts id="inside" title="What you can do there" parts={parts} />

      <StorySection id="back" title="Coming back after five months">
        <p className="measure-story">
          I stopped working on Klayne for about five months. When I came back, I noticed how much bad code I had written. Some of it was
          slop. And it can still be slow at times.
        </p>
        <p className="measure-story">
          But more than that, I couldn’t believe I had done all of it alone, coding ten hours a day. I can’t help but
          feel proud of that.
        </p>
      </StorySection>

      <StorySection
        id="hard"
        title="The hardest part"
        note={
          <dl className="grid gap-x-6 gap-y-5 tablet:grid-cols-2 laptop:grid-cols-1">
            {postChange.map(({ when, text }) => (
              <div key={when} className="border-t-2 border-border-strong pt-3 last:border-accent-text">
                <dt className="font-semibold">{when}</dt>
                <dd className="mt-1 max-w-[18em] text-text-secondary">{text}</dd>
              </div>
            ))}
          </dl>
        }
      >
        <p className="measure-story">
          In the first version, posts and comments were stored separately. Later I wanted them to work like they do on
          Twitter, where a comment is basically a post and has its own page.
        </p>
        <p className="measure-story">
          That changed everything you can do with a post. When you like one, the like shows right away, before the
          server has answered. Liking and all the other actions had to be rebuilt to work the new way. I did this after
          the break, on top of my old code, and that’s the main reason it was so difficult.
        </p>
        <p className="measure-story">
          So I started from scratch. I made another project that worked the way I wanted, went over what I had learned,
          and brought it into Klayne. AI helped a lot as well.
        </p>
      </StorySection>

      <StoryClosing id="change" title="What I’d change">
        The look. Klayne still looks like Twitter, and that does it a disservice. It’s a very different app now, and
        it needs its own character.
      </StoryClosing>
    </>
  )
}
