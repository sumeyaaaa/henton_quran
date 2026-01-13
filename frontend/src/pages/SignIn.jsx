import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../utils/api'
import { showToast } from '../utils/toast'
import { useAuth } from '../context/AuthContext'

const SignIn = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email_or_phone: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await api.post('/auth/signin', formData)
      login(response.data.access_token, response.data.student)
      showToast('Welcome back!', 'success')
      
      setTimeout(() => {
        navigate('/dashboard')
      }, 1500)
    } catch (error) {
      showToast(error.response?.data?.detail || 'Invalid credentials', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="islamic-pattern gradient-bg py-20 px-6 min-h-screen">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-2xl p-12 shadow-xl">
          <div className="text-center mb-9">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Welcome Back</h2>
            <p className="text-sm text-gray-500">Sign in to continue your learning journey</p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email / Phone</label>
              <input
                type="text"
                name="email_or_phone"
                value={formData.email_or_phone}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100"
                placeholder="your.email@example.com or phone"
                required
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100"
                placeholder="Enter your password"
                required
              />
            </div>
            
            <div className="text-right mb-8">
              <button
                type="button"
                onClick={() => showToast('Password reset link sent to your email!', 'success')}
                className="text-sm text-blue-600 font-semibold hover:underline"
              >
                Forgot Password?
              </button>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-base hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>
          
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500">
              Don't have an account?{' '}
              <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SignIn


