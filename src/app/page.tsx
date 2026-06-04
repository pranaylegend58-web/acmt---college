'use client'

import { useState, useEffect, useRef } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import {
  Phone, Mail, Menu, X, GraduationCap, Users, BookOpen, Trophy,
  Wifi, Library, Monitor, Bus, Dumbbell, UtensilsCrossed, Presentation,
  ShieldCheck, Stethoscope, Music, Award, ChevronRight, Send,
  MessageSquare, User, Lock, Eye, EyeOff, ArrowRight, MapPin,
  PhoneCall, MailOpen, Star, Clock, CheckCircle2, AlertCircle,
  RefreshCw, Bot, Sparkles, ChevronUp, UserPlus, LogOut, BarChart3,
  MessageCircle, ClipboardList, UserCheck, Settings
} from 'lucide-react'

interface Course {
  id: string
  name: string
  duration: string
  description: string
  category: string
}

interface Notice {
  id: string
  message: string
}

interface Stats {
  students: number
  teachers: number
  courses: number
  feedbacks: number
  complaints: number
  pendingComplaints: number
}

interface FeedbackItem {
  id: string
  name: string
  message: string
  createdAt: string
  user?: { name: string; email: string }
}

interface ComplaintItem {
  id: string
  name: string
  message: string
  status: string
  createdAt: string
  user?: { name: string; email: string }
}

interface ChatMsg {
  role: 'user' | 'bot'
  content: string
}

const facilities = [
  { icon: Wifi, name: 'Free WiFi' },
  { icon: Library, name: 'Digital Library' },
  { icon: Monitor, name: 'Computer Labs' },
  { icon: Bus, name: 'Transport' },
  { icon: Dumbbell, name: 'Sports Area' },
  { icon: UtensilsCrossed, name: 'Cafeteria' },
  { icon: Presentation, name: 'Smart Classrooms' },
  { icon: Stethoscope, name: 'Medical Facility' },
  { icon: ShieldCheck, name: '24x7 Security' },
  { icon: Music, name: 'Cultural Activities' },
  { icon: Award, name: 'Annual Sports Fest' },
  { icon: Users, name: 'Seminar Hall' },
]

const activities = [
  { icon: Bus, title: 'Educational Trips', desc: 'Industrial visits and educational tours for students.' },
  { icon: Trophy, title: 'Sports Activities', desc: 'Annual sports competitions and fitness activities.' },
  { icon: Music, title: 'Cultural Events', desc: 'Dance, singing, drama and annual cultural programs.' },
  { icon: Presentation, title: 'Seminars & Workshops', desc: 'Guest lectures and skill development workshops.' },
  { icon: Star, title: 'Annual Function', desc: 'Grand annual celebration with performances and awards.' },
  { icon: BookOpen, title: 'Industrial Visits', desc: 'Hands-on industry exposure for career readiness.' },
]

const whyChoose = [
  { icon: Award, title: '21+ Years Excellence', desc: 'Providing quality education since 2004 with excellent university results.' },
  { icon: Users, title: 'Qualified Faculty', desc: 'Experienced professors appointed under university norms.' },
  { icon: Monitor, title: 'Modern Labs', desc: 'Advanced computer and science laboratories for practical learning.' },
  { icon: Trophy, title: 'Career Oriented Courses', desc: 'Courses designed for placements, higher education and skill development.' },
  { icon: GraduationCap, title: 'University Affiliated', desc: 'Affiliated to Dr. Harisingh Gour Vishwavidyalaya, Sagar (Central University).' },
  { icon: Sparkles, title: 'Holistic Development', desc: 'Focus on overall personality development, communication and leadership skills.' },
]

const management = [
  { icon: User, title: 'Dr. V. R. Raut', desc: 'Principal of ACMT Pandhurna' },
  { icon: GraduationCap, title: 'Mrs. P. V. Raut', desc: 'Vice Principal' },
  { icon: BookOpen, title: 'Mrs. P. S. Paliwal', desc: 'Head of Department (HOD)' },
  { icon: Users, title: 'Experienced Faculty', desc: 'Highly qualified teachers and mentors for student success' },
]

export default function Home() {
  const { user, isAuthenticated, login, logout } = useAuthStore()
  const [mobileMenu, setMobileMenu] = useState(false)
  const [courses, setCourses] = useState<Course[]>([])
  const [notices, setNotices] = useState<Notice[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [courseFilter, setCourseFilter] = useState('All')
  const [loginRole, setLoginRole] = useState<'STUDENT' | 'ADMIN'>('STUDENT')
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [showRegister, setShowRegister] = useState(false)
  const [regName, setRegName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regCourse, setRegCourse] = useState('')
  const [regPhone, setRegPhone] = useState('')
  const [regLoading, setRegLoading] = useState(false)
  const [regError, setRegError] = useState('')
  const [feedbackName, setFeedbackName] = useState('')
  const [feedbackMsg, setFeedbackMsg] = useState('')
  const [feedbackLoading, setFeedbackLoading] = useState(false)
  const [complaintName, setComplaintName] = useState('')
  const [complaintMsg, setComplaintMsg] = useState('')
  const [complaintLoading, setComplaintLoading] = useState(false)
  const [dashboardTab, setDashboardTab] = useState('overview')
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([])
  const [complaints, setComplaints] = useState<ComplaintItem[]>([])
  const [showChat, setShowChat] = useState(false)
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    { role: 'bot', content: 'Hello! I am ACMT Assistant. How can I help you today? Ask me about courses, admissions, facilities, or anything about ACMT Pandhurna!' }
  ])
  const [chatInput, setChatInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null)
  const chatEndRef = useRef<HTMLDivElement>(null)

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  useEffect(() => {
    const savedUser = localStorage.getItem('acmt_user')
    const savedToken = localStorage.getItem('acmt_token')
    if (savedUser && savedToken) {
      try {
        const parsed = JSON.parse(savedUser)
        login(parsed, savedToken)
      } catch { /* ignore */ }
    }
  }, [])

  useEffect(() => {
    fetch('/api/courses').then(r => r.json()).then(d => setCourses(d.courses || [])).catch(() => {})
    fetch('/api/notices').then(r => r.json()).then(d => setNotices(d.notices || [])).catch(() => {})
    fetch('/api/stats').then(r => r.json()).then(d => setStats(d)).catch(() => {})
  }, [])

  useEffect(() => {
    if (isAuthenticated) {
      fetch('/api/feedback').then(r => r.json()).then(d => setFeedbacks(d.feedbacks || [])).catch(() => {})
      fetch('/api/complaints').then(r => r.json()).then(d => setComplaints(d.complaints || [])).catch(() => {})
    }
  }, [isAuthenticated])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenu(false)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError('')
    setLoginLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword, role: loginRole })
      })
      const data = await res.json()
      if (!res.ok) { setLoginError(data.error); return }
      login(data.user, data.token)
      showToast(`Welcome ${data.user.name}!`)
      setLoginEmail(''); setLoginPassword('')
    } catch { setLoginError('Something went wrong') }
    finally { setLoginLoading(false) }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setRegError('')
    setRegLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: regName, email: regEmail, password: regPassword, course: regCourse, phone: regPhone })
      })
      const data = await res.json()
      if (!res.ok) { setRegError(data.error); return }
      login(data.user, data.token)
      showToast('Registration successful! Welcome to ACMT!')
      setShowRegister(false)
      setRegName(''); setRegEmail(''); setRegPassword(''); setRegCourse(''); setRegPhone('')
    } catch { setRegError('Something went wrong') }
    finally { setRegLoading(false) }
  }

  const handleFeedback = async (e: React.FormEvent) => {
    e.preventDefault()
    setFeedbackLoading(true)
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: feedbackName, message: feedbackMsg, userId: user?.id })
      })
      const data = await res.json()
      if (res.ok) {
        showToast('Feedback submitted successfully!')
        setFeedbackName(''); setFeedbackMsg('')
        setFeedbacks(prev => [data.feedback, ...prev])
      } else { showToast(data.error, 'error') }
    } catch { showToast('Something went wrong', 'error') }
    finally { setFeedbackLoading(false) }
  }

  const handleComplaint = async (e: React.FormEvent) => {
    e.preventDefault()
    setComplaintLoading(true)
    try {
      const res = await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: complaintName, message: complaintMsg, userId: user?.id })
      })
      const data = await res.json()
      if (res.ok) {
        showToast('Complaint submitted successfully!')
        setComplaintName(''); setComplaintMsg('')
        setComplaints(prev => [data.complaint, ...prev])
      } else { showToast(data.error, 'error') }
    } catch { showToast('Something went wrong', 'error') }
    finally { setComplaintLoading(false) }
  }

  const updateComplaintStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/complaints/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })
      if (res.ok) {
        showToast('Status updated!')
        setComplaints(prev => prev.map(c => c.id === id ? { ...c, status } : c))
      }
    } catch { showToast('Failed to update', 'error') }
  }

  const sendChat = async () => {
    if (!chatInput.trim()) return
    const msg = chatInput
    setChatMessages(prev => [...prev, { role: 'user', content: msg }])
    setChatInput('')
    setChatLoading(true)
    try {
      const res = await fetch('/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg })
      })
      const data = await res.json()
      setChatMessages(prev => [...prev, { role: 'bot', content: data.reply }])
    } catch {
      setChatMessages(prev => [...prev, { role: 'bot', content: 'Sorry, I am currently unavailable. Please call +91 9584793740.' }])
    }
    finally { setChatLoading(false) }
  }

  const filteredCourses = courseFilter === 'All' ? courses : courses.filter(c => c.category === courseFilter)

  const statusColor = (s: string) => {
    if (s === 'RESOLVED') return 'bg-green-100 text-green-700'
    if (s === 'IN_REVIEW') return 'bg-yellow-100 text-yellow-700'
    return 'bg-red-100 text-red-700'
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ scrollBehavior: 'smooth' }}>
      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-[9999] px-6 py-3 rounded-xl text-white font-semibold shadow-xl transition-all ${toast.type === 'success' ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-red-500 to-pink-600'}`}>
          {toast.msg}
        </div>
      )}

      {/* Top Bar */}
      <div className="bg-[#001f54] text-white py-2 px-4 md:px-8 flex flex-wrap justify-between items-center text-sm font-semibold gap-2">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1"><Phone size={14} /> 9993455698 | 9584793740 | 8827571645</span>
        </div>
        <div className="flex items-center gap-1">
          <Mail size={14} /> atashcollege@rediffmail.com
        </div>
      </div>

      {/* Notice Marquee */}
      {notices.length > 0 && (
        <div className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white py-2 px-4 overflow-hidden">
          <div className="flex items-center gap-2">
            <span className="shrink-0 font-bold bg-white/20 px-2 py-0.5 rounded text-xs">NEWS</span>
            <div className="overflow-hidden whitespace-nowrap flex-1">
              <div className="inline-block animate-[marquee_20s_linear_infinite]">
                {notices.map((n, i) => (
                  <span key={n.id} className="mx-8">{n.message}{i < notices.length - 1 ? ' |' : ''}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-[#6a11cb] via-[#2575fc] to-[#dd2476] shadow-lg">
        <nav className="flex justify-between items-center px-4 md:px-8 py-3">
          <div className="flex items-center gap-3">
            <img src="/acmt-logo.png" alt="ACMT Logo" className="w-10 h-10 md:w-12 md:h-12 rounded-xl" />
            <h1 className="text-lg md:text-2xl font-bold text-white tracking-wide" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              ACMT Pandhurna
            </h1>
          </div>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-6">
            {['home', 'about', 'courses', 'facility', 'login', 'feedback', 'contact'].map(s => (
              <li key={s}>
                <button onClick={() => scrollTo(s)} className="text-white font-semibold hover:text-yellow-300 transition-colors capitalize">{s}</button>
              </li>
            ))}
            {isAuthenticated && user && (
              <>
                <li><button onClick={() => scrollTo('login')} className="text-yellow-300 font-bold flex items-center gap-1"><BarChart3 size={16} /> Dashboard</button></li>
                <li><button onClick={() => { logout(); showToast('Logged out successfully') }} className="text-red-200 hover:text-white font-bold flex items-center gap-1"><LogOut size={16} /> Logout</button></li>
              </>
            )}
          </ul>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden text-white p-2">
            {mobileMenu ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="lg:hidden bg-black/90 backdrop-blur-md px-4 py-4 space-y-3">
            {['home', 'about', 'courses', 'facility', 'login', 'feedback', 'contact'].map(s => (
              <button key={s} onClick={() => scrollTo(s)} className="block w-full text-left text-white font-semibold py-2 hover:text-yellow-300 capitalize">{s}</button>
            ))}
            {isAuthenticated && user && (
              <>
                <button onClick={() => { scrollTo('login'); setMobileMenu(false) }} className="block w-full text-left text-yellow-300 font-bold py-2">Dashboard</button>
                <button onClick={() => { logout(); showToast('Logged out'); setMobileMenu(false) }} className="block w-full text-left text-red-300 font-bold py-2">Logout ({user.name})</button>
              </>
            )}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center text-center text-white overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 35%, #dd2476 70%, #ff512f 100%)' }}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif', textShadow: '0 0 30px rgba(255,255,255,0.3)' }}>
            Atash College of <span className="text-yellow-300">Management & Technology</span>
          </h2>
          <p className="text-lg md:text-xl mb-4 opacity-90">
            Affiliated to Dr. Harisingh Gour Vishwavidyalaya, Sagar (Central University) & Recognized by Government of Madhya Pradesh
          </p>
          <div className="mb-8">
            <p className="text-2xl md:text-3xl font-bold text-yellow-300 animate-pulse">🎓 Admissions Open 2026-27 🎓</p>
            <p className="text-lg mt-2">Limited Seats Available | Join Today, Lead Tomorrow</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => scrollTo('courses')} className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-600 text-white font-bold rounded-full shadow-xl hover:scale-105 transition-transform flex items-center gap-2">
              Explore Courses <ChevronRight size={20} />
            </button>
            <button onClick={() => scrollTo('login')} className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-bold rounded-full shadow-xl hover:scale-105 transition-transform border border-white/30">
              Apply Now
            </button>
          </div>
        </div>
        {/* Quick Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0 grid grid-cols-2 md:grid-cols-4 gap-1">
          {[
            { label: 'Years', value: '21+' },
            { label: 'Students', value: '5000+' },
            { label: 'Courses', value: '16+' },
            { label: 'Result Rate', value: '95%' },
          ].map(s => (
            <div key={s.label} className="bg-black/40 backdrop-blur-sm py-4 text-center">
              <div className="text-2xl md:text-3xl font-bold text-yellow-300">{s.value}</div>
              <div className="text-sm opacity-80">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 md:px-8" style={{ background: 'linear-gradient(135deg, #f8f5ff, #fff0f6, #eef9ff, #f0fff7)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-5xl font-bold mb-12" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #6a11cb, #ff512f, #2575fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            About ACMT
          </h2>

          {notices.length > 0 && (
            <div className="bg-gradient-to-r from-yellow-200 via-pink-200 to-blue-200 p-4 rounded-2xl mb-8 font-bold text-center animate-pulse">
              {notices[0]?.message}
            </div>
          )}

          <div className="text-lg leading-relaxed text-gray-700 text-center max-w-4xl mx-auto space-y-4">
            <p>Atash College of Management and Technology (ACMT) Pandhurna is one of the most reputed educational institutions in the region of Madhya Pradesh. The college is dedicated to providing excellent higher education in the fields of Computer Science, Commerce, Management, Arts and Science. ACMT focuses on practical learning, smart classrooms, digital education, personality development and placement preparation.</p>
            <p>The college is successfully led by <strong>Principal Dr. V. R. Raut</strong> and <strong>Vice Principal Mrs. P. V. Raut</strong>, who continuously work towards the growth and development of students. The Head of Department <strong>Mrs. P. S. Paliwal</strong> and other faculty members ensure quality education and discipline in the institution.</p>
            <p>ACMT provides a positive and friendly environment where students can learn with confidence. With modern infrastructure and experienced teachers, ACMT has become one of the preferred colleges in the Pandhurna region.</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { icon: Users, label: 'Students', value: '5000+', color: 'from-purple-600 to-blue-500' },
              { icon: UserCheck, label: 'Faculty', value: '40+', color: 'from-blue-500 to-cyan-500' },
              { icon: BookOpen, label: 'Courses', value: '15+', color: 'from-orange-500 to-red-500' },
              { icon: Trophy, label: 'Result Rate', value: '95%', color: 'from-pink-500 to-purple-600' },
            ].map(s => (
              <div key={s.label} className={`bg-gradient-to-br ${s.color} text-white p-6 rounded-2xl text-center shadow-lg`}>
                <s.icon className="mx-auto mb-2" size={36} />
                <div className="text-3xl font-bold">{s.value}</div>
                <div className="text-sm opacity-90">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-5xl font-bold mb-8" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #6a11cb, #ff512f, #2575fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Courses Offered
          </h2>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {['All', 'UG', 'PG', 'Diploma'].map(f => (
              <button key={f} onClick={() => setCourseFilter(f)}
                className={`px-6 py-2 rounded-full font-bold transition-all ${courseFilter === f ? 'bg-gradient-to-r from-[#6a11cb] to-[#2575fc] text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCourses.map(c => (
              <div key={c.id} className="bg-gradient-to-br from-white to-purple-50 p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all border border-purple-100">
                <div className="flex items-start gap-3">
                  <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold ${c.category === 'UG' ? 'bg-blue-100 text-blue-700' : c.category === 'PG' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'}`}>
                    {c.category}
                  </span>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{c.name}</h3>
                    <p className="text-sm text-gray-500 flex items-center gap-1"><Clock size={14} /> {c.duration}</p>
                    <p className="text-sm text-gray-600 mt-2">{c.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section id="activities" className="py-16 px-4 md:px-8" style={{ background: 'linear-gradient(135deg, #f8f5ff, #fff0f6)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-5xl font-bold mb-12" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #6a11cb, #ff512f, #2575fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Student Activities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.map(a => (
              <div key={a.title} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#6a11cb] to-[#2575fc] rounded-2xl flex items-center justify-center">
                  <a.icon className="text-white" size={28} />
                </div>
                <h3 className="font-bold text-lg text-gray-800 mb-2">{a.title}</h3>
                <p className="text-gray-600">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section id="facility" className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-5xl font-bold mb-12" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #6a11cb, #ff512f, #2575fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Campus Facilities
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {facilities.map(f => (
              <div key={f.name} className="bg-gradient-to-br from-purple-50 to-blue-50 p-4 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all text-center group cursor-pointer">
                <f.icon className="mx-auto mb-3 text-[#6a11cb] group-hover:text-[#ff512f] transition-colors" size={32} />
                <h3 className="font-semibold text-sm text-gray-700">{f.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose ACMT */}
      <section className="py-16 px-4 md:px-8" style={{ background: 'linear-gradient(135deg, #001f54, #023e8a, #6a11cb)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-5xl font-bold mb-12 text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            Why Choose ACMT?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map(w => (
              <div key={w.title} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#6a11cb] to-[#ff512f] rounded-2xl flex items-center justify-center">
                  <w.icon className="text-white" size={28} />
                </div>
                <h3 className="font-bold text-lg text-gray-800 mb-2">{w.title}</h3>
                <p className="text-gray-600">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Login & Dashboard Section */}
      <section id="login" className="py-16 px-4 md:px-8" style={{ background: 'linear-gradient(135deg, #f8f5ff, #fff0f6, #eef9ff)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-5xl font-bold mb-12" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #6a11cb, #ff512f, #2575fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Student & Teacher Portal
          </h2>

          {!isAuthenticated ? (
            <div className="max-w-md mx-auto">
              {/* Role Toggle */}
              <div className="flex gap-2 mb-6">
                <button onClick={() => setLoginRole('STUDENT')} className={`flex-1 py-3 rounded-xl font-bold transition-all ${loginRole === 'STUDENT' ? 'bg-gradient-to-r from-[#6a11cb] to-[#2575fc] text-white shadow-lg' : 'bg-gray-100 text-gray-600'}`}>
                  <User className="inline mr-2" size={18} /> Student
                </button>
                <button onClick={() => setLoginRole('ADMIN')} className={`flex-1 py-3 rounded-xl font-bold transition-all ${loginRole === 'ADMIN' ? 'bg-gradient-to-r from-[#ff512f] to-[#dd2476] text-white shadow-lg' : 'bg-gray-100 text-gray-600'}`}>
                  <Settings className="inline mr-2" size={18} /> Admin
                </button>
              </div>

              <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-xl space-y-4">
                <h3 className="text-xl font-bold text-[#001f54] text-center">
                  {loginRole === 'STUDENT' ? 'Student Login' : 'Admin Login'}
                </h3>
                {loginError && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-semibold">{loginError}</div>}
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
                  <input type="email" placeholder="Email Address" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} required
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none" />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
                  <input type={showPassword ? 'text' : 'password'} placeholder="Password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} required
                    className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3.5 text-gray-400">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <button type="submit" disabled={loginLoading}
                  className={`w-full py-3 rounded-xl font-bold text-white transition-all ${loginRole === 'STUDENT' ? 'bg-gradient-to-r from-[#6a11cb] to-[#2575fc]' : 'bg-gradient-to-r from-[#ff512f] to-[#dd2476]'} ${loginLoading ? 'opacity-60' : 'hover:scale-[1.02]'}`}>
                  {loginLoading ? 'Signing In...' : `Sign In as ${loginRole === 'STUDENT' ? 'Student' : 'Admin'}`}
                </button>
                {loginRole === 'STUDENT' && (
                  <p className="text-center text-sm text-gray-500">
                    New student?{' '}
                    <button type="button" onClick={() => setShowRegister(true)} className="text-[#6a11cb] font-bold hover:underline">Register Here</button>
                  </p>
                )}
              </form>
            </div>
          ) : (
            /* Dashboard */
            <div className="max-w-5xl mx-auto">
              <div className="bg-gradient-to-r from-[#6a11cb] via-[#2575fc] to-[#dd2476] p-6 rounded-2xl text-white mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                    <User size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{user?.name}</h3>
                    <p className="opacity-80">{user?.email}</p>
                    <span className={`inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-bold ${user?.role === 'ADMIN' ? 'bg-yellow-400 text-yellow-900' : 'bg-white/30'}`}>
                      {user?.role}
                    </span>
                    {user?.course && <span className="ml-2 inline-block px-3 py-0.5 rounded-full text-xs font-bold bg-white/30">{user.course}</span>}
                  </div>
                </div>
                <button onClick={() => { logout(); showToast('Logged out') }} className="px-6 py-2 bg-white/20 rounded-xl font-bold hover:bg-white/30 transition-all flex items-center gap-2">
                  <LogOut size={16} /> Logout
                </button>
              </div>

              {/* Dashboard Tabs */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { id: 'overview', icon: BarChart3, label: 'Overview' },
                  { id: 'feedbacks', icon: MessageCircle, label: 'Feedbacks' },
                  { id: 'complaints', icon: ClipboardList, label: 'Complaints' },
                ].map(tab => (
                  <button key={tab.id} onClick={() => setDashboardTab(tab.id)}
                    className={`px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-all ${dashboardTab === tab.id ? 'bg-gradient-to-r from-[#6a11cb] to-[#2575fc] text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                    <tab.icon size={16} /> {tab.label}
                  </button>
                ))}
              </div>

              {dashboardTab === 'overview' && stats && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { icon: Users, label: 'Students', value: stats.students, color: 'from-purple-500 to-blue-500' },
                    { icon: UserCheck, label: 'Faculty', value: stats.teachers, color: 'from-blue-500 to-cyan-500' },
                    { icon: BookOpen, label: 'Courses', value: stats.courses, color: 'from-orange-500 to-red-500' },
                    { icon: MessageCircle, label: 'Feedbacks', value: stats.feedbacks, color: 'from-green-500 to-emerald-500' },
                    { icon: ClipboardList, label: 'Complaints', value: stats.complaints, color: 'from-pink-500 to-rose-500' },
                    { icon: AlertCircle, label: 'Pending', value: stats.pendingComplaints, color: 'from-yellow-500 to-orange-500' },
                  ].map(s => (
                    <div key={s.label} className={`bg-gradient-to-br ${s.color} text-white p-6 rounded-2xl shadow-lg`}>
                      <s.icon size={28} className="mb-2" />
                      <div className="text-3xl font-bold">{s.value}</div>
                      <div className="text-sm opacity-80">{s.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {dashboardTab === 'feedbacks' && (
                <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                  <div className="p-4 border-b font-bold text-gray-700">All Feedbacks ({feedbacks.length})</div>
                  {feedbacks.length === 0 ? (
                    <div className="p-8 text-center text-gray-400">No feedbacks yet</div>
                  ) : (
                    <div className="max-h-96 overflow-y-auto divide-y">
                      {feedbacks.map(f => (
                        <div key={f.id} className="p-4 hover:bg-gray-50">
                          <div className="flex items-center gap-2 mb-1">
                            <User size={14} className="text-purple-500" />
                            <span className="font-semibold text-gray-700">{f.name}</span>
                            <span className="text-xs text-gray-400">{new Date(f.createdAt).toLocaleDateString()}</span>
                          </div>
                          <p className="text-gray-600 text-sm">{f.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {dashboardTab === 'complaints' && (
                <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                  <div className="p-4 border-b font-bold text-gray-700">All Complaints ({complaints.length})</div>
                  {complaints.length === 0 ? (
                    <div className="p-8 text-center text-gray-400">No complaints yet</div>
                  ) : (
                    <div className="max-h-96 overflow-y-auto divide-y">
                      {complaints.map(c => (
                        <div key={c.id} className="p-4 hover:bg-gray-50">
                          <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                            <div className="flex items-center gap-2">
                              <User size={14} className="text-red-500" />
                              <span className="font-semibold text-gray-700">{c.name}</span>
                              <span className="text-xs text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`px-3 py-0.5 rounded-full text-xs font-bold ${statusColor(c.status)}`}>{c.status}</span>
                              {user?.role === 'ADMIN' && c.status !== 'RESOLVED' && (
                                <select value={c.status} onChange={e => updateComplaintStatus(c.id, e.target.value)}
                                  className="text-xs border rounded-lg px-2 py-1 bg-gray-50">
                                  <option value="PENDING">Pending</option>
                                  <option value="IN_REVIEW">In Review</option>
                                  <option value="RESOLVED">Resolved</option>
                                </select>
                              )}
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm">{c.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Registration Modal */}
      {showRegister && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowRegister(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
            <h3 className="text-2xl font-bold text-[#001f54] mb-6 flex items-center gap-2">
              <UserPlus size={24} className="text-[#6a11cb]" /> Student Registration
            </h3>
            {regError && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-semibold mb-4">{regError}</div>}
            <form onSubmit={handleRegister} className="space-y-3">
              <input type="text" placeholder="Full Name" value={regName} onChange={e => setRegName(e.target.value)} required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none" />
              <input type="email" placeholder="Email Address" value={regEmail} onChange={e => setRegEmail(e.target.value)} required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none" />
              <input type="password" placeholder="Password" value={regPassword} onChange={e => setRegPassword(e.target.value)} required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none" />
              <select value={regCourse} onChange={e => setRegCourse(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none bg-white">
                <option value="">Select Course</option>
                {courses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
              <input type="tel" placeholder="Phone Number" value={regPhone} onChange={e => setRegPhone(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none" />
              <button type="submit" disabled={regLoading}
                className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-[#6a11cb] to-[#2575fc] hover:scale-[1.02] transition-all disabled:opacity-60">
                {regLoading ? 'Registering...' : 'Register Now'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Feedback & Complaints */}
      <section id="feedback" className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-5xl font-bold mb-12" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #6a11cb, #ff512f, #2575fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Feedback & Complaints
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Feedback Form */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-[#001f54] mb-4 flex items-center gap-2">
                <MessageCircle className="text-[#6a11cb]" size={22} /> Student Feedback
              </h3>
              <form onSubmit={handleFeedback} className="space-y-3">
                <input type="text" placeholder="Your Name" value={feedbackName} onChange={e => setFeedbackName(e.target.value)} required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none bg-white" />
                <textarea placeholder="Write Your Feedback" rows={4} value={feedbackMsg} onChange={e => setFeedbackMsg(e.target.value)} required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none resize-none bg-white" />
                <button type="submit" disabled={feedbackLoading}
                  className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-[#6a11cb] to-[#2575fc] hover:scale-[1.02] transition-all disabled:opacity-60 flex items-center justify-center gap-2">
                  {feedbackLoading ? <RefreshCw className="animate-spin" size={18} /> : <Send size={18} />} Submit Feedback
                </button>
              </form>
            </div>

            {/* Complaint Form */}
            <div className="bg-gradient-to-br from-orange-50 to-pink-50 p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-bold text-[#001f54] mb-4 flex items-center gap-2">
                <ClipboardList className="text-[#ff512f]" size={22} /> Complaint Box
              </h3>
              <form onSubmit={handleComplaint} className="space-y-3">
                <input type="text" placeholder="Your Name" value={complaintName} onChange={e => setComplaintName(e.target.value)} required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 outline-none bg-white" />
                <textarea placeholder="Write Complaint" rows={4} value={complaintMsg} onChange={e => setComplaintMsg(e.target.value)} required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 outline-none resize-none bg-white" />
                <button type="submit" disabled={complaintLoading}
                  className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-[#ff512f] to-[#dd2476] hover:scale-[1.02] transition-all disabled:opacity-60 flex items-center justify-center gap-2">
                  {complaintLoading ? <RefreshCw className="animate-spin" size={18} /> : <Send size={18} />} Submit Complaint
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Management */}
      <section id="management" className="py-16 px-4 md:px-8" style={{ background: 'linear-gradient(135deg, #f8f5ff, #fff0f6)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-5xl font-bold mb-12" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #6a11cb, #ff512f, #2575fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Management & Faculty
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {management.map(m => (
              <div key={m.title} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#6a11cb] to-[#2575fc] rounded-2xl flex items-center justify-center">
                  <m.icon className="text-white" size={28} />
                </div>
                <h3 className="font-bold text-lg text-gray-800">{m.title}</h3>
                <p className="text-gray-600 mt-1">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-5xl font-bold mb-12" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #6a11cb, #ff512f, #2575fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Contact Us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: MapPin, title: 'Address', desc: 'Nagpur Road, Pandhurna, Madhya Pradesh', color: 'from-purple-500 to-blue-500' },
              { icon: PhoneCall, title: 'Phone', desc: '+91 9584793740\n+91 9993455698', color: 'from-orange-500 to-red-500' },
              { icon: MailOpen, title: 'Email', desc: 'atashcollege@rediffmail.com', color: 'from-pink-500 to-purple-600' },
            ].map(c => (
              <div key={c.title} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all text-center border border-gray-100">
                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${c.color} rounded-2xl flex items-center justify-center`}>
                  <c.icon className="text-white" size={28} />
                </div>
                <h3 className="font-bold text-lg text-gray-800 mb-2">{c.title}</h3>
                <p className="text-gray-600 whitespace-pre-line">{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl overflow-hidden shadow-md">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.5!2d78.52!3d21.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDM2JzAwLjAiTiA3OMKwMzEnMTIuMCJF!5e0!3m2!1sen!2sin!4v1" width="100%" height="250" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="ACMT Location"></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#6a11cb] via-[#2575fc] to-[#dd2476] text-white py-8 px-4 mt-auto">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>ACMT Pandhurna</h3>
              <p className="opacity-80 text-sm">Atash College of Management & Technology, Nagpur Road, Pandhurna, Madhya Pradesh</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm opacity-80">
                {['Home', 'About', 'Courses', 'Facilities', 'Contact'].map(l => (
                  <button key={l} onClick={() => scrollTo(l.toLowerCase())} className="block hover:text-yellow-300 transition-colors">{l}</button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-sm opacity-80">
                <p className="flex items-center gap-2"><Phone size={14} /> 9993455698 | 9584793740</p>
                <p className="flex items-center gap-2"><Mail size={14} /> atashcollege@rediffmail.com</p>
                <p className="flex items-center gap-2"><MapPin size={14} /> Pandhurna, MP</p>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 pt-6 text-center text-sm opacity-80">
            <p>&copy; 2026 Atash College of Management & Technology, Pandhurna</p>
            <p className="mt-1">Designed by Priyanka Gulhare</p>
          </div>
        </div>
      </footer>

      {/* Chatbot Floating Button & Panel */}
      <div className="fixed bottom-6 right-6 z-50">
        {showChat && (
          <div className="mb-4 w-80 md:w-96 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100" style={{ maxHeight: '500px' }}>
            <div className="bg-gradient-to-r from-[#6a11cb] to-[#2575fc] p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white">
                <Bot size={22} />
                <div>
                  <h3 className="font-bold text-sm">ACMT Assistant</h3>
                  <p className="text-xs opacity-80">Ask me anything about ACMT</p>
                </div>
              </div>
              <button onClick={() => setShowChat(false)} className="text-white/80 hover:text-white"><X size={20} /></button>
            </div>
            <div className="h-72 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {chatMessages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-gradient-to-r from-[#6a11cb] to-[#2575fc] text-white' : 'bg-white shadow-md text-gray-700'}`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {chatLoading && (
                <div className="flex justify-start">
                  <div className="bg-white shadow-md p-3 rounded-2xl text-sm text-gray-400 flex items-center gap-1">
                    <RefreshCw className="animate-spin" size={14} /> Typing...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            <div className="p-3 border-t flex gap-2">
              <input type="text" placeholder="Type a message..." value={chatInput} onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendChat()}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-400 text-sm" />
              <button onClick={sendChat} disabled={chatLoading} className="p-2 bg-gradient-to-r from-[#6a11cb] to-[#2575fc] text-white rounded-xl hover:scale-105 transition-all disabled:opacity-60">
                <Send size={18} />
              </button>
            </div>
          </div>
        )}
        <button onClick={() => setShowChat(!showChat)}
          className="w-14 h-14 bg-gradient-to-r from-[#6a11cb] to-[#2575fc] text-white rounded-full shadow-xl hover:scale-110 transition-all flex items-center justify-center relative">
          {showChat ? <X size={24} /> : <MessageSquare size={24} />}
          {!showChat && <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" />}
        </button>
      </div>

      {/* Scroll to Top */}
      {showScrollTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 z-50 w-12 h-12 bg-gradient-to-r from-[#6a11cb] to-[#2575fc] text-white rounded-full shadow-xl hover:scale-110 transition-all flex items-center justify-center">
          <ChevronUp size={24} />
        </button>
      )}
    </div>
  )
}
