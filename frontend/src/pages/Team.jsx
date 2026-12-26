import { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import { UserPlus, Mail, Phone, MoreVertical, Search } from 'lucide-react'

const Team = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@company.com',
      role: 'Senior Agent',
      status: 'online',
      callsToday: 23,
      avgScore: 94,
      avatar: 'SJ',
    },
    {
      id: 2,
      name: 'Mike Chen',
      email: 'mike.chen@company.com',
      role: 'Agent',
      status: 'on-call',
      callsToday: 18,
      avgScore: 82,
      avatar: 'MC',
    },
    {
      id: 3,
      name: 'Emily Davis',
      email: 'emily.davis@company.com',
      role: 'Agent',
      status: 'online',
      callsToday: 21,
      avgScore: 87,
      avatar: 'ED',
    },
    {
      id: 4,
      name: 'James Wilson',
      email: 'james.wilson@company.com',
      role: 'Team Lead',
      status: 'offline',
      callsToday: 0,
      avgScore: 91,
      avatar: 'JW',
    },
    {
      id: 5,
      name: 'Lisa Brown',
      email: 'lisa.brown@company.com',
      role: 'Agent',
      status: 'break',
      callsToday: 15,
      avgScore: 79,
      avatar: 'LB',
    },
    {
      id: 6,
      name: 'David Kim',
      email: 'david.kim@company.com',
      role: 'Agent',
      status: 'online',
      callsToday: 19,
      avgScore: 85,
      avatar: 'DK',
    },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'online':
        return 'status-online'
      case 'on-call':
        return 'status-busy'
      case 'break':
        return 'status-away'
      default:
        return 'status-offline'
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'on-call':
        return 'On Call'
      default:
        return status.charAt(0).toUpperCase() + status.slice(1)
    }
  }

  const filteredMembers = teamMembers.filter(
    (member) =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="page team-page">
      <header className="page-header">
        <div>
          <h1>Team Management</h1>
          <p>Manage your customer service team members</p>
        </div>
        <Button>
          <UserPlus size={18} />
          Add Member
        </Button>
      </header>

      <div className="team-controls">
        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search team members..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="team-stats">
          <div className="stat">
            <span className="stat-number">
              {teamMembers.filter((m) => m.status === 'online').length}
            </span>
            <span className="stat-label">Online</span>
          </div>
          <div className="stat">
            <span className="stat-number">
              {teamMembers.filter((m) => m.status === 'on-call').length}
            </span>
            <span className="stat-label">On Call</span>
          </div>
          <div className="stat">
            <span className="stat-number">{teamMembers.length}</span>
            <span className="stat-label">Total</span>
          </div>
        </div>
      </div>

      <div className="team-grid">
        {filteredMembers.map((member) => (
          <Card key={member.id} className="member-card">
            <Card.Content>
              <div className="member-header">
                <div className="member-avatar">{member.avatar}</div>
                <button className="member-menu">
                  <MoreVertical size={18} />
                </button>
              </div>

              <div className="member-info">
                <h3 className="member-name">{member.name}</h3>
                <span className="member-role">{member.role}</span>
                <div className={`member-status ${getStatusColor(member.status)}`}>
                  <span className="status-dot" />
                  {getStatusLabel(member.status)}
                </div>
              </div>

              <div className="member-metrics">
                <div className="metric">
                  <span className="metric-value">{member.callsToday}</span>
                  <span className="metric-label">Calls Today</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{member.avgScore}%</span>
                  <span className="metric-label">Avg Score</span>
                </div>
              </div>

              <div className="member-actions">
                <Button variant="ghost" size="small">
                  <Mail size={16} />
                </Button>
                <Button variant="ghost" size="small">
                  <Phone size={16} />
                </Button>
                <Button variant="secondary" size="small">
                  View Profile
                </Button>
              </div>
            </Card.Content>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Team
