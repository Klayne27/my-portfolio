import TextLink from '../components/ui/TextLink.jsx'
import { pages } from '../data/pages.js'
import { getProject } from '../data/projects.js'
import { demoNote, selectedWork } from '../data/site.js'
import NextStory from '../features/story/NextStory.jsx'
import ScreenPair from '../features/story/ScreenPair.jsx'
import StorySection from '../features/story/StorySection.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'

const project = getProject('b2b-billiards')

const steps = [
  { title: 'Pick a time', text: 'Choose a day, a table, and up to three hours. Hours that are gone are marked as taken.' },
  { title: 'Say who you are', text: 'Just a name and a mobile number. There’s no account to make.' },
  {
    title: 'Pay with GCash',
    text: 'The table is held for 15 minutes while you pay. If the time runs out, someone else can have it.',
  },
  {
    title: 'Send the receipt',
    text: 'Upload a screenshot. You get a booking code, and a page that shows when the owner has said yes.',
  },
]

const sameTable = [
  { who: 'The first person', text: 'Gets the table, and 15 minutes to pay.' },
  { who: 'The second person', text: 'Is told it was just taken, and picks another time.' },
]

export default function B2BPage() {
  usePageMeta(pages.b2b)

  return (
    <article>
      <header className="page-container grid gap-x-6 gap-y-6 pt-12 pb-12 tablet:pt-18 tablet:pb-18 laptop:grid-cols-12 laptop:items-end">
        <div className="laptop:col-span-8">
          <p className="mb-4 inline-block border-l-2 border-accent-text pl-3 font-semibold">{selectedWork.b2b.label}</p>
          <h1 tabIndex={-1} className="text-hero outline-none">
            {project.name}
          </h1>
          <p className="mt-4 max-w-[24em] text-title">Book a table from your phone, and find it free when you get there.</p>
        </div>
        <div className="laptop:col-span-4">
          <p className="measure text-text-secondary">{project.summary}</p>
          <p className="mt-1 flex flex-wrap items-center gap-x-6">
            <TextLink href={project.links.live} data-cursor="open" className="py-2.5 font-semibold">
              Visit the site
            </TextLink>
            <TextLink href={project.links.code} data-cursor="open" className="py-2.5 font-semibold">
              See the code
            </TextLink>
            <span className="text-text-muted">{project.year}</span>
          </p>
        </div>
      </header>

      <section aria-labelledby="booking" className="page-container">
        <div className="border-t border-border pt-12 pb-section tablet:pt-18">
          <h2 id="booking" className="text-heading">
            Booking a table
          </h2>
          <ScreenPair
            project={project}
            wide={{
              id: 'booking',
              crop: 'aspect-5/4',
              sizes: '(width >= 90rem) 1080px, (width >= 64rem) 82vw, (width >= 48rem) 80vw, 110vw',
            }}
            phone="payment"
            columns="tablet:grid-cols-[2.705fr_1fr]"
            className="mt-8"
          />
          <p className="mt-3 text-small text-text-muted">{demoNote}</p>

          <ol className="mt-10 grid gap-x-6 gap-y-8 tablet:grid-cols-2 laptop:grid-cols-4">
            {steps.map(({ title, text }, index) => (
              <li key={title} className="border-t-2 border-border-strong pt-4">
                <p aria-hidden="true" className="text-title text-text-muted">
                  {index + 1}
                </p>
                <h3 className="text-title">{title}</h3>
                <p className="mt-2 measure text-text-secondary">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="owner" className="page-container">
        <div className="grid gap-x-6 gap-y-8 border-t border-border py-section laptop:grid-cols-12">
          <div className="laptop:col-span-4">
            <h2 id="owner" className="text-heading">
              The owner’s side
            </h2>
            <div className="mt-5 space-y-4 text-text-secondary">
              <p className="measure">
                A screenshot is easy to fake, so nothing is approved by itself. The owner checks each payment in GCash,
                then says yes or no.
              </p>
              <p className="measure">
                The whole day fits on one screen, and it works on a phone. The owner can add walk-ins, block a table, or
                end a game early and free the hours that are left.
              </p>
              <p className="measure">Prices, opening hours and closed days can be changed there too.</p>
            </div>
          </div>
          <ScreenPair
            project={project}
            wide={{
              id: 'owner-day',
              crop: 'aspect-square',
              focus: '41%',
              sizes: '(width >= 90rem) 830px, (width >= 64rem) 62vw, (width >= 48rem) 98vw, 140vw',
            }}
            phone="approval"
            columns="tablet:grid-cols-[1fr_2.164fr]"
            isPhoneFirst
            className="laptop:col-span-8 laptop:self-start"
          />
        </div>
      </section>

      <StorySection
        id="same-table"
        title="Two people, one table"
        note={
          <dl className="grid gap-x-6 gap-y-5 tablet:grid-cols-2 laptop:grid-cols-1">
            {sameTable.map(({ who, text }) => (
              <div key={who} className="border-t-2 border-border-strong pt-3 first:border-accent-text">
                <dt className="font-semibold">{who}</dt>
                <dd className="mt-1 max-w-[18em] text-text-secondary">{text}</dd>
              </div>
            ))}
          </dl>
        }
      >
        <p className="measure-story">
          Two people can look at the same free hour and press the button at the same moment. If the site first checked
          that the table was free and then saved the booking, both checks could pass, and both people would turn up.
        </p>
        <p className="measure-story">
          So it doesn’t check first. It tries to save the booking right away, and the database only accepts one for each
          table and hour. Whoever gets there first has it.
        </p>
        <p className="measure-story">
          Walk-ins follow the same rule, so the owner can’t double-book a table by accident either. I tested it by
          sending 20 bookings for the same table at the same time. One got in, and 19 were told it was taken.
        </p>
      </StorySection>

      <NextStory project={getProject('klayne')} label="A social app for people who study" />
    </article>
  )
}
