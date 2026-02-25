'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useApp } from '@/lib/AppContext'
import Navbar from '@/components/Navbar'

export default function HomePage() {
  const { user } = useApp()
  const router = useRouter()

  useEffect(() => {
    if (user) router.push(user.isAdmin ? '/admin' : '/explore')
  }, [user, router])

  if (user) return null

  return (
    <div style={{ minHeight: '100vh', background: '#080808', overflow: 'hidden' }}>
      <Navbar />

      {/* Hero */}
      <div
        style={{
          position: 'relative',
          minHeight: 'calc(100vh - 64px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Grid bg */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Glows */}
        <div
          style={{
            position: 'absolute',
            top: '45%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 900,
            height: 500,
            background:
              'radial-gradient(ellipse, rgba(230,53,53,0.13) 0%, rgba(212,36,110,0.06) 40%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 500,
            height: 500,
            background: 'radial-gradient(circle at 0% 0%, rgba(230,53,53,0.08) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: 600,
            height: 400,
            background: 'radial-gradient(circle at 100% 100%, rgba(212,36,110,0.08) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />
        {/* Vertical accent lines */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '20%',
            width: 1,
            height: '100%',
            background: 'linear-gradient(180deg, transparent, rgba(230,53,53,0.12), transparent)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: '20%',
            width: 1,
            height: '100%',
            background: 'linear-gradient(180deg, transparent, rgba(212,36,110,0.1), transparent)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            textAlign: 'center',
            maxWidth: 860,
            padding: '0 24px',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Live pill */}
          <div
            className="animate-fade-up"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 36,
              background: 'rgba(230,53,53,0.07)',
              border: '1px solid rgba(230,53,53,0.2)',
              borderRadius: 100,
              padding: '9px 20px',
            }}
          >
            <span className="glow-dot" />
            <span
              style={{
                fontSize: 12,
                color: '#e63535',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              100+ Events Live Across India
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-display animate-fade-up"
            style={{
              fontSize: 'clamp(52px, 9vw, 100px)',
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: '-0.05em',
              marginBottom: 32,
              animationDelay: '0.08s',
            }}
          >
            <span style={{ color: '#efefef', display: 'block' }}>Where</span>
            <span className="gradient-text" style={{ display: 'block' }}>Communities</span>
            <span style={{ color: '#efefef', display: 'block' }}>Converge</span>
          </h1>

          <p
            className="animate-fade-up"
            style={{
              fontSize: 17,
              color: '#555',
              lineHeight: 1.75,
              maxWidth: 500,
              margin: '0 auto 48px',
              animationDelay: '0.14s',
            }}
          >
            Discover India&apos;s most exciting events. Connect with communities that share your passion. Create moments that matter.
          </p>

          {/* CTAs */}
          <div
            className="animate-fade-up"
            style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', animationDelay: '0.2s' }}
          >
            <Link href="/login">
              <button className="btn-primary animate-pulse-glow" style={{ fontSize: 15, padding: '14px 38px', borderRadius: 14 }}>
                Explore Events →
              </button>
            </Link>
            <Link href="/signup">
              <button className="btn-ghost" style={{ fontSize: 15, padding: '14px 38px', borderRadius: 14 }}>
                Create an Event
              </button>
            </Link>
          </div>

          {/* Stats */}
          <div
            className="animate-fade-up"
            style={{
              display: 'flex',
              gap: 0,
              justifyContent: 'center',
              marginTop: 80,
              border: '1px solid #1a1a1a',
              borderRadius: 20,
              overflow: 'hidden',
              background: 'rgba(255,255,255,0.015)',
              animationDelay: '0.28s',
              maxWidth: 480,
              margin: '80px auto 0',
            }}
          >
            {[
              { value: '50K+', label: 'Attendees' },
              { value: '1.2K+', label: 'Events' },
              { value: '120+', label: 'Cities' },
            ].map((stat, i) => (
              <div
                key={stat.label}
                style={{ flex: 1, textAlign: 'center', padding: '24px 16px', borderRight: i < 2 ? '1px solid #1a1a1a' : 'none' }}
              >
                <div className="gradient-text font-display" style={{ fontSize: 28, fontWeight: 800, lineHeight: 1 }}>
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: '#444',
                    marginTop: 6,
                    fontFamily: 'var(--font-display)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={{ position: 'relative', padding: '80px 0 100px' }}>
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 800,
            height: 400,
            background: 'radial-gradient(ellipse, rgba(230,53,53,0.05) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 28px' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2
              className="font-display"
              style={{ fontSize: 'clamp(32px,5vw,52px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 14 }}
            >
              Built for <span className="gradient-text">event culture</span>
            </h2>
            <p style={{ color: '#444', fontSize: 15, maxWidth: 420, margin: '0 auto' }}>
              Everything you need to discover, create, and experience events across India.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { icon: '🔎', title: 'Smart Discovery', desc: 'Search by city, category, or interest. Real-time location-based event filtering.', accent: '#3b82f6' },
              { icon: '✨', title: 'Create & Promote', desc: 'Publish events in seconds. Reach a community already looking for what you offer.', accent: '#e63535' },
              { icon: '👥', title: 'Build Your Network', desc: 'Follow organizers, join events, connect with like-minded attendees.', accent: '#a855f7' },
              { icon: '📰', title: 'Live Event Feed', desc: 'Stay updated with posts, announcements, and highlights from events you care about.', accent: '#f59e0b' },
            ].map(f => (
              <div
                key={f.title}
                style={{
                  background: '#0d0d0d',
                  border: '1px solid #1a1a1a',
                  borderRadius: 18,
                  padding: 28,
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = `${f.accent}33`
                  el.style.transform = 'translateY(-4px)'
                  el.style.boxShadow = `0 20px 40px rgba(0,0,0,0.3), 0 0 0 1px ${f.accent}22`
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = '#1a1a1a'
                  el.style.transform = 'translateY(0)'
                  el.style.boxShadow = 'none'
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: -20,
                    right: -20,
                    width: 80,
                    height: 80,
                    background: `radial-gradient(circle, ${f.accent}14, transparent 70%)`,
                    borderRadius: '50%',
                  }}
                />
                <div style={{ fontSize: 32, marginBottom: 16 }}>{f.icon}</div>
                <h3 className="font-display" style={{ fontSize: 17, fontWeight: 700, marginBottom: 10, color: '#efefef' }}>
                  {f.title}
                </h3>
                <p style={{ color: '#444', fontSize: 13, lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{ padding: '60px 28px 100px', textAlign: 'center' }}>
        <div
          style={{
            maxWidth: 600,
            margin: '0 auto',
            background: 'linear-gradient(135deg, rgba(230,53,53,0.08), rgba(212,36,110,0.05))',
            border: '1px solid rgba(230,53,53,0.15)',
            borderRadius: 24,
            padding: '56px 40px',
          }}
        >
          <h2
            className="font-display"
            style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 14 }}
          >
            Ready to find your <span className="gradient-text">next event?</span>
          </h2>
          <p style={{ color: '#555', fontSize: 15, marginBottom: 32 }}>
            Join thousands discovering incredible events across India.
          </p>
          <Link href="/signup">
            <button className="btn-primary animate-pulse-glow" style={{ fontSize: 15, padding: '14px 40px', borderRadius: 14 }}>
              Get Started Free →
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
