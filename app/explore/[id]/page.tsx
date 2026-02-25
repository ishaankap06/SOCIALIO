'use client'
import { useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useApp } from '@/lib/AppContext'
import Navbar from '@/components/Navbar'

export default function EventDetailPage() {
  const { user, events, joinedEventIds, joinEvent } = useApp()
  const router = useRouter()
  const params = useParams()
  const id = params.id as string

  useEffect(() => {
    if (!user) router.push('/login')
  }, [user, router])

  const event = events.find(e => e.id === id && e.status === 'approved')
  const isJoined = joinedEventIds.includes(id)

  if (!user) return null

  if (!event) {
    return (
      <div style={{ minHeight: '100vh', background: '#080808' }}>
        <Navbar />
        <div style={{ textAlign: 'center', padding: '100px 24px', color: '#444' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>😕</div>
          <h2 className="font-display" style={{ fontSize: 24, fontWeight: 800, color: '#555', marginBottom: 16 }}>
            Event not found
          </h2>
          <Link href="/explore">
            <button className="btn-primary">Back to Explore</button>
          </Link>
        </div>
      </div>
    )
  }

  const date = new Date(event.date)

  return (
    <div style={{ minHeight: '100vh', background: '#080808' }}>
      <Navbar />

      {/* Banner */}
      <div style={{ position: 'relative', height: '58vh', overflow: 'hidden' }}>
        <img src={event.image} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(8,8,8,0.6) 0%, transparent 50%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 30%, rgba(8,8,8,0.98) 100%)' }} />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 2,
            background: 'linear-gradient(90deg, transparent, rgba(230,53,53,0.5), rgba(212,36,110,0.3), transparent)',
          }}
        />

        {/* Breadcrumb */}
        <div style={{ position: 'absolute', top: 24, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 980, padding: '0 28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Link
              href="/explore"
              style={{
                color: 'rgba(255,255,255,0.5)',
                fontSize: 13,
                textDecoration: 'none',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                background: 'rgba(8,8,8,0.5)',
                borderRadius: 8,
                padding: '6px 12px',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              ← Explore
            </Link>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>/</span>
            <span
              style={{
                color: '#e63535',
                fontSize: 12,
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                background: 'rgba(230,53,53,0.12)',
                borderRadius: 8,
                padding: '6px 12px',
                border: '1px solid rgba(230,53,53,0.2)',
              }}
            >
              {event.category}
            </span>
          </div>
        </div>

        {/* Hero content */}
        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 980, padding: '0 28px 36px' }}>
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(26px, 4vw, 52px)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              color: '#fff',
              lineHeight: 1.05,
              marginBottom: 16,
              textShadow: '0 4px 30px rgba(0,0,0,0.5)',
            }}
          >
            {event.title}
          </h1>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13 }}>
              📅 {date.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13 }}>
              🕐 {date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
            </span>
            <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13 }}>📍 {event.location}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 980, margin: '0 auto', padding: '36px 28px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 28 }}>
          {/* Left */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: 20, padding: 30 }}>
              <h2
                className="font-display"
                style={{ fontSize: 18, fontWeight: 700, color: '#efefef', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <span style={{ width: 3, height: 18, background: 'linear-gradient(180deg, #e63535, #d4246e)', borderRadius: 2, display: 'inline-block' }} />
                About this Event
              </h2>
              <p style={{ color: '#888', lineHeight: 1.8, fontSize: 15 }}>{event.description}</p>
            </div>
            <div style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: 20, padding: 24 }}>
              <h2 className="font-display" style={{ fontSize: 15, fontWeight: 700, color: '#555', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Organized by
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <img src={event.organizerAvatar} alt={event.organizer} style={{ width: 52, height: 52, borderRadius: '50%', background: '#1a1a1a', border: '2px solid #1e1e1e' }} />
                <div>
                  <div className="font-display" style={{ fontSize: 16, fontWeight: 700, color: '#ddd' }}>{event.organizer}</div>
                  <div style={{ color: '#444', fontSize: 13, marginTop: 2 }}>Event Organizer</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — CTA */}
          <div>
            <div style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: 20, padding: 26, position: 'sticky', top: 84 }}>
              <div style={{ marginBottom: 22 }}>
                {event.isPaid ? (
                  <>
                    <div className="font-display" style={{ fontSize: 38, fontWeight: 800, color: '#efefef', lineHeight: 1 }}>
                      ₹{event.price}
                    </div>
                    <div style={{ color: '#444', fontSize: 13, marginTop: 4 }}>per person</div>
                  </>
                ) : (
                  <>
                    <div className="gradient-text font-display" style={{ fontSize: 38, fontWeight: 800, lineHeight: 1 }}>FREE</div>
                    <div style={{ color: '#444', fontSize: 13, marginTop: 4 }}>No cost to attend</div>
                  </>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 22 }}>
                {[
                  { val: event.attendees.toLocaleString(), label: 'Attending' },
                  { val: `${date.toLocaleString('default', { month: 'short' })} ${date.getDate()}`, label: 'Event Date' },
                ].map(s => (
                  <div key={s.label} style={{ background: '#111', border: '1px solid #1a1a1a', borderRadius: 12, padding: '14px 12px', textAlign: 'center' }}>
                    <div className="font-display" style={{ fontSize: 18, fontWeight: 800, color: '#ddd' }}>{s.val}</div>
                    <div style={{ fontSize: 11, color: '#444', marginTop: 3 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => joinEvent(id)}
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: 13,
                  fontSize: 14,
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  border: '1px solid',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                  ...(isJoined
                    ? { background: 'rgba(34,197,94,0.1)', color: '#22c55e', borderColor: 'rgba(34,197,94,0.3)' }
                    : {
                        background: 'linear-gradient(135deg, #c41f1f, #e63535, #d4246e)',
                        color: '#fff',
                        borderColor: 'transparent',
                        boxShadow: '0 8px 24px rgba(230,53,53,0.35)',
                      }),
                }}
              >
                {isJoined ? '✓ Joined!' : event.isPaid ? `Join for ₹${event.price}` : 'Join for Free'}
              </button>

              {isJoined && (
                <button
                  onClick={() => joinEvent(id)}
                  style={{
                    width: '100%',
                    marginTop: 10,
                    padding: '10px',
                    borderRadius: 10,
                    fontSize: 12,
                    background: 'transparent',
                    color: '#333',
                    border: '1px solid #1a1a1a',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    transition: 'all 0.2s',
                  }}
                >
                  Leave event
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
