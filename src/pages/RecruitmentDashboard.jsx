import React from 'react'

function RecruitmentDashboard() {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      {/* Top KPI cards: same size, icons, colored circles */}
      <div className="col-span-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
        {[
          {
            label: 'Total Vacancies',
            value: 25,
            icon: 'work',
            bg: 'bg-sky-50 dark:bg-sky-900/30',
            iconColor: 'text-sky-600 dark:text-sky-300',
          },
          {
            label: 'Ongoing Recruitments',
            value: 2,
            icon: 'sync_alt',
            bg: 'bg-amber-50 dark:bg-amber-900/30',
            iconColor: 'text-amber-600 dark:text-amber-300',
          },
          {
            label: 'Hired Candidates',
            value: 6,
            icon: 'how_to_reg',
            bg: 'bg-emerald-50 dark:bg-emerald-900/30',
            iconColor: 'text-emerald-600 dark:text-emerald-300',
          },
          {
            label: 'Conversion Rate',
            value: '35.3%',
            icon: 'trending_up',
            bg: 'bg-indigo-50 dark:bg-indigo-900/30',
            iconColor: 'text-indigo-600 dark:text-indigo-300',
          },
          {
            label: 'Offer Acceptance Rate',
            value: '0.0%',
            icon: 'task_alt',
            bg: 'bg-purple-50 dark:bg-purple-900/30',
            iconColor: 'text-purple-600 dark:text-purple-300',
          },
        ].map((card) => (
          <div
            key={card.label}
            className="bg-card-light dark:bg-card-dark p-4 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex items-center justify-between h-[140px]"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-text-secondary-light dark:text-text-secondary-dark">
                {card.label}
              </p>
              <p className="text-3xl md:text-4xl font-bold mt-2">{card.value}</p>
            </div>
            <div
              className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center ${card.bg} ${card.iconColor}`}
            >
              <span className="material-symbols-outlined text-2xl md:text-3xl">
                {card.icon}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Skill Zone Status: destination initial circle + name + count */}
      <div className="col-span-12 lg:col-span-4 bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle">
        <h3 className="font-semibold text-lg mb-4">Skill Zone Status</h3>
        <div className="space-y-4">
          {[
            { code: 'DE', role: 'Designer', count: 1, color: 'bg-purple-100 dark:bg-purple-900/50', txt: 'text-purple-600 dark:text-purple-300' },
            { code: 'SI', role: 'Social Media Influencer', count: 0, color: 'bg-emerald-100 dark:bg-emerald-900/50', txt: 'text-emerald-600 dark:text-emerald-300' },
          ].map((item) => (
            <div key={item.role} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${item.color} ${item.txt}`}
              >
                {item.code}
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium">{item.role}</p>
              </div>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                {item.count} Candidate{item.count === 1 ? '' : 's'}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Candidate Offer Letter Status: circle chart */}
      <div className="col-span-12 lg:col-span-4 bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col">
        <h3 className="font-semibold text-lg mb-4">Candidate Offer Letter Status</h3>
        <div className="flex-1 flex items-center justify-between gap-4">
          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-28 h-28 md:w-32 md:h-32">
              <div
                className="w-full h-full rounded-full"
                style={{
                  backgroundImage:
                    'conic-gradient(#9ca3af 0 30%, #38bdf8 30% 55%, #22c55e 55% 70%, #ef4444 70% 90%, #4f46e5 90% 100%)',
                }}
              />
              <div className="absolute inset-3 md:inset-4 bg-card-light dark:bg-card-dark rounded-full flex flex-col items-center justify-center text-center">
                <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                  Total
                </p>
                <p className="text-lg font-semibold">40</p>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-2 text-xs text-text-secondary-light dark:text-text-secondary-dark">
            {[
              { label: 'Not Sent', value: 10, color: 'bg-slate-400' },
              { label: 'Sent', value: 12, color: 'bg-sky-500' },
              { label: 'Accepted', value: 8, color: 'bg-emerald-500' },
              { label: 'Rejected', value: 6, color: 'bg-red-500' },
              { label: 'Joined', value: 4, color: 'bg-indigo-500' },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-sm ${row.color}`} />
                  <span>{row.label}</span>
                </div>
                <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Candidate on Onboard */}
      <div className="col-span-12 lg:col-span-4 bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col">
        <h3 className="font-semibold text-lg mb-4">Candidate on Onboard</h3>
        <div className="flex-grow flex flex-col items-center justify-center text-center text-text-secondary-light dark:text-text-secondary-dark">
          <span className="material-symbols-outlined text-4xl mb-2 text-gray-300 dark:text-gray-600">
            onboarding
          </span>
          <p className="font-medium text-sm mb-1">No candidates started onboarding.</p>
          <p className="text-xs max-w-xs">
            Once candidates accept their offers and receive joining dates, they will appear here.
          </p>
        </div>
      </div>

      {/* Joinings Per Month */}
      <div className="col-span-12 lg:col-span-8 bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-lg">Joinings Per Month</h3>
          <div className="relative">
            <select
              className="pl-3 pr-8 py-1 border border-border-light dark:border-border-dark rounded-md text-sm bg-card-light dark:bg-card-dark focus:outline-none focus:ring-2 focus:ring-primary-600 appearance-none"
              defaultValue="2025"
            >
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
            <span className="material-symbols-outlined text-base absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary-light dark:text-text-secondary-dark">
              expand_more
            </span>
          </div>
        </div>
        <div className="h-64 flex items-end gap-3 rounded-xl bg-gray-50 dark:bg-gray-800 px-4 py-4">
          {[
            { month: 'Jan', value: 4 },
            { month: 'Feb', value: 6 },
            { month: 'Mar', value: 3 },
            { month: 'Apr', value: 8 },
            { month: 'May', value: 5 },
            { month: 'Jun', value: 2 },
          ].map((m) => (
            <div key={m.month} className="flex-1 flex flex-col items-center justify-end gap-1">
              <div className="w-full h-full flex items-end justify-center">
                <div
                  className="w-6 rounded-t-lg bg-primary-600"
                  style={{ height: `${10 + m.value * 8}px` }}
                />
              </div>
              <span className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                {m.month}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Current Hiring Pipeline: Job Positions, Initial, Test, Interview, Hired, Cancelled */}
      <div className="col-span-12 lg:col-span-4 bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle">
        <h3 className="font-semibold text-lg mb-4">Current Hiring Pipeline</h3>
        <div className="space-y-2 text-sm overflow-auto max-h-64">
          <div className="grid grid-cols-6 gap-2 font-medium text-text-secondary-light dark:text-text-secondary-dark pb-2 border-b border-border-light dark:border-border-dark sticky top-0 bg-card-light dark:bg-card-dark">
            <span>Job Positions</span>
            <span className="text-right">Initial</span>
            <span className="text-right">Test</span>
            <span className="text-right">Interview</span>
            <span className="text-right">Hired</span>
            <span className="text-right">Cancelled</span>
          </div>
          {[
            {
              job: 'Business Development Manager',
              initial: 0,
              test: 0,
              interview: 0,
              hired: 0,
              cancelled: 0,
            },
            {
              job: 'AI ML',
              initial: 0,
              test: 0,
              interview: 0,
              hired: 0,
              cancelled: 0,
            },
            {
              job: 'Chief Financial Officer (CFO)',
              initial: 0,
              test: 0,
              interview: 0,
              hired: 0,
              cancelled: 0,
            },
            {
              job: 'Flutter Dev',
              initial: 0,
              test: 0,
              interview: 0,
              hired: 0,
              cancelled: 0,
            },
            {
              job: 'Financial Analyst',
              initial: 0,
              test: 0,
              interview: 0,
              hired: 0,
              cancelled: 0,
            },
          ].map((row) => (
            <div
              key={row.job}
              className="grid grid-cols-6 gap-2 py-1.5 items-center"
            >
              <span>{row.job}</span>
              <span className="text-right">{row.initial}</span>
              <span className="text-right">{row.test}</span>
              <span className="text-right">{row.interview}</span>
              <span className="text-right">{row.hired}</span>
              <span className="text-right">{row.cancelled}</span>
            </div>
          ))}
        </div>
      </div>

      {/* My Onboarding Tasks */}
      <div className="col-span-12 lg:col-span-4 bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle flex flex-col">
        <h3 className="font-semibold text-lg mb-4">My Onboarding Tasks</h3>
        <div className="flex-grow flex flex-col items-center justify-center text-center text-text-secondary-light dark:text-text-secondary-dark">
          <span className="material-symbols-outlined text-5xl mb-3 text-gray-300 dark:text-gray-600">
            checklist_rtl
          </span>
          <p className="font-medium text-sm mb-1">
            No onboarding tasks are currently available.
          </p>
          <p className="text-xs max-w-xs">
            When onboarding tasks are assigned, they will appear here for quick access.
          </p>
        </div>
      </div>

      {/* Candidates Per Stage */}
      <div className="col-span-12 lg:col-span-8 bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle">
        <h3 className="font-semibold text-lg mb-4">Candidates Per Stage</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-semibold mb-2">Recruitment Drive</h4>
            <ul className="space-y-1 text-text-secondary-light dark:text-text-secondary-dark">
              <li className="flex justify-between">
                <span>Initial / Applied</span>
                <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
                  0
                </span>
              </li>
              <li className="flex justify-between">
                <span>Test</span>
                <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
                  0
                </span>
              </li>
              <li className="flex justify-between">
                <span>Interview</span>
                <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
                  0
                </span>
              </li>
              <li className="flex justify-between">
                <span>Cancelled</span>
                <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
                  0
                </span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">FutureForce Recruitment</h4>
            <ul className="space-y-1 text-text-secondary-light dark:text-text-secondary-dark">
              <li className="flex justify-between">
                <span>Hired</span>
                <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
                  0
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Ongoing Recruitments & Hiring Managers */}
      <div className="col-span-12 bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-subtle">
        <h3 className="font-semibold text-lg mb-4">Ongoing Recruitments &amp; Hiring Managers</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border-light dark:border-border-dark">
                <th className="py-2 font-medium text-text-secondary-light dark:text-text-secondary-dark w-1/2">
                  Recruitment
                </th>
                <th className="py-2 font-medium text-text-secondary-light dark:text-text-secondary-dark w-1/2">
                  Manager
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-3">Recruitment Drive</td>
                <td className="py-3">Adam Luis</td>
              </tr>
              <tr className="border-t border-border-light dark:border-border-dark">
                <td className="py-3">FutureForce Recruitment</td>
                <td className="py-3">Adam Luis</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default RecruitmentDashboard
