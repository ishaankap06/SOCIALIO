export type EventStatus = 'pending' | 'approved' | 'rejected'

export interface Event {
  id: string
  title: string
  category: string
  date: string
  location: string
  description: string
  image: string
  status: EventStatus
  organizer: string
  organizerAvatar: string
  attendees: number
  isPaid: boolean
  price?: number
}

export interface Comment {
  id: string
  author: string
  content: string
  timestamp: string
}

export interface Post {
  id: string
  author: string
  authorAvatar: string
  content: string
  image?: string
  eventId?: string
  eventTitle?: string
  likes: number
  liked: boolean
  comments: Comment[]
  timestamp: string
  followed: boolean
}

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Bangalore Tech Summit 2025',
    category: 'Technology',
    date: '2025-03-15T10:00:00',
    location: 'Bangalore, Karnataka',
    description:
      "India's biggest tech summit bringing together 500+ startups, VCs, and tech giants. Join us for two days of keynotes, workshops, and networking with the brightest minds in tech. Sessions cover AI, Web3, SaaS, and the future of work.",
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    status: 'approved',
    organizer: 'Rahul Mehta',
    organizerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
    attendees: 1240,
    isPaid: true,
    price: 999,
  },
  {
    id: '2',
    title: 'Mumbai Startup Pitch Night',
    category: 'Business',
    date: '2025-03-22T18:30:00',
    location: 'Mumbai, Maharashtra',
    description:
      'Watch 10 promising startups pitch live to a panel of top investors. An evening of innovation, feedback, and cocktails. Open to founders, investors, and startup enthusiasts. Network with 300+ attendees from India\'s startup ecosystem.',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80',
    status: 'approved',
    organizer: 'Priya Sharma',
    organizerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    attendees: 320,
    isPaid: false,
  },
  {
    id: '3',
    title: 'Delhi Design Week',
    category: 'Design',
    date: '2025-04-05T09:00:00',
    location: 'Delhi, NCR',
    description:
      'A week-long celebration of design across product, branding, UX, and architecture. Workshops, exhibitions, and talks from India\'s leading designers and global design studios. Perfect for creatives, product teams, and design students.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    status: 'approved',
    organizer: 'Arjun Kapoor',
    organizerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun',
    attendees: 875,
    isPaid: true,
    price: 499,
  },
  {
    id: '4',
    title: 'Hyderabad AI & ML Conference',
    category: 'Technology',
    date: '2025-04-12T10:00:00',
    location: 'Hyderabad, Telangana',
    description:
      'Deep dive into the latest advances in Artificial Intelligence and Machine Learning. Featuring research presentations, hands-on workshops, and a hackathon with ₹5L in prizes. Top speakers from Google, Microsoft, and leading AI labs.',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
    status: 'approved',
    organizer: 'Kavya Reddy',
    organizerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kavya',
    attendees: 2100,
    isPaid: true,
    price: 1499,
  },
  {
    id: '5',
    title: 'Chennai Music & Culture Fest',
    category: 'Music',
    date: '2025-04-20T17:00:00',
    location: 'Chennai, Tamil Nadu',
    description:
      'Three days of live music, art installations, and cultural performances celebrating South Indian heritage fused with contemporary music. Featuring 40+ artists, food stalls from across Tamil Nadu, and interactive art experiences.',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
    status: 'approved',
    organizer: 'Vikram Nair',
    organizerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
    attendees: 3400,
    isPaid: true,
    price: 799,
  },
  {
    id: '6',
    title: 'Pune Founders Breakfast Club',
    category: 'Business',
    date: '2025-05-03T08:00:00',
    location: 'Pune, Maharashtra',
    description:
      'Monthly intimate breakfast for 50 founders to share challenges, wins, and insights. Structured peer-to-peer conversations, no pitch decks allowed. Build real relationships with fellow founders in a relaxed setting over great food.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    status: 'approved',
    organizer: 'Sneha Joshi',
    organizerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha',
    attendees: 48,
    isPaid: false,
  },
  {
    id: '7',
    title: 'Goa Digital Nomad Summit',
    category: 'Lifestyle',
    date: '2025-05-10T11:00:00',
    location: 'Goa',
    description:
      'Join 200+ remote workers and digital nomads for a 3-day summit in paradise. Sessions on remote work tools, async communication, building distributed teams, and the future of work. Evenings are for beach, networking, and good vibes.',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80',
    status: 'approved',
    organizer: 'Aditya Rao',
    organizerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya',
    attendees: 198,
    isPaid: true,
    price: 2999,
  },
  {
    id: '8',
    title: 'Kolkata Fintech Innovation Day',
    category: 'Finance',
    date: '2025-05-18T10:00:00',
    location: 'Kolkata, West Bengal',
    description:
      'Eastern India\'s premier fintech event exploring UPI innovation, BNPL trends, insurtech, and the democratization of financial services. Regulators, founders, and bankers converge for a day of panels, demos, and networking.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
    status: 'approved',
    organizer: 'Indira Das',
    organizerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Indira',
    attendees: 560,
    isPaid: false,
  },
]

export const mockPosts: Post[] = [
  {
    id: 'p1',
    author: 'Rahul Mehta',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
    content:
      'The energy at Bangalore Tech Summit is going to be ELECTRIC this year 🚀 We have some massive announcements lined up. Grab your tickets before they sell out!',
    eventId: '1',
    eventTitle: 'Bangalore Tech Summit 2025',
    likes: 142,
    liked: false,
    comments: [
      { id: 'c1', author: 'Priya S', content: "Can't wait! Already registered 🔥", timestamp: '2h ago' },
      { id: 'c2', author: 'Arjun K', content: 'This is the event of the year!', timestamp: '1h ago' },
    ],
    timestamp: '3h ago',
    followed: false,
  },
  {
    id: 'p2',
    author: 'Kavya Reddy',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kavya',
    content:
      'Just confirmed our keynote speaker for the Hyderabad AI & ML Conference — it\'s going to blow your minds. The future of AI in India starts here. 🤖✨',
    eventId: '4',
    eventTitle: 'Hyderabad AI & ML Conference',
    likes: 89,
    liked: false,
    comments: [
      { id: 'c3', author: 'Sneha J', content: 'Who is it?? The suspense 😭', timestamp: '30m ago' },
    ],
    timestamp: '5h ago',
    followed: false,
  },
  {
    id: 'p3',
    author: 'Vikram Nair',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
    content:
      'Behind the scenes at Chennai Music & Culture Fest setup 🎵 40 artists, 3 stages, endless energy. This one is going to be legendary. Who is coming?',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    eventId: '5',
    eventTitle: 'Chennai Music & Culture Fest',
    likes: 234,
    liked: false,
    comments: [
      { id: 'c4', author: 'Aditya R', content: 'Booked my flights already!', timestamp: '4h ago' },
      { id: 'c5', author: 'Indira D', content: 'This looks insane 🔥🔥', timestamp: '3h ago' },
    ],
    timestamp: '8h ago',
    followed: false,
  },
]
