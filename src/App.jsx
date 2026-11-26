import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import { PROFILE } from './data'

export default function App() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <footer>© {new Date().getFullYear()} {PROFILE.name}. Todos os direitos reservados.</footer>
    </>
  )
}
