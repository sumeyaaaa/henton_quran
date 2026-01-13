import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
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

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/98 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center flex-wrap gap-4">
        <Link to="/" className="flex items-center gap-3 cursor-pointer">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" fill="#dbeafe" />
            <path d="M20 6L28 12V28L20 34L12 28V12L20 6Z" fill="#3b82f6" />
            <circle cx="20" cy="20" r="6" fill="#d97706" />
          </svg>
          <span className="text-xl font-extrabold text-gray-800 tracking-wide">Henton Quran Academy</span>
        </Link>
        
        <div className="flex gap-4 items-center flex-wrap">
          <button onClick={() => navigate('/')} className="text-gray-500 hover:text-blue-600 font-medium text-sm px-4 py-2 transition-colors">
            Home
          </button>
          <button onClick={() => scrollToSection('programs')} className="text-gray-500 hover:text-blue-600 font-medium text-sm px-4 py-2 transition-colors">
            Programs
          </button>
          <button onClick={() => scrollToSection('pricing')} className="text-gray-500 hover:text-blue-600 font-medium text-sm px-4 py-2 transition-colors">
            Pricing
          </button>
          <button onClick={() => scrollToSection('contact')} className="text-gray-500 hover:text-blue-600 font-medium text-sm px-4 py-2 transition-colors">
            Contact
          </button>
          
          {user ? (
            <>
              <Link to="/dashboard" className="text-gray-500 hover:text-blue-600 font-medium text-sm px-4 py-2 transition-colors">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="bg-red-500 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-red-600 transition-colors">
                Logout
              </button>
            </>
          ) : (
            <Link to="/register" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg transition-all">
              Register
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar


