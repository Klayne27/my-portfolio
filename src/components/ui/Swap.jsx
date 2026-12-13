import { Children, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { duration, ease } from '../../lib/motion.js'

const SHIFT = 24

/* Stacks its children and shows one at a time, with a short slide. The parent sets the size. */
export default function Swap({ activeIndex, children }) {
  const reduced = useReducedMotion()
  // The first screen just appears. One that is added later, already active, slides in.
  const [firstIndex] = useState(activeIndex)
  const transition = { duration: reduced ? duration.reducedChange : duration.change, ease }
  const shown = { opacity: 1, x: reduced ? 0 : [SHIFT, 0] }
  const hidden = { opacity: 0, x: reduced ? 0 : -SHIFT }

  return Children.map(children, (child, index) => (
    <m.div
      aria-hidden={index !== activeIndex}
      initial={index === activeIndex && index !== firstIndex ? hidden : false}
      animate={index === activeIndex ? shown : hidden}
      transition={transition}
      className="absolute inset-0"
    >
      {child}
    </m.div>
  ))
}
