'use client'
import React, { createContext, useContext, useEffect, useState } from 'react'
import { Event, Post, mockEvents, mockPosts } from '@/data/mockData'

interface User {
  name: string
  email: string
  isAdmin: boolean
  bio: string
  avatar: string
  followers: number
}

interface AppContextType {
  user: User | null
  events: Event[]
  posts: Post[]
  joinedEventIds: string[]
  login: (email: string, password: string) => boolean
  signup: (name: string, email: string, password: string) => void
  logout: () => void
  addEvent: (event: Event) => void
  approveEvent: (id: string) => void
  rejectEvent: (id: string) => void
  joinEvent: (id: string) => void
  addPost: (post: Post) => void
  likePost: (id: string) => void
  addComment: (postId: string, content: string) => void
  followOrganizer: (postId: string) => void
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [events, setEvents] = useState<Event[]>(mockEvents)
  const [posts, setPosts] = useState<Post[]>(mockPosts)
  const [joinedEventIds, setJoinedEventIds] = useState<string[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const stored = localStorage.getItem('socialio_user')
      if (stored) setUser(JSON.parse(stored))
      const storedJoined = localStorage.getItem('socialio_joined')
      if (storedJoined) setJoinedEventIds(JSON.parse(storedJoined))
    } catch {
      // ignore
    }
  }, [])

  if (!mounted) return null

  const login = (email: string, password: string): boolean => {
    const isAdmin = email === 'admin@socialio.com' && password === 'admin123'
    const u: User = {
      name: isAdmin ? 'Admin' : email.split('@')[0],
      email,
      isAdmin,
      bio: isAdmin ? 'Platform Administrator' : 'Event enthusiast & community builder 🚀',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`,
      followers: isAdmin ? 0 : Math.floor(Math.random() * 500) + 100,
    }
    setUser(u)
    localStorage.setItem('socialio_user', JSON.stringify(u))
    return isAdmin
  }

  const signup = (name: string, email: string, _password: string) => {
    const u: User = {
      name,
      email,
      isAdmin: false,
      bio: 'Just joined SOCIALIO! Excited to explore events 🎉',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      followers: 0,
    }
    setUser(u)
    localStorage.setItem('socialio_user', JSON.stringify(u))
  }

  const logout = () => {
    setUser(null)
    setJoinedEventIds([])
    localStorage.removeItem('socialio_user')
    localStorage.removeItem('socialio_joined')
  }

  const addEvent = (event: Event) => {
    setEvents(prev => [event, ...prev])
  }

  const approveEvent = (id: string) => {
    setEvents(prev => prev.map(e => (e.id === id ? { ...e, status: 'approved' } : e)))
  }

  const rejectEvent = (id: string) => {
    setEvents(prev => prev.map(e => (e.id === id ? { ...e, status: 'rejected' } : e)))
  }

  const joinEvent = (id: string) => {
    const updated = joinedEventIds.includes(id)
      ? joinedEventIds.filter(i => i !== id)
      : [...joinedEventIds, id]
    setJoinedEventIds(updated)
    localStorage.setItem('socialio_joined', JSON.stringify(updated))
  }

  const addPost = (post: Post) => {
    setPosts(prev => [post, ...prev])
  }

  const likePost = (id: string) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
      )
    )
  }

  const addComment = (postId: string, content: string) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: `c${Date.now()}`, author: user?.name ?? 'You', content, timestamp: 'just now' },
              ],
            }
          : p
      )
    )
  }

  const followOrganizer = (postId: string) => {
    setPosts(prev => prev.map(p => (p.id === postId ? { ...p, followed: !p.followed } : p)))
  }

  return (
    <AppContext.Provider
      value={{
        user, events, posts, joinedEventIds,
        login, signup, logout, addEvent,
        approveEvent, rejectEvent, joinEvent,
        addPost, likePost, addComment, followOrganizer,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
