import { useEffect } from 'react'

const skillCategories = [
  {
    id: 'security',
    icon: '🛡',
    label: 'Cybersecurity',
    accent: '#00f5ff',
    tagColor: '',
    skills: [
      { name: 'SOC Analysis', level: 85 },
      { name: 'Penetration Testing', level: 80 },
      { name: 'Network Security', level: 82 },
      { name: 'C2 Framework Design', level: 75 },
      { name: 'OSINT', level: 78 },
      { name: 'Digital Forensics', level: 70 },
      { name: 'Kali Linux', level: 88 },
      { name: 'IDS/IPS', level: 72 },
    ],
  },
  {
    id: 'hardware',
    icon: '⚙️',
    label: 'Hardware Security',
    accent: '#a78bfa',
    tagColor: 'purple',
    skills: [
      { name: 'FPGA Design', level: 74 },
      { name: 'SystemVerilog', level: 72 },
      { name: 'Side-Channel Attacks', level: 76 },
      { name: 'Microarchitecture Security', level: 68 },
      { name: 'Cache Attack Mitigation', level: 73 },
    ],
  },
  {
    id: 'dev',
    icon: '💻',
    label: 'Software Development',
    accent: '#00ff88',
    tagColor: 'green',
    skills: [
      { name: 'Python', level: 88 },
      { name: 'C++', level: 78 },
      { name: 'Scapy', level: 80 },
      { name: 'Data Structures & Algorithms', level: 82 },
      { name: 'System Design', level: 74 },
      { name: 'API Design', level: 70 },
    ],
  },
  {
    id: 'lang',
    icon: '🌐',
    label: 'Languages',
    accent: '#fbbf24',
    tagColor: '',
    skills: [
      { name: 'Arabic', level: 100, label: 'Native' },
      { name: 'English', level: 72, label: 'B2' },
      { name: 'German', level: 30, label: 'Learning' },
    ],
  },
]

function SkillBar({ name, level, accent, label }) {
  return (
    <div style={{ marginBottom: '0.9rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-primary)' }}>{name}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: accent }}>
          {label || `${level}%`}
        </span>
      </div>
      <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: 2,
          background: `linear-gradient(90deg, ${accent}, ${accent}80)`,
          width: `${level}%`,
          transition: 'width 1.2s ease',
          boxShadow: `0 0 8px ${accent}60`,
        }} />
      </div>
    </div>
  )
}

// Quick-scan tag cloud for all tools
const toolTags = [
  { name: 'Burp Suite', c: '' }, { name: 'Wireshark', c: '' }, { name: 'Metasploit', c: '' },
  { name: 'Nmap', c: '' }, { name: 'Git', c: 'green' }, { name: 'Linux', c: '' },
  { name: 'Bash', c: 'green' }, { name: 'Scapy', c: '' }, { name: 'VS Code', c: 'purple' },
  { name: 'FPGA Toolchains', c: 'purple' }, { name: 'Vivado', c: 'purple' },
  { name: 'Hydra', c: '' }, { name: 'John the Ripper', c: '' }, { name: 'Aircrack-ng', c: '' },
  { name: 'tcpdump', c: '' }, { name: 'Volatility', c: '' }, { name: 'NetworkMiner', c: '' },
]

export default function Skills() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } })
    }, { threshold: 0.1 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="skills" style={{
      padding: '8rem 6rem', background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: '1rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-cyan)', letterSpacing: '0.2em' }}>03 // SKILLS</span>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>

        <div className="reveal" style={{ marginBottom: '3.5rem' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.1, letterSpacing: '-0.02em',
          }}>
            Full-Stack <span className="gradient-text">Security Toolkit.</span>
          </h2>
        </div>

        {/* Skill categories grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
          {skillCategories.map((cat, i) => (
            <div
              key={cat.id}
              className="card-border reveal"
              style={{
                padding: '2rem',
                animationDelay: `${i * 0.1}s`,
                borderTop: `2px solid ${cat.accent}40`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '1.3rem' }}>{cat.icon}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: cat.accent }}>{cat.label}</h3>
              </div>
              {cat.skills.map(s => (
                <SkillBar key={s.name} {...s} accent={cat.accent} />
              ))}
            </div>
          ))}
        </div>

        {/* Tools tag cloud */}
        <div className="reveal card-border" style={{ padding: '2rem' }}>
          <h3 style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)',
            letterSpacing: '0.15em', marginBottom: '1.25rem', textTransform: 'uppercase',
          }}>// Tools & Technologies</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {toolTags.map(t => (
              <span key={t.name} className={`skill-tag ${t.c}`}>{t.name}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
