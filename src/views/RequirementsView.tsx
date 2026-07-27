import { useState } from 'react'
import {
  Search,
  Filter,
  AlertTriangle,
  Flame,
  Minus,
  ChevronUp,
  ClipboardList,
  Users,
  Clock,
  CheckCircle2,
} from 'lucide-react'
import { cn, formatDate } from '@/lib/utils'
import { requirements, type Requirement, type Priority } from '@/data/mockData'

const priorityConfig: Record<Priority, { label: string; icon: React.ElementType; cls: string; rowCls: string }> = {
  critical: { label: 'Critical', icon: Flame, cls: 'text-red-600 bg-red-50', rowCls: 'border-l-4 border-l-red-400' },
  high: { label: 'High', icon: AlertTriangle, cls: 'text-orange-600 bg-orange-50', rowCls: 'border-l-4 border-l-orange-400' },
  medium: { label: 'Medium', icon: ChevronUp, cls: 'text-amber-600 bg-amber-50', rowCls: 'border-l-4 border-l-amber-400' },
  low: { label: 'Low', icon: Minus, cls: 'text-slate-500 bg-slate-100', rowCls: 'border-l-4 border-l-slate-300' },
}

const statusConfig: Record<Requirement['status'], { label: string; cls: string }> = {
  open: { label: 'Open', cls: 'badge-info' },
  sourcing: { label: 'Sourcing', cls: 'badge-new' },
  interviewing: { label: 'Interviewing', cls: 'badge-warning' },
  closed: { label: 'Closed', cls: 'badge-active' },
}

function FillProgress({ open, filled }: { open: number; filled: number }) {
  const pct = open === 0 ? 0 : Math.round((filled / open) * 100)
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-[#f2f4f6] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#2563eb] rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-[10px] font-mono text-[#737686] w-12 text-right">
        {filled}/{open} seats
      </span>
    </div>
  )
}

function DeadlineCell({ deadline }: { deadline: string }) {
  const days = Math.ceil((new Date(deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  const cls = days < 0 ? 'text-red-600 bg-red-50' : days <= 7 ? 'text-orange-600 bg-orange-50' : 'text-[#737686] bg-[#f2f4f6]'
  return (
    <span className={cn('text-[10px] font-mono px-2 py-0.5 rounded-full', cls)}>
      {days < 0 ? 'Overdue' : days === 0 ? 'Today' : `${days}d left`}
    </span>
  )
}

export default function RequirementsView() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | Requirement['status']>('all')

  const filtered = requirements.filter(r => {
    const matchSearch = search === '' ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.client.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || r.status === statusFilter
    return matchSearch && matchStatus
  })

  const summaryStats = [
    { label: 'Total Open', value: requirements.filter(r => r.status !== 'closed').length, icon: ClipboardList, color: 'text-blue-600 bg-blue-50' },
    { label: 'Interviewing', value: requirements.filter(r => r.status === 'interviewing').length, icon: Users, color: 'text-violet-600 bg-violet-50' },
    { label: 'Overdue', value: requirements.filter(r => new Date(r.deadline) < new Date() && r.status !== 'closed').length, icon: Clock, color: 'text-red-600 bg-red-50' },
    { label: 'Closed (MTD)', value: requirements.filter(r => r.status === 'closed').length, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
  ]

  return (
    <div className="p-6 space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        {summaryStats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl border border-[#e6e8ea] p-4 flex items-center gap-3">
            <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', color)}>
              <Icon size={18} />
            </div>
            <div>
              <p className="text-xl font-bold text-[#191c1e]">{value}</p>
              <p className="text-[11px] text-[#737686]">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#e6e8ea] rounded-lg">
          <Search size={14} className="text-[#737686]" />
          <input
            className="text-xs bg-transparent outline-none text-[#191c1e] placeholder:text-[#737686] w-56"
            placeholder="Search requirements..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-1 bg-[#f2f4f6] p-1 rounded-lg">
          {(['all', 'open', 'sourcing', 'interviewing', 'closed'] as const).map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn(
                'text-xs px-3 py-1.5 rounded-md capitalize font-medium transition-all',
                statusFilter === s ? 'bg-white text-[#191c1e] shadow-sm' : 'text-[#737686] hover:text-[#434655]'
              )}
            >
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#e6e8ea] bg-white rounded-lg text-xs text-[#434655] hover:bg-[#f2f4f6] transition-colors ml-auto">
          <Filter size={13} />
          Sort & Filter
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-[#e6e8ea] overflow-hidden">
        {/* Table header */}
        <div className="grid grid-cols-[2fr_1fr_1fr_1.5fr_1fr_1fr_1fr] gap-4 px-5 py-3 bg-[#f7f9fb] border-b border-[#e6e8ea]">
          {['REQUIREMENT', 'CLIENT', 'PRIORITY', 'FILL PROGRESS', 'RECRUITER', 'DEADLINE', 'STATUS'].map(h => (
            <span key={h} className="text-[10px] font-semibold text-[#737686] uppercase tracking-wider font-mono">{h}</span>
          ))}
        </div>

        {/* Table rows */}
        <div className="divide-y divide-[#f2f4f6]">
          {filtered.map(req => {
            const pCfg = priorityConfig[req.priority]
            const sCfg = statusConfig[req.status]
            const PIcon = pCfg.icon
            return (
              <div
                key={req.id}
                className={cn(
                  'grid grid-cols-[2fr_1fr_1fr_1.5fr_1fr_1fr_1fr] gap-4 px-5 py-3.5 hover:bg-[#f7f9fb] cursor-pointer transition-colors',
                  pCfg.rowCls
                )}
              >
                {/* Title */}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#191c1e] truncate mb-1">{req.title}</p>
                  <div className="flex flex-wrap gap-1">
                    {req.skills.slice(0, 3).map(s => (
                      <span key={s} className="text-[9px] font-mono px-1.5 py-0.5 bg-[#dbe1ff] text-[#2563eb] rounded-md">
                        {s}
                      </span>
                    ))}
                    {req.skills.length > 3 && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 bg-[#f2f4f6] text-[#737686] rounded-md">
                        +{req.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Client */}
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-[#434655] font-medium truncate">{req.client}</span>
                </div>

                {/* Priority */}
                <div>
                  <span className={cn('inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full', pCfg.cls)}>
                    <PIcon size={10} />
                    {pCfg.label}
                  </span>
                </div>

                {/* Fill progress */}
                <div className="flex items-center">
                  <FillProgress open={req.openSeats} filled={req.filledSeats} />
                </div>

                {/* Recruiter */}
                <div className="flex items-center">
                  <span className="text-xs text-[#434655]">{req.recruiterAssigned}</span>
                </div>

                {/* Deadline */}
                <div className="flex items-center">
                  <DeadlineCell deadline={req.deadline} />
                </div>

                {/* Status */}
                <div className="flex items-center">
                  <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', sCfg.cls)}>
                    {sCfg.label}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <ClipboardList size={36} className="text-[#c3c6d7] mx-auto mb-3" />
            <p className="text-sm text-[#737686]">No requirements match your filter</p>
          </div>
        )}
      </div>
    </div>
  )
}
