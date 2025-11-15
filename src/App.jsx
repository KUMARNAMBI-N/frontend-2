import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import DashboardSkeleton from './components/DashboardSkeleton'
import Breadcrumb from './components/Breadcrumb'
import RecruitmentDashboard from './pages/RecruitmentDashboard'
import RecruitmentPipelineDashboard from './pages/RecruitmentPipelineDashboard'
import AppLayout from './components/layout/AppLayout'

function formatDuration(seconds) {
  const h = String(Math.floor(seconds / 3600)).padStart(2, '0')
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  return `${h}:${m}:${s}`
}

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

const sidebarSections = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'grid_view',
    items: [],
  },
  {
    id: 'recruitment',
    label: 'Recruitment',
    icon: 'work',
    items: [
      'Recruitment Dashboard',
      'Recruitment Pipeline',
      'Recruitment Survey',
      'Candidates',
      'Interview',
      'Open Jobs',
      'Stages',
      'Skill Zone',
    ],
  },
  {
    id: 'onboarding',
    label: 'Onboarding',
    icon: 'rocket_launch',
    items: ['Onboarding', 'Onboarding View', 'Candidates View'],
  },
  {
    id: 'employee',
    label: 'Employee',
    icon: 'groups',
    items: [
      'Profile',
      'Employees',
      'Document Requests',
      'Shift Requests',
      'Work Type Requests',
      'Rotating Shift Assign',
      'Rotating Work Type Assign',
      'Disciplinary Actions',
      'Policies',
      'Organization Chart',
    ],
  },
  {
    id: 'attendance',
    label: 'Attendance',
    icon: 'schedule',
    items: [
      'Attendance Dashboard',
      'Attendances',
      'Attendance Requests',
      'Hour Account',
      'Work Records',
      'Attendance Activities',
      'Late Come Early Out',
      'My Attendances',
    ],
  },
  {
    id: 'leave',
    label: 'Leave',
    icon: 'cancel',
    items: [
      'Leave Dashboard',
      'My Leave Requests',
      'Leave Requests',
      'Leave Types',
      'Assigned Leave',
      'Leave Allocation Request',
    ],
  },
  {
    id: 'payroll',
    label: 'Payroll',
    icon: 'payments',
    items: [
      'Payroll Dashboard',
      'Contract',
      'Allowances',
      'Deductions',
      'Payslips',
      'Loan / Advanced Salary',
      'Encashments & Reimbursements',
      'Federal Tax',
    ],
  },
  {
    id: 'offboarding',
    label: 'Offboarding',
    icon: 'logout',
    items: ['Offboarding Dashboard', 'Exit Process', 'Resignation Letters'],
  },
  {
    id: 'assets',
    label: 'Assets',
    icon: 'inventory_2',
    items: ['Assets Dashboard', 'Asset View', 'Asset Batches', 'Request and Allocation', 'Asset History'],
  },
  {
    id: 'help-desk',
    label: 'Help Desk',
    icon: 'help',
    items: ['FAQs', 'Tickets'],
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: 'ballot',
    items: ['Project Dashboard', 'Projects', 'Tasks', 'Timesheet'],
  },
  {
    id: 'configuration',
    label: 'Configuration',
    icon: 'settings',
    items: [
      'Multiple Approvals',
      'Mail Templates',
      'Mail Automations',
      'Holidays',
      'Company Leaves',
      'Restrict Leaves',
    ],
  },
]

function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const stored = window.localStorage.getItem('theme')
    if (stored === 'dark') return true
    if (stored === 'light') return false
    // fallback to system preference
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  const [checkedInAt, setCheckedInAt] = useState(null)
  const [elapsed, setElapsed] = useState(0)
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false)
  const [checkoutNote, setCheckoutNote] = useState('')
  const [lastSessionSeconds, setLastSessionSeconds] = useState(null)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New leave request',
      description: 'Adam requested annual leave',
      time: '2 min ago',
      read: false,
    },
    {
      id: 2,
      title: 'New candidate applied',
      description: 'Candidate applied for UI Designer role',
      time: '15 min ago',
      read: false,
    },
    {
      id: 3,
      title: 'Asset request pending',
      description: 'Jacob requested Apple iPhone 15',
      time: '1 hr ago',
      read: true,
    },
  ])
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false)
  const [emailTo, setEmailTo] = useState('')
  const [emailSubject, setEmailSubject] = useState('')
  const [emailTemplate, setEmailTemplate] = useState('')
  const [emailBody, setEmailBody] = useState('')

  const [toastMessage, setToastMessage] = useState('')
  const [showToast, setShowToast] = useState(false)

  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const location = useLocation()
  const navigate = useNavigate()

  // Set initial sidebar section based on current path, default to dashboard
  const [openSidebarSection, setOpenSidebarSection] = useState(() => {
    const path = location.pathname.replace(/^\/+/, '')
    if (!path || path === 'dashboard') {
      return 'dashboard'
    }
    const parts = path.split('/').filter(Boolean)
    if (parts.length >= 1) {
      return parts[0]
    }
    return 'dashboard'
  })
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  // theme toggle (applies "dark" class to <html> and persists to localStorage)
  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      window.localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      window.localStorage.setItem('theme', 'light')
    }
  }, [isDark])

  // timer when checked in
  useEffect(() => {
    if (!checkedInAt) return
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - checkedInAt) / 1000))
    }, 1000)
    return () => clearInterval(id)
  }, [checkedInAt])

  // simple initial skeleton loading state
  useEffect(() => {
    const id = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(id)
  }, [])

  // redirect root to /dashboard
  useEffect(() => {
    if (location.pathname === '/') {
      navigate('/dashboard', { replace: true })
    }
  }, [location.pathname, navigate])

  // Update open sidebar section based on current path
  useEffect(() => {
    const path = location.pathname.replace(/^\/+/, '')
    if (!path || path === 'dashboard') {
      setOpenSidebarSection('dashboard')
    } else {
      const parts = path.split('/').filter(Boolean)
      if (parts.length >= 1) {
        const sectionId = parts[0]
        const section = sidebarSections.find((s) => s.id === sectionId)
        if (section) {
          setOpenSidebarSection(sectionId)
        }
      }
    }
  }, [location.pathname])

  const resolveActiveFromPath = () => {
    const path = location.pathname.replace(/^\/+/, '') // strip leading /
    
    // Default to dashboard if path is empty or exactly 'dashboard'
    if (!path || path === 'dashboard') {
      return { parentId: 'dashboard', pageName: 'Dashboard' }
    }

    // Special URLs for recruitment pipeline dashboard
    if (path === 'recruitmentpipelinedashbord' || path === 'recruitment/pipeline' || path === 'recruitment/pipeline/') {
      return { parentId: 'recruitment', pageName: 'Recruitment Pipeline' }
    }
    
    // Handle paths like /section/item
    const parts = path.split('/').filter(Boolean) // Remove empty parts
    if (parts.length >= 2) {
      const parentId = parts[0]
      const slug = parts[1]
      const section = sidebarSections.find((s) => s.id === parentId)
      if (section) {
        const match = section.items.find((item) => slugify(item) === slug)
        if (match) {
          return { parentId, pageName: match }
        }
      }
    }
    
    // If path doesn't match, return null values to show "not configured" message
    // instead of falling back to dashboard
    return { parentId: null, pageName: null }
  }

  const { parentId: activeParentId, pageName: activePageName } =
    resolveActiveFromPath()

  const handleCheckInOut = () => {
    if (checkedInAt) {
      // open checkout modal instead of directly resetting
      setIsCheckoutModalOpen(true)
    } else {
      // check-in
      setCheckedInAt(Date.now())
      setElapsed(0)
      setLastSessionSeconds(null)
    }
  }

  const toggleNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)),
    )
  }

  const unreadNotificationCount = notifications.filter((n) => !n.read).length

  const handleCheckoutConfirm = () => {
    // here you could send checkoutNote + elapsed to an API
    setLastSessionSeconds(elapsed)
    setCheckedInAt(null)
    setElapsed(0)
    setCheckoutNote('')
    setIsCheckoutModalOpen(false)
  }

  const handleCheckoutCancel = () => {
    setIsCheckoutModalOpen(false)
  }

  return (
    <AppLayout
      sidebarSections={sidebarSections}
      activeParentId={activeParentId}
      activePageName={activePageName}
      openSidebarSection={openSidebarSection}
      setOpenSidebarSection={setOpenSidebarSection}
      isMobileSidebarOpen={isMobileSidebarOpen}
      setIsMobileSidebarOpen={setIsMobileSidebarOpen}
      isDark={isDark}
      setIsDark={setIsDark}
      isUserMenuOpen={isUserMenuOpen}
      setIsUserMenuOpen={setIsUserMenuOpen}
      isNotificationOpen={isNotificationOpen}
      setIsNotificationOpen={setIsNotificationOpen}
      notifications={notifications}
      unreadNotificationCount={unreadNotificationCount}
      setNotifications={setNotifications}
      toggleNotificationRead={toggleNotificationRead}
    >
          {/* Mobile check-in / timer */}
          <div className="sm:hidden px-3 pb-2 flex flex-col items-center gap-1">
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={handleCheckInOut}
                className={`px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2 border transition-colors ${
                  checkedInAt
                    ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                    : 'bg-green-600 text-white border-green-600 hover:bg-green-700'
                }`}
              >
                <span className="material-symbols-outlined text-base">
                  {checkedInAt ? 'logout' : 'login'}
                </span>
                {checkedInAt ? 'Check-out' : 'Check-in'}
              </button>

              {checkedInAt && (
                <div className="px-3 py-1.5 border border-green-200 dark:border-green-700 bg-green-50 dark:bg-green-900/50 rounded-lg text-green-700 dark:text-green-300 text-sm font-medium flex items-center min-w-[110px] justify-center">
                  <span className="material-symbols-outlined text-base mr-2">schedule</span>
                  {formatDuration(elapsed)}
                </div>
              )}
            </div>

            {lastSessionSeconds != null && (
              <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                Last check-in duration{' '}
                <span className="font-medium">{formatDuration(lastSessionSeconds)}</span>
              </p>
            )}
          </div>

          {/* Dashboard grid */}
          <main className="flex-1 p-8">
            {isLoading ? (
              <DashboardSkeleton />
            ) : activeParentId === 'dashboard' && activePageName === 'Dashboard' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* KPI cards */}
              <div className="bg-card-light dark:bg-card-dark p-5 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex items-center justify-between h-[140px]">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-text-secondary-light dark:text-text-secondary-dark">
                    New Joining Today
                  </p>
                  <p className="text-3xl md:text-4xl font-bold mt-2">0</p>
                  <p className="text-xs mt-1 text-text-secondary-light dark:text-text-secondary-dark">
                    Latest count for today
                  </p>
                </div>
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center bg-primary-50 dark:bg-primary-700/20 text-primary-600 dark:text-primary-100">
                  <span className="material-symbols-outlined text-2xl md:text-3xl">person_add</span>
                </div>
              </div>

              <div className="bg-card-light dark:bg-card-dark p-5 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex items-center justify-between h-[140px]">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-text-secondary-light dark:text-text-secondary-dark">
                    New Joining This Week
                  </p>
                  <p className="text-3xl md:text-4xl font-bold mt-2">0</p>
                  <p className="text-xs mt-1 text-text-secondary-light dark:text-text-secondary-dark">
                    Total new hires this week
                  </p>
                </div>
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center bg-purple-50 dark:bg-purple-700/20 text-purple-600 dark:text-purple-100">
                  <span className="material-symbols-outlined text-2xl md:text-3xl">calendar_today</span>
                </div>
              </div>

              <div className="bg-card-light dark:bg-card-dark p-5 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex items-center justify-between h-[140px]">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-text-secondary-light dark:text-text-secondary-dark">
                    Total Strength
                  </p>
                  <p className="text-3xl md:text-4xl font-bold mt-2">30</p>
                  <p className="text-xs mt-1 text-text-secondary-light dark:text-text-secondary-dark">
                    Active employees in the company
                  </p>
                </div>
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center bg-green-50 dark:bg-green-700/20 text-green-600 dark:text-green-100">
                  <span className="material-symbols-outlined text-2xl md:text-3xl">groups</span>
                </div>
              </div>

              {/* Offline employees */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h4 className="font-semibold mb-3">Offline employees</h4>
                <div className="space-y-3 overflow-y-auto">
                  {[
                    {
                      name: 'Abigail Roberts',
                      role: 'UI Designer',
                      status: 'Offline',
                      email: 'abigail.roberts@example.com',
                      lastSeen: 'Last seen 20 min ago',
                      avatarColor: 'bg-pink-500',
                    },
                    {
                      name: 'Adam Luis',
                      role: 'Frontend Engineer',
                      status: 'Offline',
                      email: 'adam.luis@example.com',
                      lastSeen: 'Last seen 45 min ago',
                      avatarColor: 'bg-indigo-500',
                    },
                  ].map((user) => (
                    <div
                      key={user.email}
                      className="flex items-center justify-between text-sm rounded-lg border border-border-light/70 dark:border-border-dark/70 px-3 py-2"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-full ${user.avatarColor} text-white flex items-center justify-center text-xs font-semibold`}
                        >
                          {user.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </div>
                        <div>
                          <p className="font-medium text-[13px] text-text-primary-light dark:text-text-primary-dark">
                            {user.name}
                          </p>
                          <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                            {user.role}
                          </p>
                          <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                            {user.lastSeen}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 px-2 py-0.5 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                          {user.status}
                        </span>
                        <button
                          type="button"
                          className="flex items-center gap-1 text-xs text-primary-700 dark:text-primary-100 hover:underline"
                          onClick={() => {
                            setEmailTo(user.email)
                            setEmailSubject('Follow up on your availability')
                            setEmailTemplate('')
                            setEmailBody('')
                            setIsEmailModalOpen(true)
                          }}
                        >
                          <span className="material-symbols-outlined text-sm">mail</span>
                          <span>Send email</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Work type requests */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h4 className="font-semibold mb-3">Work type Requests to approve</h4>
                <div className="flex-1 overflow-hidden rounded-lg border border-border-light/70 dark:border-border-dark/70">
                  <div className="grid grid-cols-[2fr,1.2fr] bg-gray-50 dark:bg-gray-800/70 text-[11px] font-medium text-text-secondary-light dark:text-text-secondary-dark px-3 py-2">
                    <span>Employee</span>
                    <span>Request Work Type</span>
                  </div>
                  <div className="max-h-[150px] overflow-y-auto divide-y divide-border-light/60 dark:divide-border-dark/60 bg-card-light dark:bg-card-dark text-[13px]">
                    {[
                      {
                        name: 'Alexander Smith',
                        empId: 'EMP-1023',
                        avatarColor: 'bg-sky-500',
                        typeLabel: 'Work from office',
                        typeCode: 'WFO',
                        typeColor: 'text-blue-600 dark:text-blue-400',
                      },
                      {
                        name: 'Adam Luis',
                        empId: 'EMP-1047',
                        avatarColor: 'bg-emerald-500',
                        typeLabel: 'Work from home',
                        typeCode: 'WFH',
                        typeColor: 'text-green-600 dark:text-green-400',
                      },
                    ].map((row) => (
                      <div
                        key={row.empId}
                        className="grid grid-cols-[2fr,1.2fr] items-center px-3 py-2 gap-2"
                      >
                        {/* Employee column */}
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-8 h-8 rounded-full ${row.avatarColor} text-white flex items-center justify-center text-[11px] font-semibold`}
                          >
                            {row.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                          <div>
                            <p className="text-[13px] font-medium text-text-primary-light dark:text-text-primary-dark">
                              {row.name}
                            </p>
                            <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                              {row.empId}
                            </p>
                          </div>
                        </div>

                        {/* Work type column */}
                        <div className="flex items-center justify-end flex-wrap gap-2">
                          <span
                            className={`text-xs font-semibold px-2 py-0.5 rounded-full border border-border-light/80 dark:border-border-dark/80 bg-gray-50 dark:bg-gray-800/70 ${row.typeColor}`}
                          >
                            {row.typeCode}
                          </span>
                          <span className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                            {row.typeLabel}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Attendance to validate */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h4 className="font-semibold mb-3">Attendance to validate</h4>
                <div className="flex-1 overflow-hidden rounded-lg border border-border-light/70 dark:border-border-dark/70">
                  <div className="grid grid-cols-[2fr,1fr] bg-gray-50 dark:bg-gray-800/70 text-[11px] font-medium text-text-secondary-light dark:text-text-secondary-dark px-3 py-2">
                    <span>Employee</span>
                    <span className="text-right">Action</span>
                  </div>
                  <div className="max-h-[150px] overflow-y-auto divide-y divide-border-light/60 dark:divide-border-dark/60 bg-card-light dark:bg-card-dark text-[13px]">
                    {[
                      {
                        name: 'Adam Luis',
                        empId: 'EMP-1047',
                      },
                      {
                        name: 'Michael Brown',
                        empId: 'EMP-1062',
                      },
                    ].map((row) => (
                      <div
                        key={row.empId}
                        className="grid grid-cols-[2fr,1fr] items-center px-3 py-2 gap-2"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-[11px] font-semibold">
                            {row.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                          <div>
                            <p className="text-[13px] font-medium text-text-primary-light dark:text-text-primary-dark">
                              {row.name}
                            </p>
                            <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                              {row.empId}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-end">
                          <button
                            type="button"
                            className="px-3 py-1 rounded-full text-xs font-medium bg-green-600 text-white hover:bg-green-700"
                            onClick={() => {
                              setToastMessage('Attendance validated successfully')
                              setShowToast(true)
                              setTimeout(() => setShowToast(false), 2000)
                            }}
                          >
                            Validate
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Overtime */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h4 className="font-semibold mb-3">Overtime to approve</h4>
                <div className="flex-1 overflow-hidden rounded-lg border border-border-light/70 dark:border-border-dark/70">
                  <div className="grid grid-cols-[2fr,1fr,0.8fr] bg-gray-50 dark:bg-gray-800/70 text-[11px] font-medium text-text-secondary-light dark:text-text-secondary-dark px-3 py-2">
                    <span>Employee</span>
                    <span>Overtime</span>
                    <span className="text-right">Action</span>
                  </div>
                  <div className="max-h-[150px] overflow-y-auto divide-y divide-border-light/60 dark:divide-border-dark/60 bg-card-light dark:bg-card-dark text-[13px]">
                    {[
                      { name: 'Adam Luis', empId: 'EMP-1047', overtime: '04:00' },
                      { name: 'Emma Lee', empId: 'EMP-1091', overtime: '02:30' },
                    ].map((row) => (
                      <div
                        key={row.empId}
                        className="grid grid-cols-[2fr,1fr,0.8fr] items-center px-3 py-2 gap-2"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center text-[11px] font-semibold">
                            {row.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                          <div>
                            <p className="text-[13px] font-medium text-text-primary-light dark:text-text-primary-dark">
                              {row.name}
                            </p>
                            <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                              {row.empId}
                            </p>
                          </div>
                        </div>
                        <div className="text-[13px] font-semibold text-text-primary-light dark:text-text-primary-dark">
                          {row.overtime}
                        </div>
                        <div className="flex items-center justify-end">
                          <button
                            type="button"
                            className="w-8 h-8 flex items-center justify-center rounded-full bg-green-600 text-white hover:bg-green-700"
                            onClick={() => {
                              setToastMessage('Overtime approved')
                              setShowToast(true)
                              setTimeout(() => setShowToast(false), 2000)
                            }}
                          >
                            <span className="material-symbols-outlined text-base">check</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Leave allocation */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h4 className="font-semibold mb-3">Leave Allocation Request</h4>
                <div className="flex-1 overflow-hidden rounded-lg border border-border-light/70 dark:border-border-dark/70">
                  <div className="grid grid-cols-[2fr,1.2fr] bg-gray-50 dark:bg-gray-800/70 text-[11px] font-medium text-text-secondary-light dark:text-text-secondary-dark px-3 py-2">
                    <span>Employee</span>
                    <span>Leave Type</span>
                  </div>
                  <div className="max-h-[150px] overflow-y-auto divide-y divide-border-light/60 dark:divide-border-dark/60 bg-card-light dark:bg-card-dark text-[13px]">
                    {[
                      {
                        name: 'Emma Lee',
                        empId: 'EMP-1080',
                        leaveType: 'Maternity',
                      },
                      {
                        name: 'Michael Brown',
                        empId: 'EMP-1062',
                        leaveType: 'Annual Leave',
                      },
                    ].map((row) => (
                      <div
                        key={row.empId}
                        className="grid grid-cols-[2fr,1.2fr] items-center px-3 py-2 gap-2"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center text-[11px] font-semibold">
                            {row.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                          <div>
                            <p className="text-[13px] font-medium text-text-primary-light dark:text-text-primary-dark">
                              {row.name}
                            </p>
                            <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                              {row.empId}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
                            {row.leaveType}
                          </span>
                          <button
                            type="button"
                            className="text-[11px] text-primary-700 dark:text-primary-100 hover:underline"
                            onClick={() => setIsLeaveModalOpen(true)}
                          >
                            View details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Feedback */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h4 className="font-semibold mb-3">Feedback To Answers</h4>
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center gap-2 text-text-secondary-light dark:text-text-secondary-dark">
                    <span className="material-symbols-outlined text-base">search</span>
                    <span className="text-xs">Search feedback</span>
                  </div>
                  <span className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                    0 results
                  </span>
                </div>
                <div className="flex-1 flex items-center justify-center flex-col text-center text-text-secondary-light dark:text-text-secondary-dark border border-dashed border-border-light dark:border-border-dark rounded-lg overflow-y-auto">
                  <span className="material-symbols-outlined text-4xl mb-1">chat_bubble_outline</span>
                  <p className="text-sm font-medium">No records found.</p>
                </div>
              </div>

              {/* Asset requests */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h4 className="font-semibold mb-3">Asset Requests to approve</h4>
                <div className="flex-1 overflow-hidden rounded-lg border border-border-light/70 dark:border-border-dark/70">
                  <div className="grid grid-cols-[2fr,1.3fr,1.2fr,1fr,0.9fr] bg-gray-50 dark:bg-gray-800/70 text-[11px] font-medium text-text-secondary-light dark:text-text-secondary-dark px-3 py-2 gap-2">
                    <span>Request User</span>
                    <span>Asset</span>
                    <span>Category</span>
                    <span>Request Date</span>
                    <span className="text-right">Status</span>
                  </div>
                  <div className="h-[180px] overflow-y-auto pr-1 divide-y divide-border-light/60 dark:divide-border-dark/60 bg-card-light dark:bg-card-dark text-[13px]">
                    {[
                      {
                        name: 'Jacob Wilson',
                        empId: 'EMP-1105',
                        asset: 'Apple iPhone 15',
                        category: 'Phone',
                        date: '2025-11-10',
                        status: 'Pending',
                        statusColor: 'bg-amber-100 text-amber-700',
                      },
                      {
                        name: 'Sophia Miller',
                        empId: 'EMP-1112',
                        asset: 'Dell XPS 13',
                        category: 'Laptop',
                        date: '2025-11-12',
                        status: 'Pending',
                        statusColor: 'bg-amber-100 text-amber-700',
                      },
                      {
                        name: 'Liam Parker',
                        empId: 'EMP-1120',
                        asset: 'Logitech MX Master 3',
                        category: 'Accessory',
                        date: '2025-11-13',
                        status: 'Pending',
                        statusColor: 'bg-amber-100 text-amber-700',
                      },
                      {
                        name: 'Emma Davis',
                        empId: 'EMP-1125',
                        asset: 'HP 27" Monitor',
                        category: 'Monitor',
                        date: '2025-11-14',
                        status: 'Pending',
                        statusColor: 'bg-amber-100 text-amber-700',
                      },
                    ].map((row) => (
                      <div
                        key={row.empId}
                        className="grid grid-cols-[2fr,1.3fr,1.2fr,1fr,0.9fr] items-center px-3 py-2 gap-2"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-slate-500 text-white flex items-center justify-center text-[11px] font-semibold">
                            {row.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                          <div>
                            <p className="text-[13px] font-medium text-text-primary-light dark:text-text-primary-dark">
                              {row.name}
                            </p>
                            <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                              {row.empId}
                            </p>
                          </div>
                        </div>
                        <div className="text-[13px] text-text-primary-light dark:text-text-primary-dark">
                          {row.asset}
                        </div>
                        <div className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                          {row.category}
                        </div>
                        <div className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                          {row.date}
                        </div>
                        <div className="flex items-center justify-end gap-2">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${row.statusColor}`}
                          >
                            {row.status}
                          </span>
                          <button
                            type="button"
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-green-600 text-white hover:bg-green-700"
                            onClick={() => {
                              setToastMessage('Asset request approved')
                              setShowToast(true)
                              setTimeout(() => setShowToast(false), 2000)
                            }}
                          >
                            <span className="material-symbols-outlined text-base">check</span>
                          </button>
                          <button
                            type="button"
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
                            onClick={() => {
                              setToastMessage('Asset request rejected')
                              setShowToast(true)
                              setTimeout(() => setShowToast(false), 2000)
                            }}
                          >
                            <span className="material-symbols-outlined text-base">close</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recruitment analytics */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h3 className="font-semibold mb-4">Recruitment Analytics</h3>
                <div className="flex-1 flex flex-col justify-between">
                  {/* Legend */}
                  <div className="flex items-center gap-4 text-xs text-text-secondary-light dark:text-text-secondary-dark mb-2 flex-wrap">
                    <div className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-sm bg-blue-500" />
                      <span>Initial</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-sm bg-indigo-500" />
                      <span>Applied</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-sm bg-amber-500" />
                      <span>Test</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-sm bg-red-500" />
                      <span>Interview Canceled</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-sm bg-green-500" />
                      <span>Hired</span>
                    </div>
                  </div>

                  {/* Vertical bar chart (type: "bar", horizontal: false) */}
                  <div className="flex-1 flex items-end gap-3">
                    {[
                      { label: 'Initial', value: 40, color: 'bg-blue-500' },
                      { label: 'Applied', value: 65, color: 'bg-indigo-500' },
                      { label: 'Test', value: 30, color: 'bg-amber-500' },
                      { label: 'Canceled', value: 15, color: 'bg-red-500' },
                      { label: 'Hired', value: 20, color: 'bg-green-500' },
                    ].map((stage) => (
                      <div key={stage.label} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full h-24 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-end justify-center overflow-hidden">
                          <div
                            className={`${stage.color} w-3 rounded-t-full`}
                            style={{ height: `${stage.value}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-center text-text-secondary-light dark:text-text-secondary-dark">
                          {stage.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Online employees */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h4 className="font-semibold mb-3">Online Employees</h4>
                <div className="flex-1 flex items-center justify-center flex-col text-center text-text-secondary-light dark:text-text-secondary-dark overflow-y-auto">
                  <span className="material-symbols-outlined text-4xl">wifi_off</span>
                  <p className="text-sm mt-2">No records found.</p>
                </div>
              </div>

              {/* Hired candidates */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h4 className="font-semibold mb-3">Hired Candidates</h4>
                <div className="flex-1 flex items-center justify-between gap-4">
                  {/* Donut chart */}
                  <div className="flex-1 flex items-center justify-center">
                    <div className="relative w-28 h-28 md:w-32 md:h-32">
                      {/* Outer donut */}
                      <div
                        className="w-full h-full rounded-full"
                        style={{
                          backgroundImage:
                            'conic-gradient(#22c55e 0 60%, #3b82f6 60% 100%)',
                        }}
                      />
                      {/* Inner hole */}
                      <div className="absolute inset-3 md:inset-4 bg-card-light dark:bg-card-dark rounded-full flex flex-col items-center justify-center text-center">
                        <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                          Total
                        </p>
                        <p className="text-lg font-semibold">42</p>
                      </div>
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="flex-1 space-y-2 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-sm bg-green-500" />
                        <span>Recruitment Drive</span>
                      </div>
                      <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
                        25
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-sm bg-blue-500" />
                        <span>FutureForce Recruitment</span>
                      </div>
                      <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
                        17
                      </span>
                    </div>
                    <p className="text-[11px] mt-3">
                      Distribution of hired candidates across different recruitment
                      programs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Candidates started onboarding */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h4 className="font-semibold mb-3">Candidates Started Onboarding</h4>
                <div className="flex-1 flex flex-col justify-between">
                  {/* Horizontal bar chart for programs */}
                  <div className="space-y-3 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                    {[{ label: 'Recruitment Drive', value: 68 }, { label: 'FutureForce Recruitment', value: 45 }].map(
                      (row) => (
                        <div key={row.label}>
                          <div className="flex justify-between mb-1">
                            <span className="flex items-center gap-2">
                              <span
                                className={`w-3 h-3 rounded-sm ${
                                  row.label === 'Recruitment Drive' ? 'bg-green-500' : 'bg-blue-500'
                                }`}
                              />
                              <span>{row.label}</span>
                            </span>
                            <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
                              {row.value}%
                            </span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                            <div
                              className={`h-2.5 rounded-full ${
                                row.label === 'Recruitment Drive' ? 'bg-green-500' : 'bg-blue-500'
                              }`}
                              style={{ width: `${row.value}%` }}
                            />
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                  <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark mt-2">
                    Onboarding started by recruitment program.
                  </p>
                </div>
              </div>

              {/* Announcements */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold">Announcements</h3>
                  <button className="w-8 h-8 flex items-center justify-center bg-primary-100 dark:bg-primary-700/30 text-primary-600 dark:text-primary-100 rounded-lg text-2xl font-light hover:bg-primary-200 dark:hover:bg-primary-700/50 transition-colors">
                    +
                  </button>
                </div>
                <div className="mt-4 flex-1 overflow-y-auto flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-white font-bold text-base shrink-0">
                    HT
                  </div>
                  <div>
                    <p className="text-sm font-medium">Horilla Tour</p>
                    <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                      New company-wide tour scheduled.
                    </p>
                  </div>
                </div>
              </div>

              {/* On Leave */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h3 className="font-semibold mb-4">On Leave</h3>
                <div className="flex-1 flex items-center justify-center flex-col text-center overflow-y-auto">
                  <span className="material-symbols-outlined text-6xl text-gray-300 dark:text-gray-600">
                    beach_access
                  </span>
                  <p className="mt-4 font-semibold">No Records Found</p>
                  <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                    No employees have taken leave today.
                  </p>
                </div>
              </div>

              {/* Employee Work Information */}
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col h-[250px]">
                <h4 className="font-semibold mb-3">Employee Work Information</h4>
                <div className="flex-1 overflow-hidden rounded-lg border border-border-light/70 dark:border-border-dark/70">
                  <div className="grid grid-cols-[2fr,1.5fr] bg-gray-50 dark:bg-gray-800/70 text-[11px] font-medium text-text-secondary-light dark:text-text-secondary-dark px-3 py-2">
                    <span>Employee</span>
                    <span>Progress</span>
                  </div>
                  <div className="max-h-[150px] overflow-y-auto divide-y divide-border-light/60 dark:divide-border-dark/60 bg-card-light dark:bg-card-dark text-[13px]">
                    {[
                      { name: 'Abigail Roberts', empId: 'EMP-1010', progress: 75 },
                      { name: 'Adam Luis', empId: 'EMP-1047', progress: 40 },
                    ].map((row) => (
                      <div
                        key={row.empId}
                        className="grid grid-cols-[2fr,1.5fr] items-center px-3 py-2 gap-2"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-[11px] font-semibold">
                            {row.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                          <div>
                            <p className="text-[13px] font-medium text-text-primary-light dark:text-text-primary-dark">
                              {row.name}
                            </p>
                            <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                              {row.empId}
                            </p>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[11px] mb-1 text-text-secondary-light dark:text-text-secondary-dark">
                            <span>Task completion</span>
                            <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
                              {row.progress}%
                            </span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                            <div
                              className="h-2.5 rounded-full bg-primary-600"
                              style={{ width: `${row.progress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            ) : activeParentId === 'recruitment' && activePageName === 'Recruitment Dashboard' ? (
              <RecruitmentDashboard />
            ) : activeParentId === 'recruitment' && activePageName === 'Recruitment Pipeline' ? (
              <RecruitmentPipelineDashboard />
            ) : activeParentId === null || activePageName === null ? (
              <div className="flex-1 flex items-center justify-center text-sm text-text-secondary-light dark:text-text-secondary-dark">
                <p>
                  Page not found or not yet configured. Please navigate using the sidebar.
                </p>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-sm text-text-secondary-light dark:text-text-secondary-dark">
                <p>
                  Page <span className="font-semibold">{activePageName}</span> under{' '}
                  <span className="font-semibold">
                    {sidebarSections.find((s) => s.id === activeParentId)?.label ?? ''}
                  </span>{' '}
                  is not yet configured. Full dashboard content is only shown for Dashboard &gt; Dashboard (home page).
                </p>
              </div>
            )}
          </main>

      {/* (Skeleton now handled only inside main content via <DashboardSkeleton />) */}

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-4 right-4 z-50 px-4 py-2 rounded-lg bg-gray-900 text-white text-sm shadow-subtle">
          {toastMessage}
        </div>
      )}

      {/* Email Modal */}
      {isEmailModalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-card-light dark:bg-card-dark w-full max-w-xl rounded-xl border border-border-light dark:border-border-dark shadow-subtle p-6">
            <h2 className="text-lg font-semibold mb-2">Send email</h2>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-4">
              Contact offline employee directly from the dashboard.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1">
                  Send to
                </label>
                <input
                  type="email"
                  className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-sm px-2 py-1.5 outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600"
                  value={emailTo}
                  onChange={(e) => setEmailTo(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1">
                  Template
                </label>
                <select
                  className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-sm px-2 py-1.5 outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600"
                  value={emailTemplate}
                  onChange={(e) => setEmailTemplate(e.target.value)}
                >
                  <option value="">Select template</option>
                  <option value="reminder">Offline reminder</option>
                  <option value="checkin">Check-in follow up</option>
                </select>
              </div>
            </div>

            <div className="mb-3">
              <label className="block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1">
                Subject
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-sm px-2 py-1.5 outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600"
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1">
                Message
              </label>
              {/* Simple rich-text-like area (toolbar + textarea) */}
              <div className="border border-border-light dark:border-border-dark rounded-lg overflow-hidden bg-background-light dark:bg-background-dark">
                <div className="flex items-center gap-1 px-2 py-1 border-b border-border-light dark:border-border-dark text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                  <button type="button" className="px-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700/60">
                    <span className="material-symbols-outlined text-sm">format_bold</span>
                  </button>
                  <button type="button" className="px-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700/60">
                    <span className="material-symbols-outlined text-sm">format_italic</span>
                  </button>
                  <button type="button" className="px-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700/60">
                    <span className="material-symbols-outlined text-sm">format_list_bulleted</span>
                  </button>
                </div>
                <textarea
                  rows={5}
                  className="w-full bg-transparent text-sm px-2 py-2 outline-none"
                  placeholder="Write your message here..."
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1">
                Attachments
              </label>
              <input
                type="file"
                multiple
                className="block w-full text-xs text-text-secondary-light dark:text-text-secondary-dark file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-medium file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
              />
            </div>

            <div className="mt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsEmailModalOpen(false)}
                className="px-3 py-1.5 rounded-lg text-sm border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700/60"
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700"
              >
                Send email
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Leave Allocation Details Modal */}
      {isLeaveModalOpen && (
        <div className="fixed inset-0 z-35 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-card-light dark:bg-card-dark w-full max-w-md rounded-xl border border-border-light dark:border-border-dark shadow-subtle p-6">
            <h2 className="text-lg font-semibold mb-2">Leave allocation details</h2>
            <div className="space-y-2 text-sm text-text-secondary-light dark:text-text-secondary-dark mb-4">
              <p>
                <span className="font-medium">Employee:</span> Emma Lee (EMP-1080)
              </p>
              <p>
                <span className="font-medium">Designation:</span> Senior Developer
              </p>
              <p>
                <span className="font-medium">Requested date:</span> 2025-11-14
              </p>
              <p>
                <span className="font-medium">Leave type:</span> Maternity
              </p>
              <p>
                <span className="font-medium">Created date:</span> 2025-11-10
              </p>
              <p>
                <span className="font-medium">Created by:</span> HR Manager
              </p>
              <p>
                <span className="font-medium">Description:</span> Maternity leave request for upcoming due date.
              </p>
            </div>
            <div className="mt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsLeaveModalOpen(false)}
                className="px-3 py-1.5 rounded-lg text-sm border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700/60"
              >
                Close
              </button>
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700"
                onClick={() => {
                  setIsLeaveModalOpen(false)
                  setToastMessage('Leave request approved')
                  setShowToast(true)
                  setTimeout(() => setShowToast(false), 2000)
                }}
              >
                Approve
              </button>
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700"
                onClick={() => {
                  setIsLeaveModalOpen(false)
                  setToastMessage('Leave request rejected')
                  setShowToast(true)
                  setTimeout(() => setShowToast(false), 2000)
                }}
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-card-light dark:bg-card-dark w-full max-w-md rounded-xl border border-border-light dark:border-border-dark shadow-subtle p-6">
            <h2 className="text-lg font-semibold mb-2">Check-out</h2>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-4">
              You have been checked in for{' '}
              <span className="font-medium">{formatDuration(elapsed)}</span>. Add a
              description for this session before checking out.
            </p>

            <label className="block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1">
              Description
            </label>
            <textarea
              rows={3}
              className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-sm p-2 outline-none focus:ring-2 focus:ring-primary-600 focus:border-primary-600"
              placeholder="What did you work on?"
              value={checkoutNote}
              onChange={(e) => setCheckoutNote(e.target.value)}
            />

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={handleCheckoutCancel}
                className="px-3 py-1.5 rounded-lg text-sm border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700/60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCheckoutConfirm}
                className="px-4 py-1.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700"
              >
                Confirm Check-out
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  )
}

export default App
