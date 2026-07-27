import { useState } from 'react'
import {
  Search,
  Filter,
  MapPin,
  Star,
  Phone,
  Mail,
  MessageSquare,
  ChevronRight,
  Users,
  Briefcase,
} from 'lucide-react'
import { cn, timeAgo } from '@/lib/utils'
import {
  candidates,
  pipelineStages,
  type Candidate,
  type PipelineStage,
  type Priority,
} from '@/data/mockData'

const priorityColors: Record<Priority, string> = {
  critical: 'text-red-600 bg-red-50',
  high: 'text-orange-600 bg-orange-50',
  medium: 'text-amber-600 bg-amber-50',
  low: 'text-slate-500 bg-slate-100',
}

const stageColors: Record<PipelineStage, string> = {
  Sourcing: 'bg-slate-100 text-slate-700',
  Screening: 'bg-blue-50 text-blue-700',
  Technical: 'bg-violet-50 text-violet-700',
  'Client Review': 'bg-amber-50 text-amber-700',
  Offer: 'bg-orange-50 text-orange-700',
  Placed: 'bg-emerald-50 text-emerald-700',
}

function formatLPA(n: number) {
  return `₹${(n / 100000).toFixed(1)} LPA`
}

function CandidateRow({ candidate }: { candidate: Candidate }) {
  return (
    <div className="flex items-center gap-4 px-5 py-4 hover:bg-[#f7f9fb] cursor-pointer transition-colors group border-b border-[#f2f4f6] last:border-0">
      {/* Avatar */}
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
        style={{ backgroundColor: candidate.avatarColor }}
      >
        {candidate.initials}
      </div>

      {/* Name + role */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-[#191c1e] truncate group-hover:text-[#2563eb] transition-colors">
            {candidate.name}
          </p>
          <span className={cn('text-[10px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0', priorityColors[candidate.priority])}>
            {candidate.priority}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <p className="text-xs text-[#737686] truncate">{candidate.role}</p>
          <span className="text-[#c3c6d7]">·</span>
          <span className="text-xs text-[#737686] flex items-center gap-1 flex-shrink-0">
            <MapPin size={10} />{candidate.location}
          </span>
        </div>
      </div>

      {/* Skills */}
      <div className="hidden xl:flex items-center gap-1 flex-shrink-0 w-40">
        {candidate.skills.slice(0, 2).map(s => (
          <span key={s} className="text-[9px] font-mono px-1.5 py-0.5 bg-[#f2f4f6] text-[#434655] rounded-md">
            {s}
          </span>
        ))}
        {candidate.skills.length > 2 && (
          <span className="text-[9px] font-mono px-1.5 py-0.5 bg-[#f2f4f6] text-[#737686] rounded-md">
            +{candidate.skills.length - 2}
          </span>
        )}
      </div>

      {/* Experience */}
      <div className="hidden lg:block flex-shrink-0 w-20">
        <p className="text-xs font-mono font-semibold text-[#191c1e]">{candidate.experience}yr exp</p>
        <p className="text-[10px] text-[#737686]">{formatLPA(candidate.expectedCTC)} exp</p>
      </div>

      {/* Stage */}
      <div className="flex-shrink-0">
        <span className={cn('text-[10px] font-semibold font-mono px-2 py-1 rounded-full', stageColors[candidate.stage])}>
          {candidate.stage}
        </span>
      </div>

      {/* Match score */}
      <div className="flex-shrink-0 w-16 text-center">
        <div className="inline-flex items-center gap-1">
          <Star size={11} className="text-amber-400 fill-amber-400" />
          <span className="text-xs font-bold text-[#191c1e]">{candidate.matchScore}%</span>
        </div>
      </div>

      {/* Recruiter */}
      <div className="hidden lg:block flex-shrink-0 w-16">
        <p className="text-xs text-[#737686]">{candidate.recruiter}</p>
        <p className="text-[10px] font-mono text-[#c3c6d7]">{timeAgo(candidate.lastActivity)}</p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        <button className="w-7 h-7 rounded-lg border border-[#e6e8ea] bg-white flex items-center justify-center hover:bg-[#f2f4f6] transition-colors">
          <Phone size={12} className="text-[#737686]" />
        </button>
        <button className="w-7 h-7 rounded-lg border border-[#e6e8ea] bg-white flex items-center justify-center hover:bg-[#f2f4f6] transition-colors">
          <Mail size={12} className="text-[#737686]" />
        </button>
        <button className="w-7 h-7 rounded-lg border border-[#e6e8ea] bg-white flex items-center justify-center hover:bg-[#f2f4f6] transition-colors">
          <MessageSquare size={12} className="text-[#737686]" />
        </button>
        <button className="w-7 h-7 rounded-lg border border-[#e6e8ea] bg-white flex items-center justify-center hover:bg-[#f2f4f6] transition-colors">
          <ChevronRight size={12} className="text-[#737686]" />
        </button>
      </div>
    </div>
  )
}

export default function CandidatePipelineView() {
  const [search, setSearch] = useState('')
  const [stageFilter, setStageFilter] = useState<'all' | PipelineStage>('all')

  const filtered = candidates.filter(c => {
    const matchSearch = search === '' ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.role.toLowerCase().includes(search.toLowerCase()) ||
      c.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
    const matchStage = stageFilter === 'all' || c.stage === stageFilter
    return matchSearch && matchStage
  })

  const stageCounts = pipelineStages.map(s => ({
    stage: s,
    count: candidates.filter(c => c.stage === s).length,
  }))

  return (
    <div className="p-6 space-y-5">
      {/* Stage summary pills */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => setStageFilter('all')}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border',
            stageFilter === 'all'
              ? 'bg-[#191c1e] text-white border-[#191c1e]'
              : 'bg-white text-[#737686] border-[#e6e8ea] hover:border-[#c3c6d7]'
          )}
        >
          <Users size={12} />
          All Candidates
          <span className="font-mono text-[10px]">{candidates.length}</span>
        </button>
        {stageCounts.map(({ stage, count }) => (
          <button
            key={stage}
            onClick={() => setStageFilter(stage)}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border',
              stageFilter === stage
                ? 'bg-[#2563eb] text-white border-[#2563eb]'
                : 'bg-white text-[#737686] border-[#e6e8ea] hover:border-[#c3c6d7]'
            )}
          >
            {stage}
            <span className="font-mono text-[10px]">{count}</span>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#e6e8ea] rounded-lg">
          <Search size={14} className="text-[#737686]" />
          <input
            className="text-xs bg-transparent outline-none w-56 placeholder:text-[#737686]"
            placeholder="Search by name, role, or skill..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#e6e8ea] bg-white rounded-lg text-xs text-[#434655] hover:bg-[#f2f4f6] transition-colors ml-auto">
          <Filter size={13} />
          Advanced Filter
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-[#e6e8ea] overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-[36px_1fr_160px_80px_100px_80px_80px_100px] gap-4 px-5 py-3 bg-[#f7f9fb] border-b border-[#e6e8ea] items-center">
          {['', 'CANDIDATE', 'SKILLS', 'EXPERIENCE', 'STAGE', 'MATCH', 'RECRUITER', ''].map((h, i) => (
            <span key={i} className="text-[10px] font-semibold text-[#737686] uppercase tracking-wider font-mono">{h}</span>
          ))}
        </div>

        {filtered.map(c => <CandidateRow key={c.id} candidate={c} />)}

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <Briefcase size={36} className="text-[#c3c6d7] mx-auto mb-3" />
            <p className="text-sm text-[#737686]">No candidates match your filter</p>
          </div>
        )}
      </div>
    </div>
  )
}
