import { useEffect, useState } from 'react'
import { PROFILE } from '../data'
import { useInView } from '../hooks'

function Counter({ n }) {
  const [ref, seen] = useInView()
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!seen) return
    const t = setInterval(() => setV((x) => (x >= n ? (clearInterval(t), x) : x + 1)), 160)
    return () => clearInterval(t)
  }, [seen, n])
  return <strong ref={ref}>{v}</strong>
}

const Item = ({ icon, title, sub, years }) => (
  <div className="card">
    <i>{icon}</i>
    <div><b>{title}</b><small>{sub}</small>{years && <em>{years}</em>}</div>
  </div>
)

export default function About() {
  const initials = PROFILE.name.split(' ').map((w) => w[0]).join('')
  return (
    <section id="about">
      <div className="wrap">
        <h2 className="hd">Sobre mim</h2>
        <div className="ab">
          <div className="mono" aria-hidden="true">{initials}</div>
          <div>
            {PROFILE.about.map((t) => <p key={t}>{t}</p>)}
            <div className="acts"><a className="btn p" href="#portfolio">Ver projetos</a><a className="btn" href="#contact">Fale comigo</a></div>
          </div>
        </div>
        <div className="cols">
          <div><h3>Formação</h3>{PROFILE.education.map((e) => <Item key={e.title} {...e} />)}</div>
          <div><h3>Experiência</h3>{PROFILE.experience.map((e) => <Item key={e.title} {...e} />)}</div>
        </div>
        <div className="stats">
          {PROFILE.stats.map((s) => (
            <div className="stat" key={s.label}>
              <div><small>{s.label}</small><b>{s.sub}</b></div>
              <Counter n={s.n} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
