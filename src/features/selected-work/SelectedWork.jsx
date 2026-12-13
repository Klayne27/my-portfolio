import { getProject } from '../../data/projects.js'
import { selectedWork } from '../../data/site.js'
import B2BFeature from './B2BFeature.jsx'
import ChassetsFeature from './ChassetsFeature.jsx'
import KlayneFeature from './KlayneFeature.jsx'

export default function SelectedWork() {
  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title" className="outline-none">
      <div className="page-container">
        <div className="border-t border-border py-section">
          <h2 id="work-title" className="text-heading">
            {selectedWork.title}
          </h2>
          <div className="mt-10 space-y-section tablet:mt-14">
            <KlayneFeature project={getProject('klayne')} copy={selectedWork.klayne} />
            <B2BFeature project={getProject('b2b-billiards')} copy={selectedWork.b2b} />
            <ChassetsFeature project={getProject('chassets')} copy={selectedWork.chassets} />
          </div>
        </div>
      </div>
    </section>
  )
}
