import { useEffect, useState } from 'react'

const PROJECTS = [
  {
    id: 'cyber-sprint',
    num: '01',
    tag: '🏆 1st Place Winner',
    tagColor: '#fbbf24',
    tagBg: 'rgba(251,191,36,0.1)',
    title: '14-Day Cyber Security Sprint',
    subtitle: 'Competitive CTF & Red-Team Challenge',
    tech: ['Kali Linux', 'OSINT', 'Web Exploitation', 'Forensics', 'Burp Suite'],
    techVariant: 'green',
    accent: '#fbbf24',
    github: null,
    star: {
      situation: 'A multi-discipline cybersecurity competition spanning 14 days covered offensive security domains: CTF challenges, OSINT investigations, web exploitation, network analysis, and digital forensics.',
      task: 'Compete individually against all peers, demonstrate mastery across every domain, and reach a top ranking within an intensive 2-week window.',
      action: 'Developed a systematic daily triage approach: prioritised challenges by difficulty tier, automated recon with custom Bash scripts, and leveraged deep Kali Linux tooling (Burp Suite, Wireshark, SQLMap) to crack challenges others bypassed. Documented every solution into a personal playbook.',
      result: 'Secured 1st place overall. The methodology developed during the sprint became a reusable personal framework for future CTF engagements.',
    },
  },
  {
    id: 'c2-lab',
    num: '02',
    tag: '⚡ Offensive Security',
    tagColor: '#00f5ff',
    tagBg: 'rgba(0,245,255,0.08)',
    title: 'Advanced C2 Network Lab',
    subtitle: 'Command-and-Control Framework — Python & Scapy',
    tech: ['Python', 'Scapy', 'Network Security', 'Socket Programming', 'IDS Evasion'],
    techVariant: '',
    accent: '#00f5ff',
    github: 'https://github.com/Moha20071',
    star: {
      situation: 'Traditional network monitoring relies on signature-based detection, leaving blind spots against sophisticated, low-and-slow C2 traffic used by APTs.',
      task: 'Build a functional C2 framework from scratch to understand and simulate covert network-based malware communication — and derive defensive mitigations from it.',
      action: 'Engineered a full C2 architecture in Python + Scapy with custom packet crafting to disguise traffic inside legitimate protocol patterns (DNS, HTTP beaconing). Built an agent module for beacon check-ins, remote command execution, and data exfiltration — all evading standard IDS signatures.',
      result: 'Complete evasion of conventional IDS signatures in a controlled lab. Produced a threat model and defensive hardening guide, directly bridging red-team simulation with blue-team practice.',
    },
    lessonsLearned: 'Building the attacker side first was transformative: when you are the one crafting the malicious packet, designing the beacon interval, and deciding which protocol to hide inside — you permanently change the way you read logs and write detection rules. Signature-based IDS is a floor, not a ceiling. After this project I now design blue-team rules by asking "how would I evade this?" before finalizing any detection logic.',
  },
  {
    id: 'fpga-cache',
    num: '03',
    tag: '🔬 Hardware Security',
    tagColor: '#a78bfa',
    tagBg: 'rgba(124,58,237,0.1)',
    title: 'Cache Side-Channel Attack Mitigation',
    subtitle: 'FPGA System — SystemVerilog / Prime+Probe Defense',
    tech: ['SystemVerilog', 'FPGA', 'Prime+Probe', 'Hardware Design', 'Microarchitecture'],
    techVariant: 'purple',
    accent: '#a78bfa',
    github: 'https://github.com/Moha20071',
    star: {
      situation: 'Cache side-channel attacks (Prime+Probe, Flush+Reload) exploit shared hardware resources to leak cryptographic keys, bypassing all software-based security layers.',
      task: 'Design a hardware-level mitigation system on FPGA using SystemVerilog that detects and counteracts cache side-channel attacks, validated against a live Prime+Probe simulation.',
      action: 'Architected a custom cache-monitor module in SystemVerilog tracking access patterns and flagging anomalies. Implemented a Prime+Probe adversary simulation. Designed cache partitioning logic and randomised eviction policies, synthesised and tested on an FPGA development board.',
      result: 'The mitigation system disrupted Prime+Probe accuracy by introducing controlled cache noise, measurably reducing information leakage.',
    },
    lessonsLearned: 'Hardware security demands a radically different mental model than software. In software, a vulnerability is a bug you can patch with a commit. At the silicon level, an architectural decision bakes a security property — or weakness — into every chip from that design. The most profound insight: cache timing is observable because of performance optimisations we deliberately built into CPUs. Security and performance are in fundamental tension at the hardware layer.',
  },
  {
    id: 'crms',
    num: '04',
    tag: '🛠 Full-Stack System',
    tagColor: '#00ff88',
    tagBg: 'rgba(0,255,136,0.08)',
    title: 'Car Repair Management System',
    subtitle: 'CRMS — Full-Stack Architecture & API Integrations',
    tech: ['System Design', 'REST API', 'Database Design', 'Project Planning', 'Software Architecture'],
    techVariant: 'green',
    accent: '#00ff88',
    github: 'https://github.com/Moha20071',
    star: {
      situation: 'Small-to-medium auto repair shops rely on manual logs for appointments, inventory, customer records, and billing — leading to inefficiency and poor customer experience.',
      task: 'Design a production-ready, full-stack management system for a car repair business including API integrations, database schema, and a full development roadmap.',
      action: 'Conducted requirements analysis across reception, workshop, and billing workflows. Defined a modular architecture: appointment scheduling, parts inventory, CRM, and financial reporting. Planned third-party API integrations (payment gateways, SMS notifications). Delivered sprint breakdowns and technical specs ready for a dev team.',
      result: 'Delivered a complete, investor-ready development roadmap and system design document with a scalable architecture enabling a full-stack team to execute with minimal ambiguity.',
    },
    lessonsLearned: 'The biggest engineering insight: secure-by-design cannot be retrofitted. Halfway through the architecture phase I realised authentication, role-based access control, and API authorization all needed to be first-class concerns in the data model — not added after service boundaries were drawn. Bolting security onto a finished design costs 10× more than embedding it at the requirements phase. This project permanently changed when I think about threat modeling in my process: always earlier.',
  },
  {
    id: 'game-dev',
    num: '05',
    tag: '🎮 Game Development',
    tagColor: '#f472b6',
    tagBg: 'rgba(244,114,182,0.08)',
    title: 'Game Development Project',
    subtitle: 'Logic-Driven Gameplay — C++ / Python',
    tech: ['C++', 'Python', 'Game Logic', 'Data Structures', 'OOP'],
    techVariant: 'purple',
    accent: '#f472b6',
    github: 'https://github.com/Moha20071',
    star: {
      situation: 'Game development demands mastery of low-level systems thinking, real-time logic, collision detection, and efficient data structures — the same foundations critical in systems and security engineering.',
      task: 'Build a fully playable game from scratch to sharpen programming fundamentals and demonstrate end-to-end software design skills outside a security context.',
      action: 'Implemented core game loop architecture, entity state management, collision handling, and scoring systems using C++ and Python. Applied data structures (queues, trees) for AI pathfinding and OOP design patterns throughout.',
      result: 'Produced a functional, playable project that sharpened algorithmic thinking and performance-conscious design — which directly enhances my approach to security tool development.',
    },
  },
  {
    id: 'story-gallery',
    num: '06',
    tag: '🔐 Secure Web App',
    tagColor: '#fb923c',
    tagBg: 'rgba(251,146,60,0.08)',
    title: 'Personal Story — Secure Web Gallery',
    subtitle: 'Password-Protected Private Gallery with JWT Auth',
    tech: ['React', 'Node.js', 'JWT', 'bcrypt', 'Secure Headers'],
    techVariant: 'green',
    accent: '#fb923c',
    github: null,
    isStory: true,
    star: {
      situation: 'Sharing personal memories online typically means sacrificing privacy. Public hosting platforms offer no access control, and client-side password checks are trivially bypassed.',
      task: 'Build a genuinely secure, server-authenticated private gallery using the same security principles applied in professional security engineering.',
      action: 'Implemented a backend-validated password gate using bcrypt + JWT. The frontend only receives gallery content after a valid token is confirmed server-side. Applied secure HTTP headers (Helmet.js), rate-limiting on the auth endpoint, and CSRF protection.',
      result: 'A production-grade private gallery demonstrating applied security engineering: the entire security model mirrors enterprise authentication flows, not cosmetic client-side tricks.',
    },
  },
]

function StarBlock({ label, color, children }) {
  return (
    <div style={{ marginBottom: '0.9rem' }}>
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: '0.63rem', fontWeight: 700,
        letterSpacing: '0.15em', textTransform: 'uppercase',
        padding: '2px 8px', borderRadius: 4, display: 'inline-block', marginBottom: 6,
        background: `${color}18`, color, border: `1px solid ${color}40`,
      }}>
        {label}
      </span>
      <p style={{ color: '#9ca3af', lineHeight: 1.75, fontSize: '0.88rem' }}>{children}</p>
    </div>
  )
}

function LessonsBlock({ text, accent }) {
  return (
    <div style={{
      marginTop: '1rem', padding: '1rem 1.25rem', borderRadius: '10px',
      background: `${accent}08`, border: `1px solid ${accent}25`,
      borderLeft: `3px solid ${accent}`,
    }}>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.18em',
        textTransform: 'uppercase', color: accent, marginBottom: '0.5rem',
      }}>
        💡 Lessons Learned
      </div>
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.86rem', color: '#9ca3af', lineHeight: 1.75 }}>
        {text}
      </p>
    </div>
  )
}

function ProjectCard({ p }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="project-card reveal" style={{ borderColor: open ? `${p.accent}30` : undefined }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{ flex: 1 }}>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 600,
            color: p.tagColor, background: p.tagBg, padding: '3px 8px',
            borderRadius: 4, display: 'inline-block', marginBottom: 8,
          }}>{p.tag}</span>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', color: '#fff', lineHeight: 1.25, marginBottom: 3 }}>
            {p.title}
          </h3>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>{p.subtitle}</p>
        </div>
        <div style={{
          width: 42, height: 42, borderRadius: 10, flexShrink: 0,
          background: `${p.accent}14`, border: `1px solid ${p.accent}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-mono)', fontWeight: 700, color: p.accent, fontSize: '0.85rem',
        }}>{p.num}</div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: '1rem' }}>
        {p.tech.map(t => (
          <span key={t} className={`skill-tag ${p.techVariant}`} style={{ fontSize: '0.68rem', padding: '3px 9px' }}>{t}</span>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={() => setOpen(o => !o)}
          style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: p.accent,
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6, padding: 0,
          }}
        >
          <span style={{ display: 'inline-block', transform: open ? 'rotate(90deg)' : 'none', transition: 'transform 0.3s' }}>▶</span>
          {open ? 'Hide Case Study' : 'Read STAR Case Study'}
        </button>

        {p.github && (
          <a href={p.github} target="_blank" rel="noreferrer"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4, transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#fff'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >⌥ GitHub</a>
        )}

        {p.isStory && (
          <a href="/story" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: p.accent, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
            🔐 View Gallery
          </a>
        )}
      </div>

      {open && (
        <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: `1px solid ${p.accent}20` }}>
          <StarBlock label="Situation" color="#6b7280">{p.star.situation}</StarBlock>
          <StarBlock label="Task"      color={p.accent}>{p.star.task}</StarBlock>
          <StarBlock label="Action"    color="#fff">{p.star.action}</StarBlock>
          <StarBlock label="Result"    color="#00ff88">{p.star.result}</StarBlock>
          {p.lessonsLearned && <LessonsBlock text={p.lessonsLearned} accent={p.accent} />}
        </div>
      )}
    </div>
  )
}

export default function Projects() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" style={{ padding: '8rem 5vw', background: 'var(--bg-primary)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div className="reveal" style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: '1rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-cyan)', letterSpacing: '0.2em' }}>02 // PROJECTS</span>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>

        <div className="reveal" style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            Real Work. <span className="gradient-text">Real Impact.</span>
          </h2>
          <p style={{ marginTop: '0.6rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
            6 projects — click any card to expand the full STAR case study + personal Lessons Learned.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(480px, 1fr))', gap: '1.25rem' }}>
          {PROJECTS.map(p => <ProjectCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  )
}
