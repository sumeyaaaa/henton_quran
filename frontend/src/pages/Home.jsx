import { Link, useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="islamic-pattern gradient-bg py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block bg-gradient-to-br from-emerald-50 to-emerald-100 px-7 py-2.5 rounded-full mb-7 border border-emerald-200">
            <span className="text-xs font-semibold text-emerald-600 tracking-widest uppercase">
              Online Quran Learning for Muslim Families
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-gray-800 leading-tight mb-5 tracking-tight">
            Henton Quran Academy
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-emerald-600 mb-6 leading-snug tracking-wide">
            Your Journey to Learning the Quran Starts Here
          </p>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            One-on-one Quran classes with Certified Ustadh, flexible schedules, and structured curriculum for all ages.
          </p>
          <div className="flex gap-4 justify-center flex-wrap mb-16">
            <Link to="/register" className="bg-emerald-500 text-white px-10 py-4.5 rounded-lg font-bold text-lg hover:bg-emerald-600 hover:-translate-y-0.5 hover:shadow-xl transition-all">
              Register Now
            </Link>
            <button onClick={() => scrollToSection('pricing')} className="bg-white text-emerald-600 px-10 py-4.5 rounded-lg border-2 border-emerald-600 font-bold text-lg hover:bg-emerald-50 hover:-translate-y-0.5 transition-all">
              Begin Your Learning Journey
            </button>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex gap-12 justify-center items-center flex-wrap">
            <div className="text-center">
              <div className="text-4xl font-extrabold text-gray-800 mb-1">1,000+</div>
              <div className="text-sm text-gray-500 font-medium">Students Worldwide</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-gray-800 mb-1">100%</div>
              <div className="text-sm text-gray-500 font-medium">Certified Ustadh</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-extrabold text-gray-800 mb-1">Flexible</div>
              <div className="text-sm text-gray-500 font-medium">Class Schedules</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-4">Why Choose Henton Quran Academy</h2>
          <p className="text-lg text-gray-500 mb-14">Excellence in Quranic education with proven methods</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '⭐', title: 'Certified Ustadh', desc: 'All instructors hold authentic Ijazah certifications' },
              { icon: '👤', title: 'One-on-One Learning', desc: 'Personalized attention for every student' },
              { icon: '📅', title: 'Flexible Schedules', desc: 'Choose 3 or 6 days per week that fit your life' },
              { icon: '📚', title: 'Structured Curriculum', desc: 'Age-appropriate programs for all levels' }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-200 rounded-2xl p-10 text-center hover:-translate-y-1 hover:shadow-xl transition-all">
                <div className="w-16 h-16 mx-auto mb-5 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl flex items-center justify-center text-2xl">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-4">Programs Offered</h2>
          <p className="text-lg text-gray-500 mb-14">Comprehensive Quranic education for every learner</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Quran for Beginners', desc: 'Start your journey with Arabic alphabets and basic reading skills' },
              { name: 'Quran with Tajweed', desc: 'Master proper pronunciation and recitation rules' },
              { name: 'Memorization (Hifz)', desc: 'Structured program for memorizing the Holy Quran' },
              { name: 'Quran for Children', desc: 'Age-appropriate learning designed for young minds' }
            ].map((program, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-10 shadow-md hover:-translate-y-1 hover:shadow-xl transition-all">
                <div className="w-18 h-18 mx-auto mb-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-full flex items-center justify-center text-3xl">
                  📖
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{program.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{program.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-4">How It Works</h2>
          <p className="text-lg text-gray-500 mb-14">Start your Quranic journey in three simple steps</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { num: '1', title: 'Register Online', desc: 'Create your account and select your preferred program and schedule' },
              { num: '2', title: 'Attend Introductory Session', desc: 'Meet your certified Ustadh and discuss your learning goals' },
              { num: '3', title: 'Begin Consistent Learning', desc: 'Start your structured learning path with regular classes' }
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-4xl font-extrabold text-white">{step.num}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-4">Flexible Pricing Plans</h2>
          <p className="text-lg text-gray-500 mb-14">Choose the plan that works best for your learning journey</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* 3 Days Plan */}
            <div className="bg-white border-3 border-emerald-500 rounded-2xl p-10 relative hover:-translate-y-1 hover:shadow-xl transition-all scale-105">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white px-5 py-1 rounded-full text-xs font-bold tracking-wider">
                MOST POPULAR
              </div>
              <div className="text-center mb-8">
                <div className="w-18 h-18 mx-auto mb-5 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-2xl">
                  📅
                </div>
                <h3 className="text-2xl font-extrabold text-gray-800 mb-2">3 Days Per Week</h3>
                <p className="text-sm text-gray-500">Perfect for steady progress</p>
              </div>
              <div className="mb-8 space-y-3">
                {[
                  { period: 'Monthly', price: '$35' },
                  { period: '3 Months', price: '$96', monthly: '$32/mo' },
                  { period: '6 Months', price: '$180', monthly: '$30/mo' },
                  { period: 'Yearly ⭐', price: '$336', monthly: '$28/mo', highlight: true }
                ].map((item, idx) => (
                  <div key={idx} className={`p-4 bg-emerald-50 rounded-lg border-2 ${item.highlight ? 'border-emerald-500 border-3' : 'border-emerald-200'}`}>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold text-emerald-900">{item.period}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-extrabold text-emerald-900">{item.price}</span>
                        {item.monthly && (
                          <span className="text-xs text-white bg-emerald-500 px-2.5 py-1 rounded-md font-bold">
                            {item.monthly}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/register" className="block w-full bg-emerald-500 text-white py-4 rounded-lg font-bold text-base hover:bg-emerald-600 transition-colors">
                Choose Plan
              </Link>
            </div>

            {/* 6 Days Plan */}
            <div className="bg-white border-3 border-gray-200 rounded-2xl p-10 hover:-translate-y-1 hover:shadow-xl transition-all">
              <div className="text-center mb-8">
                <div className="w-18 h-18 mx-auto mb-5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl">
                  ⭐
                </div>
                <h3 className="text-2xl font-extrabold text-gray-800 mb-2">6 Days Per Week</h3>
                <p className="text-sm text-gray-500">For serious learners</p>
              </div>
              <div className="mb-8 space-y-3">
                {[
                  { period: 'Monthly', price: '$55' },
                  { period: '3 Months', price: '$150', monthly: '$50/mo' },
                  { period: '6 Months', price: '$270', monthly: '$45/mo' },
                  { period: 'Yearly ⭐', price: '$480', monthly: '$40/mo', highlight: true }
                ].map((item, idx) => (
                  <div key={idx} className={`p-4 bg-blue-50 rounded-lg border-2 ${item.highlight ? 'border-blue-500 border-3' : 'border-blue-200'}`}>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold text-blue-900">{item.period}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-extrabold text-blue-900">{item.price}</span>
                        {item.monthly && (
                          <span className="text-xs text-white bg-blue-500 px-2.5 py-1 rounded-md font-bold">
                            {item.monthly}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/register" className="block w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-base hover:bg-blue-700 transition-colors">
                Choose Plan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-4">Trusted by Families Worldwide</h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed">
            All our teachers hold authentic Ijazah certifications and are dedicated to preserving the sacred tradition of Quranic instruction with excellence and care
          </p>
          <div className="flex gap-15 justify-center items-center flex-wrap">
            <div className="text-center">
              <div className="text-5xl font-extrabold text-emerald-500 mb-2">1,000+</div>
              <div className="text-base text-gray-500 font-medium">Students Taught</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-extrabold text-blue-500 mb-2">100%</div>
              <div className="text-base text-gray-500 font-medium">Certified Instructors</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-extrabold text-emerald-500 mb-2">24/7</div>
              <div className="text-base text-gray-500 font-medium">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-4">Contact & Support</h2>
          <p className="text-lg text-gray-500 mb-12">Reach out to us through any of these channels</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { name: 'WhatsApp', href: 'https://wa.me/251973737238', icon: '💬', color: 'emerald' },
              { name: 'Telegram', href: 'https://t.me/Iqra_academy1', icon: '✈️', color: 'blue' },
              { name: 'Email', href: 'mailto:iqraalquranacademy99@gmail.com', icon: '📧', color: 'amber' }
            ].map((contact, idx) => (
              <a
                key={idx}
                href={contact.href}
                target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={contact.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className={`bg-white p-8 rounded-2xl shadow-md hover:-translate-y-1 hover:shadow-xl transition-all border-2 border-gray-100 flex flex-col items-center gap-3`}
              >
                <div className="text-4xl">{contact.icon}</div>
                <span className="text-sm font-semibold text-gray-800">{contact.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home


