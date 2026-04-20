import { useEffect, useRef } from 'react'

export default function EthicsStatement() {
  const ref = useRef()

  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { ref.current.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.3 }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section
      id="ethics"
      style={{
        padding: '3rem 5vw',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div
          ref={ref}
          className="reveal"
          style={{
            position: 'relative',
            borderRadius: '20px',
            padding: '2.5rem 3rem',
            background: 'linear-gradient(135deg, rgba(0,245,255,0.04) 0%, rgba(124,58,237,0.06) 100%)',
            border: '1px solid rgba(0,245,255,0.18)',
            overflow: 'hidden',
          }}
        >
          {/* Glow accent */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 2,
            background: 'linear-gradient(90deg, transparent, var(--accent-cyan), var(--accent-purple), transparent)',
          }} />

          {/* Shield icon */}
          <div style={{
            position: 'absolute', top: '2.5rem', right: '2.5rem', opacity: 0.08,
            fontSize: '5rem', lineHeight: 1, userSelect: 'none', pointerEvents: 'none',
          }}>
            🛡
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
            {/* Icon badge */}
            <div style={{
              flexShrink: 0, width: 48, height: 48, borderRadius: '12px',
              background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem', marginTop: 2,
            }}>
              🛡
            </div>

            <div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.22em',
                color: 'var(--accent-cyan)', textTransform: 'uppercase', marginBottom: '0.75rem',
              }}>
                // Ethical Cybersecurity Statement
              </div>

              <p style={{
                fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.92rem, 1.4vw, 1.05rem)',
                lineHeight: 1.85, color: 'var(--text-primary)', maxWidth: 720,
              }}>
                I operate under a strict personal code: every offensive technique I study or build exists
                solely to{' '}
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>
                  understand, expose, and harden
                </span>{' '}
                — never to harm. I conduct all security research exclusively in controlled lab environments
                or with{' '}
                <span style={{ color: 'var(--accent-purple)', fontWeight: 600 }}>
                  explicit written authorization
                </span>
                , and I am committed to responsible disclosure — reporting vulnerabilities to vendors before
                any public discussion.{' '}
                <em style={{ color: '#9ca3af' }}>
                  The power to break systems comes with an unconditional obligation to make them stronger.
                </em>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
