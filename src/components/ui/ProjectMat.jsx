/* The flat coloured card behind a project's screenshots. Text never goes on it. */
export default function ProjectMat({ mat, className = '', children }) {
  return (
    <div
      style={{ '--project-mat': mat.background, '--project-line': mat.line ?? 'var(--raw-frame)' }}
      className={`relative overflow-hidden rounded-frame border border-(--project-line) bg-(--project-mat) transition-[background-color] duration-change ${className}`}
    >
      {children}
    </div>
  )
}
