'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/AppContext'
import Navbar from '@/components/Navbar'
import { Post } from '@/data/mockData'

export default function FeedPage() {
  const { user, posts, events, addPost, likePost, addComment, followOrganizer } = useApp()
  const router = useRouter()
  const [newContent, setNewContent] = useState('')
  const [newImage, setNewImage] = useState('')
  const [linkedEvent, setLinkedEvent] = useState('')
  const [commentText, setCommentText] = useState<Record<string, string>>({})
  const [showComment, setShowComment] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (!user) router.push('/login')
    else if (user.isAdmin) router.push('/admin')
  }, [user, router])

  if (!user || user.isAdmin) return null

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = ev => setNewImage(ev.target?.result as string)
      reader.readAsDataURL(file)
    }
  }

  const handlePost = () => {
    if (!newContent.trim()) return
    const ev = events.find(e => e.id === linkedEvent)
    const post: Post = {
      id: `p${Date.now()}`,
      author: user.name,
      authorAvatar: user.avatar,
      content: newContent,
      image: newImage || undefined,
      eventId: linkedEvent || undefined,
      eventTitle: ev?.title,
      likes: 0,
      liked: false,
      comments: [],
      timestamp: 'just now',
      followed: false,
    }
    addPost(post)
    setNewContent('')
    setNewImage('')
    setLinkedEvent('')
  }

  const approvedEvents = events.filter(e => e.status === 'approved')

  return (
    <div style={{ minHeight: '100vh', background: '#080808' }}>
      <Navbar />
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '40px 24px 80px' }}>
        <h1 className="font-display" style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 32 }}>
          Event <span className="gradient-text">Feed</span>
        </h1>

        {/* Compose */}
        <div style={{ background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: 20, padding: 24, marginBottom: 28 }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 16 }}>
            <img src={user.avatar} alt="" style={{ width: 40, height: 40, borderRadius: '50%', background: '#1a1a1a', flexShrink: 0 }} />
            <textarea
              placeholder="Share something about an event..."
              value={newContent}
              onChange={e => setNewContent(e.target.value)}
              rows={3}
              style={{ flex: 1, resize: 'none' }}
            />
          </div>

          {newImage && (
            <div style={{ marginBottom: 12, position: 'relative' }}>
              <img src={newImage} alt="" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: 10 }} />
              <button
                onClick={() => setNewImage('')}
                style={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  background: 'rgba(0,0,0,0.7)',
                  border: 'none',
                  borderRadius: '50%',
                  width: 28,
                  height: 28,
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: 14,
                }}
              >
                ✕
              </button>
            </div>
          )}

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <label
              htmlFor="feedImg"
              style={{
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                color: '#666',
                fontSize: 13,
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                padding: '8px 14px',
                border: '1px solid #1e1e1e',
                borderRadius: 9,
                transition: 'all 0.2s',
              }}
            >
              📷 Photo
            </label>
            <input id="feedImg" type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />

            <select
              value={linkedEvent}
              onChange={e => setLinkedEvent(e.target.value)}
              style={{ flex: 1, minWidth: 180, fontSize: 13, padding: '8px 12px' }}
            >
              <option value="">Link an event (optional)</option>
              {approvedEvents.map(e => (
                <option key={e.id} value={e.id}>{e.title}</option>
              ))}
            </select>

            <button
              onClick={handlePost}
              disabled={!newContent.trim()}
              className="btn-primary"
              style={{ padding: '8px 20px', fontSize: 13, opacity: !newContent.trim() ? 0.5 : 1 }}
            >
              Post
            </button>
          </div>
        </div>

        {/* Posts */}
        {posts.map((post, i) => (
          <div
            key={post.id}
            className="animate-fade-up"
            style={{
              background: '#0d0d0d',
              border: '1px solid #1a1a1a',
              borderRadius: 20,
              padding: 24,
              marginBottom: 20,
              animationDelay: `${i * 0.06}s`,
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <img src={post.authorAvatar} alt={post.author} style={{ width: 44, height: 44, borderRadius: '50%', background: '#1a1a1a' }} />
                <div>
                  <div className="font-display" style={{ fontWeight: 700, color: '#efefef', fontSize: 15 }}>{post.author}</div>
                  <div style={{ color: '#444', fontSize: 12 }}>{post.timestamp}</div>
                </div>
              </div>
              <button
                onClick={() => followOrganizer(post.id)}
                style={{
                  padding: '7px 16px',
                  borderRadius: 9,
                  fontSize: 12,
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: '1px solid',
                  background: post.followed ? 'rgba(230,53,53,0.12)' : 'transparent',
                  borderColor: post.followed ? 'rgba(230,53,53,0.3)' : '#222',
                  color: post.followed ? '#e63535' : '#555',
                  transition: 'all 0.2s',
                }}
              >
                {post.followed ? 'Following' : 'Follow'}
              </button>
            </div>

            {/* Event tag */}
            {post.eventTitle && (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: 'rgba(230,53,53,0.08)',
                  border: '1px solid rgba(230,53,53,0.15)',
                  borderRadius: 8,
                  padding: '4px 12px',
                  marginBottom: 12,
                  fontSize: 12,
                  color: '#e63535',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                }}
              >
                🎟 {post.eventTitle}
              </div>
            )}

            <p style={{ color: '#bbb', lineHeight: 1.7, fontSize: 15 }}>{post.content}</p>

            {post.image && (
              <img src={post.image} alt="" style={{ width: '100%', borderRadius: 12, marginTop: 16, maxHeight: 320, objectFit: 'cover' }} />
            )}

            {/* Actions */}
            <div style={{ display: 'flex', gap: 16, marginTop: 20, paddingTop: 16, borderTop: '1px solid #1a1a1a' }}>
              <button
                onClick={() => likePost(post.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: post.liked ? '#e63535' : '#555',
                  fontSize: 14,
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                  padding: '6px 10px',
                  borderRadius: 8,
                }}
              >
                {post.liked ? '❤️' : '🤍'} {post.likes}
              </button>
              <button
                onClick={() => setShowComment(s => ({ ...s, [post.id]: !s[post.id] }))}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#555',
                  fontSize: 14,
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                }}
              >
                💬 {post.comments.length}
              </button>
            </div>

            {/* Comments */}
            {showComment[post.id] && (
              <div style={{ marginTop: 16 }}>
                {post.comments.map(c => (
                  <div key={c.id} style={{ background: '#111', borderRadius: 10, padding: '10px 14px', marginBottom: 8, fontSize: 13 }}>
                    <span className="font-display" style={{ fontWeight: 700, color: '#ddd', marginRight: 8 }}>{c.author}</span>
                    <span style={{ color: '#888' }}>{c.content}</span>
                    <span style={{ color: '#333', marginLeft: 8, fontSize: 11 }}>{c.timestamp}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                  <input
                    placeholder="Write a comment..."
                    value={commentText[post.id] ?? ''}
                    onChange={e => setCommentText(s => ({ ...s, [post.id]: e.target.value }))}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && commentText[post.id]) {
                        addComment(post.id, commentText[post.id])
                        setCommentText(s => ({ ...s, [post.id]: '' }))
                      }
                    }}
                    style={{ fontSize: 13 }}
                  />
                  <button
                    className="btn-primary"
                    style={{ padding: '8px 16px', fontSize: 13, flexShrink: 0, borderRadius: 10 }}
                    onClick={() => {
                      if (commentText[post.id]) {
                        addComment(post.id, commentText[post.id])
                        setCommentText(s => ({ ...s, [post.id]: '' }))
                      }
                    }}
                  >
                    Send
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
