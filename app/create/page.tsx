'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/AppContext'
import Navbar from '@/components/Navbar'
import { Event } from '@/data/mockData'

const CATEGORIES = ['Technology', 'Business', 'Design', 'Music', 'Lifestyle', 'Finance', 'Sports', 'Education', 'Other']

export default function CreatePage() {
  const { user, addEvent } = useApp()
  const router = useRouter()
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    category: 'Technology',
    isPaid: false,
    price: '',
    imagePreview: '',
  })
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!user) router.push('/login')
    else if (user.isAdmin) router.push('/admin')
  }, [user, router])

  if (!user || user.isAdmin) return null

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const r = new FileReader()
      r.onload = ev => setForm(f => ({ ...f, imagePreview: ev.target?.result as string }))
      r.readAsDataURL(file)
    }
  }

  const handlePublish = async () => {
    if (!form.title || !form.date || !form.location) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    const event: Event = {
      id: `user-${Date.now()}`,
      title: form.title,
      description: form.description || 'An exciting new event on SOCIALIO.',
      category: form.category,
      date: form.date,
      location: form.location,
      image: form.imagePreview || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
      status: 'pending',
      organizer: user.name,
      organizerAvatar: user.avatar,
      attendees: 0,
      isPaid: form.isPaid,
      price: form.isPaid ? Number(form.price) : undefined,
    }
    addEvent(event)
    setSuccess(true)
    setLoading(false)
    setTimeout(() => router.push('/explore'), 2200)
  }

  const isValid = Boolean(form.title && form.date && form.location)

  return (
    <div style={{ minHeight: '100vh', background: '#080808' }}>
      <Navbar />

      <div
        style={{
          position: 'fixed',
          top: '20%',
          right: '-5%',
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(230,53,53,0.06) 0%, transparent 65%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '44px 24px 80px', position: 'relative', zIndex: 1 }}>
        <div className="animate-fade-up" style={{ marginBottom: 40 }}>
          <div
            style={{
              display: 'inline-block',
              marginBottom: 14,
              background: 'rgba(230,53,53,0.08)',
              border: '1px solid rgba(230,53,53,0.18)',
              borderRadius: 8,
              padding: '5px 14px',
            }}
          >
            <span style={{ fontSize: 10, color: '#e63535', fontFamily: 'var(--font-display)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              New Event
            </span>
          </div>
          <h1 className="font-display" style={{ fontSize: 'clamp(30px, 4vw, 46px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 8 }}>
            Create an <span className="gradient-text">Event</span>
          </h1>
          <p style={{ color: '#444', fontSize: 14 }}>Submit your event for review. Goes live once approved by admin.</p>
        </div>

        {success && (
          <div
            className="animate-scale-in"
            style={{
              background: 'rgba(34,197,94,0.07)',
              border: '1px solid rgba(34,197,94,0.2)',
              borderRadius: 14,
              padding: '18px 22px',
              marginBottom: 28,
              display: 'flex',
              gap: 14,
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: 'rgba(34,197,94,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
              }}
            >
              🎉
            </div>
            <div>
              <div className="font-display" style={{ fontWeight: 700, color: '#22c55e', marginBottom: 2 }}>Event submitted!</div>
              <div style={{ fontSize: 13, color: '#555' }}>Pending admin review. Redirecting to explore...</div>
            </div>
          </div>
        )}

        <div
          className="animate-fade-up"
          style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: 22, padding: '36px 32px', animationDelay: '0.08s' }}
        >
          <div style={{ display: 'grid', gap: 22 }}>
            <div>
              <label>Event Title *</label>
              <input
                placeholder="e.g. Delhi Design Meetup 2025"
                value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              />
            </div>

            <div>
              <label>Description</label>
              <textarea
                placeholder="Tell people what this event is about..."
                rows={4}
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                style={{ resize: 'vertical' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label>Date &amp; Time *</label>
                <input type="datetime-local" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
              </div>
              <div>
                <label>Location *</label>
                <input placeholder="City, State" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} />
              </div>
            </div>

            <div>
              <label>Category</label>
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label>Pricing Model</label>
              <div style={{ display: 'flex', gap: 10 }}>
                {[
                  { val: false, label: '🎁  Free Event', color: '#22c55e' },
                  { val: true, label: '💳  Paid Event', color: '#e63535' },
                ].map(opt => (
                  <button
                    key={String(opt.val)}
                    onClick={() => setForm(f => ({ ...f, isPaid: opt.val }))}
                    style={{
                      flex: 1,
                      padding: '13px',
                      borderRadius: 12,
                      fontSize: 13,
                      cursor: 'pointer',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      border: '1px solid',
                      transition: 'all 0.2s',
                      background: form.isPaid === opt.val ? `${opt.color}12` : 'transparent',
                      borderColor: form.isPaid === opt.val ? `${opt.color}44` : '#1e1e1e',
                      color: form.isPaid === opt.val ? opt.color : '#555',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {form.isPaid && (
              <div>
                <label>Ticket Price (₹)</label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={form.price}
                  onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                />
              </div>
            )}

            <div>
              <label>Cover Image</label>
              <label
                htmlFor="imgUp"
                style={{
                  cursor: 'pointer',
                  display: 'block',
                  border: '2px dashed #1e1e1e',
                  borderRadius: 14,
                  overflow: 'hidden',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(230,53,53,0.3)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = '#1e1e1e')}
              >
                {form.imagePreview ? (
                  <img src={form.imagePreview} alt="" style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }} />
                ) : (
                  <div style={{ padding: '36px', textAlign: 'center' }}>
                    <div style={{ fontSize: 36, marginBottom: 10 }}>📸</div>
                    <p style={{ color: '#444', fontSize: 14, fontFamily: 'var(--font-display)', fontWeight: 600, marginBottom: 4 }}>
                      Drop image here or click to upload
                    </p>
                    <p style={{ color: '#333', fontSize: 12 }}>PNG, JPG up to 10MB</p>
                  </div>
                )}
              </label>
              <input id="imgUp" type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
            </div>

            <div style={{ paddingTop: 8 }}>
              <button
                onClick={handlePublish}
                disabled={loading || success || !isValid}
                className="btn-primary"
                style={{ width: '100%', padding: '15px', fontSize: 15, borderRadius: 14, opacity: !isValid ? 0.45 : 1 }}
              >
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <span
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        border: '2px solid rgba(255,255,255,0.3)',
                        borderTopColor: '#fff',
                        animation: 'spin 0.7s linear infinite',
                        display: 'inline-block',
                      }}
                    />
                    Publishing...
                  </span>
                ) : (
                  'Publish Event →'
                )}
              </button>
              {!isValid && (
                <p style={{ textAlign: 'center', color: '#333', fontSize: 12, marginTop: 10 }}>
                  Fill in title, date and location to publish
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
