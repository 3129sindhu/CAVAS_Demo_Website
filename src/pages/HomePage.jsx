import { useNav } from '../NavContext'
import { C } from '../data/colors'
import { I } from '../data/icons'
import { PLATFORMS } from '../data/platforms'
import { NEWS } from '../data/news'
import { SectionLabel, Btn, CatBadge, Tag } from '../components/Layout'

export default function HomePage() {
  const nav = useNav()

  return (
    <>
      {/* ── HERO ── */}
      <section style={{ position: 'relative', background: 'linear-gradient(135deg, #002A54 0%, #005BBB 45%, #0074E0 100%)', minHeight: 520, display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 75% 50%, rgba(255,184,28,0.07) 0%, transparent 55%)' }} />
        <div style={{ position: 'absolute', inset: 0, opacity: 0.035, backgroundImage: 'linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)', backgroundSize: '64px 64px' }} />
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: 40 }}>
          <div style={{ maxWidth: 600 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,184,28,0.12)', border: '1px solid rgba(255,184,28,0.25)',
              color: C.gold, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 2, padding: '7px 16px', borderRadius: 24, marginBottom: 22 }}>
              <span style={{ width: 7, height: 7, background: C.gold, borderRadius: '50%', animation: 'pulse 2s infinite' }} /> UB Research Lab
            </div>
            <h1 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 44, lineHeight: 1.12, color: '#fff', marginBottom: 18 }}>
              Advancing <span style={{ color: C.gold }}>Connected & Autonomous</span> Vehicle Research
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 17, lineHeight: 1.7, marginBottom: 30 }}>
              Developing next-generation evaluation instruments and autonomous driving platforms at the University at Buffalo — bridging the gap between simulation and real-world testing.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Btn onClick={() => nav('platforms')}>Explore Platforms →</Btn>
              <Btn variant="outline" onClick={() => nav('team')}>Meet the Team</Btn>
            </div>
          </div>
          <div className="heroVis" style={{ flex: 1, minWidth: 280, display: 'flex', justifyContent: 'center' }}>
            <svg viewBox="0 0 360 280" fill="none" style={{ width: '100%', maxWidth: 380 }}>
              <rect x="20" y="200" width="320" height="35" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <line x1="40" y1="218" x2="340" y2="218" stroke="rgba(255,255,255,0.06)" strokeWidth="2" strokeDasharray="18 10" />
              <rect x="80" y="160" width="200" height="55" rx="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
              <rect x="120" y="132" width="120" height="35" rx="7" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
              <circle cx="130" cy="218" r="14" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
              <circle cx="230" cy="218" r="14" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
              <circle cx="180" cy="125" r="5" fill={C.teal} opacity="0.9" />
              <circle cx="180" cy="125" r="18" fill="none" stroke={C.teal} strokeWidth="0.8" opacity="0.3">
                <animate attributeName="r" values="18;32;18" dur="2.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.3;0.08;0.3" dur="2.5s" repeatCount="indefinite" />
              </circle>
              {[-45, -20, 0, 20, 45].map((a, i) => (
                <line key={i} x1="180" y1="125" x2={180 + Math.sin(a * Math.PI / 180) * 75} y2={125 - Math.cos(a * Math.PI / 180) * 65}
                  stroke={C.teal} strokeWidth="0.5" opacity="0.12" strokeDasharray="3 3">
                  <animate attributeName="opacity" values="0.08;0.2;0.08" dur={`${2 + i * 0.4}s`} repeatCount="indefinite" />
                </line>
              ))}
              {[40, 55, 70, 85].map((y, i) => (
                <rect key={i} x="270" y={y} width={50 - i * 8} height="8" rx="2" fill={i % 2 === 0 ? 'rgba(0,163,173,0.12)' : 'rgba(255,184,28,0.1)'}>
                  <animate attributeName="opacity" values="0.3;0.7;0.3" dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
                </rect>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: C.bdr }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
          {[["4", "Research Platforms"], ["$790K+", "CAVE Funding"], ["20+", "Researchers"], ["5-in-1", "iCAVE2 Instrument"]].map(([n, l], i) => (
            <div key={i} style={{ padding: '34px 24px', textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.08)' : 'none', transition: 'background 0.3s' }}
              onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
              <div style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 38, color: C.gold, lineHeight: 1 }}>{n}</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13.5, marginTop: 8, fontWeight: 500 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section style={{ padding: '72px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>

            {/* Left — mission */}
            <div>
              <SectionLabel label="About the Lab" />
              <h2 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 30, color: C.bd, marginBottom: 18, lineHeight: 1.2 }}>
                UB's Connected & Autonomous Vehicle Research Lab
              </h2>
              <p style={{ color: C.g700, fontSize: 16, lineHeight: 1.75, marginBottom: 16 }}>
                The CAVAS Lab (Connected and Autonomous Vehicle Applications & Systems) at the University at Buffalo addresses critical research challenges in connected and autonomous vehicle technologies. Although surface transportation systems are indispensable for our society, alarming statistics on accidents, congestion, fuel consumption, and emissions have raised serious concerns.
              </p>
              <p style={{ color: C.g700, fontSize: 16, lineHeight: 1.75, marginBottom: 28 }}>
                While CV/AV technologies promise transformative improvements, many open research challenges remain. New systems must be rigorously evaluated and validated before deployment — CAVAS builds the instruments, vehicles, and digital twins that make this possible.
              </p>
              <a href="https://ubwp.buffalo.edu/cavas/" target="_blank" rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: C.blue, fontWeight: 700, fontSize: 15, fontFamily: 'Source Sans 3', textDecoration: 'none' }}
                onMouseOver={e => e.currentTarget.style.textDecoration = 'underline'}
                onMouseOut={e => e.currentTarget.style.textDecoration = 'none'}>
                Visit the official CAVAS website <span style={{ width: 14, height: 14 }}>{I.arrow}</span>
              </a>
            </div>

            {/* Right — focus areas */}
            <div>
              <h3 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, color: C.g500, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 20 }}>Research Focus Areas</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { icon: I.car,     title: 'Safety & Validation',         desc: 'Rigorous evaluation of AV systems under rare, extreme, and real-world traffic scenarios before public deployment.' },
                  { icon: I.monitor, title: 'Simulation & Digital Twins',  desc: 'High-fidelity virtual replicas of physical test environments for safe, scalable, and repeatable AV testing.' },
                  { icon: I.twin,    title: 'Connected Vehicles (V2X)',     desc: 'Wireless communication models for vehicle-to-everything interactions, co-simulated with traffic and network simulators.' },
                  { icon: I.users,   title: 'Human-Automation Interaction', desc: 'Studying how human drivers, passengers, and pedestrians interact with increasingly autonomous systems.' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: '18px 20px', borderRadius: 10, border: `1px solid ${C.g200}`, background: C.g50, transition: 'all 0.2s' }}
                    onMouseOver={e => { e.currentTarget.style.borderColor = C.blue; e.currentTarget.style.background = C.bl }}
                    onMouseOut={e => { e.currentTarget.style.borderColor = C.g200; e.currentTarget.style.background = C.g50 }}>
                    <div style={{ width: 22, height: 22, color: C.blue, flexShrink: 0, marginTop: 2 }}>{item.icon}</div>
                    <div>
                      <div style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, color: C.bd, marginBottom: 4 }}>{item.title}</div>
                      <div style={{ color: C.g500, fontSize: 13.5, lineHeight: 1.55 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* NSF / Funding callout bar */}
          <div style={{ marginTop: 56, background: C.bl, borderRadius: 12, padding: '28px 36px', display: 'flex', alignItems: 'center', gap: 32, flexWrap: 'wrap', border: `1px solid ${C.g200}` }}>
            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 16, color: C.bd, marginBottom: 4 }}>NSF MRI Award #1626374</div>
              <div style={{ color: C.g500, fontSize: 14 }}>$1.2 million grant supporting the iCAVE2 instrument — the first-of-its-kind integrated CV/AV evaluation platform.</div>
            </div>
            <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
              {[['NSF', 'Primary Funder'], ['NYSERDA', 'Energy Research'], ['NYSDOT', 'Transportation'], ['USDOT', 'Federal']].map(([name, role], i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 16, color: C.blue }}>{name}</div>
                  <div style={{ fontSize: 11, color: C.g500, marginTop: 2 }}>{role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PLATFORM CARDS ── */}
      <section style={{ padding: '72px 0', background: C.g50 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          <SectionLabel label="Our Platforms" />
          <h2 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 30, color: C.bd, marginBottom: 8 }}>Research Vehicles & Instruments</h2>
          <p style={{ color: C.g500, fontSize: 16, marginBottom: 36, maxWidth: 550 }}>Click on any platform to explore its technical details, team members, and capabilities.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 24 }}>
            {Object.values(PLATFORMS).map(p => (
              <div key={p.id} onClick={() => nav(`platform-${p.id}`)}
                style={{ background: '#fff', borderRadius: 14, overflow: 'hidden', cursor: 'pointer', border: `1px solid ${C.g200}`, transition: 'all 0.35s' }}
                onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 14px 40px rgba(0,0,0,0.1)' }}
                onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}>
                <div style={{ height: 180, background: p.hero, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <div style={{ width: 44, height: 44, color: 'rgba(255,255,255,0.5)' }}>{I[p.icon]}</div>
                  <span style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(0,0,0,0.4)', color: '#fff', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, padding: '4px 10px', borderRadius: 4 }}>{p.badge}</span>
                </div>
                <div style={{ padding: 24 }}>
                  <h3 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 20, color: C.bd, marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ color: C.g500, fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>{p.shortDesc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
                    {p.tags.slice(0, 4).map((t, i) => <Tag key={i}>{t}</Tag>)}
                  </div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: C.blue, fontWeight: 600, fontSize: 14 }}>
                    View details <span style={{ width: 14, height: 14 }}>{I.arrow}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWS PREVIEW ── */}
      <section style={{ padding: '72px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
            <div>
              <SectionLabel label="Latest Updates" />
              <h2 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 30, color: C.bd }}>News & Events</h2>
            </div>
            <Btn variant="ghost" onClick={() => nav('news')} style={{ fontSize: 14, padding: '10px 18px' }}>All News →</Btn>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 20 }}>
            {NEWS.slice(0, 2).map((n, i) => (
              <div key={i} style={{ background: C.g50, borderRadius: 12, padding: 28, borderLeft: `4px solid ${n.cat === 'Funding' ? C.gold : C.teal}`, transition: 'box-shadow 0.3s' }}
                onMouseOver={e => e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.06)'} onMouseOut={e => e.currentTarget.style.boxShadow = 'none'}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ fontSize: 12, color: C.g500, fontWeight: 600 }}>{n.date}</span>
                  <CatBadge cat={n.cat} />
                </div>
                <h3 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 17, color: C.bd, marginBottom: 8, lineHeight: 1.35 }}>{n.title}</h3>
                <p style={{ color: C.g500, fontSize: 14, lineHeight: 1.6 }}>{n.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '72px 0', background: 'linear-gradient(135deg, #005BBB, #002A54)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 70%, rgba(255,184,28,0.05) 0%, transparent 50%)' }} />
        <div style={{ maxWidth: 700, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontFamily: 'Montserrat', fontWeight: 800, fontSize: 30, color: '#fff', marginBottom: 12 }}>Interested in Our Research?</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 1.65, marginBottom: 32 }}>We're looking for motivated students, collaborators, and industry partners passionate about autonomous vehicles.</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Btn onClick={() => nav('contact')}>Contact Us →</Btn>
            <Btn variant="outline" onClick={() => nav('team')}>View Team</Btn>
          </div>
        </div>
      </section>
    </>
  )
}
