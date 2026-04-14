import { useNav } from '../NavContext'
import { C } from '../data/colors'
import { I } from '../data/icons'
import { PLATFORMS } from '../data/platforms'
import { TEAM } from '../data/team'
import { BackButton, Avatar } from '../components/Layout'

export default function PlatformDetailPage({ platformId }) {
  const nav = useNav()
  const p = PLATFORMS[platformId]
  if (!p) return <div style={{ padding: 80, textAlign: 'center' }}>Platform not found.</div>

  const members = [...TEAM.faculty, ...TEAM.staff, ...TEAM.students]
    .filter(m => m.platforms && m.platforms.includes(p.teamKey))

  return (
    <>
      {/* Hero */}
      <section style={{ background: p.hero, padding: '56px 0 48px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, transparent 100%)' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          <BackButton label="All Platforms" page="platforms" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 20, marginBottom: 8 }}>
            <div style={{ width: 48, height: 48, color: 'rgba(255,255,255,0.6)' }}>{I[p.icon]}</div>
            <span style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1.5, color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.1)', padding: '4px 12px', borderRadius: 4 }}>{p.badge}</span>
          </div>
          <h1 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 40, color: '#fff', marginBottom: 12 }}>{p.title}</h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 17, maxWidth: 700, lineHeight: 1.65 }}>{p.shortDesc}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20 }}>
            {p.tags.map((t, i) => (
              <span key={i} style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: 600, padding: '5px 14px', borderRadius: 5, border: '1px solid rgba(255,255,255,0.1)' }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Content + Sidebar */}
      <section style={{ padding: '56px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '7fr 4fr', gap: 48 }}>
          {/* Main content */}
          <div>
            {p.sections.map((sec, i) => (
              <div key={i} style={{ marginBottom: 36 }}>
                <h2 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 22, color: C.bd, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 4, height: 24, background: C.gold, borderRadius: 2 }} />
                  {sec.heading}
                </h2>
                <p style={{ color: C.g700, fontSize: 15.5, lineHeight: 1.75, paddingLeft: 14 }}>{sec.content}</p>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div>
            {/* Sponsors */}
            <div style={{ background: C.g50, borderRadius: 12, padding: 24, marginBottom: 20, border: `1px solid ${C.g200}` }}>
              <h3 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, color: C.g500, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14 }}>Sponsors & Partners</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {p.sponsors.map((s, i) => (
                  <div key={i} style={{ background: '#fff', border: `1px solid ${C.g200}`, borderRadius: 8, padding: '10px 18px', fontFamily: 'Montserrat', fontWeight: 600, fontSize: 13, color: C.g700 }}>{s}</div>
                ))}
              </div>
            </div>

            {/* Team */}
            <div style={{ background: C.g50, borderRadius: 12, padding: 24, border: `1px solid ${C.g200}` }}>
              <h3 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, color: C.g500, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14 }}>Team Members</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {members.map((m, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#fff', borderRadius: 8, padding: '10px 14px', border: `1px solid ${C.g200}` }}>
                    <Avatar initials={m.initials} size={34} color={m.color || C.blue} />
                    <div>
                      <div style={{ fontFamily: 'Montserrat', fontWeight: 600, fontSize: 13, color: C.bd }}>{m.name}</div>
                      <div style={{ fontSize: 11, color: C.g500 }}>{m.role}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => nav('team')} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer',
                color: C.blue, fontWeight: 600, fontSize: 13, marginTop: 16, padding: 0, fontFamily: 'Source Sans 3' }}>
                View full team <span style={{ width: 13, height: 13 }}>{I.arrow}</span>
              </button>
            </div>

            {/* Other platforms */}
            <div style={{ marginTop: 20 }}>
              <h3 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 13, color: C.g500, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Other Platforms</h3>
              {Object.values(PLATFORMS).filter(x => x.id !== platformId).map(x => (
                <button key={x.id} onClick={() => nav(`platform-${x.id}`)}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', background: C.g50, border: `1px solid ${C.g200}`, borderRadius: 10, padding: '14px 16px',
                    cursor: 'pointer', marginBottom: 8, transition: 'all 0.2s', fontFamily: 'Source Sans 3', textAlign: 'left' }}
                  onMouseOver={e => e.currentTarget.style.background = '#e8ecf2'} onMouseOut={e => e.currentTarget.style.background = C.g50}>
                  <div style={{ width: 28, height: 28, color: C.g500 }}>{I[x.icon]}</div>
                  <div>
                    <div style={{ fontFamily: 'Montserrat', fontWeight: 600, fontSize: 14, color: C.bd }}>{x.title}</div>
                    <div style={{ fontSize: 11, color: C.g500 }}>{x.badge}</div>
                  </div>
                  <span style={{ marginLeft: 'auto', width: 14, height: 14, color: C.g500 }}>{I.arrow}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VIDEOS ── */}
      {p.videos && p.videos.length > 0 && (
        <section style={{ padding: '56px 0', background: C.g50, borderTop: `1px solid ${C.g200}` }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <span style={{ width: 22, height: 22, color: C.blue }}>{I.play}</span>
              <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: C.blue, fontFamily: 'Montserrat' }}>Videos</span>
              <div style={{ width: 40, height: 2, background: C.gold }} />
            </div>
            <h2 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 26, color: C.bd, marginBottom: 32 }}>
              {p.title} — Research Demonstrations
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: p.videos.length === 1 ? '1fr' : p.videos.length === 2 ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
              gap: 28,
            }}>
              {p.videos.map((v, i) => (
                <div key={i} style={{ background: '#fff', borderRadius: 14, overflow: 'hidden', border: `1px solid ${C.g200}`, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                  <div style={{ position: 'relative', paddingTop: '56.25%' /* 16:9 */ }}>
                    <iframe
                      src={`https://www.youtube.com/embed/${v.id}${v.start ? `?start=${v.start}` : ''}`}
                      title={v.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                    />
                  </div>
                  <div style={{ padding: '18px 20px 20px' }}>
                    <h3 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 15, color: C.bd, marginBottom: 6, lineHeight: 1.35 }}>{v.title}</h3>
                    <p style={{ color: C.g500, fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
