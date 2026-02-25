'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useApp } from '@/lib/AppContext'

export default function LoginPage() {
  const { login } = useApp()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) { setError('Please fill in all fields.'); return }
    setLoading(true)
    setError('')
    await new Promise(r => setTimeout(r, 700))
    const isAdmin = login(email, password)
    router.push(isAdmin ? '/admin' : '/explore')
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#080808',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(230,53,53,0.1) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, rgba(212,36,110,0.07) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      <div className="animate-fade-up" style={{ width: '100%', maxWidth: 420, padding: '0 24px', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #c41f1f, #e63535, #d4246e)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 16,
                fontWeight: 800,
                color: '#fff',
                fontFamily: 'var(--font-display)',
                boxShadow: '0 0 20px rgba(230,53,53,0.4)',
              }}
            >
              S
            </div>
            <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.04em', fontFamily: 'var(--font-display)', color: '#efefef' }}>
              SOCIALIO
            </span>
          </Link>
          <p style={{ color: '#444', fontSize: 14, marginTop: 8 }}>Sign in to your account</p>
        </div>

        <div
          style={{
            background: '#0d0d0d',
            border: '1px solid #1e1e1e',
            borderRadius: 22,
            padding: '36px 32px',
            boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
          }}
        >
          <div style={{ marginBottom: 20 }}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
            />
          </div>
          <div style={{ marginBottom: 28 }}>
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
            />
          </div>

          {error && (
            <div
              style={{
                color: '#e63535',
                fontSize: 13,
                marginBottom: 16,
                textAlign: 'center',
                padding: '8px 12px',
                background: 'rgba(230,53,53,0.08)',
                borderRadius: 8,
              }}
            >
              {error}
            </div>
          )}

          <button
            onClick={handleLogin}
            className="btn-primary"
            disabled={loading}
            style={{ width: '100%', padding: '14px', fontSize: 14, borderRadius: 12, opacity: loading ? 0.75 : 1 }}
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
                Signing in...
              </span>
            ) : (
              'Sign In →'
            )}
          </button>

          <p style={{ textAlign: 'center', color: '#444', fontSize: 13, marginTop: 20 }}>
            No account?{' '}
            <Link href="/signup" style={{ color: '#e63535', textDecoration: 'none', fontWeight: 700 }}>
              Create one →
            </Link>
          </p>
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
