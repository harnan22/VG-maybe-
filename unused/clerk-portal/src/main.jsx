import React from 'react'
import ReactDOM from 'react-dom/client'
import { ClerkProvider } from '@clerk/clerk-react'
import App from './App'
import './index.css'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
const hasClerkKey = Boolean(PUBLISHABLE_KEY) && PUBLISHABLE_KEY !== 'your_clerk_publishable_key_here'

function MissingClerkKey() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
    }}>
      <div style={{
        maxWidth: '520px',
        background: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        color: '#1f2937',
      }}>
        <h1 style={{ marginBottom: '12px' }}>VOICE-GUARD needs a Clerk key</h1>
        <p style={{ marginBottom: '16px', color: '#6b7280', lineHeight: 1.5 }}>
          Add your Clerk publishable key to <code>frontend/.env</code>, then restart the frontend.
        </p>
        <pre style={{
          background: '#f9fafb',
          border: '1px solid #e5e7eb',
          borderRadius: '8px',
          padding: '12px',
          overflowX: 'auto',
        }}>
          VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
        </pre>
      </div>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {hasClerkKey ? (
      <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
        <App />
      </ClerkProvider>
    ) : (
      <MissingClerkKey />
    )}
  </React.StrictMode>
)
