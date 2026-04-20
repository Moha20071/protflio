import { useEffect, useRef } from 'react'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } })
    }, { threshold: 0.15 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

const statItems = [
  { value: '1st', label: 'Place — Cyber Sprint' },
  { value: '4+', label: 'Security Projects' },
  { value: '3', label: 'Languages Spoken' },
  { value: '2nd', label: 'Year CS Undergrad' },
]

/* ─── Multicultural advantage data ──────────────────────────────────────── */
const cultureItems = [
  {
    flag: '🇪🇬',
    label: 'Egyptian Roots',
    desc: 'Arabic-native, deeply embedded in the MENA tech and security ecosystem.',
  },
  {
    flag: '🇨🇳',
    label: 'Chinese University Education',
    desc: 'ECU\'s Chinese-Egyptian academic model exposes me to two fundamentally different engineering philosophies and collaboration styles.',
  },
  {
    flag: '🇩🇪',
    label: 'German Language Learner',
    desc: 'Actively building fluency to engage with the EU tech and cybersecurity talent market.',
  },
]

export default function About() {
  useReveal()

  return (
    <section id="about" className="grid-bg" style={{
      padding: '8rem 6rem', background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Section label */}
        <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: '3rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-cyan)', letterSpacing: '0.2em' }}>01 // ABOUT</span>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>

          {/* Left — heading + stats */}
          <div className="reveal">
            <h2 style={{
              fontFamily: 'var(--font-display)', fontWeight: 800,
              fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.1,
              letterSpacing: '-0.02em', marginBottom: '2rem',
            }}>
              Where Offense<br />Meets <span className="gradient-text">Defense.</span>
            </h2>

            {/* Stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {statItems.map(s => (
                <div key={s.label} className="card-border" style={{ padding: '1.25rem 1.5rem' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem', color: 'var(--accent-cyan)' }}>{s.value}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4, letterSpacing: '0.05em' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* ── Multicultural Advantage Block ── */}
            <div
              className="reveal"
              style={{
                marginTop: '2rem',
                borderRadius: '16px',
                padding: '1.75rem',
                background: 'linear-gradient(135deg, rgba(0,245,255,0.03) 0%, rgba(124,58,237,0.05) 100%)',
                border: '1px solid rgba(0,245,255,0.14)',
                position: 'relative', overflow: 'hidden',
              }}
            >
              {/* Top accent line */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))',
              }} />

              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.2em',
                color: 'var(--accent-cyan)', textTransform: 'uppercase', marginBottom: '1rem',
              }}>
                // Multicultural Advantage
              </div>

              <p style={{
                fontFamily: 'var(--font-sans)', fontSize: '0.85rem',
                color: '#9ca3af', lineHeight: 1.7, marginBottom: '1.25rem',
              }}>
                My multicultural background is a{' '}
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                  strategic differentiator
                </span>{' '}
                — not a footnote. Operating across three linguistic and cultural contexts gives me a
                broader threat landscape perspective and the soft-skill fluency to collaborate across
                global security teams.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {cultureItems.map(c => (
                  <div
                    key={c.label}
                    style={{
                      display: 'flex', gap: '0.85rem', alignItems: 'flex-start',
                      padding: '0.75rem', borderRadius: '10px',
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.05)',
                    }}
                  >
                    <span style={{ fontSize: '1.4rem', lineHeight: 1, flexShrink: 0 }}>{c.flag}</span>
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: 2 }}>
                        {c.label}
                      </div>
                      <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                        {c.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — bio */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <p style={{ lineHeight: 1.8, color: 'var(--text-primary)', fontSize: '1.05rem' }}>
              I'm <strong style={{ color: '#fff' }}>Sameh Hassan Rafet</strong>, a Computer Science student at the Egyptian Chinese University (ECU) with a relentless passion for understanding how systems break — and building ones that don't.
            </p>
            <p style={{ lineHeight: 1.8, color: '#9ca3af', fontSize: '1rem' }}>
              My work lives at the intersection of offensive and defensive security. Whether I'm crafting a covert C2 framework with Python and Scapy, designing FPGA-based hardware defenses against side-channel attacks, or leading a 14-day cybersecurity sprint to a first-place finish — I approach every challenge with precision and curiosity.
            </p>
            <p style={{ lineHeight: 1.8, color: '#9ca3af', fontSize: '1rem' }}>
              I believe the best security professionals think like attackers and build like engineers. That dual mindset drives me to stay on the cutting edge of both SOC analysis and penetration testing, always asking:{' '}
              <em style={{ color: 'var(--accent-cyan)' }}>"If I wanted to break this, how would I?"</em>
            </p>
            <p style={{ lineHeight: 1.8, color: '#9ca3af', fontSize: '1rem' }}>
              Beyond security, I'm a builder — systems, tools, and ideas. When I'm not reverse-engineering protocols, I'm learning German, contributing to software projects, or exploring the frontier where hardware security meets the real world.
            </p>

            {/* Location + education */}
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
              {[
                { icon: '📍', text: 'Egypt' },
                { icon: '🎓', text: 'Egyptian Chinese University' },
                { icon: '🌐', text: 'Arabic · English · German' },
              ].map(item => (
                <span key={item.text} style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.78rem',
                  color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  {item.icon} {item.text}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <a href="#projects" className="btn-primary">View Projects →</a>
              <a href="#contact" className="btn-secondary">Get In Touch</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
