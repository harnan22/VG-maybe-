import { useMemo, useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import {
  Search,
  Filter,
  Play,
  Download,
  ChevronDown,
  Phone,
} from 'lucide-react'

const calls = [
    {
      id: 'CALL-001',
      agent: 'Sarah Johnson',
      customer: 'Tech Corp',
      customerPhone: '+1 (555) 123-4567',
      duration: '5:23',
      score: 92,
      sentiment: 'positive',
      date: '2026-01-08',
      time: '10:30 AM',
      tags: ['resolved', 'product-inquiry'],
    },
    {
      id: 'CALL-002',
      agent: 'Mike Chen',
      customer: 'Startup Inc',
      customerPhone: '+1 (555) 234-5678',
      duration: '3:45',
      score: 78,
      sentiment: 'neutral',
      date: '2026-01-08',
      time: '09:15 AM',
      tags: ['follow-up-needed'],
    },
    {
      id: 'CALL-003',
      agent: 'Emily Davis',
      customer: 'Global Ltd',
      customerPhone: '+1 (555) 345-6789',
      duration: '8:12',
      score: 65,
      sentiment: 'negative',
      date: '2026-01-08',
      time: '08:45 AM',
      tags: ['escalated', 'complaint'],
    },
    {
      id: 'CALL-004',
      agent: 'James Wilson',
      customer: 'Local Shop',
      customerPhone: '+1 (555) 456-7890',
      duration: '2:58',
      score: 95,
      sentiment: 'positive',
      date: '2026-01-07',
      time: '04:20 PM',
      tags: ['resolved', 'billing'],
    },
    {
      id: 'CALL-005',
      agent: 'Lisa Brown',
      customer: 'Enterprise Co',
      customerPhone: '+1 (555) 567-8901',
      duration: '6:45',
      score: 88,
      sentiment: 'positive',
      date: '2026-01-07',
      time: '02:10 PM',
      tags: ['resolved', 'technical-support'],
    },
]

const Calls = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCalls = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return calls
    return calls.filter((call) =>
      [call.id, call.agent, call.customer, call.customerPhone]
        .join(' ')
        .toLowerCase()
        .includes(query),
    )
  }, [searchQuery])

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
    <div className="page calls-page">
      <header className="page-header">
        <div>
          <h1>Call Records</h1>
          <p>Browse and analyze your customer service calls</p>
        </div>
        <Button>
          <Download size={18} />
          Export
        </Button>
      </header>

      <div className="calls-controls">
        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by agent, customer, or call ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-buttons">
          <Button variant="secondary">
            <Filter size={16} />
            Filters
            <ChevronDown size={16} />
          </Button>
          <Button variant="secondary">
            Date Range
            <ChevronDown size={16} />
          </Button>
          <Button variant="secondary">
            Sentiment
            <ChevronDown size={16} />
          </Button>
        </div>
      </div>

      <Card className="calls-list-card">
        <div className="calls-list">
          {filteredCalls.map((call) => (
            <div key={call.id} className="call-item">
              <div className="call-main">
                <div className="call-icon">
                  <Phone size={20} />
                </div>
                <div className="call-details">
                  <div className="call-header">
                    <span className="call-id">{call.id}</span>
                    <span className="call-datetime">
                      {call.date} at {call.time}
                    </span>
                  </div>
                  <div className="call-parties">
                    <strong>{call.agent}</strong>
                    <span className="call-arrow">→</span>
                    <span>{call.customer}</span>
                    <span className="call-phone">{call.customerPhone}</span>
                  </div>
                  <div className="call-tags">
                    {call.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="call-metrics">
                <div className="metric">
                  <span className="metric-label">Duration</span>
                  <span className="metric-value">{call.duration}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Score</span>
                  <span className={`metric-value ${getScoreColor(call.score)}`}>
                    {call.score}
                  </span>
                </div>
                <div className="metric">
                  <span className="metric-label">Sentiment</span>
                  <span
                    className={`sentiment-badge ${getSentimentColor(call.sentiment)}`}
                  >
                    {call.sentiment}
                  </span>
                </div>
              </div>

              <div className="call-actions">
                <Button variant="ghost" size="small">
                  <Play size={16} />
                  Play
                </Button>
                <Button variant="ghost" size="small">
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default Calls
