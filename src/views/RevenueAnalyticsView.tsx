import {
  TrendingUp,
  TrendingDown,
  Award,
  Target,
  DollarSign,
  Briefcase,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { revenueData, recruiterLeaderboard } from '@/data/mockData'

function BarChart() {
  const max = Math.max(...revenueData.map(d => Math.max(d.revenue, d.target)))
  return (
    <div className="flex items-end gap-3 h-48 pt-4">
      {revenueData.map(d => (
        <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full flex items-end gap-1 h-40">
            {/* Revenue bar */}
            <div className="flex-1 flex flex-col justify-end">
              <div
                className="w-full rounded-t-md bg-[#2563eb] transition-all duration-700 relative group"
                style={{ height: `${(d.revenue / max) * 100}%` }}
              >
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#191c1e] text-white text-[9px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap z-10">
                  ₹{d.revenue}L
                </div>
              </div>
            </div>
            {/* Target bar */}
            <div className="flex-1 flex flex-col justify-end">
              <div
                className="w-full rounded-t-md bg-[#dbe1ff] transition-all duration-700 relative group"
                style={{ height: `${(d.target / max) * 100}%` }}
              >
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#191c1e] text-white text-[9px] font-mono px-1.5 py-0.5 rounded whitespace-nowrap z-10">
                  T: ₹{d.target}L
                </div>
              </div>
            </div>
          </div>
          <span className="text-[10px] font-mono text-[#737686]">{d.month}</span>
        </div>
      ))}
    </div>
  )
}

function MiniSparkline({ values, color }: { values: number[]; color: string }) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const range = max - min || 1
  const h = 32
  const w = 80
  const pts = values.map((v, i) => ({
    x: (i / (values.length - 1)) * w,
    y: h - ((v - min) / range) * h,
  }))
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ')
  return (
    <svg width={w} height={h} className="overflow-visible">
      <path d={path} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length - 1].x} cy={pts[pts.length - 1].y} r="3" fill={color} />
    </svg>
  )
}

export default function RevenueAnalyticsView() {
  const currentMonthRev = revenueData[revenueData.length - 1].revenue
  const lastMonthRev = revenueData[revenueData.length - 2].revenue
  const growth = ((currentMonthRev - lastMonthRev) / lastMonthRev * 100).toFixed(1)
  const isPositive = currentMonthRev >= lastMonthRev
  const totalRevenue = revenueData.reduce((a, d) => a + d.revenue, 0)

  const kpis = [
    {
      label: 'MTD Revenue',
      value: `₹${currentMonthRev}L`,
      change: +growth,
      sparkline: revenueData.map(d => d.revenue),
      icon: DollarSign,
      color: '#2563eb',
    },
    {
      label: 'YTD Revenue',
      value: `₹${totalRevenue.toFixed(1)}L`,
      change: 24,
      sparkline: revenueData.map((d, i) => revenueData.slice(0, i + 1).reduce((a, b) => a + b.revenue, 0)),
      icon: TrendingUp,
      color: '#059669',
    },
    {
      label: 'Avg Placement Fee',
      value: '₹5.82L',
      change: 8,
      sparkline: [4.2, 4.8, 5.1, 5.5, 5.7, 5.82],
      icon: Briefcase,
      color: '#7c3aed',
    },
    {
      label: 'Target Attainment',
      value: '109%',
      change: 9,
      sparkline: [88, 101, 108, 90, 100, 109],
      icon: Target,
      color: '#ea580c',
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* KPI cards with sparklines */}
      <div className="grid grid-cols-4 gap-3">
        {kpis.map(({ label, value, change, sparkline, icon: Icon, color }) => {
          const pos = change >= 0
          return (
            <div key={label} className="bg-white rounded-xl border border-[#e6e8ea] p-4 hover-lift">
              <div className="flex items-start justify-between mb-3">
                <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center')} style={{ backgroundColor: color + '15' }}>
                  <Icon size={17} style={{ color }} />
                </div>
                <MiniSparkline values={sparkline} color={color} />
              </div>
              <p className="text-2xl font-bold text-[#191c1e] mb-1">{value}</p>
              <p className="text-[11px] text-[#737686] mb-2">{label}</p>
              <div className={cn('flex items-center gap-1 text-[11px] font-semibold', pos ? 'text-emerald-600' : 'text-red-500')}>
                {pos ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {pos ? '+' : ''}{change}% vs last month
              </div>
            </div>
          )
        })}
      </div>

      {/* Chart + Leaderboard */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-5">
        {/* Revenue Bar Chart */}
        <div className="bg-white rounded-xl border border-[#e6e8ea] p-5">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-semibold text-[#191c1e]">Revenue vs Target</h3>
              <p className="text-xs text-[#737686] mt-0.5">Feb – Jul 2026</p>
            </div>
            <div className="flex items-center gap-4 text-[10px] text-[#737686]">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-[#2563eb]" />
                Revenue
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-[#dbe1ff]" />
                Target
              </div>
            </div>
          </div>

          {/* Y-axis labels */}
          <div className="flex gap-2">
            <div className="flex flex-col justify-between h-40 text-right pr-1 py-1">
              {[30, 25, 20, 15, 10].map(v => (
                <span key={v} className="text-[9px] font-mono text-[#c3c6d7]">₹{v}L</span>
              ))}
            </div>
            <div className="flex-1">
              <BarChart />
            </div>
          </div>
        </div>

        {/* Recruiter Leaderboard */}
        <div className="bg-white rounded-xl border border-[#e6e8ea] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#f2f4f6] flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#191c1e]">Recruiter Leaderboard</h3>
            <Award size={16} className="text-amber-400" />
          </div>
          <div className="divide-y divide-[#f2f4f6]">
            {recruiterLeaderboard.map((rec, i) => {
              const medals = ['🥇', '🥈', '🥉', '']
              const maxRevenue = recruiterLeaderboard[0].revenue
              return (
                <div key={rec.name} className="px-5 py-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-base w-6 text-center">{medals[i]}</span>
                      <div>
                        <p className="text-sm font-semibold text-[#191c1e]">{rec.name}</p>
                        <p className="text-[10px] text-[#737686]">{rec.placements} placements · {rec.pipeline} in pipeline</p>
                      </div>
                    </div>
                    <p className="text-sm font-bold text-[#2563eb] font-mono">
                      ₹{(rec.revenue / 100000).toFixed(1)}L
                    </p>
                  </div>
                  {/* Revenue bar */}
                  <div className="h-1.5 bg-[#f2f4f6] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#2563eb] rounded-full transition-all duration-700"
                      style={{ width: `${(rec.revenue / maxRevenue) * 100}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Revenue breakdown table */}
      <div className="bg-white rounded-xl border border-[#e6e8ea] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#f2f4f6]">
          <h3 className="text-sm font-semibold text-[#191c1e]">Monthly Revenue Breakdown</h3>
        </div>
        <div className="divide-y divide-[#f2f4f6]">
          {revenueData.map(d => {
            const attainment = ((d.revenue / d.target) * 100).toFixed(0)
            const isOver = d.revenue >= d.target
            return (
              <div key={d.month} className="grid grid-cols-5 gap-4 px-5 py-3.5 items-center hover:bg-[#f7f9fb] transition-colors">
                <span className="text-sm font-semibold text-[#191c1e]">{d.month} 2026</span>
                <div>
                  <p className="text-xs font-mono font-bold text-[#191c1e]">₹{d.revenue}L</p>
                  <p className="text-[10px] text-[#737686]">Revenue</p>
                </div>
                <div>
                  <p className="text-xs font-mono text-[#737686]">₹{d.target}L</p>
                  <p className="text-[10px] text-[#737686]">Target</p>
                </div>
                <div className="flex-1">
                  <div className="h-1.5 bg-[#f2f4f6] rounded-full overflow-hidden">
                    <div
                      className={cn('h-full rounded-full', isOver ? 'bg-emerald-500' : 'bg-[#2563eb]')}
                      style={{ width: `${Math.min(parseFloat(attainment), 100)}%` }}
                    />
                  </div>
                </div>
                <span className={cn('text-xs font-mono font-semibold', isOver ? 'text-emerald-600' : 'text-[#737686]')}>
                  {attainment}%
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
