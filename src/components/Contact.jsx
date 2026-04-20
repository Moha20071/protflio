import { useEffect, useState, useRef } from 'react'

const LINKS = [
  { label: 'LinkedIn',   icon: '🔗', href: 'https://www.linkedin.com/in/sameh-hassan-260909327/recent-activity/all/', desc: 'Professional Network', color: '#0a66c2' },
  { label: 'GitHub',     icon: '⌥',  href: 'https://github.com/Moha20071',      desc: 'Open Source & Projects',     color: '#e8e8f0' },
  { label: 'TryHackMe',  icon: '🔐', href: 'https://tryhackme.com/dashboard',   desc: 'Security Profile',           color: '#00ff88' },
  { label: 'Email',      icon: '✉',  href: 'mailto:hassan1737373@gmail.com',     desc: 'Direct Contact',             color: '#00f5ff' },
]

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'ok' | 'err'
  const [error, setError] = useState('')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Request failed')
      setStatus('ok')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('err')
      setError(err.message)
    }
  }

  const inputStyle = {
    width: '100%', background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8,
    padding: '0.75rem 1rem', color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)', fontSize: '0.9rem',
    outline: 'none', transition: 'border-color 0.25s ease',
    boxSizing: 'border-box',
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div>
          <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 6, letterSpacing: '0.1em' }}>NAME</label>
          <input
            name="name" value={form.name} onChange={handleChange}
            placeholder="Your name" required maxLength={100}
            style={inputStyle}
            onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.5)'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
        </div>
        <div>
          <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 6, letterSpacing: '0.1em' }}>EMAIL</label>
          <input
            type="email" name="email" value={form.email} onChange={handleChange}
            placeholder="your@email.com" required maxLength={200}
            style={inputStyle}
            onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.5)'}
            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
        </div>
      </div>
      <div>
        <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: 6, letterSpacing: '0.1em' }}>MESSAGE</label>
        <textarea
          name="message" value={form.message} onChange={handleChange}
          placeholder="Your message..." required maxLength={2000} rows={5}
          style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
          onFocus={e => e.target.style.borderColor = 'rgba(0,245,255,0.5)'}
          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
        />
      </div>

      {status === 'ok' && (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#00ff88', padding: '0.75rem 1rem', background: 'rgba(0,255,136,0.08)', borderRadius: 8, border: '1px solid rgba(0,255,136,0.2)' }}>
          ✓ Message sent! I'll get back to you soon.
        </div>
      )}
      {status === 'err' && (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#ff2d55', padding: '0.75rem 1rem', background: 'rgba(255,45,85,0.08)', borderRadius: 8, border: '1px solid rgba(255,45,85,0.2)' }}>
          ✗ {error || 'Something went wrong. Try emailing directly.'}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-primary"
        style={{ alignSelf: 'flex-start', opacity: status === 'sending' ? 0.6 : 1 }}
      >
        {status === 'sending' ? '⟳ Sending...' : 'Send Message →'}
      </button>
    </form>
  )
}

export default function Contact() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="contact" style={{ padding: '8rem 5vw 6rem', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 400, background: 'radial-gradient(ellipse, rgba(124,58,237,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: '1rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-cyan)', letterSpacing: '0.2em' }}>04 // CONTACT</span>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>

          {/* Left — intro + social links */}
          <div className="reveal">
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '1rem' }}>
              Let's Build<br /><span className="gradient-text">Something Secure.</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, fontSize: '0.95rem', marginBottom: '2rem' }}>
              Open to internships, research collaborations, CTF teams, and freelance security work. Whether you need a penetration tester, a SOC analyst, or a developer who thinks like an attacker — let's talk.
            </p>

            {/* Social link cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {LINKS.map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith('mailto') ? '_self' : '_blank'}
                  rel="noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    padding: '0.9rem 1.25rem', borderRadius: 10, textDecoration: 'none',
                    background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,0.06)',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${l.color}40`; e.currentTarget.style.transform = 'translateX(4px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = '' }}
                >
                  <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{l.icon}</span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.9rem', color: l.color }}>{l.label}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)' }}>{l.desc}</div>
                  </div>
                  <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.8rem' }}>→</span>
                </a>
              ))}
            </div>

            {/* Terminal block */}
            <div className="card-border" style={{ marginTop: '1.5rem', padding: '1.25rem 1.5rem', background: '#050508' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', lineHeight: 1.9, color: 'var(--text-primary)' }}>
                <span style={{ color: 'var(--accent-green)' }}>$ </span><span style={{ color: 'var(--accent-cyan)' }}>whoami</span><br />
                <span style={{ color: '#6b7280' }}>→ </span>Sameh Hassan Rafet<br />
                <span style={{ color: '#6b7280' }}>→ </span>CS @ ECU · Cairo, Egypt<br />
                <span style={{ color: '#6b7280' }}>→ </span>Status: <span style={{ color: '#00ff88' }}>● Available</span>
              </div>
            </div>
          </div>

          {/* Right — working contact form */}
          <div className="reveal card-border" style={{ padding: '2rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', marginBottom: '1.5rem', color: '#fff' }}>
              Send a Message
            </h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
