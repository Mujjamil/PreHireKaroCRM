import { useState } from 'react'
import {
  Zap,
  Mail,
  MessageSquare,
  GitBranch,
  Clock,
  Play,
  Pause,
  Plus,
  CheckCircle2,
  AlertCircle,
  ToggleLeft,
  ToggleRight,
  ChevronRight,
  RefreshCw,
  Users,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Workflow {
  id: string
  name: string
  description: string
  trigger: string
  actions: string[]
  status: 'active' | 'paused' | 'draft'
  lastRun: string
  runsTotal: number
  successRate: number
  icon: React.ElementType
  iconColor: string
}

const workflows: Workflow[] = [
  {
    id: 'w1',
    name: 'New Candidate Auto-Match',
    description: 'When a new candidate is added, automatically match to open requirements and notify the recruiter.',
    trigger: 'Candidate Added',
    actions: ['Match to Requirements', 'Score Profile', 'Notify Recruiter'],
    status: 'active',
    lastRun: '10 mins ago',
    runsTotal: 1248,
    successRate: 97,
    icon: Users,
    iconColor: '#2563eb',
  },
  {
    id: 'w2',
    name: 'Interview Reminder Sequence',
    description: 'Send automated reminders to candidates 24h and 1h before a scheduled interview.',
    trigger: 'Interview Scheduled',
    actions: ['Wait 24h', 'Send Email Reminder', 'Wait 23h', 'Send WhatsApp Alert'],
    status: 'active',
    lastRun: '2 hours ago',
    runsTotal: 543,
    successRate: 100,
    icon: Mail,
    iconColor: '#059669',
  },
  {
    id: 'w3',
    name: 'Stale Pipeline Nudge',
    description: 'Detect candidates stuck in a stage > 5 days and prompt recruiter for action.',
    trigger: 'Candidate Inactive > 5 days',
    actions: ['Detect Stale Records', 'Create Recruiter Task', 'Send Slack Notification'],
    status: 'active',
    lastRun: '1 day ago',
    runsTotal: 89,
    successRate: 92,
    icon: AlertCircle,
    iconColor: '#f97316',
  },
  {
    id: 'w4',
    name: 'Placement Confirmation Email',
    description: 'When a placement is confirmed, send congratulation emails and initiate invoice generation.',
    trigger: 'Placement Confirmed',
    actions: ['Send Candidate Email', 'Send Client Summary', 'Create Invoice Draft', 'Notify Finance'],
    status: 'active',
    lastRun: '3 days ago',
    runsTotal: 34,
    successRate: 100,
    icon: CheckCircle2,
    iconColor: '#059669',
  },
  {
    id: 'w5',
    name: 'Candidate Re-engagement',
    description: 'If a candidate is inactive for 30+ days, trigger a personalized re-engagement email sequence.',
    trigger: 'Candidate Inactive > 30 days',
    actions: ['Check Last Contact Date', 'Send Personalized Email', 'Wait 3 days', 'Follow-up Call Task'],
    status: 'paused',
    lastRun: '2 weeks ago',
    runsTotal: 212,
    successRate: 78,
    icon: RefreshCw,
    iconColor: '#7c3aed',
  },
  {
    id: 'w6',
    name: 'Client Weekly Digest',
    description: 'Every Monday, send a pipeline summary digest email to all active client contacts.',
    trigger: 'Every Monday 9AM',
    actions: ['Aggregate Pipeline Data', 'Generate Report', 'Send Email to Clients'],
    status: 'draft',
    lastRun: 'Never',
    runsTotal: 0,
    successRate: 0,
    icon: MessageSquare,
    iconColor: '#0891b2',
  },
]

const integrations = [
  { name: 'WhatsApp Business API', status: 'connected', color: '#22c55e' },
  { name: 'Google Calendar', status: 'connected', color: '#22c55e' },
  { name: 'Slack Workspace', status: 'connected', color: '#22c55e' },
  { name: 'Mailchimp', status: 'disconnected', color: '#ef4444' },
  { name: 'LinkedIn Recruiter', status: 'connected', color: '#22c55e' },
  { name: 'Naukri.com API', status: 'error', color: '#f97316' },
]

const statusConfig = {
  active: { label: 'Active', cls: 'badge-active', icon: Play },
  paused: { label: 'Paused', cls: 'badge-warning', icon: Pause },
  draft: { label: 'Draft', cls: 'badge-inactive', icon: GitBranch },
}

function WorkflowCard({ workflow }: { workflow: Workflow }) {
  const [enabled, setEnabled] = useState(workflow.status === 'active')
  const cfg = statusConfig[workflow.status]
  const Icon = workflow.icon
  const SIcon = cfg.icon

  return (
    <div className="bg-white rounded-xl border border-[#e6e8ea] p-5 hover-lift group">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: workflow.iconColor + '18' }}
          >
            <Icon size={18} style={{ color: workflow.iconColor }} />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#191c1e] leading-tight">{workflow.name}</p>
            <p className="text-[11px] text-[#737686] mt-0.5 leading-snug">{workflow.description}</p>
          </div>
        </div>
        {/* Toggle */}
        <button
          onClick={() => setEnabled(e => !e)}
          className="flex-shrink-0 text-[#737686] hover:text-[#191c1e] transition-colors"
        >
          {enabled
            ? <ToggleRight size={22} style={{ color: workflow.iconColor }} />
            : <ToggleLeft size={22} />
          }
        </button>
      </div>

      {/* Trigger + Actions flow */}
      <div className="flex items-center gap-1.5 flex-wrap mb-4">
        <div className="flex items-center gap-1.5 text-[10px] font-mono bg-[#f2f4f6] text-[#434655] px-2 py-1 rounded-lg">
          <Zap size={10} className="text-amber-500" />
          {workflow.trigger}
        </div>
        {workflow.actions.map((action, i) => (
          <div key={i} className="flex items-center gap-1">
            <ChevronRight size={10} className="text-[#c3c6d7]" />
            <span className="text-[10px] font-mono bg-[#dbe1ff] text-[#2563eb] px-2 py-1 rounded-lg">
              {action}
            </span>
          </div>
        ))}
      </div>

      {/* Stats footer */}
      <div className="flex items-center justify-between pt-3 border-t border-[#f2f4f6]">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-xs font-bold text-[#191c1e] font-mono">{workflow.runsTotal.toLocaleString()}</p>
            <p className="text-[9px] text-[#737686]">Total Runs</p>
          </div>
          <div>
            <p className="text-xs font-bold font-mono" style={{ color: workflow.successRate >= 90 ? '#059669' : workflow.successRate >= 70 ? '#d97706' : '#dc2626' }}>
              {workflow.successRate}%
            </p>
            <p className="text-[9px] text-[#737686]">Success Rate</p>
          </div>
          <div>
            <p className="text-xs text-[#737686] font-mono">{workflow.lastRun}</p>
            <p className="text-[9px] text-[#737686]">Last Run</p>
          </div>
        </div>
        <span className={cn('inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full', cfg.cls)}>
          <SIcon size={9} />
          {cfg.label}
        </span>
      </div>
    </div>
  )
}

export default function AutomationWorkflowsView() {
  const activeCount = workflows.filter(w => w.status === 'active').length
  const totalRuns = workflows.reduce((a, w) => a + w.runsTotal, 0)

  return (
    <div className="p-6 space-y-6">
      {/* Summary bar */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Active Workflows', value: activeCount, icon: Play, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Total Runs (All Time)', value: totalRuns.toLocaleString(), icon: RefreshCw, color: 'text-blue-600 bg-blue-50' },
          { label: 'Avg Success Rate', value: `${Math.round(workflows.filter(w => w.runsTotal > 0).reduce((a, w) => a + w.successRate, 0) / workflows.filter(w => w.runsTotal > 0).length)}%`, icon: CheckCircle2, color: 'text-violet-600 bg-violet-50' },
          { label: 'Integrations Active', value: `${integrations.filter(i => i.status === 'connected').length}/${integrations.length}`, icon: GitBranch, color: 'text-amber-600 bg-amber-50' },
        ].map(({ label, value, icon: Icon, color }) => (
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

      {/* Header row */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[#191c1e]">Automation Workflows</h2>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2563eb] text-white text-xs font-semibold rounded-lg hover:bg-[#004ac6] transition-colors">
          <Plus size={13} />
          New Workflow
        </button>
      </div>

      {/* Workflow grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {workflows.map(w => <WorkflowCard key={w.id} workflow={w} />)}
      </div>

      {/* Integration health */}
      <div className="bg-white rounded-xl border border-[#e6e8ea] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#f2f4f6] flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#191c1e]">Integration Health</h3>
          <button className="text-xs text-[#2563eb] hover:underline">Manage Integrations</button>
        </div>
        <div className="grid grid-cols-2 xl:grid-cols-3 divide-x divide-y divide-[#f2f4f6]">
          {integrations.map(int => (
            <div key={int.name} className="flex items-center justify-between px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: int.color }} />
                <span className="text-xs text-[#434655] font-medium">{int.name}</span>
              </div>
              <span className={cn(
                'text-[10px] font-semibold font-mono capitalize',
                int.status === 'connected' ? 'text-emerald-600' : int.status === 'error' ? 'text-orange-600' : 'text-red-500'
              )}>
                {int.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
