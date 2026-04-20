import { useState } from 'react'

function LockIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-cyan)' }}>
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

export default function StoryGallery() {
  const [password, setPassword] = useState('')
  const [token, setToken] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleAuth = async e => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/story/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Access denied')
      setToken(data.token)
      sessionStorage.setItem('story_token', data.token)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Check sessionStorage on mount
  useState(() => {
    const t = sessionStorage.getItem('story_token')
    if (t) setToken(t)
  })

  if (token) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', padding: '6rem 5vw' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3rem' }}>
            <div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-cyan)', letterSpacing: '0.2em', marginBottom: 8 }}>
                🔐 AUTHENTICATED
              </p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                Personal <span className="gradient-text">Story</span>
              </h1>
            </div>
            <button
              onClick={() => { setToken(null); sessionStorage.removeItem('story_token') }}
              className="btn-secondary"
              style={{ fontSize: '0.75rem' }}
            >
              🔒 Lock
            </button>
          </div>

          {/* Gallery grid — add images here */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
            {['Chapter 1', 'Chapter 2', 'Chapter 3', 'Chapter 4', 'Chapter 5', 'Chapter 6'].map((ch, i) => (
              <div key={i} className="card-border" style={{
                padding: 0, overflow: 'hidden', aspectRatio: '4/3',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: `hsl(${200 + i * 20}, 30%, 8%)`,
                position: 'relative',
              }}>
                {/* Replace with <img src={...} /> for real images */}
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <div style={{ fontSize: '2rem', marginBottom: 8 }}>📸</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ch}</div>
                </div>
              </div>
            ))}
          </div>

          <p style={{ marginTop: '2rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'center' }}>
            Add your images by replacing the placeholder cards in StoryGallery.jsx
          </p>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg-primary)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '2rem',
    }}>
      <div style={{ width: '100%', maxWidth: 420, textAlign: 'center' }}>
        <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'rgba(0,245,255,0.08)',
            border: '1px solid rgba(0,245,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 30px rgba(0,245,255,0.1)',
          }}>
            <LockIcon />
          </div>
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem', marginBottom: 8 }}>Private Gallery</h1>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
          This section is password-protected.<br />Server-validated — no client-side bypass.
        </p>

        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter password"
            required
            style={{
              width: '100%', padding: '0.9rem 1.25rem', borderRadius: 10,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(0,245,255,0.2)',
              color: '#fff', fontFamily: 'var(--font-mono)', fontSize: '1rem',
              outline: 'none', textAlign: 'center', letterSpacing: '0.15em',
              boxSizing: 'border-box',
            }}
          />
          {error && (
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#ff2d55', background: 'rgba(255,45,85,0.08)', padding: '0.6rem 1rem', borderRadius: 8, border: '1px solid rgba(255,45,85,0.2)' }}>
              ✗ {error}
            </p>
          )}
          <button type="submit" disabled={loading} className="btn-primary" style={{ justifyContent: 'center', opacity: loading ? 0.6 : 1 }}>
            {loading ? '⟳ Verifying...' : '🔓 Unlock Gallery'}
          </button>
        </form>

        <a href="/#hero" style={{ display: 'inline-block', marginTop: '2rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', textDecoration: 'none' }}>
          ← Back to Portfolio
        </a>
      </div>
    </div>
  )
}
