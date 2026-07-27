import { useState } from 'react'
import Sidebar, { type ViewId } from './Sidebar'
import Header from './Header'

interface AppLayoutProps {
  children: React.ReactNode
  activeView: ViewId
  onViewChange: (view: ViewId) => void
}

export default function AppLayout({ children, activeView, onViewChange }: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-[#f7f9fb]">
      {/* Sidebar */}
      <div className="relative flex-shrink-0">
        <Sidebar
          activeView={activeView}
          onViewChange={onViewChange}
          collapsed={collapsed}
          onToggle={() => setCollapsed(c => !c)}
        />
      </div>

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header activeView={activeView} />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
