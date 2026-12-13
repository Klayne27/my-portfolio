import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import { getView } from '../../data/projects.js'

/*
 * A wide screen and a phone on one mat, equally tall. Phones show them under each other.
 * `wide` is { id, crop, focus, sizes }. `columns` sets the widths that make the heights match.
 */
export default function ScreenPair({ project, wide, phone, columns, isPhoneFirst = false, className = '' }) {
  return (
    <ProjectMat
      mat={project.mat}
      className={`grid items-start gap-5 p-[5%] tablet:gap-6 laptop:p-[3.5%] ${columns} ${className}`}
    >
      <Screenshot
        slug={project.slug}
        view={{ ...getView(project, wide.id), focus: wide.focus }}
        sizes={wide.sizes}
        loading="lazy"
        className={`object-cover ${wide.crop}`}
      />
      <div className={`mx-auto w-2/3 tablet:w-full ${isPhoneFirst ? 'tablet:order-first' : ''}`}>
        <Screenshot
          slug={project.slug}
          view={getView(project, phone)}
          sizes="(width >= 64rem) 310px, (width >= 48rem) 25vw, 60vw"
          loading="lazy"
        />
      </div>
    </ProjectMat>
  )
}
