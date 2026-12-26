import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from '../components/Button'
import Input from '../components/Input'
import { AudioWaveform, ArrowLeft, Mail } from 'lucide-react'

const ForgotPassword = () => {
  const { resetPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error } = await resetPassword(email)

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
            <Mail size={64} className="success-icon" />
            <h1>Check your email</h1>
            <p>
              We've sent password reset instructions to{' '}
              <strong>{email}</strong>
            </p>
            <Link to="/login" className="btn btn-primary">
              Back to Sign In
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
          <Link to="/login" className="back-link">
            <ArrowLeft size={16} />
            Back to Sign In
          </Link>

          <div className="auth-header">
            <div className="auth-logo">
              <AudioWaveform size={32} />
            </div>
            <h1>Reset your password</h1>
            <p>Enter your email and we'll send you reset instructions</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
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

            <Button type="submit" loading={loading} className="auth-submit">
              Send Reset Instructions
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
