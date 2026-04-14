import { useNav } from '../NavContext'
import { C } from '../data/colors'
import { I } from '../data/icons'
import { PLATFORMS } from '../data/platforms'
import { PageHero, Tag } from '../components/Layout'

export default function PlatformsPage() {
  const nav = useNav()

  return (
    <>
      <PageHero label="Research Infrastructure" title="Our Platforms"
        subtitle="Explore each platform in depth — click on a platform to see its technical details, team, and capabilities." />

      <section style={{ padding: '64px 0', background: C.g50 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 32 }}>
          {Object.values(PLATFORMS).map((p) => (
            <div key={p.id} onClick={() => nav(`platform-${p.id}`)}
              style={{ display: 'grid', gridTemplateColumns: '340px 1fr', background: '#fff', borderRadius: 16, overflow: 'hidden', cursor: 'pointer',
                border: `1px solid ${C.g200}`, transition: 'all 0.35s' }}
              onMouseOver={e => { e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
              onMouseOut={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none' }}>
              <div style={{ background: p.hero, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, minHeight: 240 }}>
                <div style={{ width: 56, height: 56, color: 'rgba(255,255,255,0.5)', marginBottom: 16 }}>{I[p.icon]}</div>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1.5 }}>{p.badge}</span>
              </div>
              <div style={{ padding: 36 }}>
                <h2 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 26, color: C.bd, marginBottom: 10 }}>{p.title}</h2>
                <p style={{ color: C.g500, fontSize: 15, lineHeight: 1.65, marginBottom: 20 }}>{p.shortDesc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                  {p.tags.map((t, i) => <Tag key={i}>{t}</Tag>)}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {p.sponsors.map((s, i) => (
                      <span key={i} style={{ fontSize: 11, fontWeight: 600, color: C.g500, background: C.g100, padding: '3px 10px', borderRadius: 4 }}>{s}</span>
                    ))}
                  </div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: C.blue, fontWeight: 600, fontSize: 14 }}>
                    View full details <span style={{ width: 14, height: 14 }}>{I.arrow}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
