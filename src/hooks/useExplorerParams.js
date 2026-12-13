import { useSearchParams } from 'react-router-dom'
import { audiences, projects } from '../data/projects.js'

const EVERYONE = 'everyone'

const matches = (project, audience) => audience === EVERYONE || project.madeFor.includes(audience)

/*
 * The explorer's state lives in the address: /?project=chassets&for=myself
 * Unknown values fall back to the defaults. Each change adds one step for the back button.
 */
export function useExplorerParams() {
  const [params, setParams] = useSearchParams()

  const requested = params.get('for')
  const audience = audiences.some(({ id }) => id === requested) ? requested : EVERYONE
  const visible = projects.filter((project) => matches(project, audience))
  const selected = visible.find(({ slug }) => slug === params.get('project')) ?? visible[0]

  const update = (project, nextAudience) => {
    if (project === selected && nextAudience === audience) return

    const next = new URLSearchParams(params)
    next.set('project', project.slug)
    if (nextAudience === EVERYONE) next.delete('for')
    else next.set('for', nextAudience)
    setParams(next, { preventScrollReset: true })
  }

  return {
    audience,
    visible,
    selected,
    select: (project) => update(project, audience),
    chooseAudience: (next) =>
      update(
        matches(selected, next) ? selected : projects.find((project) => matches(project, next)),
        next,
      ),
  }
}
