import { useState } from 'react'
import TextLink from '../components/ui/TextLink.jsx'
import { getProject } from '../data/projects.js'
import { demoNote, selectedWork } from '../data/site.js'
import StoryScreen from '../features/story/StoryScreen.jsx'
import StorySection from '../features/story/StorySection.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'

const project = getProject('klayne')
const next = getProject('b2b-billiards')

const levelScreens = [
  { view: 'wardrobe', label: 'The wardrobe' },
  { view: 'leaderboard', label: 'The leaderboard' },
]

const postChange = [
  { when: 'Before', text: 'Posts and comments were two separate things.' },
  { when: 'After', text: 'A comment is a post too, with its own page.' },
]

export default function KlaynePage() {
  usePageMeta({ title: project.name })
  const [levelIndex, setLevelIndex] = useState(0)

  return (
    <article>
      <header className="page-container grid gap-x-6 gap-y-6 pt-12 pb-section tablet:pt-18 laptop:grid-cols-12 laptop:items-end">
        <div className="laptop:col-span-8">
          <h1 tabIndex={-1} className="text-hero outline-none">
            {project.name}
          </h1>
          <p className="mt-4 max-w-[24em] text-title">
            It started as a Twitter clone. It became a place to study together.
          </p>
        </div>
        <div className="laptop:col-span-4">
          <p className="measure text-text-secondary">{project.summary}</p>
          <p className="mt-1 flex flex-wrap items-center gap-x-6">
            <TextLink href={project.links.live} data-cursor="open" className="py-2.5 font-semibold">
              Visit Klayne
            </TextLink>
            <span className="text-text-muted">{project.year}</span>
          </p>
        </div>
        <div className="mt-2 laptop:col-span-12 laptop:mt-6">
          <StoryScreen
            project={project}
            views={['focus-timer']}
            loading="eager"
            sizes="(width >= 90rem) 1230px, (width >= 48rem) 88vw, 130vw"
          />
          <p className="mt-3 text-small text-text-muted">{demoNote}</p>
        </div>
      </header>

      <StorySection
        id="why"
        title="Why I built it"
        note={
          <p className="max-w-[16em] border-t-2 border-accent-text pt-3 text-text-secondary">
            At one point, 15 people were using it every day.
          </p>
        }
      >
        <p className="measure-story">
          At first Klayne was just a simple Twitter clone. But I kept getting ideas while I worked on it, and I kept
          adding them. That went on for six months.
        </p>
        <p className="measure-story">
          In the end I wanted it to be a good place to learn, with a community where students can hang out.
        </p>
      </StorySection>

      <section aria-labelledby="inside" className="page-container">
        <div className="border-t border-border py-section">
          <h2 id="inside" className="text-heading">
            What you can do there
          </h2>

          <div className="mt-10 space-y-section tablet:mt-14">
            <div className="grid gap-x-6 gap-y-5 laptop:grid-cols-12 laptop:items-end">
              <StoryScreen
                project={project}
                views={['live-sessions']}
                sizes="(width >= 90rem) 810px, (width >= 64rem) 58vw, (width >= 48rem) 88vw, 130vw"
                className="laptop:col-span-8"
              />
              <div className="laptop:col-span-4">
                <h3 className="text-title">Study</h3>
                <p className="mt-2 measure text-text-secondary">
                  Pick a task, start a timer, and see who else is studying right now. Klayne keeps your to-do lists, your
                  hours and your streak.
                </p>
              </div>
            </div>

            <div className="grid gap-x-6 gap-y-5 laptop:grid-cols-12">
              <div className="tablet:grid tablet:grid-cols-[1fr_2fr] tablet:gap-x-6 laptop:col-span-9 laptop:col-start-4">
                <h3 className="text-title">Talk</h3>
                <p className="mt-2 measure text-text-secondary tablet:mt-1">
                  Post photos, videos and polls, now or on a schedule. Chat with one person, with a group, or in a room
                  that’s open to everyone. Voice messages work too.
                </p>
              </div>
              <StoryScreen
                project={project}
                views={['group-chat']}
                sizes="(width >= 90rem) 915px, (width >= 64rem) 65vw, (width >= 48rem) 88vw, 130vw"
                className="laptop:col-span-9 laptop:col-start-4"
              />
            </div>

            <div className="grid gap-x-6 gap-y-5 laptop:grid-cols-12">
              <div className="laptop:col-span-4">
                <h3 className="text-title">Level up</h3>
                <p className="mt-2 measure text-text-secondary">
                  Study time earns levels. Levels unlock rings, fonts and nameplates for your profile, and the
                  leaderboard shows who has put in the most hours.
                </p>
              </div>
              <StoryScreen
                project={project}
                views={levelScreens.map(({ view }) => view)}
                activeIndex={levelIndex}
                sizes="(width >= 90rem) 810px, (width >= 64rem) 58vw, (width >= 48rem) 88vw, 130vw"
                className="laptop:col-span-8 laptop:col-start-5 laptop:row-span-2 laptop:row-start-1"
              />
              <div className="grid grid-cols-2 gap-x-6 laptop:col-span-4 laptop:grid-cols-1 laptop:self-end">
                {levelScreens.map(({ view, label }, index) => {
                  const isActive = index === levelIndex
                  const show = () => setLevelIndex(index)

                  return (
                    <button
                      key={view}
                      type="button"
                      aria-pressed={isActive}
                      onClick={show}
                      onFocus={show}
                      // Touch also sends this event, and scrolling past should not change the screen.
                      onPointerEnter={(event) => event.pointerType === 'mouse' && show()}
                      className={`border-t-2 py-3 text-left font-semibold transition-colors ${
                        isActive ? 'border-accent-text' : 'border-border text-text-secondary'
                      }`}
                    >
                      {label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid gap-x-6 gap-y-5 tablet:grid-cols-2 tablet:items-center laptop:grid-cols-12">
              <StoryScreen
                project={project}
                views={['wordle']}
                // Exactly the middle column, without half of the panel beside it.
                crop={{ shape: 'aspect-4/5', focus: '41%' }}
                sizes="(width >= 90rem) 830px, (width >= 64rem) 60vw, (width >= 48rem) 88vw, 180vw"
                className="laptop:col-span-4 laptop:col-start-4"
              />
              <div className="laptop:col-span-4">
                <h3 className="text-title">Play</h3>
                <p className="mt-2 measure text-text-secondary">There’s a Wordle every day, for when you need a break.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StorySection id="back" title="Coming back after six months">
        <p className="measure-story">
          I stopped for about six months. When I came back, I noticed how much bad code I had written. Some of it was
          slop. And Klayne can still be slow at times.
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

      <section aria-labelledby="change" className="page-container">
        <div className="grid gap-x-6 gap-y-4 border-t border-border py-section laptop:grid-cols-12">
          <h2 id="change" className="text-heading laptop:col-span-4">
            What I’d change
          </h2>
          <p className="max-w-[26em] text-title laptop:col-span-8">
            The look. Klayne still looks like Twitter, and that does it a disservice. It’s a very different app now, and
            it needs its own character.
          </p>
        </div>
      </section>

      <nav aria-label="More work" className="page-container">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-6 border-t border-border py-12 tablet:py-18">
          <div>
            <p className="text-text-muted">{selectedWork.b2b.label}</p>
            <TextLink to={next.links.story} variant="large" data-cursor="open" className="mt-2 inline-block text-heading">
              {next.name}
            </TextLink>
          </div>
          <TextLink to="/#work" className="py-2.5">
            Back to my work
          </TextLink>
        </div>
      </nav>
    </article>
  )
}
