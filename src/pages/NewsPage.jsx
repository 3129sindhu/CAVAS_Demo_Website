import { NEWS } from '../data/news'
import { C } from '../data/colors'
import { PageHero, CatBadge } from '../components/Layout'

export default function NewsPage() {
  return (
    <>
      <PageHero label="Updates" title="News & Events"
        subtitle="Milestones, funding announcements, and research updates from the CAVAS Lab." />

      <section style={{ padding: '56px 0 80px', background: C.g50 }}>
        <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 24px' }}>
          {NEWS.map((n, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 14, padding: 32, marginBottom: 18, border: `1px solid ${C.g200}`,
              borderLeft: `5px solid ${n.cat === 'Funding' ? C.gold : n.cat === 'Milestone' ? C.teal : C.blue}`, transition: 'box-shadow 0.3s' }}
              onMouseOver={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.06)'}
              onMouseOut={e => e.currentTarget.style.boxShadow = 'none'}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontSize: 13, color: C.g500, fontWeight: 600 }}>{n.date}</span>
                <CatBadge cat={n.cat} />
              </div>
              <h2 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 20, color: C.bd, marginBottom: 10, lineHeight: 1.35 }}>{n.title}</h2>
              <p style={{ color: C.g500, fontSize: 15, lineHeight: 1.65 }}>{n.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
