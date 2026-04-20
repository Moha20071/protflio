import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── Particle canvas ── */
function ParticleField({ canvasRef }) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    const pts = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,  y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
      a: Math.random() * 0.35 + 0.08,
    }))
    let raf
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = canvas.width;  if (p.x > canvas.width)  p.x = 0
        if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,245,255,${p.a})`; ctx.fill()
      })
      for (let i = 0; i < pts.length; i++)
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 100) {
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y)
            ctx.strokeStyle = `rgba(0,245,255,${0.035 * (1 - d / 100)})`
            ctx.lineWidth = 0.5; ctx.stroke()
          }
        }
      raf = requestAnimationFrame(draw)
    }
    draw()
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [canvasRef])
  return null
}

/* ── Typing animation ── */
function useTyping(roles) {
  const [text, setText] = useState('')
  useEffect(() => {
    let ri = 0, ci = 0, del = false, t
    const tick = () => {
      const cur = roles[ri]
      if (!del) {
        setText(cur.slice(0, ++ci))
        if (ci === cur.length) { del = true; t = setTimeout(tick, 2200); return }
      } else {
        setText(cur.slice(0, --ci))
        if (ci === 0) { del = false; ri = (ri + 1) % roles.length }
      }
      t = setTimeout(tick, del ? 42 : 72)
    }
    t = setTimeout(tick, 900)
    return () => clearTimeout(t)
  }, []) // eslint-disable-line
  return text
}

/* ── Hero ── */
export default function Hero() {
  const canvasRef  = useRef()
  const heroRef    = useRef()
  const imgRef     = useRef()
  const imgWrapRef = useRef()

  const typed = useTyping([
    'Cybersecurity Engineer', 'SOC Analyst', 'Penetration Tester', 'C++ / Python Developer',
  ])

  /* GSAP: mouse parallax on portrait only — no opacity control */
  useEffect(() => {
    const wrap = imgWrapRef.current
    const img  = imgRef.current
    if (!wrap || !img) return

    const xTo  = gsap.quickTo(img, 'x', { duration: 0.5, ease: 'power3' })
    const yTo  = gsap.quickTo(img, 'y', { duration: 0.5, ease: 'power3' })

    const onMove = e => {
      const rect = wrap.getBoundingClientRect()
      const dx = (e.clientX - (rect.left + rect.width  / 2)) / (rect.width  / 2)
      const dy = (e.clientY - (rect.top  + rect.height / 2)) / (rect.height / 2)
      xTo(dx * 10); yTo(dy * 8)
    }
    const onLeave = () => { xTo(0); yTo(0) }

    wrap.addEventListener('mousemove', onMove)
    wrap.addEventListener('mouseleave', onLeave)
    return () => {
      wrap.removeEventListener('mousemove', onMove)
      wrap.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  /* GSAP: scroll-out — hero fades as user scrolls */
  useEffect(() => {
    if (!heroRef.current) return
    const tween = gsap.to('#hero-inner', {
      y: -60, opacity: 0,
      scrollTrigger: { trigger: '#hero', start: 'top top', end: '55% top', scrub: 1 },
    })
    return () => { tween.scrollTrigger?.kill(); tween.kill() }
  }, [])

  const socials = [
    { label: 'GitHub',    href: 'https://github.com/Moha20071',                        icon: '⌥' },
    { label: 'LinkedIn',  href: 'https://www.linkedin.com/in/sameh-hassan-260909327/', icon: '🔗' },
    { label: 'TryHackMe', href: 'https://tryhackme.com/dashboard',                    icon: '🔐' },
    { label: 'Email',     href: 'mailto:hassan1737373@gmail.com',                      icon: '✉' },
  ]

  return (
    <section
      id="hero"
      ref={heroRef}
      style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}
    >
      {/* Particle BG */}
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.45, pointerEvents: 'none' }} />
      <ParticleField canvasRef={canvasRef} />

      {/* Radial glow */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 70% 65% at 68% 50%, rgba(0,245,255,0.06) 0%, transparent 70%)',
      }} />

      {/* ── 2-column inner grid — this is what GSAP fades on scroll ── */}
      <div
        id="hero-inner"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: '100vh',
          alignItems: 'center',
          padding: '0 5vw',
          gap: '4rem',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* ════ LEFT — text ════ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.3rem' }}>

          {/* Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, animation: 'fadeInUp 0.6s ease 0.1s both' }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%',
              background: '#00ff88', boxShadow: '0 0 8px #00ff88',
              display: 'inline-block', flexShrink: 0,
            }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#00ff88', letterSpacing: '0.2em' }}>
              OPEN TO OPPORTUNITIES
            </span>
          </div>

          {/* Name */}
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(3rem, 5.5vw, 5.5rem)', lineHeight: 1.0,
            letterSpacing: '-0.03em', color: '#fff', margin: 0,
            animation: 'fadeInUp 0.7s ease 0.25s both',
          }}>
            SAMEH<br />
            <span className="gradient-text">HASSAN</span><br />
            <span style={{ fontSize: '0.38em', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.38)', fontWeight: 500 }}>
              RAFET
            </span>
          </h1>

          {/* Typing */}
          <p style={{
            fontFamily: 'var(--font-mono)', fontSize: 'clamp(0.82rem, 1.4vw, 1rem)',
            color: 'var(--accent-cyan)', letterSpacing: '0.05em', minHeight: '1.5em',
            animation: 'fadeInUp 0.6s ease 0.5s both',
          }}>
            <span style={{ color: 'rgba(0,245,255,0.35)' }}>&gt; </span>
            {typed}
            <span style={{ animation: 'blink 1s infinite', color: 'var(--accent-cyan)' }}>_</span>
          </p>

          {/* Bio */}
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.85rem, 1.25vw, 0.95rem)',
            color: '#9ca3af', lineHeight: 1.75, maxWidth: 460,
            animation: 'fadeInUp 0.6s ease 0.65s both',
          }}>
            CS undergraduate at{' '}
            <strong style={{ color: 'var(--text-primary)' }}>Egyptian Chinese University</strong>{' '}
            — building at the intersection of{' '}
            <span style={{ color: 'var(--accent-cyan)' }}>offense</span> and{' '}
            <span style={{ color: 'var(--accent-purple)' }}>defense</span>: from C2 frameworks and
            FPGA cache mitigations to full-stack secure systems. I approach every challenge with the
            mindset of both the attacker and the architect.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', animation: 'fadeInUp 0.6s ease 0.8s both' }}>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn-primary">View My Work →</a>
              <a href="#contact"  className="btn-secondary">Get In Touch</a>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('mailto') ? '_self' : '_blank'}
                  rel="noreferrer noopener"
                  style={{
                    fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
                    color: 'var(--text-muted)', textDecoration: 'none',
                    display: 'flex', alignItems: 'center', gap: 5,
                    padding: '5px 11px', borderRadius: 6,
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.025)',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(0,245,255,0.4)'
                    e.currentTarget.style.color = 'var(--accent-cyan)'
                    e.currentTarget.style.background = 'rgba(0,245,255,0.06)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.color = 'var(--text-muted)'
                    e.currentTarget.style.background = 'rgba(255,255,255,0.025)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <span>{s.icon}</span> {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ════ RIGHT — Portrait ════ */}
        <div
          ref={imgWrapRef}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeInUp 0.9s ease 0.3s both',
          }}
        >
          {/* Glow behind photo */}
          <div style={{
            position: 'absolute', width: '90%', height: '90%', borderRadius: '28px',
            background: 'radial-gradient(ellipse at center, rgba(0,245,255,0.1) 0%, rgba(124,58,237,0.06) 50%, transparent 75%)',
            filter: 'blur(28px)', pointerEvents: 'none', zIndex: 0,
          }} />

          {/* Cyan border frame */}
          <div style={{
            position: 'absolute', inset: 0,
            border: '1px solid rgba(0,245,255,0.25)',
            borderRadius: '28px', pointerEvents: 'none', zIndex: 3,
          }} />

          {/* ─── THE IMAGE ─── */}
          <div style={{
            width: '100%',
            borderRadius: '28px',
            overflow: 'hidden',
            position: 'relative', zIndex: 2,
            background: 'var(--bg-secondary)',
          }}>
            <img
              ref={imgRef}
              src="/me.jpeg"
              alt="Sameh Hassan Rafet"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                borderRadius: '28px',
                filter: 'brightness(1.1) contrast(1.05)',
                willChange: 'transform',
              }}
            />
            {/* Bottom vignette */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to bottom, transparent 60%, rgba(5,5,8,0.4) 100%)',
              borderRadius: '28px', pointerEvents: 'none',
            }} />
          </div>

          {/* Corner accent dots */}
          {['top-left','top-right','bottom-left','bottom-right'].map(pos => {
            const [v, h] = pos.split('-')
            return (
              <div key={pos} style={{
                position: 'absolute', zIndex: 5,
                [v]: -4, [h]: -4,
                width: 8, height: 8, borderRadius: '50%',
                background: 'var(--accent-cyan)',
                boxShadow: '0 0 12px var(--accent-cyan)',
              }} />
            )
          })}

          {/* Status chip */}
          <div style={{
            position: 'absolute', bottom: '1.5rem', left: '1.5rem', zIndex: 6,
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.45rem 0.85rem', borderRadius: '999px',
            background: 'rgba(5,5,8,0.88)', backdropFilter: 'blur(12px)',
            border: '1px solid rgba(0,245,255,0.2)',
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%',
              background: '#00ff88', boxShadow: '0 0 6px #00ff88', flexShrink: 0,
            }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: '#00ff88', letterSpacing: '0.15em' }}>
              AVAILABLE FOR WORK
            </span>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        animation: 'fadeInUp 0.6s ease 1.4s both',
      }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'var(--text-muted)', letterSpacing: '0.22em' }}>
          SCROLL
        </span>
        <div style={{
          width: 1, height: 38,
          background: 'linear-gradient(to bottom, var(--accent-cyan), transparent)',
          animation: 'float 2s ease-in-out infinite',
        }} />
      </div>
    </section>
  )
}
