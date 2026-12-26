import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import {
  User,
  Building,
  Bell,
  Shield,
  Palette,
  Database,
  Key,
} from 'lucide-react'

const Settings = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [saving, setSaving] = useState(false)

  const [profile, setProfile] = useState({
    fullName: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: '',
    timezone: 'America/New_York',
  })

  const [company, setCompany] = useState({
    name: user?.user_metadata?.company || '',
    website: '',
    industry: 'technology',
    size: '11-50',
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'company', label: 'Company', icon: Building },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'integrations', label: 'Integrations', icon: Database },
  ]

  const handleSave = async () => {
    setSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSaving(false)
  }

  return (
    <div className="page settings-page">
      <header className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and preferences</p>
        </div>
      </header>

      <div className="settings-layout">
        <nav className="settings-nav">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="settings-content">
          {activeTab === 'profile' && (
            <Card>
              <Card.Header>
                <Card.Title>Profile Settings</Card.Title>
                <Card.Description>
                  Update your personal information
                </Card.Description>
              </Card.Header>
              <Card.Content>
                <form className="settings-form">
                  <div className="form-row">
                    <Input
                      label="Full Name"
                      value={profile.fullName}
                      onChange={(e) =>
                        setProfile({ ...profile, fullName: e.target.value })
                      }
                      placeholder="Your full name"
                    />
                    <Input
                      label="Email"
                      type="email"
                      value={profile.email}
                      onChange={(e) =>
                        setProfile({ ...profile, email: e.target.value })
                      }
                      placeholder="you@company.com"
                      disabled
                    />
                  </div>
                  <div className="form-row">
                    <Input
                      label="Phone"
                      type="tel"
                      value={profile.phone}
                      onChange={(e) =>
                        setProfile({ ...profile, phone: e.target.value })
                      }
                      placeholder="+1 (555) 000-0000"
                    />
                    <div className="input-group">
                      <label>Timezone</label>
                      <select
                        value={profile.timezone}
                        onChange={(e) =>
                          setProfile({ ...profile, timezone: e.target.value })
                        }
                        className="input"
                      >
                        <option value="America/New_York">Eastern Time</option>
                        <option value="America/Chicago">Central Time</option>
                        <option value="America/Denver">Mountain Time</option>
                        <option value="America/Los_Angeles">Pacific Time</option>
                        <option value="UTC">UTC</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <Button onClick={handleSave} loading={saving}>
                      Save Changes
                    </Button>
                  </div>
                </form>
              </Card.Content>
            </Card>
          )}

          {activeTab === 'company' && (
            <Card>
              <Card.Header>
                <Card.Title>Company Settings</Card.Title>
                <Card.Description>
                  Manage your organization details
                </Card.Description>
              </Card.Header>
              <Card.Content>
                <form className="settings-form">
                  <div className="form-row">
                    <Input
                      label="Company Name"
                      value={company.name}
                      onChange={(e) =>
                        setCompany({ ...company, name: e.target.value })
                      }
                      placeholder="Acme Inc."
                    />
                    <Input
                      label="Website"
                      type="url"
                      value={company.website}
                      onChange={(e) =>
                        setCompany({ ...company, website: e.target.value })
                      }
                      placeholder="https://company.com"
                    />
                  </div>
                  <div className="form-row">
                    <div className="input-group">
                      <label>Industry</label>
                      <select
                        value={company.industry}
                        onChange={(e) =>
                          setCompany({ ...company, industry: e.target.value })
                        }
                        className="input"
                      >
                        <option value="technology">Technology</option>
                        <option value="retail">Retail</option>
                        <option value="healthcare">Healthcare</option>
                        <option value="finance">Finance</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="input-group">
                      <label>Company Size</label>
                      <select
                        value={company.size}
                        onChange={(e) =>
                          setCompany({ ...company, size: e.target.value })
                        }
                        className="input"
                      >
                        <option value="1-10">1-10 employees</option>
                        <option value="11-50">11-50 employees</option>
                        <option value="51-200">51-200 employees</option>
                        <option value="201-500">201-500 employees</option>
                        <option value="500+">500+ employees</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <Button onClick={handleSave} loading={saving}>
                      Save Changes
                    </Button>
                  </div>
                </form>
              </Card.Content>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <Card.Header>
                <Card.Title>Notification Preferences</Card.Title>
                <Card.Description>
                  Choose how you want to be notified
                </Card.Description>
              </Card.Header>
              <Card.Content>
                <div className="notification-settings">
                  {[
                    {
                      title: 'Call Analysis Complete',
                      description: 'When a call has been analyzed',
                    },
                    {
                      title: 'Quality Alerts',
                      description: 'When call quality falls below threshold',
                    },
                    {
                      title: 'Daily Summary',
                      description: 'Daily report of team performance',
                    },
                    {
                      title: 'Weekly Reports',
                      description: 'Weekly analytics summary',
                    },
                  ].map((notification, index) => (
                    <div key={index} className="notification-item">
                      <div className="notification-info">
                        <strong>{notification.title}</strong>
                        <p>{notification.description}</p>
                      </div>
                      <label className="toggle">
                        <input type="checkbox" defaultChecked={index < 2} />
                        <span className="toggle-slider" />
                      </label>
                    </div>
                  ))}
                </div>
              </Card.Content>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card>
              <Card.Header>
                <Card.Title>Security Settings</Card.Title>
                <Card.Description>
                  Manage your account security
                </Card.Description>
              </Card.Header>
              <Card.Content>
                <div className="security-settings">
                  <div className="security-item">
                    <div className="security-info">
                      <Key size={20} />
                      <div>
                        <strong>Password</strong>
                        <p>Last changed 30 days ago</p>
                      </div>
                    </div>
                    <Button variant="secondary">Change Password</Button>
                  </div>
                  <div className="security-item">
                    <div className="security-info">
                      <Shield size={20} />
                      <div>
                        <strong>Two-Factor Authentication</strong>
                        <p>Add an extra layer of security</p>
                      </div>
                    </div>
                    <Button variant="secondary">Enable 2FA</Button>
                  </div>
                </div>
              </Card.Content>
            </Card>
          )}

          {activeTab === 'integrations' && (
            <Card>
              <Card.Header>
                <Card.Title>Integrations</Card.Title>
                <Card.Description>
                  Connect with your favorite tools
                </Card.Description>
              </Card.Header>
              <Card.Content>
                <div className="integrations-list">
                  {[
                    {
                      name: 'Slack',
                      description: 'Get notifications in Slack',
                      connected: true,
                    },
                    {
                      name: 'Salesforce',
                      description: 'Sync customer data',
                      connected: false,
                    },
                    {
                      name: 'Zendesk',
                      description: 'Link with support tickets',
                      connected: false,
                    },
                    {
                      name: 'HubSpot',
                      description: 'CRM integration',
                      connected: true,
                    },
                  ].map((integration, index) => (
                    <div key={index} className="integration-item">
                      <div className="integration-info">
                        <div className="integration-icon">
                          {integration.name.charAt(0)}
                        </div>
                        <div>
                          <strong>{integration.name}</strong>
                          <p>{integration.description}</p>
                        </div>
                      </div>
                      <Button
                        variant={integration.connected ? 'secondary' : 'primary'}
                      >
                        {integration.connected ? 'Manage' : 'Connect'}
                      </Button>
                    </div>
                  ))}
                </div>
              </Card.Content>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings

