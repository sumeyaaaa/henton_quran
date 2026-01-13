import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'
import { showToast } from '../utils/toast'

const Dashboard = () => {
  const navigate = useNavigate()
  const [students, setStudents] = useState([])
  const [filteredStudents, setFilteredStudents] = useState([])
  const [stats, setStats] = useState({ total: 0, paid: 0, pending: 0, active: 0 })
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    filterStudents()
  }, [searchTerm, students])

  const fetchData = async () => {
    try {
      const [studentsRes, statsRes] = await Promise.all([
        api.get('/students'),
        api.get('/stats')
      ])
      setStudents(studentsRes.data)
      setFilteredStudents(studentsRes.data)
      setStats(statsRes.data)
    } catch (error) {
      showToast('Failed to load data', 'error')
    } finally {
      setLoading(false)
    }
  }

  const filterStudents = () => {
    if (!searchTerm) {
      setFilteredStudents(students)
      return
    }
    const filtered = students.filter(student =>
      student.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.program.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredStudents(filtered)
  }

  const handleDelete = async (studentId) => {
    const student = students.find(s => s.id === studentId)
    if (!student) return

    if (!window.confirm(`Delete ${student.full_name}?`)) return

    try {
      await api.delete(`/students/${studentId}`)
      showToast('Student deleted successfully', 'success')
      fetchData()
    } catch (error) {
      showToast('Failed to delete student', 'error')
    }
  }

  const exportCSV = () => {
    if (students.length === 0) {
      showToast('No students to export', 'error')
      return
    }

    const headers = ['Name', 'Email', 'Phone', 'Age', 'Program', 'Plan', 'Billing Cycle', 'Payment Status', 'Payment Method', 'Progress', 'Attendance', 'Last Class', 'Next Class', 'Enrolled Date', 'Notes']
    const rows = students.map(s => [
      s.full_name,
      s.email,
      s.phone,
      s.age,
      s.program,
      s.plan,
      s.billing_cycle,
      s.payment_status,
      s.payment_method,
      s.progress,
      s.attendance,
      s.last_class,
      s.next_class,
      new Date(s.enrolled_date).toLocaleDateString(),
      s.notes || ''
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `iqra-academy-students-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
    showToast('CSV exported successfully!', 'success')
  }

  const getPaymentBadgeClass = (status) => {
    if (status === 'Paid') return 'bg-emerald-100 text-emerald-800'
    if (status === 'Partial') return 'bg-amber-100 text-amber-800'
    return 'bg-red-100 text-red-800'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <section className="py-15 px-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-2">Student Dashboard</h2>
          <p className="text-base text-gray-500">Manage all registered students and their enrollment details</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Students', value: stats.total, icon: '👥', color: 'blue' },
            { label: 'Active Students', value: stats.active, icon: '✅', color: 'amber' },
            { label: 'Paid Students', value: stats.paid, icon: '💰', color: 'emerald' },
            { label: 'Pending Payment', value: stats.pending, icon: '⏳', color: 'red' }
          ].map((stat, idx) => (
            <div key={idx} className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border-2 border-blue-200">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="text-xs text-gray-600 font-semibold uppercase tracking-wide mb-2">
                    {stat.label}
                  </div>
                  <div className="text-3xl font-extrabold text-gray-800">{stat.value}</div>
                </div>
                <div className="text-3xl">{stat.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Search & Export */}
        <div className="bg-white p-6 rounded-2xl mb-6 shadow-sm flex gap-4 flex-wrap items-center justify-between">
          <div className="flex-1 min-w-72">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-emerald-500 focus:ring-3 focus:ring-emerald-100"
              placeholder="Search by name, email, or program..."
            />
          </div>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={exportCSV}
              className="bg-emerald-500 text-white px-7 py-3.5 rounded-lg font-semibold text-sm hover:bg-emerald-600 transition-colors flex items-center gap-2"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 14L6 10H8V2H12V10H14L10 14Z" fill="white" />
                <path d="M18 16V18H2V16H4V14H2C1.45 14 1 14.45 1 15V19C1 19.55 1.45 20 2 20H18C18.55 20 19 19.55 19 19V15C19 14.45 18.55 14 18 14H16V16H18Z" fill="white" />
              </svg>
              Export CSV
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="bg-blue-600 text-white px-7 py-3.5 rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 4V16M4 10H16" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Add Student
            </button>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  {['Name', 'Email', 'Phone', 'Program', 'Plan', 'Billing', 'Payment', 'Progress', 'Actions'].map((header) => (
                    <th key={header} className="px-5 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="px-12 py-12 text-center text-gray-400">
                      <div className="flex flex-col items-center gap-3">
                        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                          <circle cx="32" cy="32" r="30" stroke="#e5e7eb" strokeWidth="2" />
                          <path d="M32 20V32L40 40" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        <p className="font-medium">No students found</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student, idx) => (
                    <tr key={student.id} className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="px-5 py-5 text-sm font-semibold text-gray-800">{student.full_name}</td>
                      <td className="px-5 py-5 text-sm text-gray-600">{student.email}</td>
                      <td className="px-5 py-5 text-sm text-gray-600">{student.phone}</td>
                      <td className="px-5 py-5 text-sm text-gray-600">{student.program}</td>
                      <td className="px-5 py-5 text-sm text-gray-600">{student.plan}</td>
                      <td className="px-5 py-5 text-sm text-gray-600">{student.billing_cycle}</td>
                      <td className="px-5 py-5">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${getPaymentBadgeClass(student.payment_status)}`}>
                          {student.payment_status}
                        </span>
                      </td>
                      <td className="px-5 py-5 text-sm text-gray-600">{student.progress}</td>
                      <td className="px-5 py-5">
                        <div className="flex gap-2">
                          <button
                            onClick={() => showToast('View details coming soon!', 'info')}
                            className="bg-blue-600 text-white px-4 py-2 rounded-md text-xs font-semibold hover:bg-blue-700 transition-colors"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleDelete(student.id)}
                            className="bg-red-500 text-white px-4 py-2 rounded-md text-xs font-semibold hover:bg-red-600 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard


