import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../utils/api'
import { showToast } from '../utils/toast'
import { useAuth } from '../context/AuthContext'

const SignUp = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    age: '',
    program: '',
    plan: '',
    billing_cycle: '',
    password: '',
    confirm_password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirm_password) {
      showToast('Passwords do not match', 'error')
      return
    }

    setLoading(true)
    try {
      const { confirm_password, ...signupData } = formData
      const response = await api.post('/auth/signup', signupData)
      
      login(response.data.access_token, response.data.student)
      showToast('Account created successfully!', 'success')
      
      // Store payment info for payment page
      localStorage.setItem('paymentInfo', JSON.stringify({
        program: formData.program,
        plan: formData.plan,
        billing_cycle: formData.billing_cycle
      }))
      
      setTimeout(() => {
        navigate('/payment')
      }, 1500)
    } catch (error) {
      showToast(error.response?.data?.detail || 'Failed to create account', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="islamic-pattern gradient-bg py-20 px-6 min-h-screen">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-2xl p-12 shadow-xl">
          <div className="text-center mb-9">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Create Account</h2>
            <p className="text-sm text-gray-500">Start your Quranic learning journey today</p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100"
                placeholder="Enter your full name"
                required
              />
            </div>
            
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100"
                placeholder="your.email@example.com"
                required
              />
            </div>
            
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100"
                placeholder="+1 234 567 8900"
                required
              />
            </div>
            
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Age / Grade (Optional)</label>
              <input
                type="text"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100"
                placeholder="e.g., 12 years or Grade 7"
              />
            </div>
            
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Program</label>
              <select
                name="program"
                value={formData.program}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100 cursor-pointer"
                required
              >
                <option value="">Choose a program...</option>
                <option value="Quran for Beginners">Quran for Beginners</option>
                <option value="Quran with Tajweed">Quran with Tajweed</option>
                <option value="Memorization (Hifz)">Memorization (Hifz)</option>
                <option value="Quran for Children">Quran for Children</option>
              </select>
            </div>
            
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Plan</label>
              <select
                name="plan"
                value={formData.plan}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100 cursor-pointer"
                required
              >
                <option value="">Choose a plan...</option>
                <option value="3 Days Per Week">3 Days Per Week</option>
                <option value="6 Days Per Week">6 Days Per Week</option>
              </select>
            </div>
            
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Billing Cycle</label>
              <select
                name="billing_cycle"
                value={formData.billing_cycle}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100 cursor-pointer"
                required
              >
                <option value="">Choose billing cycle...</option>
                <option value="Monthly">Monthly</option>
                <option value="3 Months">3 Months</option>
                <option value="6 Months">6 Months</option>
                <option value="Yearly">Yearly</option>
              </select>
            </div>
            
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100"
                placeholder="Create a strong password"
                required
              />
            </div>
            
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
              <input
                type="password"
                name="confirm_password"
                value={formData.confirm_password}
                onChange={handleChange}
                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100"
                placeholder="Re-enter your password"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-base hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Create Account</span>
              )}
            </button>
          </form>
          
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500">
              Already have an account?{' '}
              <Link to="/signin" className="text-blue-600 font-semibold hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SignUp


