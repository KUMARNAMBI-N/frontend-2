import React from 'react'

function DashboardSkeleton() {
  return (
    <div className="w-full h-full flex flex-col gap-4 animate-pulse">
      {/* Header skeleton */}
      <div className="h-16 rounded-2xl bg-gray-200/80 dark:bg-gray-700/60 flex items-center justify-between px-6">
        <div className="w-32 h-5 rounded-full bg-gray-300/80 dark:bg-gray-600" />
        <div className="flex items-center gap-3">
          <div className="w-24 h-6 rounded-full bg-gray-300/80 dark:bg-gray-600" />
          <div className="w-8 h-8 rounded-full bg-gray-300/80 dark:bg-gray-600" />
          <div className="w-8 h-8 rounded-full bg-gray-300/80 dark:bg-gray-600" />
          <div className="w-8 h-8 rounded-full bg-gray-300/80 dark:bg-gray-600" />
        </div>
      </div>

      {/* Cards grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">
        {Array.from({ length: 9 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-gray-200/80 dark:bg-gray-700/60 h-[250px]"
          />
        ))}
      </div>
    </div>
  )
}

export default DashboardSkeleton
