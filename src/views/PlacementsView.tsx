import { useState } from 'react'
import {
  Search,
  CheckCircle2,
  Clock,
  FileText,
  DollarSign,
  Filter,
  Download,
  Briefcase,
} from 'lucide-react'
import { cn, formatDate } from '@/lib/utils'
import { placements, type Placement, type PlacementStatus } from '@/data/mockData'

const statusConfig: Record<PlacementStatus, { label: string; cls: string; icon: React.ElementType }> = {
  confirmed: { label: 'Confirmed', cls: 'badge-active', icon: CheckCircle2 },
  pending_invoice: { label: 'Pending Invoice', cls: 'badge-warning', icon: Clock },
  invoiced: { label: 'Invoiced', cls: 'badge-info', icon: FileText },
  paid: { label: 'Paid', cls: 'badge-active', icon: DollarSign },
}

function formatINR(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)}L`
  return `₹${n.toLocaleString('en-IN')}`
}

function Timeline({ status }: { status: PlacementStatus }) {
  const steps: PlacementStatus[] = ['confirmed', 'pending_invoice', 'invoiced', 'paid']
  const currentIndex = steps.indexOf(status)
  return (
    <div className="flex items-center gap-1">
      {steps.map((s, i) => {
        const done = i <= currentIndex
        return (
          <div key={s} className="flex items-center gap-1">
            <div className={cn(
              'w-2 h-2 rounded-full transition-all',
              done ? 'bg-[#2563eb]' : 'bg-[#e6e8ea]'
            )} />
            {i < steps.length - 1 && (
              <div className={cn('w-4 h-0.5 transition-all', done && i < currentIndex ? 'bg-[#2563eb]' : 'bg-[#e6e8ea]')} />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function PlacementsView() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | PlacementStatus>('all')

  const filtered = placements.filter(p => {
    const matchSearch = search === '' ||
      p.candidateName.toLowerCase().includes(search.toLowerCase()) ||
      p.clientName.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || p.status === statusFilter
    return matchSearch && matchStatus
  })

  const totalFees = placements.reduce((a, p) => a + p.fee, 0)
  const paidFees = placements.filter(p => p.status === 'paid').reduce((a, p) => a + p.fee, 0)

  const summaryStats = [
    { label: 'Total Placements', value: placements.length, icon: Briefcase, color: 'text-blue-600 bg-blue-50' },
    { label: 'Total Fees', value: formatINR(totalFees), icon: DollarSign, color: 'text-violet-600 bg-violet-50' },
    { label: 'Fees Collected', value: formatINR(paidFees), icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Pending Collection', value: formatINR(totalFees - paidFees), icon: Clock, color: 'text-amber-600 bg-amber-50' },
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
              <p className="text-lg font-bold text-[#191c1e]">{value}</p>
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
            className="text-xs bg-transparent outline-none w-48 placeholder:text-[#737686]"
            placeholder="Search placements..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-1 bg-[#f2f4f6] p-1 rounded-lg">
          {(['all', 'confirmed', 'pending_invoice', 'invoiced', 'paid'] as const).map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn(
                'text-xs px-2.5 py-1.5 rounded-md font-medium transition-all whitespace-nowrap',
                statusFilter === s ? 'bg-white text-[#191c1e] shadow-sm' : 'text-[#737686] hover:text-[#434655]'
              )}
            >
              {s === 'all' ? 'All' : s === 'pending_invoice' ? 'Pending Invoice' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#e6e8ea] bg-white rounded-lg text-xs text-[#434655] hover:bg-[#f2f4f6] transition-colors ml-auto">
          <Download size={13} />
          Export CSV
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#e6e8ea] bg-white rounded-lg text-xs text-[#434655] hover:bg-[#f2f4f6] transition-colors">
          <Filter size={13} />
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-[#e6e8ea] overflow-hidden">
        {/* Table header */}
        <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr_1fr_1fr_1.5fr] gap-4 px-5 py-3 bg-[#f7f9fb] border-b border-[#e6e8ea]">
          {['CANDIDATE', 'CLIENT', 'START DATE', 'SALARY', 'FEE', 'RECRUITER', 'STATUS'].map(h => (
            <span key={h} className="text-[10px] font-semibold text-[#737686] uppercase tracking-wider font-mono">{h}</span>
          ))}
        </div>

        <div className="divide-y divide-[#f2f4f6]">
          {filtered.map(p => {
            const sCfg = statusConfig[p.status]
            const SIcon = sCfg.icon
            return (
              <div
                key={p.id}
                className="grid grid-cols-[2fr_1.5fr_1fr_1fr_1fr_1fr_1.5fr] gap-4 px-5 py-4 hover:bg-[#f7f9fb] cursor-pointer transition-colors items-center"
              >
                {/* Candidate */}
                <div>
                  <p className="text-xs font-semibold text-[#191c1e]">{p.candidateName}</p>
                  <p className="text-[10px] text-[#737686] mt-0.5">{p.candidateRole}</p>
                </div>

                {/* Client */}
                <div className="text-xs text-[#434655] font-medium">{p.clientName}</div>

                {/* Start date */}
                <div className="text-xs font-mono text-[#434655]">{formatDate(p.startDate)}</div>

                {/* Salary */}
                <div className="text-xs font-mono font-semibold text-[#191c1e]">{formatINR(p.salary)}</div>

                {/* Fee */}
                <div>
                  <p className="text-xs font-mono font-semibold text-[#2563eb]">{formatINR(p.fee)}</p>
                  <p className="text-[10px] text-[#737686]">{p.feePercent}% fee</p>
                </div>

                {/* Recruiter */}
                <div className="text-xs text-[#434655]">{p.recruiter}</div>

                {/* Status */}
                <div className="space-y-1.5">
                  <div className={cn('inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full', sCfg.cls)}>
                    <SIcon size={10} />
                    {sCfg.label}
                  </div>
                  <Timeline status={p.status} />
                </div>
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <Briefcase size={36} className="text-[#c3c6d7] mx-auto mb-3" />
            <p className="text-sm text-[#737686]">No placements found</p>
          </div>
        )}
      </div>
    </div>
  )
}
