import { useExplorerParams } from '../../hooks/useExplorerParams.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import ExplorerAccordion from './ExplorerAccordion.jsx'
import ExplorerTabs from './ExplorerTabs.jsx'

export default function Explorer() {
  const params = useExplorerParams()
  // The same as the `tablet` breakpoint.
  const isWide = useMediaQuery('(width >= 48rem)')

  return isWide ? <ExplorerTabs {...params} /> : <ExplorerAccordion {...params} />
}
