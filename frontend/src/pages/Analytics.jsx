import Card from '../components/Card'
import {
  TrendingUp,
  Users,
  Clock,
  Target,
  BarChart3,
  PieChart,
} from 'lucide-react'

const Analytics = () => {
  const kpis = [
    {
      label: 'Avg. Quality Score',
      value: '84.2',
      unit: '%',
      change: '+2.3%',
      icon: Target,
    },
    {
      label: 'First Call Resolution',
      value: '76',
      unit: '%',
      change: '+5.1%',
      icon: TrendingUp,
    },
    {
      label: 'Avg. Handle Time',
      value: '4:28',
      unit: '',
      change: '-12s',
      icon: Clock,
    },
    {
      label: 'Customer Satisfaction',
      value: '4.6',
      unit: '/5',
      change: '+0.2',
      icon: Users,
    },
  ]

  const sentimentData = [
    { label: 'Positive', value: 62, color: 'var(--success)' },
    { label: 'Neutral', value: 28, color: 'var(--warning)' },
    { label: 'Negative', value: 10, color: 'var(--error)' },
  ]

  const topIssues = [
    { issue: 'Billing Questions', count: 234, percentage: 28 },
    { issue: 'Product Support', count: 189, percentage: 23 },
    { issue: 'Technical Issues', count: 156, percentage: 19 },
    { issue: 'Account Access', count: 98, percentage: 12 },
    { issue: 'Shipping & Delivery', count: 76, percentage: 9 },
    { issue: 'Other', count: 74, percentage: 9 },
  ]

  const agentPerformance = [
    { name: 'Sarah Johnson', calls: 145, score: 94, trend: 'up' },
    { name: 'James Wilson', calls: 132, score: 91, trend: 'up' },
    { name: 'Emily Davis', calls: 128, score: 87, trend: 'stable' },
    { name: 'Mike Chen', calls: 119, score: 82, trend: 'down' },
    { name: 'Lisa Brown', calls: 108, score: 79, trend: 'up' },
  ]

  return (
    <div className="page analytics-page">
      <header className="page-header">
        <div>
          <h1>Analytics</h1>
          <p>Insights and trends from your customer service data</p>
        </div>
        <div className="period-selector">
          <button className="period-btn active">7 Days</button>
          <button className="period-btn">30 Days</button>
          <button className="period-btn">90 Days</button>
        </div>
      </header>

      <section className="kpi-grid">
        {kpis.map((kpi, index) => (
          <Card key={index} className="kpi-card">
            <Card.Content>
              <div className="kpi-icon">
                <kpi.icon size={20} />
              </div>
              <div className="kpi-value">
                {kpi.value}
                <span className="kpi-unit">{kpi.unit}</span>
              </div>
              <div className="kpi-label">{kpi.label}</div>
              <div className="kpi-change positive">{kpi.change}</div>
            </Card.Content>
          </Card>
        ))}
      </section>

      <div className="analytics-grid">
        <Card className="sentiment-card">
          <Card.Header>
            <Card.Title>
              <PieChart size={18} />
              Sentiment Distribution
            </Card.Title>
          </Card.Header>
          <Card.Content>
            <div className="sentiment-chart">
              <div className="sentiment-visual">
                {sentimentData.map((item, index) => (
                  <div
                    key={index}
                    className="sentiment-segment"
                    style={{
                      '--segment-color': item.color,
                      '--segment-value': `${item.value}%`,
                    }}
                  >
                    <span className="segment-value">{item.value}%</span>
                  </div>
                ))}
              </div>
              <div className="sentiment-legend">
                {sentimentData.map((item, index) => (
                  <div key={index} className="legend-item">
                    <span
                      className="legend-dot"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="legend-label">{item.label}</span>
                    <span className="legend-value">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </Card.Content>
        </Card>

        <Card className="issues-card">
          <Card.Header>
            <Card.Title>
              <BarChart3 size={18} />
              Top Issues
            </Card.Title>
          </Card.Header>
          <Card.Content>
            <div className="issues-list">
              {topIssues.map((issue, index) => (
                <div key={index} className="issue-item">
                  <div className="issue-info">
                    <span className="issue-name">{issue.issue}</span>
                    <span className="issue-count">{issue.count} calls</span>
                  </div>
                  <div className="issue-bar-container">
                    <div
                      className="issue-bar"
                      style={{ width: `${issue.percentage}%` }}
                    />
                    <span className="issue-percentage">{issue.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </Card.Content>
        </Card>

        <Card className="performance-card">
          <Card.Header>
            <Card.Title>
              <Users size={18} />
              Agent Performance
            </Card.Title>
          </Card.Header>
          <Card.Content>
            <table className="performance-table">
              <thead>
                <tr>
                  <th>Agent</th>
                  <th>Calls</th>
                  <th>Score</th>
                  <th>Trend</th>
                </tr>
              </thead>
              <tbody>
                {agentPerformance.map((agent, index) => (
                  <tr key={index}>
                    <td className="agent-name">{agent.name}</td>
                    <td>{agent.calls}</td>
                    <td>
                      <span className={`score-pill ${agent.score >= 85 ? 'high' : agent.score >= 75 ? 'medium' : 'low'}`}>
                        {agent.score}
                      </span>
                    </td>
                    <td>
                      <span className={`trend-indicator ${agent.trend}`}>
                        {agent.trend === 'up' ? '↑' : agent.trend === 'down' ? '↓' : '→'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card.Content>
        </Card>
      </div>
    </div>
  )
}

export default Analytics
