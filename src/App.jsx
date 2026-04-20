import { useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import EthicsStatement from './components/EthicsStatement'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import CyberLearning from './components/CyberLearning'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StoryGallery from './pages/StoryGallery'

// Simple hash-based router — no extra dependency needed
function useRoute() {
  return window.location.pathname
}

export default function App() {
  const path = useRoute()

  // Smooth scroll (only on main portfolio, not story)
  useEffect(() => {
    if (path === '/story') return
    const lenis = new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    const raf = time => { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [path])

  if (path === '/story') {
    return <StoryGallery />
  }

  return (
    <div style={{ width: '100%', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <Navbar />
      <Hero />
      <EthicsStatement />
      <About />
      <Projects />
      <Skills />
      <CyberLearning />
      <Contact />
      <Footer />
    </div>
  )
}