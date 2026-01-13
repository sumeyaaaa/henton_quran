import { Link, useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate()

  const scrollToSection = (sectionId) => {
    navigate('/')
    setTimeout(() => {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)
  }

  return (
    <footer className="bg-gray-800 text-white pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" fill="#374151" />
                <path d="M20 6L28 12V28L20 34L12 28V12L20 6Z" fill="#3b82f6" />
                <circle cx="20" cy="20" r="6" fill="#d97706" />
              </svg>
              <span className="text-xl font-extrabold tracking-wide">Henton Quran Academy</span>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-xs">
              Dedicated to preserving the sacred tradition of Quranic instruction with excellence and care
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold mb-5 uppercase tracking-wider">Quick Links</h4>
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-gray-400 hover:text-amber-500 transition-colors">Home</Link>
              <button onClick={() => scrollToSection('programs')} className="text-gray-400 hover:text-amber-500 transition-colors text-left">
                Programs
              </button>
              <button onClick={() => scrollToSection('pricing')} className="text-gray-400 hover:text-amber-500 transition-colors text-left">
                Pricing
              </button>
              <Link to="/register" className="text-gray-400 hover:text-amber-500 transition-colors">Register</Link>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold mb-5 uppercase tracking-wider">Get in Touch</h4>
            <div className="flex flex-col gap-3">
              <a href="https://wa.me/251973737238" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-500 transition-colors flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0C3.6 0 0 3.6 0 8C0 9.5 0.4 10.9 1.1 12.1L0 16L4.1 14.9C5.2 15.6 6.5 16 8 16C12.4 16 16 12.4 16 8C16 3.6 12.4 0 8 0Z" />
                </svg>
                WhatsApp
              </a>
              <a href="https://t.me/Iqra_academy1" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-500 transition-colors flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0C3.6 0 0 3.6 0 8C0 12.4 3.6 16 8 16C12.4 16 16 12.4 16 8C16 3.6 12.4 0 8 0ZM11.6 5.2L10.1 11.3C10 11.7 9.7 11.9 9.4 11.7L7.6 10.3L6.7 11.2C6.6 11.3 6.4 11.4 6.2 11.4L6.4 9.3L9.9 6.2C10.1 6 9.9 5.9 9.6 6.1L5.2 8.7L3.2 8.1C2.8 8 2.8 7.7 3.3 7.5L10.9 4.6C11.2 4.5 11.6 4.7 11.5 5.2H11.6Z" />
                </svg>
                Telegram
              </a>
              <a href="mailto:iqraalquranacademy99@gmail.com" className="text-gray-400 hover:text-amber-500 transition-colors flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M14 3H2C1.4 3 1 3.4 1 4V12C1 12.6 1.4 13 2 13H14C14.6 13 15 12.6 15 12V4C15 3.4 14.6 3 14 3ZM14 5L8 8.5L2 5V4L8 7.5L14 4V5Z" />
                </svg>
                Email Us
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 flex justify-between items-center flex-wrap gap-5">
          <p className="text-gray-500 text-sm">© 2024 Henton Quran Academy. All rights reserved.</p>
          <div className="flex gap-7">
            <a href="#privacy" className="text-gray-500 hover:text-amber-500 text-sm transition-colors">Privacy Policy</a>
            <a href="#terms" className="text-gray-500 hover:text-amber-500 text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer


