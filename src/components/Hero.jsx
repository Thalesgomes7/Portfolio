import Lanyard from './Lanyard'
import Icon from './Icon'
import { PROFILE } from '../data'
import { useTypewriter } from '../hooks'

export default function Hero() {
  const role = useTypewriter(PROFILE.roles)
  return (
    <section id="home">
      <div className="wrap">
        <div className="hero-copy">
          <p className="eyebrow">Portfólio</p>
          <h1><span className="grad">Olá, eu sou</span><span>{PROFILE.name}</span></h1>
          <div className="role">{role}</div>
          <p className="lead">{PROFILE.intro}</p>
          <div className="acts">
            <a className="btn p" href="#portfolio">Ver projetos</a>
            <a className="btn" href="#contact">Fale comigo</a>
          </div>
          <div className="find">
            <span>ENCONTRE-ME</span>
            {PROFILE.social.map((s) => (
              <a key={s.name} className="soc" href={s.href} aria-label={s.name} title={s.name}
                {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <Icon name={s.icon} />
              </a>
            ))}
          </div>
        </div>
        <Lanyard />
      </div>
    </section>
  )
}
