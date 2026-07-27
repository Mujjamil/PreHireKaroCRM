import { useState } from 'react'
import {
  Search,
  Bell,
  Plus,
  Command,
  UserPlus,
  ChevronDown,
} from 'lucide-react'
import type { ViewId } from './Sidebar'

const viewTitles: Record<ViewId, { title: string; subtitle: string }> = {
  workspace: { title: 'Recruiter Workspace', subtitle: 'Your daily command center' },
  clients: { title: 'Client CRM', subtitle: 'Manage enterprise relationships' },
  requirements: { title: 'Requirements', subtitle: 'Open job requisitions' },
  candidates: { title: 'Candidate Pipeline', subtitle: 'Track and manage candidates' },
  placements: { title: 'Placements', subtitle: 'Confirmed & pending placements' },
  revenue: { title: 'Revenue & Analytics', subtitle: 'Financial performance overview' },
  automation: { title: 'Automation & Workflows', subtitle: 'Smart triggers & sequences' },
}

interface HeaderProps {
  activeView: ViewId
}

export default function Header({ activeView }: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false)
  const { title, subtitle } = viewTitles[activeView]

  return (
    <header className="flex items-center justify-between h-14 px-6 bg-white border-b border-[#e6e8ea] flex-shrink-0 gap-4">
      {/* Page title */}
      <div className="flex-shrink-0">
        <h1 className="text-sm font-semibold text-[#191c1e] leading-tight">{title}</h1>
        <p className="text-[11px] text-[#737686]">{subtitle}</p>
      </div>

      {/* Search */}
      <div className={`
        flex items-center gap-2 flex-1 max-w-md px-3 py-1.5 rounded-lg border text-sm transition-all duration-150
        ${searchFocused
          ? 'border-[#2563eb] bg-white shadow-[0_0_0_3px_rgba(37,99,235,0.12)]'
          : 'border-[#e6e8ea] bg-[#f7f9fb] hover:border-[#c3c6d7]'
        }
      `}>
        <Search size={15} className="text-[#737686] flex-shrink-0" />
        <input
          type="text"
          placeholder="Search candidates, clients, jobs..."
          className="flex-1 bg-transparent outline-none text-[#191c1e] placeholder:text-[#737686] text-sm min-w-0"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
        <div className="flex items-center gap-0.5 flex-shrink-0 opacity-50">
          <Command size={11} className="text-[#737686]" />
          <span className="text-[10px] font-mono text-[#737686]">K</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Quick actions */}
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2563eb] text-white text-xs font-semibold rounded-lg hover:bg-[#004ac6] transition-colors"
        >
          <Plus size={13} />
          New Job
        </button>

        <button
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#434655] text-xs font-semibold rounded-lg border border-[#e6e8ea] hover:bg-[#f2f4f6] transition-colors"
        >
          <UserPlus size={13} />
          Add Candidate
        </button>

        {/* Notifications */}
        <button className="relative flex items-center justify-center w-8 h-8 rounded-lg border border-[#e6e8ea] bg-white hover:bg-[#f2f4f6] transition-colors">
          <Bell size={16} className="text-[#434655]" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#2563eb] border border-white pulse-dot" />
        </button>

        {/* Workspace selector */}
        <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#e6e8ea] bg-white hover:bg-[#f2f4f6] transition-colors text-xs text-[#434655]">
          <span className="font-semibold">Workspace A</span>
          <ChevronDown size={12} className="text-[#737686]" />
        </button>
      </div>
    </header>
  )
}
