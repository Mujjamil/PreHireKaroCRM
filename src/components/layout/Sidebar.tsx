import {
  LayoutDashboard,
  Building2,
  Users,
  Briefcase,
  TrendingUp,
  Zap,
  ClipboardList,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Settings,
  HelpCircle,
  Dot,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export type ViewId =
  | 'workspace'
  | 'clients'
  | 'requirements'
  | 'candidates'
  | 'placements'
  | 'revenue'
  | 'automation'

interface NavItem {
  id: ViewId
  label: string
  icon: React.ElementType
  badge?: number
}

const navItems: NavItem[] = [
  { id: 'workspace', label: 'Recruiter Workspace', icon: LayoutDashboard },
  { id: 'clients', label: 'Client CRM', icon: Building2, badge: 2 },
  { id: 'requirements', label: 'Requirements', icon: ClipboardList, badge: 47 },
  { id: 'candidates', label: 'Candidate Pipeline', icon: Users },
  { id: 'placements', label: 'Placements', icon: Briefcase },
  { id: 'revenue', label: 'Revenue & Analytics', icon: TrendingUp },
  { id: 'automation', label: 'Automation', icon: Zap },
]

interface SidebarProps {
  activeView: ViewId
  onViewChange: (view: ViewId) => void
  collapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ activeView, onViewChange, collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={cn(
        'flex flex-col h-full bg-white border-r border-[#e6e8ea] transition-all duration-300 ease-in-out z-20 flex-shrink-0',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo / Brand */}
      <div className={cn(
        'flex items-center gap-3 px-4 h-14 border-b border-[#e6e8ea] flex-shrink-0',
        collapsed && 'justify-center px-0'
      )}>
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#2563eb] flex-shrink-0">
          <BookOpen size={16} className="text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="text-sm font-700 text-[#191c1e] leading-tight truncate">PreBookKaro</p>
            <p className="text-[10px] font-mono text-[#737686] tracking-wide">ENTERPRISE RMS</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5 scrollbar-hide">
        {!collapsed && (
          <p className="text-[10px] font-semibold text-[#737686] tracking-widest uppercase px-2 mb-2 mt-1">
            Navigation
          </p>
        )}
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              title={collapsed ? item.label : undefined}
              className={cn(
                'w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-all duration-150 group relative',
                isActive
                  ? 'bg-[#dbe1ff] text-[#004ac6] font-semibold'
                  : 'text-[#434655] hover:bg-[#f2f4f6] hover:text-[#191c1e]',
                collapsed && 'justify-center px-0'
              )}
            >
              <Icon
                size={18}
                className={cn(
                  'flex-shrink-0 transition-colors',
                  isActive ? 'text-[#004ac6]' : 'text-[#737686] group-hover:text-[#434655]'
                )}
              />
              {!collapsed && (
                <span className="flex-1 text-left leading-snug truncate">{item.label}</span>
              )}
              {!collapsed && item.badge && (
                <span className={cn(
                  'text-[10px] font-semibold font-mono px-1.5 py-0.5 rounded-full min-w-[20px] text-center',
                  isActive ? 'bg-[#004ac6] text-white' : 'bg-[#e6e8ea] text-[#434655]'
                )}>
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
              {/* Active indicator dot for collapsed */}
              {collapsed && isActive && (
                <Dot className="absolute right-0 top-1/2 -translate-y-1/2 text-[#004ac6]" size={16} />
              )}
            </button>
          )
        })}
      </nav>

      {/* Bottom section */}
      <div className={cn('border-t border-[#e6e8ea] p-2 space-y-0.5', collapsed && 'flex flex-col items-center')}>
        {[
          { icon: Settings, label: 'Settings' },
          { icon: HelpCircle, label: 'Help & Support' },
        ].map(({ icon: Icon, label }) => (
          <button
            key={label}
            title={collapsed ? label : undefined}
            className={cn(
              'w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm text-[#737686] hover:bg-[#f2f4f6] hover:text-[#434655] transition-colors',
              collapsed && 'justify-center px-0 w-10'
            )}
          >
            <Icon size={17} className="flex-shrink-0" />
            {!collapsed && <span className="truncate">{label}</span>}
          </button>
        ))}

        {/* User avatar */}
        <div className={cn(
          'flex items-center gap-2.5 px-2.5 py-2 mt-1',
          collapsed && 'justify-center px-0'
        )}>
          <div className="w-8 h-8 rounded-full bg-[#2563eb] flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-semibold">PK</span>
          </div>
          {!collapsed && (
            <div className="overflow-hidden flex-1">
              <p className="text-sm font-semibold text-[#191c1e] truncate">Priya Kapoor</p>
              <p className="text-[10px] text-[#737686] truncate">Sr. Recruiter</p>
            </div>
          )}
        </div>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-white border border-[#e6e8ea] flex items-center justify-center shadow-sm hover:bg-[#f2f4f6] transition-colors z-30"
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed
          ? <ChevronRight size={12} className="text-[#737686]" />
          : <ChevronLeft size={12} className="text-[#737686]" />
        }
      </button>
    </aside>
  )
}
