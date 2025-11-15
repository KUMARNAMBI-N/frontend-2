import React from 'react'

function Breadcrumb({ parentId, parentLabel, pageName }) {
  const isDashboardHome = parentId === 'dashboard' && pageName === 'Dashboard'

  const trail = isDashboardHome
    ? ['Horilla HR']
    : ['Horilla HR', parentLabel].filter(Boolean)

  return (
    <div>
      <nav className="text-[11px] uppercase tracking-wide text-text-secondary-light dark:text-text-secondary-dark flex flex-wrap items-center gap-1">
        {trail.map((part, index) => (
          <React.Fragment key={part + index}>
            {index > 0 && <span className="text-[10px] opacity-60">/</span>}
            <span>{part}</span>
          </React.Fragment>
        ))}
      </nav>
      <h1 className="text-lg font-semibold leading-tight mt-0.5">{pageName}</h1>
    </div>
  )
}

export default Breadcrumb
