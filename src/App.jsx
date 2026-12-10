
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Outlet,
  Navigate,
  useNavigate
} from 'react-router-dom'

import { useState } from 'react'

import Dashboard from './pages/Dashboard'
import MyWardrobe from './pages/MyWardrobe'
import OutfitCreator from './pages/OutfitCreator'
import WeeklyPlanner from './pages/WeeklyPlanner'
import WearTracker from './pages/WearTracker'
import Favorites from './pages/Favorites'
import Settings from './pages/Settings'
import Login from './pages/Login'
import Register from './pages/Register'

import './App.css'

// Protect pages from unauthorized access
function ProtectedRoute() {

  const isLoggedIn =
    sessionStorage.getItem('styleMateLoggedIn') === 'true'

  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />
}


// Main application layout
function AppLayout() {

  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigate = useNavigate()

  // Logout functionality
  function handleLogout() {
    sessionStorage.removeItem('styleMateLoggedIn')
    navigate('/login')
  }

  return (

    <div className="layout">

      {/* Top Navbar */}
      <header className="navbar">

        <button
          className="menu-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          ☰
        </button>

        <h2 className="logo">StyleMate</h2>

        <input
          type="text"
          placeholder="Search your wardrobe..."
          className="search"
        />

        <div className="nav-right">
          <button className="notification">♧</button>
          <div className="profile">S</div>
        </div>

      </header>


      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>

        <nav>
          <ul>

            <li>
              <NavLink
                to="/"
                end
                onClick={() => setSidebarOpen(false)}
              >
                Dashboard
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/wardrobe"
                onClick={() => setSidebarOpen(false)}
              >
                My Wardrobe
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/outfit-creator"
                onClick={() => setSidebarOpen(false)}
              >
                Outfit Creator
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/weekly-planner"
                onClick={() => setSidebarOpen(false)}
              >
                Weekly Planner
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/wear-tracker"
                onClick={() => setSidebarOpen(false)}
              >
                Wear Tracker
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/favorites"
                onClick={() => setSidebarOpen(false)}
              >
                Favorites
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/settings"
                onClick={() => setSidebarOpen(false)}
              >
                Settings
              </NavLink>
            </li>

          </ul>
        </nav>

        {/* Logout Button */}
        <button
          className="logout"
          onClick={() => {
            setSidebarOpen(false)
            handleLogout()
          }}
        >
          Logout
        </button>

      </aside>


      {/* Page Content */}
      <main className="main-content">
        <Outlet />
      </main>

    </div>
  )
}


// Main App Component
function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Public Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        {/* Protected Pages */}
        <Route element={<ProtectedRoute />}>

          <Route element={<AppLayout />}>

            <Route path="/" element={<Dashboard />} />

            <Route path="/wardrobe" element={<MyWardrobe />} />

            <Route path="/outfit-creator" element={<OutfitCreator />} />

            <Route path="/weekly-planner" element={<WeeklyPlanner />} />

            <Route path="/wear-tracker" element={<WearTracker />} />

            <Route path="/favorites" element={<Favorites />} />

            <Route path="/settings" element={<Settings />} />

          </Route>

        </Route>

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>

    </BrowserRouter>

  )
}

export default App
