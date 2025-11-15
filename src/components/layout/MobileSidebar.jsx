import React from 'react'
import { useNavigate } from 'react-router-dom'

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

function MobileSidebar({
  sidebarSections,
  activeParentId,
  activePageName,
  openSidebarSection,
  setOpenSidebarSection,
  isMobileSidebarOpen,
  setIsMobileSidebarOpen,
}) {
  const navigate = useNavigate()

  if (!isMobileSidebarOpen) return null

  return (
    <div
      className="fixed inset-0 z-30 bg-black/40 lg:hidden"
      onClick={() => setIsMobileSidebarOpen(false)}
    >
      <div
        className="absolute left-0 top-0 h-full w-64 bg-card-light dark:bg-card-dark border-r border-border-light dark:border-border-dark shadow-subtle"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-border-light dark:border-border-dark">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-600 rounded-lg">
              <span className="material-symbols-outlined text-white">grid_view</span>
            </div>
            <span className="text-lg font-semibold">Horilla</span>
          </div>
          <button
            type="button"
            className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={() => setIsMobileSidebarOpen(false)}
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {sidebarSections.map((section) => {
            const isOpen = openSidebarSection === section.id

            if (section.id === 'dashboard') {
              const isActiveDashboard =
                activeParentId === 'dashboard' && activePageName === 'Dashboard'
              return (
                <div key={section.id} className="mb-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      navigate('/dashboard')
                      setIsMobileSidebarOpen(false)
                    }}
                    className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                      isActiveDashboard
                        ? 'bg-primary-50 dark:bg-primary-700/20 text-primary-700 dark:text-primary-100'
                        : 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700/50'
                    }`}
                  >
                    <span className="material-symbols-outlined mr-3">
                      {section.icon}
                    </span>
                    {section.label}
                  </button>
                </div>
              )
            }

            return (
              <div key={section.id} className="mb-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setOpenSidebarSection((prev) =>
                      prev === section.id ? '' : section.id,
                    )
                  }
                  className={`w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                    isOpen
                      ? 'bg-primary-50 dark:bg-primary-700/20 text-primary-700 dark:text-primary-100'
                      : 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <span className="flex items-center">
                    <span className="material-symbols-outlined mr-3">
                      {section.icon}
                    </span>
                    {section.label}
                  </span>
                  <span className="material-symbols-outlined text-sm">
                    {isOpen ? 'expand_less' : 'expand_more'}
                  </span>
                </button>

                <div
                  className={`mt-1 ml-11 overflow-hidden transition-[max-height] duration-200 ease-out ${
                    isOpen ? 'max-h-80' : 'max-h-0'
                  }`}
                >
                  <ul className="space-y-0.5">
                    {section.items.map((item) => (
                      <li key={item}>
                        <button
                          type="button"
                          className="w-full flex items-center gap-2 text-left text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark hover:text-primary-700 dark:hover:text-primary-100 py-1.5"
                          onClick={() => {
                            if (
                              section.id === 'recruitment' &&
                              item === 'Recruitment Pipeline'
                            ) {
                              navigate('/recruitment/pipeline/')
                            } else {
                              navigate(`/${section.id}/${slugify(item)}`)
                            }
                            setIsMobileSidebarOpen(false)
                          }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-border-light dark:bg-border-dark" />
                          <span className="truncate">{item}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

export default MobileSidebar
