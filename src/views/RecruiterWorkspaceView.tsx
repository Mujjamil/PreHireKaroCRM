import {
  TrendingUp,
  TrendingDown,
  Clock,
  AlertCircle,
  CheckCircle2,
  Calendar,
  ChevronRight,
  Flame,
  ArrowRight,
} from 'lucide-react'
import { cn, timeAgo } from '@/lib/utils'
import {
  kpiData,
  candidates,
  activityFeed,
  pipelineStages,
  type PipelineStage,
  type Candidate,
} from '@/data/mockData'

function KPICard({ label, value, change }: { label: string; value: string; change: number }) {
  const isPositive = change > 0
  return (
    <div className="bg-white rounded-xl border border-[#e6e8ea] p-4 hover-lift cursor-default">
      <p className="text-xs text-[#737686] font-medium mb-2">{label}</p>
      <p className="text-2xl font-bold text-[#191c1e] mb-2">{value}</p>
      <div className={cn('flex items-center gap-1 text-xs font-semibold', isPositive ? 'text-emerald-600' : 'text-red-500')}>
        {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
        {isPositive ? '+' : ''}{change}% vs last month
      </div>
    </div>
  )
}

function PipelineColumn({ stage, candidates: cols }: { stage: PipelineStage; candidates: Candidate[] }) {
  const stageColors: Record<PipelineStage, string> = {
    Sourcing: 'bg-slate-100 text-slate-600',
    Screening: 'bg-blue-50 text-blue-700',
    Technical: 'bg-violet-50 text-violet-700',
    'Client Review': 'bg-amber-50 text-amber-700',
    Offer: 'bg-orange-50 text-orange-700',
    Placed: 'bg-emerald-50 text-emerald-700',
  }

  return (
    <div className="flex flex-col min-w-[200px] max-w-[220px] flex-shrink-0">
      {/* Column header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full font-mono', stageColors[stage])}>
            {stage.toUpperCase()}
          </span>
        </div>
        <span className="text-xs font-mono text-[#737686] bg-[#f2f4f6] px-1.5 py-0.5 rounded-full">{cols.length}</span>
      </div>

      {/* Cards */}
      <div className="space-y-2.5">
        {cols.map(c => (
          <div
            key={c.id}
            className={cn(
              'bg-white rounded-xl border border-[#e6e8ea] p-3 relative cursor-pointer hover-lift',
              `priority-${c.priority}`
            )}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
                  style={{ backgroundColor: c.avatarColor }}
                >
                  {c.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#191c1e] truncate">{c.name}</p>
                  <p className="text-[10px] text-[#737686] truncate">{c.role}</p>
                </div>
              </div>
              <span className="text-[10px] font-semibold font-mono text-[#2563eb] bg-[#dbe1ff] px-1.5 py-0.5 rounded-full flex-shrink-0">
                {c.matchScore}%
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {c.skills.slice(0, 2).map(s => (
                <span key={s} className="text-[9px] font-mono px-1.5 py-0.5 bg-[#f2f4f6] text-[#434655] rounded-md">
                  {s}
                </span>
              ))}
              {c.skills.length > 2 && (
                <span className="text-[9px] font-mono px-1.5 py-0.5 bg-[#f2f4f6] text-[#737686] rounded-md">
                  +{c.skills.length - 2}
                </span>
              )}
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#f2f4f6]">
              <span className="text-[10px] text-[#737686]">{c.recruiter}</span>
              <span className="text-[10px] font-mono text-[#737686]">{timeAgo(c.lastActivity)}</span>
            </div>
          </div>
        ))}
        {cols.length === 0 && (
          <div className="border-2 border-dashed border-[#e6e8ea] rounded-xl p-4 text-center text-[10px] text-[#737686]">
            Drop candidate here
          </div>
        )}
      </div>
    </div>
  )
}

const priorityActions = [
  { id: 1, icon: Flame, text: 'Karan Mehta — Awaiting offer acceptance', sub: 'Deadline: Today 6PM', color: 'text-red-500 bg-red-50', priority: 'critical' },
  { id: 2, icon: AlertCircle, text: 'Sneha Reddy — Send client feedback', sub: 'Client: Razorpay CTSO', color: 'text-orange-500 bg-orange-50', priority: 'high' },
  { id: 3, icon: Calendar, text: 'Schedule tech round for Aditya Sharma', sub: 'Proposed: Jul 29, 10AM', color: 'text-blue-500 bg-blue-50', priority: 'medium' },
  { id: 4, icon: Clock, text: '4 candidate submissions pending review', sub: 'TCS Android role', color: 'text-violet-500 bg-violet-50', priority: 'medium' },
]

const activityIcons: Record<string, React.ElementType> = {
  placement: CheckCircle2,
  interview: Calendar,
  offer: Flame,
  submission: ArrowRight,
  feedback: AlertCircle,
  note: Clock,
}
const activityColors: Record<string, string> = {
  placement: 'text-emerald-600 bg-emerald-50',
  interview: 'text-blue-600 bg-blue-50',
  offer: 'text-orange-600 bg-orange-50',
  submission: 'text-violet-600 bg-violet-50',
  feedback: 'text-amber-600 bg-amber-50',
  note: 'text-slate-600 bg-slate-100',
}

export default function RecruiterWorkspaceView() {
  const candidatesByStage = (stage: PipelineStage) =>
    candidates.filter(c => c.stage === stage)

  return (
    <div className="p-6 space-y-6">
      {/* KPI Cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-[#191c1e]">Performance Overview <span className="text-[#737686] font-normal">· July 2026</span></h2>
          <button className="text-xs text-[#2563eb] hover:underline flex items-center gap-1">
            Full Report <ChevronRight size={13} />
          </button>
        </div>
        <div className="grid grid-cols-3 xl:grid-cols-6 gap-3">
          {kpiData.map(kpi => (
            <KPICard key={kpi.label} {...kpi} />
          ))}
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
        {/* Left: Kanban Pipeline */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#191c1e]">Candidate Pipeline</h2>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#737686]">{candidates.length} candidates</span>
              <button className="text-xs text-[#2563eb] hover:underline flex items-center gap-1">
                Full view <ChevronRight size={13} />
              </button>
            </div>
          </div>

          {/* Kanban */}
          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-4 min-w-max">
              {pipelineStages.map(stage => (
                <PipelineColumn
                  key={stage}
                  stage={stage}
                  candidates={candidatesByStage(stage)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Priority Actions + Activity */}
        <div className="space-y-5">
          {/* Priority Actions */}
          <div className="bg-white rounded-xl border border-[#e6e8ea] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#f2f4f6]">
              <h3 className="text-xs font-semibold text-[#191c1e]">Priority Actions</h3>
              <span className="text-[10px] font-mono bg-red-50 text-red-600 px-2 py-0.5 rounded-full">
                {priorityActions.filter(a => a.priority === 'critical').length} urgent
              </span>
            </div>
            <div className="divide-y divide-[#f2f4f6]">
              {priorityActions.map(action => {
                const Icon = action.icon
                return (
                  <div key={action.id} className="flex items-start gap-3 p-3 hover:bg-[#f7f9fb] cursor-pointer transition-colors group">
                    <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5', action.color)}>
                      <Icon size={14} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#191c1e] leading-snug">{action.text}</p>
                      <p className="text-[10px] text-[#737686] mt-0.5">{action.sub}</p>
                    </div>
                    <ChevronRight size={13} className="text-[#c3c6d7] group-hover:text-[#737686] flex-shrink-0 mt-1 transition-colors" />
                  </div>
                )
              })}
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-white rounded-xl border border-[#e6e8ea] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#f2f4f6]">
              <h3 className="text-xs font-semibold text-[#191c1e]">Activity Feed</h3>
              <button className="text-[10px] text-[#2563eb] hover:underline">View all</button>
            </div>
            <div className="divide-y divide-[#f2f4f6]">
              {activityFeed.map(activity => {
                const Icon = activityIcons[activity.type] ?? Clock
                const colorClass = activityColors[activity.type] ?? 'text-slate-600 bg-slate-100'
                return (
                  <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-[#f7f9fb] transition-colors">
                    <div className={cn('w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5', colorClass)}>
                      <Icon size={12} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] text-[#434655] leading-snug">{activity.message}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-mono text-[#737686]">{timeAgo(activity.time)}</span>
                        <span className="text-[10px] text-[#c3c6d7]">·</span>
                        <span className="text-[10px] text-[#737686]">{activity.user}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
