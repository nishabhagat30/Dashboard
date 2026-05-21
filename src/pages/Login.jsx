import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { users } from '../data/mockData'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ emailOrPhone: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

 const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value })
  setError('')
}
  const handleLogin = (e) => {
  e.preventDefault()
  setLoading(true)
  setTimeout(() => {
    const inputValue = form.emailOrPhone.trim().toLowerCase()
    const inputPassword = form.password.trim()

    const user = users.find(u =>
      (u.email.toLowerCase() === inputValue || u.phone === inputValue) &&
      u.password === inputPassword
    )

    if (user) {
      login(user)
      navigate('/')
    } else {
      setError('Invalid credentials. Please try again.')
      setLoading(false)
    }
  }, 800)
}

 

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-4xl flex rounded-2xl overflow-hidden shadow-2xl">

        {/* Left Panel */}
        <div className="hidden md:flex flex-col justify-between flex-1 bg-gradient-to-br from-blue-950 to-slate-900 p-12">
          <div>
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl mb-6">
              M
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">MeetOps</h1>
            <p className="text-blue-300 text-sm mb-3">Turn Every Meeting into Measurable Growth</p>

              {/* Divider */}
  <div className="h-px bg-slate-600 mb-4 w-full" />

  {/* Subtext */}
  <p className="text-slate-400 text-sm mb-6">
    AI-powered lead capture & event intelligence platform
  </p>

    <div className="flex flex-col gap-4">
              {[
                'Scan & organize business cards instantly',
                'Track leads across tech events',
                'Manage audio, video & notes per lead',
              ].map(f => (
                <div key={f} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  <span className="text-slate-300 text-sm">{f}</span>
                </div>
              ))}
            </div>
             
          </div>
        
        </div>

        {/* Right Panel */}
        <div className="w-full md:w-96 bg-white flex flex-col justify-center p-10">
          <div className="flex items-center gap-2 mb-8 md:hidden">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">M</div>
            <span className="font-bold text-gray-800">MeetOps</span>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-1">Welcome back</h2>
          <p className="text-sm text-gray-400 mb-8">Sign in with email or phone number</p>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Email or Phone</label>
              <input
                name="emailOrPhone"
                value={form.emailOrPhone}
                onChange={handleChange}
                placeholder="email@company.com"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Password</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-xs px-4 py-3 rounded-xl flex items-center gap-2">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl text-sm transition-all disabled:opacity-60 mt-1"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

       

          <p className="text-center text-xs text-gray-400 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 hover:underline font-medium">Register</Link>
          </p>
        </div>
      </div>
    </div>
  )
}