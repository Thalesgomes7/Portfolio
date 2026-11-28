import { useState } from 'react'
import { PROJECTS, CERTIFICATES } from '../data'
import Skills from './Skills'
import ProjectDialog from './ProjectDialog'
import CertDialog from './CertDialog'

const TABS = [['projects', 'Projetos'], ['certs', 'Certificados'], ['skills', 'Skills']]

function Card({ item, onOpen }) {
  return (
    <article className="proj">
      <button className="thumb" type="button" onClick={() => onOpen(item)} aria-label={`Ver detalhes de ${item.title}`}>
        <img src={item.poster} alt={`Prévia do projeto ${item.title}`} loading="lazy" />
        <span className="play" aria-hidden="true">▶</span>
      </button>
      <span className="kind">{item.kind}</span>
      <h3>{item.title}</h3>
      <p>{item.desc}</p>
      <div className="pact">
        <button className="btn" type="button" onClick={() => onOpen(item)}>Detalhes</button>
        {item.href && <a className="btn p" href={item.href} target="_blank" rel="noopener noreferrer">Ver online ↗</a>}
      </div>
    </article>
  )
}

function CertCard({ item, onOpen }) {
  return (
    <article className="proj cert">
      <button className="thumb" type="button" onClick={() => onOpen(item)} aria-label={`Ampliar certificado: ${item.title}`}>
        <img src={item.thumb} alt={`Certificado: ${item.title}`} loading="lazy" />
      </button>
      <span className="kind">{item.issuer}</span>
      <h3>{item.title}</h3>
      <p>{item.type} · {item.date}</p>
      <div className="pact"><button className="btn p" type="button" onClick={() => onOpen(item)}>Ver certificado</button></div>
    </article>
  )
}

export default function Portfolio() {
  const [tab, setTab] = useState('projects')
  const [project, setProject] = useState(null)
  const [cert, setCert] = useState(null)
  return (
    <section id="portfolio">
      <div className="wrap">
        <h2 className="hd">Portfólio</h2>
        <div className="tabs" role="tablist" aria-label="Categorias">
          {TABS.map(([id, label]) => (
            <button key={id} className="tab" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
        {tab === 'skills' && <Skills />}
        {tab === 'projects' && <div className="grid">{PROJECTS.map((i) => <Card key={i.title} item={i} onOpen={setProject} />)}</div>}
        {tab === 'certs' && <div className="grid certs">{CERTIFICATES.map((i) => <CertCard key={i.title} item={i} onOpen={setCert} />)}</div>}
      </div>
      <ProjectDialog project={project} onClose={() => setProject(null)} />
      <CertDialog cert={cert} onClose={() => setCert(null)} />
    </section>
  )
}
