import { useEffect, useRef } from 'react'

export default function CertDialog({ cert, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (cert && !d.open) d.showModal()
    if (!cert && d.open) d.close()
  }, [cert])

  return (
    <dialog ref={ref} className="pdlg" aria-labelledby="cdlg-title" onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current.close() }}>
      {cert && (
        <div className="pdlg-in">
          <button className="pdlg-x" type="button" aria-label="Fechar" onClick={() => ref.current.close()}>×</button>
          <img className="cert-full" src={cert.image} alt={`Certificado: ${cert.title}, emitido por ${cert.issuerFull}`} />
          <p className="pdlg-kind">{cert.type} · {cert.issuer}</p>
          <h3 id="cdlg-title">{cert.title}</h3>
          <p className="pdlg-desc">{cert.issuerFull} · {cert.date}</p>
          <ul>{cert.details.map((d) => <li key={d}>{d}</li>)}</ul>
          <a className="btn" href={cert.image} target="_blank" rel="noopener noreferrer">Abrir imagem ↗</a>
        </div>
      )}
    </dialog>
  )
}
