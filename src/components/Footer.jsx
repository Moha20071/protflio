export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer style={{
      padding: '2rem 6rem',
      background: 'var(--bg-primary)',
      borderTop: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
        © {year} Sameh Hassan Rafet. Built with React + Three.js
      </span>
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00ff88', boxShadow: '0 0 6px #00ff88', display: 'inline-block' }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#00ff88' }}>All systems operational</span>
      </div>
    </footer>
  )
}
