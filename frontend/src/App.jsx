import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import LandingPage from './pages/Landing/LandingPage'
import AuthPage from './pages/Auth/AuthPage'
import DashboardPage from './pages/Dashboard/DashboardPage'
import PlannerPage from './pages/Dashboard/PlannerPage'
import CommunityPage from './pages/Community/CommunityPage'
import RecipePage from './pages/Recipe/RecipePage'
import SavedPlansPage from './pages/SavedPlans/SavedPlansPage'
import ProtectedRoute from './routes/ProtectedRoute'

const App = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/signup" element={<AuthPage mode="signup" />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/recipes/:id" element={<RecipePage />} />

          {/* Protected routes — require login */}
          <Route path="/dashboard" element={
            <ProtectedRoute><DashboardPage /></ProtectedRoute>
          } />
          <Route path="/planner" element={
            <ProtectedRoute><PlannerPage /></ProtectedRoute>
          } />
          <Route path="/saved-plans" element={
            <ProtectedRoute><SavedPlansPage /></ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
