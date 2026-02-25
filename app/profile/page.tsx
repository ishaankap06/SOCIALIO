'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useApp } from '@/lib/AppContext'
import Navbar from '@/components/Navbar'

export default function ProfilePage() {
  const { user, events, joinedEventIds } = useApp()
  const router = useRouter()

  useEffect(() => {
    if (!user) router.push('/login')
    else if (user.isAdmin) router.push('/admin')
  }, [user, router])

  if (!user || user.isAdmin) return null

  const createdEvents = events.filter(e => e.organizer === user.name)
  const joinedEvents = events.filter(e => joinedEventIds.includes(e.id))

  const statusColor = (s: string) =>
    s === 'approved' ? '#22c55e' : s === 'rejected' ? '#ef4444' : '#f0b429'
  const statusBg = (s: string) =>
    s === 'approved' ? 'rgba(34,197,94,0.08)' : s === 'rejected' ? 'rgba(239,68,68,0.08)' : 'rgba(240,180,41,0.08)'
  const statusLabel = (s: string) =>
    s === 'approved' ? '✓ Live' : s === 'rejected' ? '✕ Rejected' : '⏳ Pending'

  return (
    <div style={{ minHeight: '100vh', background: '#080808' }}>
      <Navbar />

      {/* Banner */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            height: 200,
            background: 'linear-gradient(135deg, #1a0505 0%, #0f0808 30%, #080808 60%, #0a0510 100%)',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'linear-gradient(rgba(230,53,53,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(230,53,53,0.04) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '30%',
              transform: 'translate(-50%,-50%)',
              width: 400,
              height: 300,
              background: 'radial-gradient(ellipse, rgba(230,53,53,0.12) 0%, transparent 65%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background: 'linear-gradient(90deg, transparent, rgba(230,53,53,0.4), rgba(212,36,110,0.3), transparent)',
            }}
          />
        </div>

        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 28px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 22, marginTop: -52, marginBottom: 32, flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <img
                src={user.avatar}
                alt={user.name}
                style={{ width: 104, height: 104, borderRadius: '50%', border: '4px solid #080808', background: '#1a1a1a', boxShadow: '0 0 0 1px #1e1e1e' }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 4,
                  right: 4,
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: '#22c55e',
                  border: '3px solid #080808',
                }}
              />
            </div>

            <div style={{ flex: 1, paddingBottom: 4, minWidth: 200 }}>
              <h1 className="font-display" style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.03em', color: '#efefef', marginBottom: 4 }}>
                {user.name}
              </h1>
              <p style={{ color: '#444', fontSize: 13, marginBottom: 8 }}>{user.email}</p>
              <p style={{ color: '#666', fontSize: 14, maxWidth: 420 }}>{user.bio}</p>
            </div>

            <div style={{ display: 'flex', gap: 0, border: '1px solid #1a1a1a', borderRadius: 16, overflow: 'hidden', background: '#0d0d0d' }}>
              {[
                { val: user.followers, label: 'Followers' },
                { val: createdEvents.length, label: 'Created' },
                { val: joinedEvents.length, label: 'Joined' },
              ].map((s, i) => (
                <div key={s.label} style={{ padding: '16px 24px', textAlign: 'center', borderRight: i < 2 ? '1px solid #1a1a1a' : 'none' }}>
                  <div className="font-display" style={{ fontSize: 24, fontWeight: 800, color: '#efefef', lineHeight: 1 }}>{s.val}</div>
                  <div style={{ fontSize: 11, color: '#444', marginTop: 5, textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 28px' }}>
          <div style={{ height: 1, background: 'linear-gradient(90deg, rgba(230,53,53,0.2), rgba(212,36,110,0.1), transparent)' }} />
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 28px 80px' }}>
        {/* Created Events */}
        <section style={{ marginBottom: 56 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <div>
              <h2 className="font-display" style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', color: '#efefef', marginBottom: 4 }}>
                Events Created
              </h2>
              <p style={{ color: '#444', fontSize: 13 }}>Events you&apos;ve organized on SOCIALIO</p>
            </div>
            <Link href="/create">
              <button className="btn-primary" style={{ padding: '9px 20px', fontSize: 13 }}>+ Create Event</button>
            </Link>
          </div>

          {createdEvents.length === 0 ? (
            <div style={{ background: '#0d0d0d', border: '1px dashed #1e1e1e', borderRadius: 18, padding: '52px 40px', textAlign: 'center' }}>
              <div style={{ fontSize: 44, marginBottom: 14, filter: 'grayscale(1) opacity(0.4)' }}>🎟</div>
              <p className="font-display" style={{ fontWeight: 700, color: '#333', marginBottom: 6 }}>No events created yet</p>
              <p style={{ fontSize: 13, color: '#2a2a2a', marginBottom: 20 }}>Host your first event and build your community</p>
              <Link href="/create">
                <button className="btn-primary" style={{ fontSize: 13, padding: '10px 24px' }}>Create First Event</button>
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              {createdEvents.map((event, i) => (
                <div
                  key={event.id}
                  className="animate-fade-up"
                  style={{
                    animationDelay: `${i * 0.04}s`,
                    background: '#0d0d0d',
                    border: '1px solid #1a1a1a',
                    borderRadius: 16,
                    padding: '16px 20px',
                    display: 'flex',
                    gap: 16,
                    alignItems: 'center',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#252525'; (e.currentTarget as HTMLElement).style.background = '#111' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#1a1a1a'; (e.currentTarget as HTMLElement).style.background = '#0d0d0d' }}
                >
                  <img src={event.image} alt="" style={{ width: 64, height: 64, borderRadius: 12, objectFit: 'cover', border: '1px solid #1e1e1e', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <h3 className="font-display" style={{ fontWeight: 700, color: '#ddd', marginBottom: 5, fontSize: 15 }}>{event.title}</h3>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 12, color: '#444' }}>📍 {event.location}</span>
                      <span style={{ fontSize: 12, color: '#333' }}>·</span>
                      <span style={{ fontSize: 12, color: '#444' }}>📅 {new Date(event.date).toLocaleDateString('en-IN')}</span>
                    </div>
                  </div>
                  <span
                    style={{
                      background: statusBg(event.status),
                      color: statusColor(event.status),
                      border: `1px solid ${statusColor(event.status)}33`,
                      borderRadius: 9,
                      padding: '5px 12px',
                      fontSize: 11,
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {statusLabel(event.status)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Joined Events */}
        <section>
          <div style={{ marginBottom: 24 }}>
            <h2 className="font-display" style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', color: '#efefef', marginBottom: 4 }}>
              Events Joined
            </h2>
            <p style={{ color: '#444', fontSize: 13 }}>Events you&apos;ve registered to attend</p>
          </div>

          {joinedEvents.length === 0 ? (
            <div style={{ background: '#0d0d0d', border: '1px dashed #1e1e1e', borderRadius: 18, padding: '52px 40px', textAlign: 'center' }}>
              <div style={{ fontSize: 44, marginBottom: 14, filter: 'grayscale(1) opacity(0.4)' }}>🎫</div>
              <p className="font-display" style={{ fontWeight: 700, color: '#333', marginBottom: 6 }}>No events joined yet</p>
              <p style={{ fontSize: 13, color: '#2a2a2a', marginBottom: 20 }}>Explore events and start attending!</p>
              <Link href="/explore">
                <button className="btn-primary" style={{ fontSize: 13, padding: '10px 24px' }}>Explore Events</button>
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
              {joinedEvents.map((event, i) => (
                <Link key={event.id} href={`/explore/${event.id}`} style={{ textDecoration: 'none' }}>
                  <div
                    className="animate-fade-up"
                    style={{
                      animationDelay: `${i * 0.05}s`,
                      background: '#0d0d0d',
                      border: '1px solid #1a1a1a',
                      borderRadius: 16,
                      overflow: 'hidden',
                      transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'
                      ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(230,53,53,0.3)'
                      ;(e.currentTarget as HTMLElement).style.boxShadow = '0 16px 40px rgba(230,53,53,0.1)'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
                      ;(e.currentTarget as HTMLElement).style.borderColor = '#1a1a1a'
                      ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
                    }}
                  >
                    <div style={{ position: 'relative', height: 120 }}>
                      <img src={event.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(8,8,8,0.9) 100%)' }} />
                      <span
                        style={{
                          position: 'absolute',
                          top: 10,
                          right: 10,
                          background: 'rgba(34,197,94,0.85)',
                          color: '#fff',
                          borderRadius: 6,
                          padding: '3px 9px',
                          fontSize: 10,
                          fontFamily: 'var(--font-display)',
                          fontWeight: 700,
                        }}
                      >
                        ✓ Joined
                      </span>
                    </div>
                    <div style={{ padding: '14px 16px' }}>
                      <h3 className="font-display" style={{ fontWeight: 700, color: '#ddd', fontSize: 13, marginBottom: 5, lineHeight: 1.3 }}>
                        {event.title}
                      </h3>
                      <p style={{ color: '#444', fontSize: 11 }}>
                        📅 {new Date(event.date).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
