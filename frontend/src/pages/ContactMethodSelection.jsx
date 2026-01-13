import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import api from '../utils/api'
import { showToast } from '../utils/toast'

const ContactMethodSelection = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [loading, setLoading] = useState(false)
  const [selectedMethod, setSelectedMethod] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  
  // Get user_id from location state (passed from Register page)
  const user_id = location.state?.user_id

  const handleSelectMethod = async (method) => {
    if (!user_id) {
      showToast('Registration information not found. Please register again.', 'error')
      navigate('/register')
      return
    }

    setSelectedMethod(method)
    setLoading(true)

    try {
      const response = await api.post('/select-contact-method', {
        user_id: user_id,
        contact_method: method
      })
      
      // Show success message
      setSuccessMessage(response.data.message)
      showToast(response.data.message, 'success')
      setLoading(false)
      
      // Redirect to home after showing message
      setTimeout(() => {
        navigate('/')
      }, 3000)
    } catch (error) {
      showToast(error.response?.data?.detail || 'Failed to save contact method', 'error')
      setLoading(false)
    }
  }

  return (
    <section className="islamic-pattern gradient-bg py-20 px-6 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl p-12 shadow-xl">
          <div className="text-center mb-9">
            <div className="w-20 h-20 mx-auto mb-5 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center">
              <span className="text-4xl">✓</span>
            </div>
            <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Registration Successful!</h2>
            <p className="text-lg text-gray-600 mt-4">
              Choose the app you want to continue the contact with:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Email Option */}
            <button
              onClick={() => handleSelectMethod('email')}
              disabled={loading}
              className={`p-8 rounded-xl border-2 transition-all ${
                selectedMethod === 'email'
                  ? 'border-emerald-500 bg-emerald-50 shadow-lg scale-105'
                  : 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50'
              } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="text-5xl mb-4">📧</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Email</h3>
              <p className="text-sm text-gray-500">We'll contact you via email</p>
            </button>

            {/* WhatsApp Option */}
            <button
              onClick={() => handleSelectMethod('whatsapp')}
              disabled={loading}
              className={`p-8 rounded-xl border-2 transition-all ${
                selectedMethod === 'whatsapp'
                  ? 'border-emerald-500 bg-emerald-50 shadow-lg scale-105'
                  : 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50'
              } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">WhatsApp</h3>
              <p className="text-sm text-gray-500">We'll contact you via WhatsApp</p>
            </button>

            {/* Telegram Option */}
            <button
              onClick={() => handleSelectMethod('telegram')}
              disabled={loading}
              className={`p-8 rounded-xl border-2 transition-all ${
                selectedMethod === 'telegram'
                  ? 'border-emerald-500 bg-emerald-50 shadow-lg scale-105'
                  : 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50'
              } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="text-5xl mb-4">✈️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Telegram</h3>
              <p className="text-sm text-gray-500">We'll contact you via Telegram</p>
            </button>
          </div>

          {loading && (
            <div className="text-center">
              <div className="inline-flex items-center gap-3 text-emerald-600">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-emerald-600"></div>
                <span className="font-semibold">Processing...</span>
              </div>
            </div>
          )}

          {successMessage && (
            <div className="mt-6 p-6 bg-emerald-50 border-2 border-emerald-500 rounded-xl text-center">
              <div className="text-4xl mb-3">✨</div>
              <p className="text-lg font-semibold text-emerald-800">{successMessage}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ContactMethodSelection

