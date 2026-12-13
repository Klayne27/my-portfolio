import ProjectMat from '../../components/ui/ProjectMat.jsx'
import Screenshot from '../../components/ui/Screenshot.jsx'
import Swap from '../../components/ui/Swap.jsx'
import { getView } from '../../data/projects.js'

/*
 * One or more screens on the project's mat. With more than one, `activeIndex` says which is shown.
 * `crop` shows only a part at every size: a `shape` class, and a `focus` like the one in projects.js.
 */
export default function StoryScreen({ project, views, activeIndex = 0, sizes, crop, loading = 'lazy', className = '' }) {
  // Phones show a square crop, large enough to read.
  const shape = crop?.shape ?? 'aspect-square tablet:aspect-16/10'

  return (
    <ProjectMat mat={project.mat} className={`p-[5%] laptop:p-[3.5%] ${className}`}>
      <div className={`relative ${shape}`}>
        <Swap activeIndex={activeIndex}>
          {views.map((id) => (
            <Screenshot
              key={id}
              slug={project.slug}
              view={{ ...getView(project, id), ...(crop && { focus: crop.focus }) }}
              sizes={sizes}
              loading={loading}
              className={`object-cover ${shape}`}
            />
          ))}
        </Swap>
      </div>
    </ProjectMat>
  )
}
