import { useState } from 'react'
import { useNav } from '../NavContext'
import { C } from '../data/colors'
import { I } from '../data/icons'

// ─── TOP BAR ────────────────────────────────────────────────
export function TopBar() {
  return (
    <div style={{ background: '#fff', borderBottom: '1px solid #dde2e8' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'stretch', height: 52 }}>
        <div style={{ display: 'flex', alignItems: 'center', paddingLeft: 24 }}>
          <img
            src="https://engineering.buffalo.edu/v-115108bf8c06a33aa969701ec9b620/etc.clientlibs/wci/components/block/header/clientlibs/resources/ub-logo-blue-horizontal-group.svg"
            alt="University at Buffalo"
            style={{ height: 30 }}
          />
        </div>
        {/* Angled dark panel — mirrors UB's "School of Engineering and Applied Sciences" chevron */}
        <div style={{ display: 'flex', alignItems: 'center', background: C.bdr,
          clipPath: 'polygon(20px 0%, 100% 0%, 100% 100%, 0% 100%)',
          paddingLeft: 44, paddingRight: 24, gap: 0 }}>
          {[["School of Engineering", "https://engineering.buffalo.edu/"], ["CSE Department", "https://engineering.buffalo.edu/computer-science-engineering.html"], ["UB Home", "https://www.buffalo.edu/"]].map(([t, u], i) => (
            <a key={i} href={u} target="_blank" rel="noreferrer"
              style={{ color: 'rgba(255,255,255,0.78)', padding: '0 14px', fontSize: 12.5,
                borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.12)' : 'none',
                transition: 'color 0.2s', textDecoration: 'none', whiteSpace: 'nowrap' }}
              onMouseOver={e => e.target.style.color = C.gold}
              onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.78)'}>{t}</a>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── HEADER ─────────────────────────────────────────────────
export function Header({ current }) {
  const nav = useNav()
  const [mob, setMob] = useState(false)
  const items = [['home', 'Home'], ['platforms', 'Platforms'], ['team', 'Team'], ['news', 'News'], ['contact', 'Contact']]
  const isActive = (id) => current === id || (current.startsWith('platform-') && id === 'platforms')

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 1000, boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
      {/* Lab Identity Banner */}
      <div style={{ background: C.blue }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 90 }}>
          <button onClick={() => nav('home')} style={{ display: 'flex', alignItems: 'center', gap: 16, background: 'none', border: 'none', cursor: 'pointer' }}>
            <div style={{ width: 52, height: 52, background: C.gold, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Montserrat', fontWeight: 900, color: C.bd, fontSize: 15, boxShadow: '0 3px 10px rgba(255,184,28,0.35)', flexShrink: 0 }}>CV</div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 28, color: '#fff', lineHeight: 1.15 }}>CAVAS Lab</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Connected & Autonomous Vehicle Applications & Systems</div>
            </div>
          </button>
          <div className="dNav" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <a href="https://ubwp.buffalo.edu/cavas/" target="_blank" rel="noreferrer"
              style={{ padding: '9px 20px', border: '1.5px solid rgba(255,255,255,0.45)', color: '#fff', borderRadius: 4,
                fontSize: 13.5, fontWeight: 600, fontFamily: 'Source Sans 3', textDecoration: 'none', transition: 'background 0.2s' }}
              onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
              onMouseOut={e => e.currentTarget.style.background = 'transparent'}>UB Lab Page</a>
            <a href="https://engineering.buffalo.edu/computer-science-engineering.html" target="_blank" rel="noreferrer"
              style={{ padding: '9px 20px', background: '#4e8f28', color: '#fff', borderRadius: 4,
                fontSize: 13.5, fontWeight: 700, fontFamily: 'Source Sans 3', textDecoration: 'none', transition: 'background 0.2s' }}
              onMouseOver={e => e.currentTarget.style.background = '#3d7220'}
              onMouseOut={e => e.currentTarget.style.background = '#4e8f28'}>Give to CSE</a>
          </div>
          <button className="mobBtn" onClick={() => setMob(!mob)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: '#fff', width: 30, height: 30 }}>
            {mob ? I.close : I.menu}
          </button>
        </div>
      </div>

      {/* Navigation Tab Bar */}
      <nav style={{ background: '#fff', borderBottom: `3px solid ${C.g200}` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex' }} className="dNav">
          {items.map(([id, label]) => (
            <button key={id} onClick={() => { nav(id); setMob(false) }}
              style={{ background: 'transparent', border: 'none', cursor: 'pointer',
                padding: '14px 18px', color: isActive(id) ? C.blue : C.g700,
                fontWeight: isActive(id) ? 700 : 500, fontSize: 15,
                fontFamily: 'Source Sans 3', transition: 'all 0.2s',
                borderBottom: isActive(id) ? `3px solid ${C.blue}` : '3px solid transparent',
                marginBottom: -3 }}
              onMouseOver={e => { e.currentTarget.style.color = C.blue; if (!isActive(id)) e.currentTarget.style.borderBottomColor = C.g200 }}
              onMouseOut={e => { e.currentTarget.style.color = isActive(id) ? C.blue : C.g700; if (!isActive(id)) e.currentTarget.style.borderBottomColor = 'transparent' }}>{label}</button>
          ))}
        </div>
      </nav>

      {mob && (
        <div style={{ background: '#fff', padding: '8px 24px 16px', borderTop: `1px solid ${C.g200}`, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          {items.map(([id, label]) => (
            <button key={id} onClick={() => { nav(id); setMob(false) }}
              style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer',
                padding: '12px 0', color: isActive(id) ? C.blue : C.g700, fontSize: 16,
                fontFamily: 'Source Sans 3', fontWeight: isActive(id) ? 700 : 400,
                borderBottom: `1px solid ${C.g200}` }}>{label}</button>
          ))}
        </div>
      )}
    </header>
  )
}

// ─── FOOTER ─────────────────────────────────────────────────
export function Footer() {
  const nav = useNav()
  return (
    <footer style={{ background: '#1B1B1B', color: 'rgba(255,255,255,0.6)', padding: '48px 0 28px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr 1fr 1fr', gap: 36, marginBottom: 36 }}>
          <div>
            <div style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 19, color: '#fff', marginBottom: 8 }}>CAVAS Lab</div>
            <p style={{ fontSize: 13.5, lineHeight: 1.6 }}>Connected and Autonomous Vehicle Applications & Systems Laboratory — Dept. of Computer Science & Engineering, University at Buffalo, SUNY</p>
          </div>
          {[
            { title: 'Platforms', links: [['Lincoln MKZ', 'platform-lincoln'], ['Olli Bus', 'platform-olli'], ['iCAVE2', 'platform-icave2']] },
            { title: 'Lab', links: [['Team', 'team'], ['News', 'news'], ['Contact', 'contact']] },
          ].map((col, ci) => (
            <div key={ci}>
              <h5 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.3, color: 'rgba(255,255,255,0.3)', marginBottom: 14 }}>{col.title}</h5>
              {col.links.map(([label, page], i) => (
                <button key={i} onClick={() => nav(page)} style={{ display: 'block', background: 'none', border: 'none', cursor: 'pointer',
                  color: 'rgba(255,255,255,0.55)', fontSize: 13.5, marginBottom: 7, padding: 0, fontFamily: 'Source Sans 3', textAlign: 'left', transition: 'color 0.2s' }}
                  onMouseOver={e => e.target.style.color = C.gold} onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.55)'}>{label}</button>
              ))}
            </div>
          ))}
          <div>
            <h5 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.3, color: 'rgba(255,255,255,0.3)', marginBottom: 14 }}>UB Links</h5>
            {[['UB Engineering', 'https://engineering.buffalo.edu/'], ['CSE Dept', 'https://engineering.buffalo.edu/computer-science-engineering.html'], ['UB Home', 'https://www.buffalo.edu/']].map(([l, u], i) => (
              <a key={i} href={u} target="_blank" rel="noreferrer" style={{ display: 'block', color: 'rgba(255,255,255,0.55)', fontSize: 13.5, marginBottom: 7, transition: 'color 0.2s' }}
                onMouseOver={e => e.target.style.color = C.gold} onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.55)'}>{l}</a>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, flexWrap: 'wrap', gap: 10 }}>
          <span style={{ fontFamily: 'Montserrat', fontWeight: 600, color: 'rgba(255,255,255,0.35)' }}>University at Buffalo. The State University of New York.</span>
          <div style={{ display: 'flex', gap: 20 }}>
            <a href="https://www.buffalo.edu/administrative-services/policy-compliance-and-internal-controls/policy/ub-policy-lib/privacy.html" target="_blank" rel="noreferrer"
              style={{ color: 'rgba(255,255,255,0.35)', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = C.gold} onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>Privacy</a>
            <a href="https://www.buffalo.edu/access/help.html" target="_blank" rel="noreferrer"
              style={{ color: 'rgba(255,255,255,0.35)', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = C.gold} onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── SMALL UI COMPONENTS ────────────────────────────────────

export function PageHero({ label, title, subtitle, children }) {
  return (
    <section style={{ background: 'linear-gradient(135deg, #002A54, #005BBB)', padding: '60px 0 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <SectionLabel label={label} light />
        <h1 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 38, color: '#fff', marginBottom: 12 }}>{title}</h1>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 17, maxWidth: 680, lineHeight: 1.65 }}>{subtitle}</p>
        {children}
      </div>
    </section>
  )
}

export function SectionLabel({ label, light }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
      <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: light ? 'rgba(255,255,255,0.5)' : C.blue, fontFamily: 'Montserrat' }}>{label}</span>
      <div style={{ width: 40, height: 2, background: C.gold }} />
    </div>
  )
}

export function Tag({ children }) {
  return <span style={{ background: C.bl, color: C.blue, fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 5 }}>{children}</span>
}

export function CatBadge({ cat }) {
  const map = { Funding: { bg: C.gl, c: '#92610A' }, Milestone: { bg: '#E0F7F8', c: '#006B73' }, Research: { bg: C.bl, c: C.blue } }
  const s = map[cat] || map.Research
  return <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 11px', borderRadius: 20, background: s.bg, color: s.c }}>{cat}</span>
}

export function Btn({ children, variant = 'primary', onClick, style: sx }) {
  const base = { display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 26px', borderRadius: 8, fontWeight: 600, fontSize: 15, border: 'none', cursor: 'pointer', transition: 'all 0.25s', fontFamily: 'Source Sans 3' }
  const v = {
    primary: { background: C.gold, color: C.bdr },
    outline: { background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.35)' },
    ghost: { background: 'transparent', color: C.blue, border: `2px solid ${C.blue}` },
  }
  return <button onClick={onClick} style={{ ...base, ...v[variant], ...sx }}>{children}</button>
}

export function Avatar({ initials, size = 52, color = C.blue }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: `linear-gradient(135deg, ${color}, ${C.bd})`, flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Montserrat', fontWeight: 700, fontSize: size * 0.34, color: '#fff' }}>
      {initials}
    </div>
  )
}

export function PersonCard({ m, compact }) {
  return (
    <div style={{ background: '#fff', borderRadius: 12, padding: compact ? 16 : 24, border: `1px solid ${C.g200}`, transition: 'all 0.25s' }}
      onMouseOver={e => { e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.07)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseOut={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none' }}>
      <div style={{ display: 'flex', gap: compact ? 12 : 18, alignItems: compact ? 'center' : 'flex-start' }}>
        <Avatar initials={m.initials} size={compact ? 44 : 60} color={m.color || C.blue} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: compact ? 14 : 17, color: C.bd, marginBottom: 2 }}>{m.name}</h3>
          <div style={{ color: C.blue, fontWeight: 600, fontSize: compact ? 11 : 12.5, marginBottom: 4 }}>{m.role || m.org}</div>
          {m.dept && <p style={{ color: C.g500, fontSize: 12.5, lineHeight: 1.4, margin: 0 }}>{m.dept}</p>}
          {m.email && (
            <a href={`mailto:${m.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: C.blue, fontSize: 12, fontWeight: 500, marginTop: 4 }}>
              <span style={{ width: 12, height: 12 }}>{I.mail}</span> {m.email}
            </a>
          )}
          {m.platforms && !compact && (
            <div style={{ display: 'flex', gap: 4, marginTop: 8, flexWrap: 'wrap' }}>
              {m.platforms.map((p, i) => {
                const colors = { Lincoln: { bg: C.bl, c: C.blue }, Olli: { bg: '#E0F7F8', c: '#006B73' }, 'iCAVE2': { bg: C.gl, c: '#92610A' } }
                const s = colors[p] || colors.Lincoln
                return <span key={i} style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, padding: '2px 8px', borderRadius: 4, background: s.bg, color: s.c }}>{p}</span>
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function BackButton({ label, page }) {
  const nav = useNav()
  return (
    <button onClick={() => nav(page)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
      color: 'rgba(255,255,255,0.8)', padding: '8px 16px', borderRadius: 6, cursor: 'pointer', fontSize: 13, fontWeight: 500, fontFamily: 'Source Sans 3', marginTop: 16, transition: 'all 0.2s' }}
      onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
      onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}>
      <span style={{ width: 14, height: 14 }}>{I.back}</span> {label}
    </button>
  )
}
