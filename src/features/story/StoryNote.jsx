/* A remark in the margin of a story. */
export default function StoryNote({ children }) {
  return <p className="max-w-[16em] border-t-2 border-accent-text pt-3 text-text-secondary">{children}</p>
}
