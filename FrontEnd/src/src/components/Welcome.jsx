import { useLayoutEffect, useRef, useState } from 'react'
import '../styles/welcome.css'

export default function Welcome({ onCovered, ready, onFinish }) {
  const ref = useRef(null)
  const [greeted, setGreeted] = useState(false)

  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const reveal = dialog.animate([
      { clipPath: 'circle(0px)', offset: 0 },
      { clipPath: 'circle(17px)', offset: 0.2 },
      { clipPath: 'circle(17px)', offset: 0.32 },
      { clipPath: 'circle(72vmax)', offset: 1 },
    ], { duration: reduced ? 0 : 1350, easing: 'cubic-bezier(.4,0,.25,1)' })

    let timer
    reveal.onfinish = () => {
      dialog.classList.add('covered')
      onCovered()
      timer = setTimeout(() => setGreeted(true), reduced ? 0 : 3550)
    }
    return () => {
      clearTimeout(timer)
      reveal.cancel()
      dialog.close()
    }
  }, [onCovered])

  useLayoutEffect(() => {
    if (!ready || !greeted) return
    const fade = ref.current.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 520,
      fill: 'forwards',
    })
    fade.onfinish = onFinish
    return () => fade.cancel()
  }, [ready, greeted, onFinish])

  return (
    <dialog className="welcome" ref={ref} aria-label="Entrando no FisioFicha"
      onCancel={event => event.preventDefault()}>
      <svg viewBox="0 0 100 110" aria-hidden="true" fill="none" stroke="white"
        strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <g className="figure">
          <path className="legs" d="M35 94 Q43 84 50 72 Q57 84 65 94" />
          <g className="torso">
            <path className="spine" d="M50 72 Q51 61 50 49" />
            <path className="left" d="M50 49 Q37 49 26 43" />
            <g className="right">
              <path d="M50 49 Q60 49 69 43" />
              <path className="forearm" d="M69 43 Q75 36 77 24" />
            </g>
            <circle className="head" cx="50" cy="23" r="10" fill="white" stroke="none" />
          </g>
        </g>
      </svg>
      <span aria-hidden="true" />
    </dialog>
  )
}
