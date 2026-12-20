import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Lenis from 'lenis'
import { setLenis } from './utils/lenisInstance'

import Nav from '../src/components/layout/Nav'
import Footer from '../src/components/layout/Footer'
import ScrollToTop from './components/utils/ScrollToTop'
import CookieConsent from './components/ui/CookieConsent'
import LanguageSync from './components/utils/LanguageSync'
import { routes } from './i18n/routes'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Products from './pages/Products'
import Projects from './pages/Projects'
import NotFound from './pages/NotFound'

import Grana from './pages/products/Grana'
import PropostaRapida from './pages/products/PropostaRapida'
import ThaynaAguiar from './pages/projects/ThaynaAguiar'
import Mowcar from './pages/projects/Mowcar'
import DesignSystem from './pages/projects/DesignSystem'

// Cada página é registrada uma vez, pelo caminho em português.
// As rotas em inglês vêm de src/i18n/routes.js.
const pages = {
  '/': Home,
  '/quem-sou': About,
  '/o-que-faco': Services,
  '/produtos': Products,
  '/produtos/grana': Grana,
  '/produtos/proposta-rapida': PropostaRapida,
  '/projetos': Projects,
  '/projetos/thayna-aguiar': ThaynaAguiar,
  '/projetos/mowcar': Mowcar,
  '/projetos/design-system': DesignSystem,
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.5 })
    setLenis(lenis)

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <>
    <LanguageSync />
    <ScrollToTop />
    <CookieConsent />
    <Nav />

    <Routes>
      {routes.flatMap(({ pt, en }) => {
        const Page = pages[pt]
        return [
          <Route key={pt} path={pt} element={<Page />} />,
          <Route key={en} path={en} element={<Page />} />,
        ]
      })}
      {/* O case da Proposta Rápida mudou de Projetos para Produtos. Links antigos seguem para o novo. */}
      <Route path="/projetos/proposta-rapida" element={<Navigate to="/produtos/proposta-rapida" replace />} />
      <Route path="/en/projects/proposta-rapida" element={<Navigate to="/en/products/proposta-rapida" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    
    <Footer />
    </>
  )
}

export default App