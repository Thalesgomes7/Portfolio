import { useEffect, useState } from 'react'

export default function Loader() {
  const [p, setP] = useState(0)
  const [gone, setGone] = useState(false)
  useEffect(() => {
    const iv = setInterval(() => setP((v) => Math.min(100, v + Math.ceil(Math.random() * 9))), 70)
    return () => clearInterval(iv)
  }, [])
  useEffect(() => { if (p >= 100) { const t = setTimeout(() => setGone(true), 500); return () => clearTimeout(t) } }, [p])
  if (gone) return null
  return (
    <div id="load" role="status" style={{ opacity: p >= 100 ? 0 : 1 }}>
      <b>{p}<i>%</i></b>
      <span style={{ width: p + '%' }} />
    </div>
  )
}
