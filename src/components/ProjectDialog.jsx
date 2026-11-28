import { useEffect, useRef } from 'react'

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (project && !d.open) d.showModal()
    if (!project && d.open) d.close()
  }, [project])

  return (
    <dialog ref={ref} className="pdlg" aria-labelledby="pdlg-title" onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current.close() }}>
      {project && (
        <div className="pdlg-in">
          <button className="pdlg-x" type="button" aria-label="Fechar" onClick={() => ref.current.close()}>×</button>
          <video key={project.video} src={project.video} poster={project.poster} controls playsInline preload="metadata" />
          <p className="pdlg-kind">{project.kind} · {project.subtitle}</p>
          <h3 id="pdlg-title">{project.title}</h3>
          <p className="pdlg-desc">{project.long}</p>
          <ul>{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
          {project.href && <a className="btn p" href={project.href} target="_blank" rel="noopener noreferrer">Ver online ↗</a>}
        </div>
      )}
    </dialog>
  )
}
