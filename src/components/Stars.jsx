import { useEffect, useRef } from 'react'

export default function Stars() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d')
    const stars = Array.from({ length: 120 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.3 + 0.2, v: Math.random() * 0.0004 + 0.0001 }))
    const resize = () => { c.width = innerWidth; c.height = innerHeight }
    resize(); addEventListener('resize', resize)
    let raf
    const draw = () => {
      x.clearRect(0, 0, c.width, c.height); x.fillStyle = '#cfe0ff'
      for (const s of stars) {
        s.y = (s.y + s.v) % 1
        x.globalAlpha = 0.4 + s.r / 2.2
        x.beginPath(); x.arc(s.x * c.width, s.y * c.height, s.r, 0, 6.3); x.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) draw()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
  }, [])
  return <canvas id="stars" ref={ref} aria-hidden="true" />
}
