import { useAuth } from '../context/AuthContext'
import Card from '../components/Card'
import {
  TrendingUp,
  TrendingDown,
  Phone,
  Clock,
  ThumbsUp,
  AlertTriangle,
} from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuth()

  const stats = [
    {
      title: 'Total Calls',
      value: '2,847',
      change: '+12.5%',
      trend: 'up',
      icon: Phone,
    },
    {
      title: 'Avg. Call Duration',
      value: '4:32',
      change: '-8.3%',
      trend: 'down',
      icon: Clock,
    },
    {
      title: 'Satisfaction Score',
      value: '87%',
      change: '+4.2%',
      trend: 'up',
      icon: ThumbsUp,
    },
    {
      title: 'Escalations',
      value: '23',
      change: '-15.8%',
      trend: 'down',
      icon: AlertTriangle,
    },
  ]

  const recentCalls = [
    {
      id: 1,
      agent: 'Sarah Johnson',
      customer: 'Tech Corp',
      duration: '5:23',
      score: 92,
      sentiment: 'positive',
      time: '10 min ago',
    },
    {
      id: 2,
      agent: 'Mike Chen',
      customer: 'Startup Inc',
      duration: '3:45',
      score: 78,
      sentiment: 'neutral',
      time: '25 min ago',
    },
    {
      id: 3,
      agent: 'Emily Davis',
      customer: 'Global Ltd',
      duration: '8:12',
      score: 65,
      sentiment: 'negative',
      time: '1 hour ago',
    },
    {
      id: 4,
      agent: 'James Wilson',
      customer: 'Local Shop',
      duration: '2:58',
      score: 95,
      sentiment: 'positive',
      time: '2 hours ago',
    },
  ]

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return 'sentiment-positive'
      case 'negative':
        return 'sentiment-negative'
      default:
        return 'sentiment-neutral'
    }
  }

  const getScoreColor = (score) => {
    if (score >= 85) return 'score-high'
    if (score >= 70) return 'score-medium'
    return 'score-low'
  }

  return (
    <div className="page dashboard">
      <header className="page-header">
        <div>
          <h1>
            Welcome back, {user?.user_metadata?.full_name?.split(' ')[0] || 'there'}
          </h1>
          <p>Here's what's happening with your customer service today.</p>
        </div>
      </header>

      <section className="stats-grid">
        {stats.map((stat, index) => (
          <Card key={index} className="stat-card">
            <Card.Content>
              <div className="stat-header">
                <stat.icon size={24} className="stat-icon" />
                <span
                  className={`stat-change ${stat.trend === 'up' ? 'up' : 'down'}`}
                >
                  {stat.trend === 'up' ? (
                    <TrendingUp size={14} />
                  ) : (
                    <TrendingDown size={14} />
                  )}
                  {stat.change}
                </span>
              </div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-title">{stat.title}</div>
            </Card.Content>
          </Card>
        ))}
      </section>

      <section className="dashboard-content">
        <Card className="recent-calls-card">
          <Card.Header>
            <Card.Title>Recent Calls</Card.Title>
            <Card.Description>
              Latest analyzed customer interactions
            </Card.Description>
          </Card.Header>
          <Card.Content>
            <table className="calls-table">
              <thead>
                <tr>
                  <th>Agent</th>
                  <th>Customer</th>
                  <th>Duration</th>
                  <th>Score</th>
                  <th>Sentiment</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {recentCalls.map((call) => (
                  <tr key={call.id}>
                    <td className="agent-cell">{call.agent}</td>
                    <td>{call.customer}</td>
                    <td>{call.duration}</td>
                    <td>
                      <span className={`score-badge ${getScoreColor(call.score)}`}>
                        {call.score}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`sentiment-badge ${getSentimentColor(call.sentiment)}`}
                      >
                        {call.sentiment}
                      </span>
                    </td>
                    <td className="time-cell">{call.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card.Content>
        </Card>

        <Card className="insights-card">
          <Card.Header>
            <Card.Title>Quick Insights</Card.Title>
          </Card.Header>
          <Card.Content>
            <div className="insights-list">
              <div className="insight-item">
                <div className="insight-indicator high" />
                <div className="insight-content">
                  <strong>Peak Performance</strong>
                  <p>Sarah Johnson achieved 95% satisfaction this week</p>
                </div>
              </div>
              <div className="insight-item">
                <div className="insight-indicator medium" />
                <div className="insight-content">
                  <strong>Training Opportunity</strong>
                  <p>Product knowledge gaps detected in 12% of calls</p>
                </div>
              </div>
              <div className="insight-item">
                <div className="insight-indicator low" />
                <div className="insight-content">
                  <strong>Attention Needed</strong>
                  <p>3 unresolved escalations from yesterday</p>
                </div>
              </div>
            </div>
          </Card.Content>
        </Card>
      </section>
    </div>
  )
}

export default Dashboard
