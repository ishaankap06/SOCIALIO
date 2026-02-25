'use client'
import Link from 'next/link'
import { Event } from '@/data/mockData'
import { useApp } from '@/lib/AppContext'

interface Props {
  event: Event
  featured?: boolean
}

const catColors: Record<string, string> = {
  Technology: '#3b82f6',
  Business: '#10b981',
  Design: '#a855f7',
  Music: '#f59e0b',
  Lifestyle: '#06b6d4',
  Finance: '#ec4899',
  Sports: '#84cc16',
  Education: '#f97316',
}

export default function EventCard({ event, featured }: Props) {
  const { joinedEventIds } = useApp()
  const isJoined = joinedEventIds.includes(event.id)
  const catColor = catColors[event.category] ?? '#e63535'
  const date = new Date(event.date)

  return (
    <Link href={`/explore/${event.id}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      <div
        style={{
          background: '#101010',
          border: '1px solid #1e1e1e',
          borderRadius: featured ? 20 : 16,
          overflow: 'hidden',
          transition: 'all 0.32s cubic-bezier(0.34,1.56,0.64,1)',
          cursor: 'pointer',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLElement
          el.style.transform = 'translateY(-5px) scale(1.01)'
          el.style.borderColor = 'rgba(230,53,53,0.35)'
          el.style.boxShadow = '0 20px 50px rgba(230,53,53,0.12), 0 8px 20px rgba(0,0,0,0.4)'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLElement
          el.style.transform = 'translateY(0) scale(1)'
          el.style.borderColor = '#1e1e1e'
          el.style.boxShadow = 'none'
        }}
      >
        {/* Image */}
        <div style={{ position: 'relative', height: featured ? 220 : 188, overflow: 'hidden', flexShrink: 0 }}>
          <img
            src={event.image}
            alt={event.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(8,8,8,0.1) 0%, transparent 40%, rgba(8,8,8,0.92) 100%)',
            }}
          />
          {/* Category */}
          <span
            style={{
              position: 'absolute',
              top: 12,
              left: 12,
              background: `${catColor}1a`,
              color: catColor,
              border: `1px solid ${catColor}33`,
              backdropFilter: 'blur(10px)',
              borderRadius: 8,
              padding: '4px 10px',
              fontSize: 10,
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            {event.category}
          </span>
          {/* Price */}
          <span
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              background: event.isPaid ? 'rgba(230,53,53,0.15)' : 'rgba(34,197,94,0.15)',
              color: event.isPaid ? '#ff5252' : '#22c55e',
              border: `1px solid ${event.isPaid ? 'rgba(230,53,53,0.3)' : 'rgba(34,197,94,0.3)'}`,
              backdropFilter: 'blur(10px)',
              borderRadius: 8,
              padding: '4px 10px',
              fontSize: 10,
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
            }}
          >
            {event.isPaid ? `₹${event.price}` : 'FREE'}
          </span>
          {/* Date chip */}
          <div
            style={{
              position: 'absolute',
              bottom: 12,
              left: 12,
              background: 'rgba(8,8,8,0.85)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 10,
              padding: '6px 12px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontSize: 20,
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                color: '#e63535',
                lineHeight: 1,
              }}
            >
              {date.getDate()}
            </span>
            <span
              style={{
                fontSize: 9,
                fontWeight: 700,
                fontFamily: 'var(--font-display)',
                color: '#777',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              {date.toLocaleString('default', { month: 'short' })}
            </span>
          </div>
          {isJoined && (
            <div
              style={{
                position: 'absolute',
                bottom: 12,
                right: 12,
                background: 'rgba(34,197,94,0.2)',
                color: '#22c55e',
                border: '1px solid rgba(34,197,94,0.3)',
                backdropFilter: 'blur(8px)',
                borderRadius: 8,
                padding: '4px 10px',
                fontSize: 10,
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
              }}
            >
              ✓ Joined
            </div>
          )}
        </div>
        {/* Content */}
        <div style={{ padding: featured ? 20 : 16, flex: 1, display: 'flex', flexDirection: 'column' }}>
          <h3
            style={{
              fontSize: featured ? 18 : 15,
              fontWeight: 700,
              fontFamily: 'var(--font-display)',
              color: '#efefef',
              marginBottom: 8,
              lineHeight: 1.3,
              letterSpacing: '-0.01em',
            }}
          >
            {event.title}
          </h3>
          <p style={{ fontSize: 12, color: '#555', marginBottom: 14, lineHeight: 1.5, flex: 1 }}>
            {event.description.substring(0, 75)}...
          </p>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: 12,
              borderTop: '1px solid #161616',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <svg width="12" height="12" fill="none" stroke="#555" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              </svg>
              <span style={{ fontSize: 11, color: '#555' }}>{event.location}</span>
            </div>
            <span style={{ fontSize: 11, color: '#555' }}>
              👥 {event.attendees.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
