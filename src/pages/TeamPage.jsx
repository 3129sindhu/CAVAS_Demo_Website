import { useState } from 'react'
import { TEAM } from '../data/team'
import { C } from '../data/colors'
import { PageHero, PersonCard } from '../components/Layout'

export default function TeamPage() {
  const [filter, setFilter] = useState('all')
  const tabs = ['all', 'faculty', 'staff', 'students', 'collaborators']
  const titles = { faculty: 'Faculty & Principal Investigators', staff: 'Staff & Engineers', students: 'Graduate & Undergraduate Students', collaborators: 'External Collaborators' }

  return (
    <>
      <PageHero label="People" title="Our Team"
        subtitle="A multidisciplinary team of faculty, engineers, and students from Computer Science, Civil Engineering, and industry partners." />

      <section style={{ padding: '48px 0 80px', background: C.g50 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          {/* Filter tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 36, flexWrap: 'wrap' }}>
            {tabs.map(t => (
              <button key={t} onClick={() => setFilter(t)}
                style={{ padding: '8px 20px', borderRadius: 20, fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Source Sans 3',
                  background: filter === t ? C.blue : '#fff', color: filter === t ? '#fff' : C.g700, border: `1px solid ${filter === t ? C.blue : C.g300}` }}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          {['faculty', 'staff', 'students', 'collaborators'].filter(g => filter === 'all' || filter === g).map(g => (
            <div key={g} style={{ marginBottom: 40 }}>
              <h2 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 21, color: C.bd, marginBottom: 18, paddingBottom: 10, borderBottom: `2px solid ${C.g200}` }}>{titles[g]}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: g === 'faculty' ? 'repeat(2,1fr)' : 'repeat(3,1fr)', gap: 14 }}>
                {TEAM[g].map((m, i) => <PersonCard key={i} m={m} compact={g !== 'faculty'} />)}
              </div>
            </div>
          ))}

          {(filter === 'all' || filter === 'collaborators') && TEAM.past.length > 0 && (
            <div>
              <h3 style={{ fontFamily: 'Montserrat', fontWeight: 600, fontSize: 17, color: C.g500, marginBottom: 14 }}>Past Members</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
                {TEAM.past.map((m, i) => <PersonCard key={i} m={m} compact />)}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
