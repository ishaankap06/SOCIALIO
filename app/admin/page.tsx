'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/AppContext'
import Navbar from '@/components/Navbar'

type Filter = 'all' | 'pending' | 'approved' | 'rejected'

export default function AdminPage() {
  const { user, events, approveEvent, rejectEvent } = useApp()
  const router = useRouter()
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    if (!user) router.push('/login')
    else if (!user.isAdmin) router.push('/explore')
  }, [user, router])

  if (!user || !user.isAdmin) return null

  const filtered = events.filter(e => filter === 'all' ? true : e.status === filter)
  const counts = {
    all: events.length,
    pending: events.filter(e => e.status === 'pending').length,
    approved: events.filter(e => e.status === 'approved').length,
    rejected: events.filter(e => e.status === 'rejected').length,
  }

  const filterConfig: { key: Filter; label: string; color: string }[] = [
    { key: 'all', label: 'All Events', color: '#666' },
    { key: 'pending', label: 'Pending', color: '#f0b429' },
    { key: 'approved', label: 'Approved', color: '#22c55e' },
    { key: 'rejected', label: 'Rejected', color: '#ef4444' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#080808' }}>
      <Navbar />

      <div
        style={{
          background: 'linear-gradient(135deg, rgba(230,53,53,0.08), rgba(212,36,110,0.04))',
          borderBottom: '1px solid rgba(230,53,53,0.1)',
          padding: '40px 0 36px',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(230,53,53,0.1)',
                border: '1px solid rgba(230,53,53,0.2)',
                borderRadius: 100,
                padding: '6px 16px',
              }}
            >
              <span className="glow-dot" />
              <span style={{ fontSize: 10, fontFamily: 'var(--font-display)', fontWeight: 800, color: '#e63535', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                Administrator Access
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <h1 className="font-display" style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 8 }}>
                Admin <span className="gradient-text">Dashboard</span>
              </h1>
              <p style={{ color: '#444', fontSize: 14 }}>Review and manage event submissions</p>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {[
                { n: counts.pending, label: 'Awaiting Review', color: '#f0b429' },
                { n: counts.approved, label: 'Live Events', color: '#22c55e' },
              ].map(s => (
                <div key={s.label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid #1e1e1e', borderRadius: 14, padding: '14px 20px', textAlign: 'center', minWidth: 120 }}>
                  <div className="font-display" style={{ fontSize: 28, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.n}</div>
                  <div style={{ fontSize: 11, color: '#444', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '36px 28px 60px' }}>
        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
          {filterConfig.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              style={{
                padding: '8px 20px',
                borderRadius: 10,
                fontSize: 12,
                cursor: 'pointer',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                border: `1px solid ${filter === f.key ? `${f.color}40` : '#1e1e1e'}`,
                background: filter === f.key ? `${f.color}12` : 'transparent',
                color: filter === f.key ? f.color : '#444',
                transition: 'all 0.2s',
              }}
            >
              {f.label}
              <span
                style={{
                  marginLeft: 8,
                  background: filter === f.key ? `${f.color}25` : '#1a1a1a',
                  color: filter === f.key ? f.color : '#333',
                  borderRadius: 6,
                  padding: '1px 7px',
                  fontSize: 11,
                }}
              >
                {counts[f.key]}
              </span>
            </button>
          ))}
        </div>

        {/* Events list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.length === 0 ? (
            <div style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: 16, padding: '60px', textAlign: 'center', color: '#333' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
              <p className="font-display" style={{ fontWeight: 600, color: '#444' }}>No events here</p>
            </div>
          ) : (
            filtered.map((event, i) => (
              <div
                key={event.id}
                className="animate-fade-up"
                style={{
                  animationDelay: `${i * 0.03}s`,
                  background: '#0d0d0d',
                  border: `1px solid ${event.status === 'pending' ? 'rgba(240,180,41,0.15)' : '#1a1a1a'}`,
                  borderRadius: 16,
                  padding: '18px 22px',
                  display: 'flex',
                  gap: 16,
                  alignItems: 'center',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = '#111'
                  ;(e.currentTarget as HTMLElement).style.borderColor = '#252525'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = '#0d0d0d'
                  ;(e.currentTarget as HTMLElement).style.borderColor = event.status === 'pending' ? 'rgba(240,180,41,0.15)' : '#1a1a1a'
                }}
              >
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <img src={event.image} alt="" style={{ width: 72, height: 72, borderRadius: 12, objectFit: 'cover', border: '1px solid #1e1e1e' }} />
                  {event.status === 'pending' && (
                    <div style={{ position: 'absolute', inset: 0, borderRadius: 12, border: '2px solid rgba(240,180,41,0.4)' }} />
                  )}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                    <h3 className="font-display" style={{ fontWeight: 700, color: '#ddd', fontSize: 15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {event.title}
                    </h3>
                    <span className={`badge-${event.status}`}>
                      {event.status === 'pending' ? '⏳ Pending' : event.status === 'approved' ? '✓ Live' : '✕ Rejected'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 12, color: '#444' }}>by {event.organizer}</span>
                    <span style={{ fontSize: 12, color: '#333' }}>·</span>
                    <span style={{ fontSize: 12, color: '#444' }}>📍 {event.location}</span>
                    <span style={{ fontSize: 12, color: '#333' }}>·</span>
                    <span style={{ fontSize: 12, color: '#444' }}>🏷 {event.category}</span>
                    <span style={{ fontSize: 12, color: '#333' }}>·</span>
                    <span style={{ fontSize: 12, color: '#444' }}>📅 {new Date(event.date).toLocaleDateString('en-IN')}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  {event.status !== 'approved' && (
                    <button
                      onClick={() => approveEvent(event.id)}
                      style={{
                        padding: '9px 18px',
                        borderRadius: 10,
                        fontSize: 12,
                        cursor: 'pointer',
                        background: 'rgba(34,197,94,0.1)',
                        color: '#22c55e',
                        border: '1px solid rgba(34,197,94,0.25)',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(34,197,94,0.2)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(34,197,94,0.1)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
                    >
                      ✓ Approve
                    </button>
                  )}
                  {event.status !== 'rejected' && (
                    <button
                      onClick={() => rejectEvent(event.id)}
                      style={{
                        padding: '9px 18px',
                        borderRadius: 10,
                        fontSize: 12,
                        cursor: 'pointer',
                        background: 'rgba(230,53,53,0.08)',
                        color: '#e63535',
                        border: '1px solid rgba(230,53,53,0.2)',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(230,53,53,0.15)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(230,53,53,0.08)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
                    >
                      ✕ Reject
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
