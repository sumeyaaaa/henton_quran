import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'
import { showToast } from '../utils/toast'
import { useAuth } from '../context/AuthContext'

const Payment = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [selectedMethod, setSelectedMethod] = useState(null)
  const [paymentInfo, setPaymentInfo] = useState({
    program: '',
    plan: '',
    billing_cycle: ''
  })
  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: ''
  })

  useEffect(() => {
    const stored = localStorage.getItem('paymentInfo')
    if (stored) {
      const info = JSON.parse(stored)
      setPaymentInfo(info)
      localStorage.removeItem('paymentInfo')
    } else if (user) {
      setPaymentInfo({
        program: user.program,
        plan: user.plan,
        billing_cycle: user.billing_cycle
      })
    }
  }, [user])

  const calculateTotal = () => {
    const prices = {
      '3 Days Per Week': {
        'Monthly': 35,
        '3 Months': 96,
        '6 Months': 180,
        'Yearly': 336
      },
      '6 Days Per Week': {
        'Monthly': 55,
        '3 Months': 150,
        '6 Months': 270,
        'Yearly': 480
      }
    }
    return prices[paymentInfo.plan]?.[paymentInfo.billing_cycle] || 0
  }

  const handlePayment = async () => {
    if (!selectedMethod) {
      showToast('Please select a payment method', 'error')
      return
    }

    try {
      await api.post('/payment', {
        student_id: user.id,
        payment_method: selectedMethod,
        amount: calculateTotal()
      })
      showToast('Payment submitted successfully! We will contact you shortly.', 'success')
      setTimeout(() => {
        navigate('/dashboard')
      }, 2000)
    } catch (error) {
      showToast('Payment processing failed', 'error')
    }
  }

  return (
    <section className="py-15 px-6 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-2">Complete Your Payment</h2>
          <p className="text-base text-gray-500">Choose your preferred payment method</p>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-8 mb-8 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-5">Order Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between py-3 border-b border-gray-200">
              <span className="text-gray-500 text-sm">Program:</span>
              <span className="font-semibold text-gray-800 text-sm">{paymentInfo.program || '-'}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-gray-200">
              <span className="text-gray-500 text-sm">Schedule:</span>
              <span className="font-semibold text-gray-800 text-sm">{paymentInfo.plan || '-'}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-gray-200">
              <span className="text-gray-500 text-sm">Billing Cycle:</span>
              <span className="font-semibold text-gray-800 text-sm">{paymentInfo.billing_cycle || '-'}</span>
            </div>
            <div className="flex justify-between pt-5">
              <span className="text-lg font-bold text-gray-800">Total:</span>
              <span className="text-2xl font-extrabold text-blue-600">${calculateTotal().toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-2xl p-8 mb-8 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Select Payment Method</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {['bank', 'card', 'paypal'].map((method) => (
              <div
                key={method}
                onClick={() => setSelectedMethod(method)}
                className={`p-6 rounded-xl text-center cursor-pointer border-3 transition-all ${
                  selectedMethod === method
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-gray-200 hover:border-emerald-300'
                }`}
              >
                <div className="text-4xl mb-3">
                  {method === 'bank' && '🏦'}
                  {method === 'card' && '💳'}
                  {method === 'paypal' && '💙'}
                </div>
                <div className="text-sm font-semibold text-gray-800 capitalize">
                  {method === 'bank' && 'Bank Transfer'}
                  {method === 'card' && 'Credit Card'}
                  {method === 'paypal' && 'PayPal'}
                </div>
              </div>
            ))}
          </div>

          {/* Bank Transfer Details */}
          {selectedMethod === 'bank' && (
            <div className="bg-gray-50 p-6 rounded-xl border-2 border-gray-200">
              <h4 className="text-base font-bold text-gray-800 mb-4">Bank Transfer Instructions</h4>
              <div className="text-sm text-gray-600 space-y-3 leading-relaxed">
                <p><strong>Bank Name:</strong> Commercial Bank of Ethiopia</p>
                <p><strong>Account Name:</strong> IQRA' ACADEMY</p>
                <p><strong>Account Number:</strong> 1234567890</p>
                <p><strong>Reference:</strong> Your full name</p>
                <p className="text-amber-600 font-semibold pt-2">
                  Please send payment confirmation to our email or WhatsApp
                </p>
              </div>
            </div>
          )}

          {/* Card Payment Form */}
          {selectedMethod === 'card' && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Card Number</label>
                <input
                  type="text"
                  value={cardData.cardNumber}
                  onChange={(e) => setCardData({ ...cardData, cardNumber: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100"
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Expiry Date</label>
                  <input
                    type="text"
                    value={cardData.expiry}
                    onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                    className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100"
                    placeholder="MM / YY"
                    maxLength="7"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">CVV</label>
                  <input
                    type="text"
                    value={cardData.cvv}
                    onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                    className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100"
                    placeholder="123"
                    maxLength="3"
                  />
                </div>
              </div>
            </div>
          )}

          {/* PayPal Button */}
          {selectedMethod === 'paypal' && (
            <div className="text-center p-6">
              <p className="text-sm text-gray-500 mb-5">Click the button below to complete payment via PayPal</p>
              <button className="bg-blue-600 text-white px-10 py-4 rounded-lg font-bold text-base hover:bg-blue-700 transition-colors">
                Pay with PayPal
              </button>
            </div>
          )}
        </div>

        {selectedMethod && (
          <button
            onClick={handlePayment}
            className="w-full bg-emerald-500 text-white py-4.5 rounded-lg font-bold text-lg hover:bg-emerald-600 transition-colors flex items-center justify-center gap-3"
          >
            <span>Proceed to Payment</span>
          </button>
        )}
      </div>
    </section>
  )
}

export default Payment


