import StoryClosing from './StoryClosing.jsx'
import StoryParts from './StoryParts.jsx'
import StorySection from './StorySection.jsx'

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

export default function B2BStory() {
  return (
    <>
      <StoryParts id="booking" title="Booking a table" parts={steps} isNumbered />

      <StorySection id="owner" title="The owner’s side">
        <p className="measure-story">
          A screenshot is easy to fake, so nothing is approved by itself. The owner checks each payment in GCash,
          then says yes or no.
        </p>
        <p className="measure-story">
          The whole day fits on one screen, and it works on a phone. The owner can add walk-ins, block a table, or
          end a game early and free the hours that are left.
        </p>
        <p className="measure-story">
          Prices, opening hours and closed days can be changed there too.
        </p>
      </StorySection>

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

      <StoryClosing id="change" title="What I’d change">
        The payment. Sending a screenshot and waiting for someone to check it is too much for a site like this. The demo
        also isn’t finished, so this is where I’d start.
      </StoryClosing>
    </>
  )
}
