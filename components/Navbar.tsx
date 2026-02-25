'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useApp } from '@/lib/AppContext'

export default function Navbar() {
  const { user, logout } = useApp()
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const navLinks = [
    { href: '/explore', label: 'Explore' },
    { href: '/create', label: 'Create' },
    { href: '/feed', label: 'Feed' },
    { href: '/profile', label: 'Profile' },
  ]

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/')

  return (
    <nav
      style={{
        background: 'rgba(8,8,8,0.88)',
        backdropFilter: 'blur(24px) saturate(1.4)',
        borderBottom: '1px solid #1a1a1a',
        position: 'sticky',
        top: 0,
        zIndex: 200,
      }}
    >
      <div
        style={{
          height: 2,
          background:
            'linear-gradient(90deg, transparent 0%, #e63535 30%, #d4246e 70%, transparent 100%)',
          opacity: 0.7,
        }}
      />
      <div
        style={{
          maxWidth: 1320,
          margin: '0 auto',
          padding: '0 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 62,
        }}
      >
        {/* Logo */}
        <Link
          href={user ? '/explore' : '/'}
          style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #c41f1f, #e63535, #d4246e)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
              fontWeight: 800,
              color: '#fff',
              fontFamily: 'var(--font-display)',
              boxShadow: '0 0 14px rgba(230,53,53,0.4)',
            }}
          >
            S
          </div>
          <span
            style={{
              fontSize: 19,
              fontWeight: 800,
              letterSpacing: '-0.04em',
              fontFamily: 'var(--font-display)',
              color: '#efefef',
            }}
          >
            SOCIALIO
          </span>
        </Link>

        {/* Nav links */}
        {user && !user.isAdmin && (
          <div style={{ display: 'flex', gap: 2 }}>
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} style={{ textDecoration: 'none' }}>
                <div
                  style={{
                    padding: '7px 16px',
                    borderRadius: 10,
                    fontSize: 13,
                    fontWeight: 600,
                    fontFamily: 'var(--font-display)',
                    color: isActive(link.href) ? '#fff' : '#666',
                    background: isActive(link.href) ? 'rgba(230,53,53,0.12)' : 'transparent',
                    border: `1px solid ${isActive(link.href) ? 'rgba(230,53,53,0.25)' : 'transparent'}`,
                    transition: 'all 0.2s',
                    position: 'relative',
                  }}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: -1,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 4,
                        height: 4,
                        borderRadius: '50%',
                        background: '#e63535',
                        boxShadow: '0 0 6px #e63535',
                      }}
                    />
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}

        {user && user.isAdmin && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="glow-dot" />
            <Link
              href="/admin"
              style={{
                padding: '7px 18px',
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 700,
                fontFamily: 'var(--font-display)',
                color: '#e63535',
                background: 'rgba(230,53,53,0.1)',
                border: '1px solid rgba(230,53,53,0.25)',
                textDecoration: 'none',
              }}
            >
              Admin Panel
            </Link>
          </div>
        )}

        {/* Right */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {user ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ position: 'relative' }}>
                  <img
                    src={user.avatar}
                    alt={user.name}
                    style={{ width: 34, height: 34, borderRadius: '50%', background: '#1a1a1a', border: '2px solid #222' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      background: '#22c55e',
                      border: '2px solid #080808',
                    }}
                  />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 13,
                      color: '#ddd',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      lineHeight: 1,
                    }}
                  >
                    {user.name}
                  </div>
                  {user.isAdmin && (
                    <div
                      style={{
                        fontSize: 10,
                        color: '#e63535',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                      }}
                    >
                      Admin
                    </div>
                  )}
                </div>
              </div>
              <button onClick={handleLogout} className="btn-ghost" style={{ padding: '7px 16px', fontSize: 12 }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login">
                <button className="btn-ghost" style={{ padding: '8px 18px' }}>Login</button>
              </Link>
              <Link href="/signup">
                <button className="btn-primary" style={{ padding: '8px 18px' }}>Sign Up</button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
