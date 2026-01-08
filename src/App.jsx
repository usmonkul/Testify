import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './auth/ProtectedRoute'
import Navbar from './components/Navbar'
import AuthPage from './pages/AuthPage'
import LandingPage from './pages/LandingPage'
import NotFoundPage from './pages/NotFoundPage'
import ResultsPage from './pages/ResultsPage'
import TestPage from './pages/TestPage'
import TestsPage from './pages/TestsPage'
import ReportsPage from './pages/ReportsPage'

function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/tests" element={<TestsPage />} />
          <Route path="/tests/:testId" element={<TestPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/test" element={<Navigate to="/tests/a1c1" replace />} />
          <Route path="/results" element={<ResultsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default App
