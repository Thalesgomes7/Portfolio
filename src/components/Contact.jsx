import Icon from './Icon'
import { PROFILE } from '../data'

export default function Contact() {
  // Sem back-end: o formulário abre o app de e-mail do visitante já preenchido.
  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent('Contato pelo portfólio')}&body=${encodeURIComponent(body)}`
  }
  return (
    <section id="contact">
      <div className="wrap">
        <h2 className="hd">Contato</h2>
        <div className="cgrid">
          <div className="clist">
            {PROFILE.social.map((s) => (
              <a key={s.name} className="clink" href={s.href}
                {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span className="cic"><Icon name={s.icon} /></span>
                <span><b>{s.name}</b><small>{s.value}</small></span>
              </a>
            ))}
          </div>
          <form onSubmit={submit}>
            <input name="name" aria-label="Nome" placeholder="Seu nome" required />
            <input name="email" aria-label="E-mail" type="email" placeholder="Seu e-mail" required />
            <textarea name="message" aria-label="Mensagem" placeholder="Sua mensagem" required />
            <button className="btn p" style={{ justifyContent: 'center' }}>Enviar por e-mail</button>
          </form>
        </div>
      </div>
    </section>
  )
}
