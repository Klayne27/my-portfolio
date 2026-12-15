import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../../hooks/useTheme.js'
import Lanyard from '../../vendor/Lanyard.jsx'
import { drawBadge } from './badge.js'

/* Wayne's photo on a lanyard. It can be dragged, and a press turns it over. `held` drops it in, or lets it fall. */
export default function PhotoLanyard({ held, anchor, onFail, className, grabClassName }) {
  const { theme, palette } = useTheme()
  const paperRef = useRef(null)
  const [badge, setBadge] = useState(null)

  // Drawn again when a visitor picks another colour, or the other theme, which has its own accent.
  useEffect(() => {
    let isCurrent = true
    drawBadge(paperRef.current).then((next) => isCurrent && setBadge(next), onFail)
    return () => {
      isCurrent = false
    }
  }, [palette, theme, onFail])

  return (
    <div className={className}>
      <span ref={paperRef} data-theme="light" hidden />
      {badge && (
        <Lanyard
               data-cursor="drag"
          className="size-full"
          frontImage={badge.front}
          backImage={badge.back}
          strapImage={badge.strap}
          cardColor={badge.paper}
          strapColor={badge.accent}
          finish="matte"
          cornerRadius={0.12}
          size={0.42}
          fill={0.6}
          strapLength={0.35}
          strapWidth={0.75}
          elasticity={1}
          damping={0.45}
          gravity={0.8}
          breeze={0}
          maxPixelRatio={1.75}
          anchor={anchor}
          held={held}
          onFail={onFail}
          grabClassName={grabClassName}
        />
      )}
    </div>
  )
}
