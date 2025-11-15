import React, { useState } from 'react'

function RecruitmentPipelineDashboard() {
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)
  const [isRecruitmentModalOpen, setIsRecruitmentModalOpen] = useState(false)
  const [openFilterSection, setOpenFilterSection] = useState('recruitment')
  const [viewMode, setViewMode] = useState('list') // 'list' | 'grid'
  const [activeTab, setActiveTab] = useState('drive') // 'drive' | 'futureforce'

  // Pipeline modals / actions
  const [isCreateStageModalOpen, setIsCreateStageModalOpen] = useState(false)
  const [isAddCandidateModalOpen, setIsAddCandidateModalOpen] = useState(false)
  const [isScheduleInterviewModalOpen, setIsScheduleInterviewModalOpen] = useState(false)
  const [isSendEmailModalOpen, setIsSendEmailModalOpen] = useState(false)
  const [isSkillZoneModalOpen, setIsSkillZoneModalOpen] = useState(false)
  const [isRejectCandidateModalOpen, setIsRejectCandidateModalOpen] =
    useState(false)
  const [selectedCandidate, setSelectedCandidate] = useState(null)
  const [selectedStageLabel, setSelectedStageLabel] = useState('')

  const toggleFilterSection = (section) => {
    setOpenFilterSection((prev) => (prev === section ? '' : section))
  }

  const driveAppliedRows = [
    {
      initials: 'EC',
      color: 'bg-blue-100 text-blue-800',
      name: 'Elijah Collins',
      email: 'isabella...',
      job: 'Odoo Dev - (S/W Dept)',
      contact: '9876540106',
      interviews: 0,
    },
    {
      initials: 'BF',
      color: 'bg-orange-100 text-orange-800',
      name: 'Benjamin Foster',
      email: 'benjamin...',
      job: 'Odoo Dev - (S/W Dept)',
      contact: '9876540113',
      interviews: 0,
    },
  ]

  // For now reuse the same data for FutureForce Recruitment applied/hired
  const futureForceAppliedRows = driveAppliedRows
  const futureForceHiredRows = driveAppliedRows

  return (
    <div className="space-y-6">
      {/* Header row: title + actions */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-2">
        <h2 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
          Recruitments
        </h2>
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <div className="relative flex-1 min-w-[180px] md:flex-none">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary-light dark:text-text-secondary-dark">
              search
            </span>
            <input
              type="text"
              placeholder="Search"
              className="w-full md:w-64 pl-10 pr-4 py-2 border border-border-light dark:border-border-dark rounded-lg bg-card-light dark:bg-card-dark focus:outline-none focus:ring-2 focus:ring-primary-600"
            />
          </div>

          {/* List / Grid toggle */}
          <div className="flex rounded-lg overflow-hidden border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`px-3 py-2 flex items-center justify-center text-sm ${
                viewMode === 'list'
                  ? 'bg-green-600 text-white'
                  : 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <span className="material-symbols-outlined text-lg">view_list</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-3 py-2 flex items-center justify-center text-sm border-l border-border-light dark:border-border-dark ${
                viewMode === 'grid'
                  ? 'bg-green-600 text-white'
                  : 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <span className="material-symbols-outlined text-lg">grid_view</span>
            </button>
          </div>

          <button
            className="hidden lg:flex items-center space-x-2 px-4 py-2 border border-transparent rounded-lg text-sm text-text-secondary-light dark:text-text-secondary-dark cursor-default"
            type="button"
            disabled
          >
          </button>
          <button
            className="flex items-center space-x-2 px-4 py-2 border border-border-light dark:border-border-dark rounded-lg bg-card-light dark:bg-card-dark hover:bg-gray-50 dark:hover:bg-gray-700 w-full sm:w-auto justify-center sm:justify-start"
            type="button"
            onClick={() => setIsFilterModalOpen(true)}
          >
            <span className="material-symbols-outlined text-lg">filter_list</span>
            <span>Filter</span>
          </button>
          <button
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 w-full sm:w-auto justify-center sm:justify-start"
            type="button"
            onClick={() => setIsRecruitmentModalOpen(true)}
          >
            <span className="material-symbols-outlined text-lg">add</span>
            <span>Recruitment</span>
          </button>
        </div>
      </div>

      {/* Tabs + status legend */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-4">
        <div className="flex flex-wrap border-b border-border-light dark:border-border-dark">
          <button
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 ${
              activeTab === 'drive'
                ? 'text-green-600 border-green-600'
                : 'text-text-secondary-light dark:text-text-secondary-dark border-transparent hover:text-text-primary-light dark:hover:text-text-primary-dark'
            }`}
            type="button"
            onClick={() => setActiveTab('drive')}
          >
            Recruitment Drive
          </button>
          <button
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 ${
              activeTab === 'futureforce'
                ? 'text-green-600 border-green-600'
                : 'text-text-secondary-light dark:text-text-secondary-dark border-transparent hover:text-text-primary-light dark:hover:text-text-primary-dark'
            }`}
            type="button"
            onClick={() => setActiveTab('futureforce')}
          >
            FutureForce Recruitment
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-text-secondary-light dark:text-text-secondary-dark">Status:</span>
          <span className="flex items-center space-x-1">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span>Open</span>
          </span>
          <span className="flex items-center space-x-1">
            <span className="w-2 h-2 rounded-full bg-gray-400" />
            <span>Closed</span>
          </span>
        </div>
      </div>

      {/* Recruitment Drive content */}
      {activeTab === 'drive' && (
        <>
          {/* Stage button above Applied card */}
          <div className="flex justify-end mb-2">
            <button
              type="button"
              className="px-3 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 flex items-center gap-1 text-sm"
              onClick={() => {
                setSelectedStageLabel('Recruitment Drive')
                setIsCreateStageModalOpen(true)
              }}
            >
              <span className="material-symbols-outlined text-xl">add</span>
              <span className="hidden sm:inline">Stage</span>
            </button>
          </div>

          {/* Applied - Recruitment Drive */}
          <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-lg">
        <div className="flex items-center justify-between p-4 border-b border-border-light dark:border-border-dark">
          <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
            Applied - (Recruitment Drive)
          </h3>
          <div className="flex items-center space-x-2">
            {/* Add Candidate */}
            <button
              type="button"
              className="p-2 rounded-md text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700"
              onClick={() => {
                setSelectedStageLabel('Applied - Recruitment Drive')
                setIsAddCandidateModalOpen(true)
              }}
            >
              <span className="material-symbols-outlined text-xl">person_add</span>
            </button>
            <button
              type="button"
              className="p-2 rounded-md text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <span className="material-symbols-outlined text-xl">more_vert</span>
            </button>
          </div>
        </div>

        {viewMode === 'list' ? (
          <>
            {/* Mobile / tablet: stacked cards */}
            <div className="px-4 pb-4 space-y-3 md:hidden">
              {driveAppliedRows.map((row) => (
                <div
                  key={row.name}
                  className="border border-border-light dark:border-border-dark rounded-lg p-3 flex flex-col gap-2 bg-background-light dark:bg-background-dark"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${row.color}`}
                      >
                        {row.initials}
                      </span>
                      <div>
                        <p className="text-sm font-medium">{row.name}</p>
                        <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                          {row.job}
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[11px] bg-gray-100 dark:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark">
                      Applied - Recruitment Drive
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                    <div>
                      <span className="font-medium block mb-0.5">Email</span>
                      <span>{row.email}</span>
                    </div>
                    <div>
                      <span className="font-medium block mb-0.5">Contact</span>
                      <span>{row.contact}</span>
                    </div>
                    <div>
                      <span className="font-medium block mb-0.5">Interviews</span>
                      <span>Scheduled: {row.interviews}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="font-medium mr-1">Rating</span>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className="material-symbols-outlined text-[15px] text-gray-300"
                        >
                          star
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop: table view */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800/50">
                    <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark w-1/12">
                      <input type="checkbox" className="form-checkbox rounded" />
                    </th>
                    <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark w-3/12">
                      Candidate
                    </th>
                    <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      Email
                    </th>
                    <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      Job Position
                    </th>
                    <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      Contact
                    </th>
                    <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      Scheduled Interviews
                    </th>
                    <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      Rating
                    </th>
                    <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      Stage
                    </th>
                    <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {driveAppliedRows.map((row) => (
                    <tr
                      key={row.name}
                      className="border-b border-border-light dark:border-border-dark"
                    >
                      <td className="p-4">
                        <input type="checkbox" className="form-checkbox rounded" />
                      </td>
                      <td className="p-4 font-medium">
                        <div className="flex items-center space-x-3">
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${row.color}`}
                          >
                            {row.initials}
                          </span>
                          <div>
                            <span>{row.name}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">{row.email}</td>
                      <td className="p-4">{row.job}</td>
                      <td className="p-4">{row.contact}</td>
                      <td className="p-4">Interviews Scheduled: {row.interviews}</td>
                      <td className="p-4 flex text-gray-300">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span
                            key={i}
                            className="material-symbols-outlined text-base"
                          >
                            star
                          </span>
                        ))}
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-xs">
                          Applied - (Recruitment Drive)
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          {/* Schedule Interview */}
                          <button
                            type="button"
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-border-light dark:border-border-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                            title="Schedule Interview"
                            onClick={() => {
                              setSelectedCandidate(row)
                              setIsScheduleInterviewModalOpen(true)
                            }}
                          >
                            <span className="material-symbols-outlined text-base">event</span>
                          </button>
                          {/* Email */}
                          <button
                            type="button"
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-border-light dark:border-border-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                            title="Send Email"
                            onClick={() => {
                              setSelectedCandidate(row)
                              setIsSendEmailModalOpen(true)
                            }}
                          >
                            <span className="material-symbols-outlined text-base">mail</span>
                          </button>
                          {/* Skill Zone */}
                          <button
                            type="button"
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-border-light dark:border-border-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                            title="Add to Skill Zone"
                            onClick={() => {
                              setSelectedCandidate(row)
                              setIsSkillZoneModalOpen(true)
                            }}
                          >
                            <span className="material-symbols-outlined text-base">workspace_premium</span>
                          </button>
                          {/* Rejected Candidate */}
                          <button
                            type="button"
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-border-light dark:border-border-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                            title="Reject Candidate"
                            onClick={() => {
                              setSelectedCandidate(row)
                              setIsRejectCandidateModalOpen(true)
                            }}
                          >
                            <span className="material-symbols-outlined text-base">block</span>
                          </button>
                          {/* Resume (view/download placeholder) */}
                          <button
                            type="button"
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-border-light dark:border-border-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                            title="View Resume"
                          >
                            <span className="material-symbols-outlined text-base">picture_as_pdf</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-sm">
              <span>Page 1 of 1.</span>
              <div className="flex items-center space-x-2">
                <span>Page</span>
                <input
                  className="w-12 text-center border border-border-light dark:border-border-dark rounded-md py-1"
                  defaultValue="1"
                />
                <span>of 1</span>
                <div className="flex">
                  <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50" disabled>
                    <span className="material-symbols-outlined text-lg">
                      chevron_left
                    </span>
                  </button>
                  <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50" disabled>
                    <span className="material-symbols-outlined text-lg">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {driveAppliedRows.map((row) => (
              <div
                key={row.name}
                className="border border-border-light dark:border-border-dark rounded-lg p-4 flex flex-col gap-2 bg-background-light dark:bg-background-dark"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${row.color}`}
                    >
                      {row.initials}
                    </span>
                    <div>
                      <p className="font-medium">{row.name}</p>
                      <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                        {row.job}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[11px] bg-gray-100 dark:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark">
                    Applied - (Recruitment Drive)
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                  <div>
                    <span className="font-medium block mb-0.5">Email</span>
                    <span>{row.email}</span>
                  </div>
                  <div>
                    <span className="font-medium block mb-0.5">Contact</span>
                    <span>{row.contact}</span>
                  </div>
                  <div>
                    <span className="font-medium block mb-0.5">Interviews</span>
                    <span>Scheduled: {row.interviews}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-medium mr-1">Rating</span>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-[15px] text-gray-300"
                      >
                        star
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
          </div>

          {/* Initial, Interview, Hired, Cancelled cards (list/grid view) */}
          {['Initial', 'Interview', 'Hired', 'Cancelled'].map((stage) => (
            <div
              key={stage}
              className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-lg"
            >
          <div className="flex items-center justify-between p-4 border-b border-border-light dark:border-border-dark">
            <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
              {stage} - (Recruitment Drive)
            </h3>
            <div className="flex items-center space-x-2">
              {/* Add Candidate for this stage */}
              <button
                type="button"
                className="p-2 rounded-md text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={() => {
                  setSelectedStageLabel(`${stage} - Recruitment Drive`)
                  setIsAddCandidateModalOpen(true)
                }}
              >
                <span className="material-symbols-outlined text-xl">
                  person_add
                </span>
              </button>
              {/* Create Stage (reuse form) */}
              <button
                type="button"
                className="p-2 rounded-md text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={() => {
                  setSelectedStageLabel(`${stage} - Recruitment Drive`)
                  setIsCreateStageModalOpen(true)
                }}
              >
                <span className="material-symbols-outlined text-xl">add</span>
              </button>
            </div>
          </div>
          {viewMode === 'list' ? (
            <div className="p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-sm border-t border-border-light dark:border-border-dark">
              <span>Page 1 of 1.</span>
              <div className="flex items-center space-x-2">
                <span>Page</span>
                <input
                  className="w-12 text-center border border-border-light dark:border-border-dark rounded-md py-1"
                  defaultValue="1"
                />
                <span>of 1</span>
                <div className="flex">
                  <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50" disabled>
                    <span className="material-symbols-outlined text-lg">
                      chevron_left
                    </span>
                  </button>
                  <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50" disabled>
                    <span className="material-symbols-outlined text-lg">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 text-xs text-text-secondary-light dark:text-text-secondary-dark border-t border-border-light dark:border-border-dark">
              <span>Grid view - summary only (no pagination rows yet).</span>
            </div>
          )}
        </div>
      ))}
        </>
      )}

      {/* FutureForce Recruitment content */}
      {activeTab === 'futureforce' && (
        <>
          {/* Applied - (FutureForce Recruitment) */}
          <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-lg">
            <div className="flex items-center justify-between p-4 border-b border-border-light dark:border-border-dark">
              <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
                Applied - (FutureForce Recruitment)
              </h3>
            </div>

            {viewMode === 'list' ? (
              <>
                {/* Mobile / tablet: stacked cards */}
                <div className="px-4 pb-4 space-y-3 md:hidden">
                  {futureForceAppliedRows.map((row) => (
                    <div
                      key={row.name}
                      className="border border-border-light dark:border-border-dark rounded-lg p-3 flex flex-col gap-2 bg-background-light dark:bg-background-dark"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${row.color}`}
                          >
                            {row.initials}
                          </span>
                          <div>
                            <p className="text-sm font-medium">{row.name}</p>
                            <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                              {row.job}
                            </p>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[11px] bg-gray-100 dark:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark">
                          Applied - FutureForce
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                        <div>
                          <span className="font-medium block mb-0.5">Email</span>
                          <span>{row.email}</span>
                        </div>
                        <div>
                          <span className="font-medium block mb-0.5">Contact</span>
                          <span>{row.contact}</span>
                        </div>
                        <div>
                          <span className="font-medium block mb-0.5">Interviews</span>
                          <span>Scheduled: {row.interviews}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="font-medium mr-1">Rating</span>
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              key={i}
                              className="material-symbols-outlined text-[15px] text-gray-300"
                            >
                              star
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop: table view */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-800/50">
                        <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark w-1/12">
                          <input type="checkbox" className="form-checkbox rounded" />
                        </th>
                        <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark w-3/12">
                          Candidate
                        </th>
                        <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                          Email
                        </th>
                        <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                          Job Position
                        </th>
                        <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                          Contact
                        </th>
                        <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                          Scheduled Interviews
                        </th>
                        <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                          Rating
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {futureForceAppliedRows.map((row) => (
                        <tr
                          key={row.name}
                          className="border-b border-border-light dark:border-border-dark"
                        >
                          <td className="p-4">
                            <input type="checkbox" className="form-checkbox rounded" />
                          </td>
                          <td className="p-4 font-medium">
                            <div className="flex items-center space-x-3">
                              <span
                                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${row.color}`}
                              >
                                {row.initials}
                              </span>
                              <div>
                                <span>{row.name}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">{row.email}</td>
                          <td className="p-4">{row.job}</td>
                          <td className="p-4">{row.contact}</td>
                          <td className="p-4">Interviews Scheduled: {row.interviews}</td>
                          <td className="p-4 flex text-gray-300">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <span
                                key={i}
                                className="material-symbols-outlined text-base"
                              >
                                star
                              </span>
                            ))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-sm">
                  <span>Page 1 of 1.</span>
                  <div className="flex items-center space-x-2">
                    <span>Page</span>
                    <input
                      className="w-12 text-center border border-border-light dark:border-border-dark rounded-md py-1"
                      defaultValue="1"
                    />
                    <span>of 1</span>
                    <div className="flex">
                      <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50" disabled>
                        <span className="material-symbols-outlined text-lg">
                          chevron_left
                        </span>
                      </button>
                      <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50" disabled>
                        <span className="material-symbols-outlined text-lg">
                          chevron_right
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                {futureForceAppliedRows.map((row) => (
                  <div
                    key={row.name}
                    className="border border-border-light dark:border-border-dark rounded-lg p-4 flex flex-col gap-2 bg-background-light dark:bg-background-dark"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${row.color}`}
                        >
                          {row.initials}
                        </span>
                        <div>
                          <p className="font-medium">{row.name}</p>
                          <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                            {row.job}
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[11px] bg-gray-100 dark:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark">
                        Applied - (FutureForce)
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                      <div>
                        <span className="font-medium block mb-0.5">Email</span>
                        <span>{row.email}</span>
                      </div>
                      <div>
                        <span className="font-medium block mb-0.5">Contact</span>
                        <span>{row.contact}</span>
                      </div>
                      <div>
                        <span className="font-medium block mb-0.5">Interviews</span>
                        <span>Scheduled: {row.interviews}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="font-medium mr-1">Rating</span>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span
                            key={i}
                            className="material-symbols-outlined text-[15px] text-gray-300"
                          >
                            star
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Hired - (FutureForce Recruitment) */}
          <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-lg">
            <div className="flex items-center justify-between p-4 border-b border-border-light dark:border-border-dark">
              <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">
                Hired - (FutureForce Recruitment)
              </h3>
            </div>

            {viewMode === 'list' ? (
              <>
                {/* Mobile / tablet: stacked cards */}
                <div className="px-4 pb-4 space-y-3 md:hidden">
                  {futureForceHiredRows.map((row) => (
                    <div
                      key={row.name}
                      className="border border-border-light dark:border-border-dark rounded-lg p-3 flex flex-col gap-2 bg-background-light dark:bg-background-dark"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${row.color}`}
                          >
                            {row.initials}
                          </span>
                          <div>
                            <p className="text-sm font-medium">{row.name}</p>
                            <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                              {row.job}
                            </p>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[11px] bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
                          Hired - FutureForce
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                        <div>
                          <span className="font-medium block mb-0.5">Email</span>
                          <span>{row.email}</span>
                        </div>
                        <div>
                          <span className="font-medium block mb-0.5">Contact</span>
                          <span>{row.contact}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop: table view */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-800/50">
                        <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark w-1/12">
                          <input type="checkbox" className="form-checkbox rounded" />
                        </th>
                        <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark w-3/12">
                          Candidate
                        </th>
                        <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                          Email
                        </th>
                        <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                          Job Position
                        </th>
                        <th className="p-4 font-medium text-text-secondary-light dark:text-text-secondary-dark">
                          Contact
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {futureForceHiredRows.map((row) => (
                        <tr
                          key={row.name}
                          className="border-b border-border-light dark:border-border-dark"
                        >
                          <td className="p-4">
                            <input type="checkbox" className="form-checkbox rounded" />
                          </td>
                          <td className="p-4 font-medium">
                            <div className="flex items-center space-x-3">
                              <span
                                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${row.color}`}
                              >
                                {row.initials}
                              </span>
                              <div>
                                <span>{row.name}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">{row.email}</td>
                          <td className="p-4">{row.job}</td>
                          <td className="p-4">{row.contact}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-sm">
                  <span>Page 1 of 1.</span>
                  <div className="flex items-center space-x-2">
                    <span>Page</span>
                    <input
                      className="w-12 text-center border border-border-light dark:border-border-dark rounded-md py-1"
                      defaultValue="1"
                    />
                    <span>of 1</span>
                    <div className="flex">
                      <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50" disabled>
                        <span className="material-symbols-outlined text-lg">
                          chevron_left
                        </span>
                      </button>
                      <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50" disabled>
                        <span className="material-symbols-outlined text-lg">
                          chevron_right
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                {futureForceHiredRows.map((row) => (
                  <div
                    key={row.name}
                    className="border border-border-light dark:border-border-dark rounded-lg p-4 flex flex-col gap-2 bg-background-light dark:bg-background-dark"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${row.color}`}
                        >
                          {row.initials}
                        </span>
                        <div>
                          <p className="font-medium">{row.name}</p>
                          <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                            {row.job}
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[11px] bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
                        Hired - FutureForce
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                      <div>
                        <span className="font-medium block mb-0.5">Email</span>
                        <span>{row.email}</span>
                      </div>
                      <div>
                        <span className="font-medium block mb-0.5">Contact</span>
                        <span>{row.contact}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Create Stage Modal */}
      {isCreateStageModalOpen && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-card-light dark:bg-card-dark w-full max-w-md rounded-xl border border-border-light dark:border-border-dark shadow-subtle p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Create Stage</h2>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark"
                onClick={() => setIsCreateStageModalOpen(false)}
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-medium mb-1">Stage</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Recruitment</label>
                <input
                  className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark"
                  defaultValue={selectedStageLabel || 'Recruitment Drive'}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Stage Managers</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Stage Type</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={() => setIsCreateStageModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700"
                onClick={() => setIsCreateStageModalOpen(false)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Candidate Modal */}
      {isAddCandidateModalOpen && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-card-light dark:bg-card-dark w-full max-w-xl rounded-xl border border-border-light dark:border-border-dark shadow-subtle p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Add Candidate</h2>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark"
                onClick={() => setIsAddCandidateModalOpen(false)}
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div>
                <label className="block text-xs font-medium mb-1">Profile</label>
                <input type="file" className="w-full text-xs" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Resume</label>
                <input type="file" className="w-full text-xs" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Name</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Email</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Mobile</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Gender</label>
                <select className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                  <option value="">Select</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Stage</label>
                <input
                  className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark"
                  defaultValue={selectedStageLabel || 'Applied - Recruitment Drive'}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Job Position</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={() => setIsAddCandidateModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700"
                onClick={() => setIsAddCandidateModalOpen(false)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Interview Modal */}
      {isScheduleInterviewModalOpen && selectedCandidate && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-card-light dark:bg-card-dark w-full max-w-lg rounded-xl border border-border-light dark:border-border-dark shadow-subtle p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Schedule Interview</h2>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark"
                onClick={() => setIsScheduleInterviewModalOpen(false)}
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-medium mb-1">Candidate</label>
                <input
                  className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark"
                  readOnly
                  value={selectedCandidate.name}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Interviewer</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Interview Date</label>
                  <input type="date" className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Interview Time</label>
                  <input type="time" className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Description</label>
                <textarea rows={3} className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-medium">
                <input type="checkbox" className="rounded" />
                <span>Is Interview Completed</span>
              </label>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={() => setIsScheduleInterviewModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700"
                onClick={() => setIsScheduleInterviewModalOpen(false)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Send Email Modal */}
      {isSendEmailModalOpen && selectedCandidate && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-card-light dark:bg-card-dark w-full max-w-xl rounded-xl border border-border-light dark:border-border-dark shadow-subtle p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Send Mail to Candidate</h2>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark"
                onClick={() => setIsSendEmailModalOpen(false)}
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>
            <div className="flex items-center gap-3 mb-4 text-sm">
              <span className="w-9 h-9 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-semibold">
                {selectedCandidate.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </span>
              <div>
                <p className="text-sm font-medium">{selectedCandidate.name}</p>
                <p className="text-[11px] text-text-secondary-light dark:text-text-secondary-dark">
                  {selectedCandidate.job}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm mb-3">
              <div>
                <label className="block text-xs font-medium mb-1">To</label>
                <input
                  className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark"
                  defaultValue={selectedCandidate.email}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Send to</label>
                <select className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                  <option>Candidate</option>
                  <option>Interviewer</option>
                </select>
              </div>
            </div>
            <div className="mb-3 text-sm">
              <label className="block text-xs font-medium mb-1">Subject</label>
              <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
            </div>
            <div className="mb-3 text-sm">
              <label className="block text-xs font-medium mb-1">Template</label>
              <select className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                <option value="">Select template</option>
                <option value="invite">Interview invitation</option>
                <option value="followup">Follow-up</option>
              </select>
            </div>
            <div className="mb-3 text-sm">
              <label className="block text-xs font-medium mb-1">Description</label>
              <textarea rows={4} className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
            </div>
            <div className="mt-2 flex justify-end gap-2">
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={() => setIsSendEmailModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700"
                onClick={() => setIsSendEmailModalOpen(false)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Skill Zone Modal */}
      {isSkillZoneModalOpen && selectedCandidate && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-card-light dark:bg-card-dark w-full max-w-md rounded-xl border border-border-light dark:border-border-dark shadow-subtle p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Add To Skill Zone</h2>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark"
                onClick={() => setIsSkillZoneModalOpen(false)}
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-medium mb-1">Reason</label>
                <textarea rows={3} className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Skill Zones</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={() => setIsSkillZoneModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700"
                onClick={() => setIsSkillZoneModalOpen(false)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rejected Candidate Modal */}
      {isRejectCandidateModalOpen && selectedCandidate && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-card-light dark:bg-card-dark w-full max-w-md rounded-xl border border-border-light dark:border-border-dark shadow-subtle p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Rejected Candidate</h2>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark"
                onClick={() => setIsRejectCandidateModalOpen(false)}
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-medium mb-1">Reject reason</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Description</label>
                <textarea rows={3} className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={() => setIsRejectCandidateModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700"
                onClick={() => setIsRejectCandidateModalOpen(false)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filter Modal */}
      {isFilterModalOpen && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-card-light dark:bg-card-dark w-full max-w-3xl rounded-xl border border-border-light dark:border-border-dark shadow-subtle p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Filter</h2>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark"
                onClick={() => setIsFilterModalOpen(false)}
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>

            <div className="space-y-3">
              {/* Recruitment accordion */}
              <div className="border border-border-light dark:border-border-dark rounded-lg overflow-hidden">
                <button
                  type="button"
                  className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-semibold bg-gray-50 dark:bg-gray-800/70 text-text-primary-light dark:text-text-primary-dark"
                  onClick={() => toggleFilterSection('recruitment')}
                >
                  <span>Recruitment</span>
                  <span className="material-symbols-outlined text-sm">
                    {openFilterSection === 'recruitment' ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
                {openFilterSection === 'recruitment' && (
                  <div className="px-4 py-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div>
                      <label className="block text-xs font-medium mb-1">Managers</label>
                      <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Start Date</label>
                      <input type="date" className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Start Date From</label>
                      <input type="date" className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Is Closed</label>
                      <select className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                        <option value="">All</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Company (Horilla)</label>
                      <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">End Date</label>
                      <input type="date" className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Till End Date</label>
                      <input type="date" className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Is Published</label>
                      <select className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                        <option value="">All</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Stage accordion */}
              <div className="border border-border-light dark:border-border-dark rounded-lg overflow-hidden">
                <button
                  type="button"
                  className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-semibold bg-gray-50 dark:bg-gray-800/70 text-text-primary-light dark:text-text-primary-dark"
                  onClick={() => toggleFilterSection('stage')}
                >
                  <span>Stage</span>
                  <span className="material-symbols-outlined text-sm">
                    {openFilterSection === 'stage' ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
                {openFilterSection === 'stage' && (
                  <div className="px-4 py-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div>
                      <label className="block text-xs font-medium mb-1">Recruitment</label>
                      <select className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                        <option>Recruitment Drive</option>
                        <option>FutureForce Recruitment</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Stage Type</label>
                      <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                  </div>
                )}
              </div>

              {/* Candidates accordion */}
              <div className="border border-border-light dark:border-border-dark rounded-lg overflow-hidden">
                <button
                  type="button"
                  className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-semibold bg-gray-50 dark:bg-gray-800/70 text-text-primary-light dark:text-text-primary-dark"
                  onClick={() => toggleFilterSection('candidates')}
                >
                  <span>Candidates</span>
                  <span className="material-symbols-outlined text-sm">
                    {openFilterSection === 'candidates' ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
                {openFilterSection === 'candidates' && (
                  <div className="px-4 py-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div>
                      <label className="block text-xs font-medium mb-1">Country</label>
                      <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">State</label>
                      <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Reject Reason</label>
                      <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Is Hired</label>
                      <select className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                        <option value="">All</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Gender</label>
                      <select className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                        <option value="">All</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">State</label>
                      <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Offer Status</label>
                      <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Is Canceled</label>
                      <select className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark">
                        <option value="">All</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Rating</label>
                      <input type="number" min="1" max="5" className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Department</label>
                      <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Job Position</label>
                      <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700"
                onClick={() => setIsFilterModalOpen(false)}
              >
                Filter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Recruitment Create Modal */}
      {isRecruitmentModalOpen && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-card-light dark:bg-card-dark w-full max-w-2xl rounded-xl border border-border-light dark:border-border-dark shadow-subtle p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Create Recruitment Title</h2>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark"
                onClick={() => setIsRecruitmentModalOpen(false)}
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div>
                <label className="block text-xs font-medium mb-1">Title</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Job Position</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium mb-1">Description</label>
                <textarea rows={3} className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Start Date</label>
                <input type="date" className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">End Date</label>
                <input type="date" className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Vacancy</label>
                <input type="number" min="1" className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Company</label>
                <input defaultValue="Horilla" className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Survey Templates</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium mb-1">Skills</label>
                <input className="w-full px-2 py-1.5 rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark" />
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                className="px-4 py-1.5 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700"
                onClick={() => setIsRecruitmentModalOpen(false)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RecruitmentPipelineDashboard
