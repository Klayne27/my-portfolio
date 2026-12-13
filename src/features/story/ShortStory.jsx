import StoryClosing from './StoryClosing.jsx'
import StoryParts from './StoryParts.jsx'
import StorySection from './StorySection.jsx'

/* For projects whose words are in data/stories.js. */
export default function ShortStory({ story: { opening, partsTitle, parts, closing } }) {
  return (
    <>
      <StorySection id="about-project" title={opening.title}>
        {opening.paragraphs.map((paragraph) => (
          <p key={paragraph} className="measure-story">
            {paragraph}
          </p>
        ))}
      </StorySection>
      <StoryParts id="parts" title={partsTitle} parts={parts} />
      {closing && (
        <StoryClosing id="closing" title={closing.title}>
          {closing.text}
        </StoryClosing>
      )}
    </>
  )
}
