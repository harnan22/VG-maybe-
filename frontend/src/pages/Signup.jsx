import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from '../components/Button'
import Input from '../components/Input'
import { AudioWaveform, CheckCircle } from 'lucide-react'

const Signup = () => {
  const { signUp, isSampleMode } = useAuth()
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    password: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      setLoading(false)
      return
    }

    const { error } = await signUp(formData.email, formData.password, {
      full_name: formData.fullName,
      company: formData.company,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSuccess(true)
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="auth-page">
        <div className="auth-background">
          <div className="auth-gradient" />
          <div className="auth-pattern" />
        </div>
        <div className="auth-container">
          <div className="auth-card success-card">
            <CheckCircle size={64} className="success-icon" />
            <h1>{isSampleMode ? 'Sample account created' : 'Check your email'}</h1>
            <p>
              {isSampleMode
                ? 'Sample data mode signed you in. Open the dashboard to preview VoiceGuard.'
                : (
                  <>
                    We've sent a confirmation link to <strong>{formData.email}</strong>
                  </>
                )}
            </p>
            {!isSampleMode && <p>Click the link in the email to activate your account.</p>}
            <Link to={isSampleMode ? '/dashboard' : '/login'} className="btn btn-primary">
              {isSampleMode ? 'Open dashboard' : 'Back to Sign In'}
            </Link>
          </div>
        </div>
      </div>
    )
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
            <h1>Create your account</h1>
            <p>Start analyzing customer service quality today</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && <div className="auth-error">{error}</div>}

            <Input
              label="Full Name"
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />

            <Input
              label="Company Name"
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Acme Inc."
              required
            />

            <Input
              label="Work Email"
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@company.com"
              required
            />

            <Input
              label="Password"
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Min. 6 characters"
              required
            />

            <Button type="submit" loading={loading} className="auth-submit">
              Create Account
            </Button>
          </form>

          <div className="auth-footer">
            <p>
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </div>

        <div className="auth-info">
          <div className="auth-info-content">
            <h2>Join Leading Businesses</h2>
            <p>
              Transform your customer service with voice analytics and actionable
              insights.
            </p>
            <ul className="auth-features">
              <li>14-day free trial</li>
              <li>No credit card required</li>
              <li>Cancel anytime</li>
              <li>24/7 support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup
