import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import clvDashboard from '../../client/clv-dashboard.html'

UiPage({
    $id: Now.ID['clv-dashboard'],
    endpoint: 'x_hete_clv_maximiz_clv_dashboard.do',
    description: 'CLV Maximizer - Data Ingestion & Management Dashboard',
    category: 'general',
    html: clvDashboard,
    direct: true,
})