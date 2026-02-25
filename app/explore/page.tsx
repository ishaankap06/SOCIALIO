'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useApp } from '@/lib/AppContext'
import Navbar from '@/components/Navbar'
import EventCard from '@/components/EventCard'

const LOCATION_TABS = ['All India', '5km', 'City', 'State']
const CATEGORIES = ['All', 'Technology', 'Business', 'Design', 'Music', 'Lifestyle', 'Finance']

export default function ExplorePage() {
  const { user, events } = useApp()
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [locTab, setLocTab] = useState('All India')
  const [category, setCategory] = useState('All')
  const [spotlightIdx, setSpotlightIdx] = useState(0)
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (!user) router.push('/login')
  }, [user, router])

  const approvedEvents = events.filter(e => e.status === 'approved')
  const trending = [...approvedEvents].sort((a, b) => b.attendees - a.attendees).slice(0, 4)

  useEffect(() => {
    if (trending.length === 0) return
    autoRef.current = setInterval(() => {
      setSpotlightIdx(i => (i + 1) % trending.length)
    }, 4000)
    return () => { if (autoRef.current) clearInterval(autoRef.current) }
  }, [trending.length])

  const goSpotlight = (i: number) => {
    setSpotlightIdx(i)
    if (autoRef.current) clearInterval(autoRef.current)
    autoRef.current = setInterval(() => {
      setSpotlightIdx(prev => (prev + 1) % trending.length)
    }, 4000)
  }

  const filtered = approvedEvents.filter(e => {
    const matchSearch =
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.location.toLowerCase().includes(search.toLowerCase())
    const matchCat = category === 'All' || e.category === category
    return matchSearch && matchCat
  })

  if (!user) return null

  const spotEvent = trending[spotlightIdx]

  return (
    <div style={{ minHeight: '100vh', background: '#080808' }}>
      <Navbar />

      {/* Ticker */}
      <div
        style={{
          borderBottom: '1px solid #181818',
          background: 'rgba(230,53,53,0.03)',
          overflow: 'hidden',
          height: 36,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '0 20px',
            borderRight: '1px solid #1e1e1e',
            flexShrink: 0,
            height: '100%',
          }}
        >
          <span className="glow-dot" />
          <span
            style={{
              fontSize: 10,
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              color: '#e63535',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              whiteSpace: 'nowrap',
            }}
          >
            Live Now
          </span>
        </div>
        <div style={{ overflow: 'hidden', flex: 1 }}>
          <div className="animate-marquee" style={{ display: 'flex', whiteSpace: 'nowrap' }}>
            {[...trending, ...trending].map((e, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '0 32px' }}>
                <span style={{ fontSize: 10, color: '#444' }}>◆</span>
                <span style={{ fontSize: 11, color: '#888', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                  {e.title}
                </span>
                <span style={{ fontSize: 10, color: '#333' }}>·</span>
                <span style={{ fontSize: 10, color: '#555' }}>{e.attendees.toLocaleString()} attending</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 28px' }}>

        {/* Trending Spotlight */}
        {trending.length > 0 && spotEvent && (
          <section style={{ paddingTop: 48, paddingBottom: 48 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'rgba(230,53,53,0.08)',
                  border: '1px solid rgba(230,53,53,0.18)',
                  borderRadius: 100,
                  padding: '6px 16px',
                }}
              >
                <span className="glow-dot" />
                <span
                  style={{
                    fontSize: 11,
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    color: '#e63535',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                  }}
                >
                  Trending Spotlight
                </span>
              </div>
              <span style={{ fontSize: 13, color: '#444' }}>Most popular events right now</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20, alignItems: 'stretch' }}>
              {/* Hero card */}
              <Link href={`/explore/${spotEvent.id}`} style={{ textDecoration: 'none' }}>
                <div
                  style={{
                    position: 'relative',
                    borderRadius: 24,
                    overflow: 'hidden',
                    height: 440,
                    cursor: 'pointer',
                    border: '1px solid rgba(230,53,53,0.15)',
                    transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
                    boxShadow: '0 0 60px rgba(230,53,53,0.08)',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'scale(1.01)'
                    el.style.boxShadow = '0 0 80px rgba(230,53,53,0.2), 0 30px 60px rgba(0,0,0,0.5)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'scale(1)'
                    el.style.boxShadow = '0 0 60px rgba(230,53,53,0.08)'
                  }}
                >
                  <img
                    key={spotEvent.id}
                    src={spotEvent.image}
                    alt={spotEvent.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(8,8,8,0.4) 0%, transparent 50%)' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 20%, rgba(8,8,8,0.96) 100%)' }} />

                  {/* Top badges */}
                  <div style={{ position: 'absolute', top: 20, left: 20, display: 'flex', gap: 8 }}>
                    <span
                      style={{
                        background: 'rgba(230,53,53,0.9)',
                        color: '#fff',
                        borderRadius: 8,
                        padding: '5px 12px',
                        fontSize: 10,
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                      }}
                    >
                      🔥 TRENDING #{spotlightIdx + 1}
                    </span>
                    <span
                      style={{
                        background: 'rgba(8,8,8,0.7)',
                        backdropFilter: 'blur(12px)',
                        color: '#fff',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: 8,
                        padding: '5px 12px',
                        fontSize: 10,
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                      }}
                    >
                      {spotEvent.category}
                    </span>
                  </div>

                  <div style={{ position: 'absolute', top: 20, right: 20 }}>
                    <span
                      style={{
                        background: spotEvent.isPaid ? 'rgba(230,53,53,0.85)' : 'rgba(34,197,94,0.85)',
                        color: '#fff',
                        borderRadius: 8,
                        padding: '5px 14px',
                        fontSize: 11,
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                      }}
                    >
                      {spotEvent.isPaid ? `₹${spotEvent.price}` : 'FREE'}
                    </span>
                  </div>

                  {/* Bottom content */}
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 28px 28px' }}>
                    <h2
                      className="font-display"
                      style={{
                        fontSize: 'clamp(22px, 3vw, 36px)',
                        fontWeight: 800,
                        color: '#fff',
                        letterSpacing: '-0.03em',
                        lineHeight: 1.1,
                        marginBottom: 12,
                        textShadow: '0 2px 20px rgba(0,0,0,0.5)',
                      }}
                    >
                      {spotEvent.title}
                    </h2>
                    <div style={{ display: 'flex', gap: 20, marginBottom: 20, flexWrap: 'wrap' }}>
                      <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>📍 {spotEvent.location}</span>
                      <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>
                        📅 {new Date(spotEvent.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                      <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>
                        👥 {spotEvent.attendees.toLocaleString()} attending
                      </span>
                    </div>
                    <button className="btn-primary animate-pulse-glow" style={{ padding: '11px 28px', fontSize: 13, borderRadius: 12 }}>
                      View Event →
                    </button>
                  </div>
                </div>
              </Link>

              {/* Side stack */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {trending.map((ev, i) => (
                  <div
                    key={ev.id}
                    onClick={() => goSpotlight(i)}
                    style={{
                      flex: 1,
                      borderRadius: 16,
                      overflow: 'hidden',
                      border: `1px solid ${i === spotlightIdx ? 'rgba(230,53,53,0.4)' : '#1e1e1e'}`,
                      background: i === spotlightIdx ? 'rgba(230,53,53,0.06)' : '#101010',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      display: 'flex',
                      gap: 12,
                      padding: 12,
                      alignItems: 'center',
                      boxShadow: i === spotlightIdx ? '0 0 20px rgba(230,53,53,0.12)' : 'none',
                    }}
                  >
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                      <img src={ev.image} alt="" style={{ width: 70, height: 70, borderRadius: 10, objectFit: 'cover' }} />
                      {i === spotlightIdx && (
                        <div style={{ position: 'absolute', inset: 0, borderRadius: 10, border: '2px solid rgba(230,53,53,0.6)' }} />
                      )}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ marginBottom: 4 }}>
                        <span
                          style={{
                            fontSize: 9,
                            fontFamily: 'var(--font-display)',
                            fontWeight: 800,
                            color: i === spotlightIdx ? '#e63535' : '#555',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                          }}
                        >
                          #{i + 1} Trending
                        </span>
                      </div>
                      <p
                        style={{
                          fontSize: 13,
                          fontFamily: 'var(--font-display)',
                          fontWeight: 700,
                          color: i === spotlightIdx ? '#efefef' : '#888',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          marginBottom: 4,
                          lineHeight: 1.2,
                        }}
                      >
                        {ev.title}
                      </p>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <span style={{ fontSize: 10, color: '#444' }}>{ev.location}</span>
                        <span style={{ fontSize: 10, color: '#333' }}>·</span>
                        <span style={{ fontSize: 10, color: '#444' }}>{ev.attendees.toLocaleString()} going</span>
                      </div>
                    </div>
                    {i === spotlightIdx && (
                      <div style={{ width: 3, height: 40, borderRadius: 2, background: '#1e1e1e', overflow: 'hidden', flexShrink: 0 }}>
                        <div
                          style={{
                            width: '100%',
                            background: '#e63535',
                            borderRadius: 2,
                            height: '100%',
                            animation: 'spotHeight 4s linear forwards',
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Dots */}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 20 }}>
              {trending.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goSpotlight(i)}
                  style={{
                    width: i === spotlightIdx ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    background: i === spotlightIdx ? '#e63535' : '#222',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                    boxShadow: i === spotlightIdx ? '0 0 10px rgba(230,53,53,0.5)' : 'none',
                  }}
                />
              ))}
            </div>
          </section>
        )}

        <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, #1e1e1e, transparent)', marginBottom: 48 }} />

        {/* All Events */}
        <section style={{ paddingBottom: 60 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <h1
                className="font-display"
                style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 8 }}
              >
                Explore <span className="gradient-text">Events</span>
              </h1>
              <p style={{ color: '#555', fontSize: 14 }}>{approvedEvents.length} events live across India</p>
            </div>
          </div>

          {/* Search */}
          <div style={{ position: 'relative', marginBottom: 20, maxWidth: 560 }}>
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="#444"
              strokeWidth="2"
              viewBox="0 0 24 24"
              style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              placeholder="Search events, cities, categories..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 46, background: '#0d0d0d', border: '1px solid #222' }}
            />
          </div>

          {/* Location filter */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ fontSize: 10, color: '#444', fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Range
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              {LOCATION_TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => setLocTab(tab)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 8,
                    fontSize: 12,
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: locTab === tab ? 'rgba(230,53,53,0.12)' : 'transparent',
                    border: `1px solid ${locTab === tab ? 'rgba(230,53,53,0.3)' : '#1e1e1e'}`,
                    color: locTab === tab ? '#e63535' : '#555',
                    transition: 'all 0.2s',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Category filter */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 36, flexWrap: 'wrap' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  padding: '7px 16px',
                  borderRadius: 9,
                  fontSize: 12,
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: category === cat ? 'rgba(230,53,53,0.12)' : 'transparent',
                  border: `1px solid ${category === cat ? 'rgba(230,53,53,0.3)' : '#1a1a1a'}`,
                  color: category === cat ? '#e63535' : '#555',
                  transition: 'all 0.18s',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
              <p className="font-display" style={{ fontSize: 20, fontWeight: 700, color: '#444', marginBottom: 8 }}>
                No events found
              </p>
              <p style={{ fontSize: 14, color: '#333' }}>Try adjusting your search or filters</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
              {filtered.map((event, i) => (
                <div key={event.id} className="animate-fade-up" style={{ animationDelay: `${i * 0.04}s` }}>
                  <EventCard event={event} />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <style>{`
        @keyframes spotHeight {
          from { height: 0%; }
          to   { height: 100%; }
        }
      `}</style>
    </div>
  )
}
