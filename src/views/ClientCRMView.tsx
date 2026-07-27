import { useState } from 'react'
import {
  Search,
  Filter,
  Star,
  ExternalLink,
  Phone,
  Mail,
  ChevronRight,
  Building2,
  Briefcase,
  TrendingUp,
  Users,
} from 'lucide-react'
import { cn, formatDate, timeAgo } from '@/lib/utils'
import { clients, type Client, type ClientStatus } from '@/data/mockData'

const statusConfig: Record<ClientStatus, { label: string; cls: string }> = {
  key_account: { label: 'Key Account', cls: 'badge-active' },
  active: { label: 'Active', cls: 'badge-new' },
  onboarding: { label: 'Onboarding', cls: 'badge-info' },
  prospect: { label: 'Prospect', cls: 'badge-prospect' },
  inactive: { label: 'Inactive', cls: 'badge-inactive' },
}

const tabs: { id: 'all' | ClientStatus; label: string }[] = [
  { id: 'all', label: 'All Clients' },
  { id: 'key_account', label: 'Key Accounts' },
  { id: 'active', label: 'Active' },
  { id: 'prospect', label: 'Prospects' },
  { id: 'inactive', label: 'Inactive' },
]

function formatRevenue(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)}Cr`
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`
  return `₹${n.toLocaleString('en-IN')}`
}

function RelationshipBar({ score }: { score: number }) {
  const color = score >= 80 ? 'bg-emerald-500' : score >= 60 ? 'bg-blue-500' : score >= 40 ? 'bg-amber-500' : 'bg-red-400'
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] text-[#737686]">Relationship</span>
        <span className="text-[10px] font-mono font-semibold text-[#434655]">{score}%</span>
      </div>
      <div className="h-1.5 w-full bg-[#f2f4f6] rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full transition-all duration-500', color)} style={{ width: `${score}%` }} />
      </div>
    </div>
  )
}

function ClientCard({ client, onClick }: { client: Client; onClick: () => void }) {
  const cfg = statusConfig[client.status]
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl border border-[#e6e8ea] p-4 cursor-pointer hover-lift group"
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold font-mono flex-shrink-0"
            style={{ backgroundColor: client.logoColor }}
          >
            {client.logo}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#191c1e] truncate group-hover:text-[#2563eb] transition-colors">{client.name}</p>
            <p className="text-[11px] text-[#737686]">{client.industry}</p>
          </div>
        </div>
        <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0', cfg.cls)}>
          {cfg.label}
        </span>
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { icon: Briefcase, label: 'Open Jobs', value: client.activeJobs },
          { icon: Users, label: 'Placements', value: client.totalPlacements },
          { icon: TrendingUp, label: 'Revenue', value: formatRevenue(client.revenue) },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Icon size={11} className="text-[#737686]" />
              <span className="text-[9px] text-[#737686] font-medium uppercase tracking-wide">{label}</span>
            </div>
            <p className="text-sm font-bold text-[#191c1e]">{value}</p>
          </div>
        ))}
      </div>

      {/* Relationship bar */}
      <RelationshipBar score={client.relationshipScore} />

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#f2f4f6]">
        <div className="flex items-center gap-1 min-w-0">
          <div className="w-5 h-5 rounded-full bg-[#e6e8ea] flex items-center justify-center flex-shrink-0">
            <span className="text-[8px] font-semibold text-[#434655]">{client.contactName.split(' ').map(n => n[0]).join('')}</span>
          </div>
          <span className="text-[10px] text-[#737686] truncate">{client.contactName}</span>
        </div>
        <span className="text-[10px] font-mono text-[#737686] flex-shrink-0">{timeAgo(client.lastInteraction)}</span>
      </div>
    </div>
  )
}

function ClientDrawer({ client, onClose }: { client: Client; onClose: () => void }) {
  const cfg = statusConfig[client.status]
  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div className="flex-1 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      {/* Drawer */}
      <div className="w-[420px] bg-white h-full shadow-2xl overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-[#e6e8ea]">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold font-mono"
                style={{ backgroundColor: client.logoColor }}
              >
                {client.logo}
              </div>
              <div>
                <h2 className="text-base font-bold text-[#191c1e]">{client.name}</h2>
                <p className="text-xs text-[#737686]">{client.industry}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-[#737686] hover:text-[#191c1e] transition-colors text-xl leading-none">&times;</button>
          </div>
          <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full', cfg.cls)}>{cfg.label}</span>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 flex-1">
          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Open Jobs', value: client.activeJobs },
              { label: 'Placements', value: client.totalPlacements },
              { label: 'Bill Rate', value: `${client.billRate}%` },
            ].map(({ label, value }) => (
              <div key={label} className="bg-[#f7f9fb] rounded-lg p-3 text-center">
                <p className="text-lg font-bold text-[#191c1e]">{value}</p>
                <p className="text-[10px] text-[#737686] mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="text-xs font-semibold text-[#737686] uppercase tracking-wide mb-2">Revenue</p>
            <p className="text-2xl font-bold text-[#191c1e]">{formatRevenue(client.revenue)}</p>
          </div>

          <RelationshipBar score={client.relationshipScore} />

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold text-[#737686] uppercase tracking-wide mb-3">Primary Contact</p>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-2.5 bg-[#f7f9fb] rounded-lg">
                <div className="w-8 h-8 rounded-full bg-[#dbe1ff] flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-[#2563eb]">{client.contactName.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#191c1e]">{client.contactName}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2.5 bg-[#f7f9fb] rounded-lg text-sm text-[#434655]">
                <Mail size={14} className="text-[#737686] flex-shrink-0" />
                <span className="text-xs font-mono">{client.contactEmail}</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 bg-[#f7f9fb] rounded-lg text-sm text-[#434655]">
                <Phone size={14} className="text-[#737686] flex-shrink-0" />
                <span className="text-xs font-mono">{client.contactPhone}</span>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <p className="text-xs font-semibold text-[#737686] uppercase tracking-wide mb-3">Timeline</p>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#737686]">Joined</span>
                <span className="font-mono text-[#434655]">{formatDate(client.joinedDate)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#737686]">Last Interaction</span>
                <span className="font-mono text-[#434655]">{timeAgo(client.lastInteraction)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-4 border-t border-[#e6e8ea] flex gap-2">
          <button className="flex-1 bg-[#2563eb] text-white text-xs font-semibold py-2.5 rounded-lg hover:bg-[#004ac6] transition-colors flex items-center justify-center gap-2">
            <Building2 size={14} />
            View Full Profile
          </button>
          <button className="px-3 py-2.5 border border-[#e6e8ea] rounded-lg hover:bg-[#f2f4f6] transition-colors">
            <ExternalLink size={14} className="text-[#737686]" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ClientCRMView() {
  const [activeTab, setActiveTab] = useState<'all' | ClientStatus>('all')
  const [search, setSearch] = useState('')
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)

  const filtered = clients.filter(c => {
    const matchTab = activeTab === 'all' || c.status === activeTab
    const matchSearch = search === '' || c.name.toLowerCase().includes(search.toLowerCase()) || c.industry.toLowerCase().includes(search.toLowerCase())
    return matchTab && matchSearch
  })

  return (
    <div className="p-6">
      {/* Summary bar */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total Clients', value: clients.length, sub: 'in portfolio' },
          { label: 'Key Accounts', value: clients.filter(c => c.status === 'key_account').length, sub: 'enterprise tier' },
          { label: 'Active Jobs', value: clients.reduce((a, c) => a + c.activeJobs, 0), sub: 'across all clients' },
          { label: 'Total Revenue', value: formatRevenue(clients.reduce((a, c) => a + c.revenue, 0)), sub: 'all time' },
        ].map(({ label, value, sub }) => (
          <div key={label} className="bg-white rounded-xl border border-[#e6e8ea] p-4">
            <p className="text-xs text-[#737686] mb-1">{label}</p>
            <p className="text-xl font-bold text-[#191c1e]">{value}</p>
            <p className="text-[10px] text-[#737686] mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* Filters row */}
      <div className="flex items-center justify-between gap-4 mb-5">
        {/* Tabs */}
        <div className="flex items-center gap-1 bg-[#f2f4f6] p-1 rounded-lg">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'text-xs px-3 py-1.5 rounded-md font-medium transition-all',
                activeTab === tab.id
                  ? 'bg-white text-[#191c1e] shadow-sm'
                  : 'text-[#737686] hover:text-[#434655]'
              )}
            >
              {tab.label}
              {tab.id !== 'all' && (
                <span className="ml-1.5 font-mono text-[10px] text-[#737686]">
                  {clients.filter(c => c.status === tab.id).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-[#e6e8ea] rounded-lg">
            <Search size={14} className="text-[#737686]" />
            <input
              className="text-xs bg-transparent outline-none text-[#191c1e] placeholder:text-[#737686] w-44"
              placeholder="Search clients..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#e6e8ea] bg-white rounded-lg text-xs text-[#434655] hover:bg-[#f2f4f6] transition-colors">
            <Filter size={13} />
            Filter
          </button>
        </div>
      </div>

      {/* Client grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(client => (
          <ClientCard key={client.id} client={client} onClick={() => setSelectedClient(client)} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 text-center py-16">
            <Building2 size={36} className="text-[#c3c6d7] mx-auto mb-3" />
            <p className="text-sm text-[#737686]">No clients found</p>
          </div>
        )}
      </div>

      {/* Drawer */}
      {selectedClient && (
        <ClientDrawer client={selectedClient} onClose={() => setSelectedClient(null)} />
      )}
    </div>
  )
}
