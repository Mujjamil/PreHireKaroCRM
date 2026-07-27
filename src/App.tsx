import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import type { ViewId } from '@/components/layout/Sidebar'

import RecruiterWorkspaceView from '@/views/RecruiterWorkspaceView'
import ClientCRMView from '@/views/ClientCRMView'
import RequirementsView from '@/views/RequirementsView'
import PlacementsView from '@/views/PlacementsView'
import CandidatePipelineView from '@/views/CandidatePipelineView'
import RevenueAnalyticsView from '@/views/RevenueAnalyticsView'
import AutomationWorkflowsView from '@/views/AutomationWorkflowsView'

const views: Record<ViewId, React.ReactNode> = {
  workspace: <RecruiterWorkspaceView />,
  clients: <ClientCRMView />,
  requirements: <RequirementsView />,
  candidates: <CandidatePipelineView />,
  placements: <PlacementsView />,
  revenue: <RevenueAnalyticsView />,
  automation: <AutomationWorkflowsView />,
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('workspace')

  return (
    <AppLayout activeView={activeView} onViewChange={setActiveView}>
      {views[activeView]}
    </AppLayout>
  )
}
