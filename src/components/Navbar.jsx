import { useEffect, useRef } from 'react'

export default function Navbar() {
  const navRef = useRef()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        navRef.current.style.background = 'rgba(5,5,8,0.95)'
        navRef.current.style.backdropFilter = 'blur(20px)'
        navRef.current.style.borderBottom = '1px solid rgba(0,245,255,0.1)'
      } else {
        navRef.current.style.background = 'transparent'
        navRef.current.style.backdropFilter = 'none'
        navRef.current.style.borderBottom = '1px solid transparent'
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Cyber Learning', href: '#cyber-learning' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '1.2rem 3rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Logo */}
      <a href="#hero" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: 36, height: 36, borderRadius: 8,
          background: 'linear-gradient(135deg, #00f5ff, #7c3aed)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.9rem', color: '#000'
        }}>S</div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--text-primary)', letterSpacing: '0.05em' }}>
          sameh.sh
        </span>
      </a>

      {/* Links */}
      <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
        {links.map(l => (
          <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
        ))}
        <a
          href="mailto:hassan1737373@gmail.com"
          className="btn-primary"
          style={{ padding: '8px 20px', fontSize: '0.75rem' }}
        >
          Hire Me
        </a>
      </div>
    </nav>
  )
}
