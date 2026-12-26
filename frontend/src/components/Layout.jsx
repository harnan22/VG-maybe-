import { Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Sidebar from './Sidebar'

const Layout = () => {
  const { isSampleMode } = useAuth()

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        {isSampleMode && (
          <div className="sample-banner">
            Sample data mode: add Supabase keys in <code>frontend/.env</code> to use live auth and data.
          </div>
        )}
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
