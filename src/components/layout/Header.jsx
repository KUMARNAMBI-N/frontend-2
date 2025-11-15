import React from 'react'
import Breadcrumb from '../Breadcrumb'

function Header({
  sidebarSections,
  activeParentId,
  activePageName,
  isDark,
  setIsDark,
  isUserMenuOpen,
  setIsUserMenuOpen,
  isNotificationOpen,
  setIsNotificationOpen,
  notifications,
  unreadNotificationCount,
  toggleNotificationRead,
  isMobileSidebarOpen,
  setIsMobileSidebarOpen,
}) {
  return (
    <header className="bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-border-light dark:border-border-dark sticky top-0 z-20 relative">
      {/* Row 1: logo + menu + compact actions (mobile) */}
      <div className="flex items-center justify-between px-3 py-2 sm:px-6 sm:py-3">
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark"
            onClick={() => setIsMobileSidebarOpen(true)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>

          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold text-sm sm:text-base lg:hidden">
            H
          </div>

          {/* Compact breadcrumb on very small screens */}
          <div className="hidden xs:block">
            <Breadcrumb
              parentId={activeParentId}
              parentLabel={
                sidebarSections.find((s) => s.id === activeParentId)?.label ?? ''
              }
              pageName={activePageName}
            />
          </div>
        </div>

        {/* Very compact right actions on mobile */}
        <div className="flex items-center space-x-1 sm:space-x-2 sm:hidden">
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark">
            <span className="material-symbols-outlined text-base">settings</span>
          </button>
          <button
            type="button"
            className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark"
            onClick={() => {
              setIsNotificationOpen((v) => !v)
              setIsUserMenuOpen(false)
            }}
          >
            <span className="material-symbols-outlined text-base sm:text-lg">notifications</span>
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1 right-1 h-1.5 w-1.5 bg-red-500 rounded-full" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setIsDark((v) => !v)}
            className="p-2 rounded-full border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700/60"
            aria-label="Toggle dark mode"
          >
            <span className="material-symbols-outlined text-base">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          {/* Avatar only on mobile; full profile block below */}
          <div className="relative lg:hidden">
            <button
              type="button"
              className="p-1 rounded-full border border-border-light dark:border-border-dark"
              onClick={() => {
                setIsUserMenuOpen((v) => !v)
                setIsNotificationOpen(false)
              }}
            >
              <img
                className="w-8 h-8 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYdHZndM2srTqRakctE0Yi4zNf_KHvg1lp5JSE_fw2mKWcP5iB13pGvoP867Rqgcp3oYS-ksVEOHlZNvxhtZW2calai75FFfS1RzIRuO3zvKnSvAuhxScbNy2H2xnGBlTdifaZLDZZHQgPBWjlscdK9F9V1XF77WwGrVQ90hv8v_nDYjP5B40KRHy1IMrSn715IwrJ-aS4hfAcSlUmSlovFooHYI0PgzhHgxV3vESTENJTjrCqYRXkyPoF7gMX80L6F6u7kFSrbHrJ"
                alt="Adam's avatar"
              />
            </button>
            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl shadow-subtle py-2 text-sm z-30">
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700/60">
                  My Profile
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700/60">
                  Change Username
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700/60">
                  Change Password
                </button>
                <div className="my-1 border-t border-border-light dark:border-border-dark" />
                <button className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/40">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Row 2: full breadcrumb + (check-in injected by children) + profile/actions (desktop/tablet) */}
      <div className="hidden sm:flex items-center justify-between px-6 pb-3">
        <div className="flex items-center space-x-4">
          <Breadcrumb
            parentId={activeParentId}
            parentLabel={
              sidebarSections.find((s) => s.id === activeParentId)?.label ?? ''
            }
            pageName={activePageName}
          />
        </div>

        {/* Right: actions, language, profile, theme toggle (desktop/tablet) */}
        <div className="hidden sm:flex items-center space-x-3 sm:space-x-4 sm:w-auto">
          <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark">
            <span className="material-symbols-outlined">settings</span>
          </button>

          <button
            type="button"
            className="relative p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark"
            onClick={() => {
              setIsNotificationOpen((v) => !v)
              setIsUserMenuOpen(false)
            }}
          >
            <span className="material-symbols-outlined">notifications</span>
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
            )}
          </button>

          {/* Desktop theme toggle */}
          <button
            type="button"
            onClick={() => setIsDark((v) => !v)}
            className="p-2 rounded-full border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700/60"
            aria-label="Toggle dark mode"
          >
            <span className="material-symbols-outlined text-base">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Language selector (desktop only) */}
          <button className="px-3 py-1.5 flex items-center gap-1 rounded-full border border-border-light dark:border-border-dark text-xs text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700/60">
            <span className="material-symbols-outlined text-base">language</span>
            <span>EN</span>
            <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>

          <div className="relative flex items-center space-x-3 pl-3 border-l border-border-light dark:border-border-dark">
            <img
              className="w-10 h-10 rounded-full object-cover cursor-pointer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYdHZndM2srTqRakctE0Yi4zNf_KHvg1lp5JSE_fw2mKWcP5iB13pGvoP867Rqgcp3oYS-ksVEOHlZNvxhtZW2calai75FFfS1RzIRuO3zvKnSvAuhxScbNy2H2xnGBlTdifaZLDZZHQgPBWjlscdK9F9V1XF77WwGrVQ90hv8v_nDYjP5B40KRHy1IMrSn715IwrJ-aS4hfAcSlUmSlovFooHYI0PgzhHgxV3vESTENJTjrCqYRXkyPoF7gMX80L6F6u7kFSrbHrJ"
              alt="Adam's avatar"
              onClick={() => {
                setIsUserMenuOpen((v) => !v)
                setIsNotificationOpen(false)
              }}
            />
            <div
              className="cursor-pointer"
              onClick={() => {
                setIsUserMenuOpen((v) => !v)
                setIsNotificationOpen(false)
              }}
            >
              <p className="text-sm font-semibold">Adam</p>
              <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">HR Manager</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsUserMenuOpen((v) => !v)
                setIsNotificationOpen(false)
              }}
              className="flex items-center justify-center rounded-full text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700/60 p-1"
            >
              <span className="material-symbols-outlined text-base">
                {isUserMenuOpen ? 'expand_less' : 'expand_more'}
              </span>
            </button>

            {/* User dropdown menu */}
            {isUserMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl shadow-subtle py-2 text-sm z-20">
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700/60">
                  My Profile
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700/60">
                  Change Username
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700/60">
                  Change Password
                </button>
                <div className="my-1 border-t border-border-light dark:border-border-dark" />
                <button className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/40">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Notification dropdown */}
      {isNotificationOpen && (
        <div className="absolute right-3 top-full mt-2 w-80 max-w-[calc(100%-1.5rem)] bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl shadow-subtle z-30">
          <div className="px-4 py-2 border-b border-border-light dark:border-border-dark flex items-center justify-between">
            <p className="text-sm font-semibold">Notifications</p>
            {unreadNotificationCount > 0 && (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary-50 dark:bg-primary-700/30 text-primary-700 dark:text-primary-100">
                {unreadNotificationCount} unread
              </span>
            )}
          </div>
          <div className="max-h-64 overflow-y-auto px-2 py-2 text-sm">
            {notifications.length === 0 ? (
              <p className="px-2 py-4 text-xs text-text-secondary-light dark:text-text-secondary-dark text-center">
                No notifications
              </p>
            ) : (
              notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => toggleNotificationRead && toggleNotificationRead(n.id)}
                  className={`w-full text-left px-2 py-2 rounded-lg flex items-start gap-2 hover:bg-gray-100 dark:hover:bg-gray-700/60 ${
                    n.read ? 'opacity-75' : ''
                  }`}
                >
                  <span
                    className={`mt-1 w-2 h-2 rounded-full ${
                      n.read ? 'bg-gray-400' : 'bg-primary-500'
                    }`}
                  />
                  <div className="flex-1">
                    <p className="text-[13px] font-medium">{n.title}</p>
                    <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                      {n.description}
                    </p>
                    <p className="mt-0.5 text-[10px] text-text-secondary-light dark:text-text-secondary-dark">
                      {n.time}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
          <button
            type="button"
            className="w-full text-center text-xs font-medium px-4 py-2 border-t border-border-light dark:border-border-dark text-primary-700 dark:text-primary-100 hover:bg-gray-100 dark:hover:bg-gray-700/60 rounded-b-xl"
          >
            View more
          </button>
        </div>
      )}
    </header>
  )
}

export default Header
