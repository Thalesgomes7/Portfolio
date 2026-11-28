import { useActiveSection } from '../hooks'

const LINKS = [['home', 'Home'], ['about', 'Sobre'], ['portfolio', 'Portfólio'], ['contact', 'Contato']]

export default function Nav() {
  const active = useActiveSection(LINKS.map((l) => l[0]))
  return (
    <header>
      <nav aria-label="Principal">
        {LINKS.map(([id, label]) => (
          <a key={id} href={'#' + id} className={active === id ? 'on' : ''}>{label}</a>
        ))}
      </nav>
    </header>
  )
}
