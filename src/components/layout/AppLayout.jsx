import React from 'react'
import Sidebar from './Sidebar'
import MobileSidebar from './MobileSidebar'
import Header from './Header'

function AppLayout({
  sidebarSections,
  activeParentId,
  activePageName,
  openSidebarSection,
  setOpenSidebarSection,
  isMobileSidebarOpen,
  setIsMobileSidebarOpen,
  isDark,
  setIsDark,
  isUserMenuOpen,
  setIsUserMenuOpen,
  isNotificationOpen,
  setIsNotificationOpen,
  notifications,
  unreadNotificationCount,
  setNotifications,
  toggleNotificationRead,
  children,
}) {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen font-sans text-text-primary-light dark:text-text-primary-dark">
      <div className="flex min-h-screen">
        {/* Sidebar - desktop */}
        <Sidebar
          sidebarSections={sidebarSections}
          activeParentId={activeParentId}
          activePageName={activePageName}
          openSidebarSection={openSidebarSection}
          setOpenSidebarSection={setOpenSidebarSection}
        />

        {/* Mobile sidebar overlay */}
        <MobileSidebar
          sidebarSections={sidebarSections}
          activeParentId={activeParentId}
          activePageName={activePageName}
          openSidebarSection={openSidebarSection}
          setOpenSidebarSection={setOpenSidebarSection}
          isMobileSidebarOpen={isMobileSidebarOpen}
          setIsMobileSidebarOpen={setIsMobileSidebarOpen}
        />

        {/* Main content */}
        <div className="flex-1 flex flex-col lg:ml-64">
          <Header
            sidebarSections={sidebarSections}
            activeParentId={activeParentId}
            activePageName={activePageName}
            isDark={isDark}
            setIsDark={setIsDark}
            isUserMenuOpen={isUserMenuOpen}
            setIsUserMenuOpen={setIsUserMenuOpen}
            isNotificationOpen={isNotificationOpen}
            setIsNotificationOpen={setIsNotificationOpen}
            notifications={notifications}
            unreadNotificationCount={unreadNotificationCount}
            toggleNotificationRead={toggleNotificationRead}
            isMobileSidebarOpen={isMobileSidebarOpen}
            setIsMobileSidebarOpen={setIsMobileSidebarOpen}
          />

          {children}
        </div>
      </div>
    </div>
  )
}

export default AppLayout
