import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from '../components/Button'
import Input from '../components/Input'
import { AudioWaveform } from 'lucide-react'

const Login = () => {
  const { signIn, isSampleMode } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error } = await signIn(email, password)

    if (error) {
      setError(error.message)
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-background">
        <div className="auth-gradient" />
        <div className="auth-pattern" />
      </div>

      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo">
              <AudioWaveform size={32} />
            </div>
            <h1>Welcome back</h1>
            <p>Sign in to your VoiceGuard account</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {isSampleMode && (
              <div className="auth-sample-note">
                Sample data mode is on. Sign in with any email and password to preview the dashboard.
              </div>
            )}
            {error && <div className="auth-error">{error}</div>}

            <Input
              label="Email"
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
            />

            <Input
              label="Password"
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            <Link to="/forgot-password" className="forgot-link">
              Forgot your password?
            </Link>

            <Button type="submit" loading={loading} className="auth-submit">
              Sign In
            </Button>
          </form>

          <div className="auth-footer">
            <p>
              Don't have an account? <Link to="/signup">Create one</Link>
            </p>
          </div>
        </div>

        <div className="auth-info">
          <div className="auth-info-content">
            <h2>Track Customer Service Excellence</h2>
            <p>
              Analyze voice interactions, measure sentiment, and improve your
              team's performance with AI-powered insights.
            </p>
            <ul className="auth-features">
              <li>Real-time call analysis</li>
              <li>Sentiment tracking</li>
              <li>Quality scoring</li>
              <li>Team performance metrics</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
