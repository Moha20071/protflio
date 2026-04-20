import { useEffect, useRef } from 'react'

/* ─── EDIT THESE TO UPDATE YOUR LATEST ACHIEVEMENTS ──────────────────────────
   Change the text below whenever you earn a new badge or post something on LI.
   No other code changes needed.
   ─────────────────────────────────────────────────────────────────────────── */
const LATEST_THM_BADGE = 'Pre-Security Path — Completed'
const LATEST_LI_POST   = 'Shared write-up: FPGA Cache Side-Channel Defense'
const THM_PROFILE_URL  = 'https://tryhackme.com/dashboard'
const LI_ACTIVITY_URL  = 'https://www.linkedin.com/in/sameh-hassan-260909327/recent-activity/all/'

/* ─── Platform card data ──────────────────────────────────────────────────── */
const PLATFORMS = [
  {
    id: 'thm',
    icon: '🔐',
    name: 'TryHackMe',
    handle: 'samehhassan',
    accent: '#ff4757',
    accentBg: 'rgba(255,71,87,0.08)',
    accentBorder: 'rgba(255,71,87,0.25)',
    badge: LATEST_THM_BADGE,
    badgeLabel: 'Latest Badge',
    cta: 'View Profile →',
    url: THM_PROFILE_URL,
    desc: 'Hands-on penetration testing rooms, SOC challenges, and red-team labs.',
    stat: { label: 'Current Streak', value: '🔥 Active' },
  },
  {
    id: 'li',
    icon: '🔗',
    name: 'LinkedIn',
    handle: 'Sameh Hassan Rafet',
    accent: '#0a66c2',
    accentBg: 'rgba(10,102,194,0.08)',
    accentBorder: 'rgba(10,102,194,0.3)',
    badge: LATEST_LI_POST,
    badgeLabel: 'Recent Activity',
    cta: 'View Activity →',
    url: LI_ACTIVITY_URL,
    desc: 'Technical write-ups, project showcases, and cybersecurity community engagement.',
    stat: { label: 'Connection Network', value: '🌐 Growing' },
  },
]

function PulseDot({ color }) {
  return (
    <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 10, height: 10, flexShrink: 0 }}>
      <span style={{
        position: 'absolute', width: '100%', height: '100%', borderRadius: '50%',
        background: color, opacity: 0.5,
        animation: 'pulse-ring 1.8s ease-out infinite',
      }} />
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, display: 'block' }} />
    </span>
  )
}

function PlatformCard({ p }) {
  return (
    <div
      className="card-border"
      style={{
        padding: '2rem',
        borderTop: `2px solid ${p.accent}50`,
        display: 'flex', flexDirection: 'column', gap: '1.25rem',
        transition: 'transform 0.35s ease, box-shadow 0.35s ease',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 20px 50px rgba(0,0,0,0.5), 0 0 30px ${p.accent}15` }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
        <div style={{
          width: 46, height: 46, borderRadius: '12px', flexShrink: 0,
          background: p.accentBg, border: `1px solid ${p.accentBorder}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem',
        }}>
          {p.icon}
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem', color: '#fff' }}>
            {p.name}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            @{p.handle}
          </div>
        </div>
      </div>

      {/* Description */}
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem', color: '#9ca3af', lineHeight: 1.7 }}>
        {p.desc}
      </p>

      {/* Latest achievement badge */}
      <div style={{
        display: 'flex', alignItems: 'flex-start', gap: '0.65rem',
        padding: '0.9rem 1rem',
        background: p.accentBg, borderRadius: '10px',
        border: `1px solid ${p.accentBorder}`,
      }}>
        <PulseDot color={p.accent} />
        <div style={{ flex: 1 }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.18em',
            textTransform: 'uppercase', color: p.accent, marginBottom: 4,
          }}>
            {p.badgeLabel}
          </div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.83rem', color: 'var(--text-primary)', fontWeight: 500 }}>
            {p.badge}
          </div>
        </div>
      </div>

      {/* Stat row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          {p.stat.label}: <span style={{ color: p.accent }}>{p.stat.value}</span>
        </span>
        <a
          href={p.url}
          target="_blank"
          rel="noreferrer noopener"
          style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: p.accent,
            textDecoration: 'none', borderBottom: `1px solid ${p.accent}40`,
            transition: 'border-color 0.2s, opacity 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = p.accent; e.currentTarget.style.opacity = '0.8' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = `${p.accent}40`; e.currentTarget.style.opacity = '1' }}
        >
          {p.cta}
        </a>
      </div>
    </div>
  )
}

export default function CyberLearning() {
  const sectionRef = useRef()

  useEffect(() => {
    if (!sectionRef.current) return
    const els = sectionRef.current.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section
      id="cyber-learning"
      ref={sectionRef}
      style={{
        padding: '8rem 6rem',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: '1rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-cyan)', letterSpacing: '0.2em' }}>04 // CYBER LEARNING</span>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>

        <div className="reveal" style={{ marginBottom: '3.5rem' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.1, letterSpacing: '-0.02em',
          }}>
            Latest in <span className="gradient-text">Cyber Learning.</span>
          </h2>
          <p style={{ marginTop: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sans)', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: 620 }}>
            Real-time learning never stops. Below are my active platforms — updated as I earn badges,
            complete rooms, and share insights with the cybersecurity community.
          </p>
        </div>

        <div
          className="reveal"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}
        >
          {PLATFORMS.map(p => <PlatformCard key={p.id} p={p} />)}
        </div>

        {/* Update reminder */}
        <div className="reveal" style={{
          marginTop: '2rem', padding: '1rem 1.5rem',
          background: 'rgba(0,245,255,0.03)', borderRadius: '10px',
          border: '1px solid rgba(0,245,255,0.1)',
          display: 'flex', alignItems: 'center', gap: '0.75rem',
        }}>
          <span style={{ fontSize: '0.9rem' }}>💡</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            Achievements updated manually in{' '}
            <code style={{ color: 'var(--accent-cyan)', background: 'rgba(0,245,255,0.08)', padding: '1px 5px', borderRadius: 3 }}>
              CyberLearning.jsx
            </code>
            {' '}— edit <code style={{ color: 'var(--accent-cyan)', background: 'rgba(0,245,255,0.08)', padding: '1px 5px', borderRadius: 3 }}>LATEST_THM_BADGE</code> and <code style={{ color: 'var(--accent-cyan)', background: 'rgba(0,245,255,0.08)', padding: '1px 5px', borderRadius: 3 }}>LATEST_LI_POST</code> at the top of the file.
          </span>
        </div>

      </div>
    </section>
  )
}
