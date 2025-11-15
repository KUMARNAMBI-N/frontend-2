import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

function Sidebar({ sidebarSections, activeParentId, activePageName, openSidebarSection, setOpenSidebarSection }) {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <aside className="hidden lg:flex w-64 bg-card-light dark:bg-card-dark flex-col fixed h-full border-r border-border-light dark:border-border-dark">
      <div className="h-20 flex items-center justify-center border-b border-border-light dark:border-border-dark">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary-600 rounded-lg">
            <span className="material-symbols-outlined text-white">grid_view</span>
          </div>
          <h1 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
            Horilla
          </h1>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        {sidebarSections.map((section) => {
          const isOpen = openSidebarSection === section.id

          // Dashboard: top-level, no sub-menu
          if (section.id === 'dashboard') {
            const isActiveDashboard =
              activeParentId === 'dashboard' && activePageName === 'Dashboard'
            return (
              <div key={section.id} className="mb-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (location.pathname !== '/dashboard') {
                      navigate('/dashboard')
                    }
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

          // Other sections: collapsible with sub-pages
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
    </aside>
  )
}

export default Sidebar
