import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import AIAdvisor from './features/aiAdvisor/AIAdvisor'
import TaxWizard from './features/tax/TaxWizard'
import './index.css'
import FirePlanner from './features/firePlanner/FirePlanner'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
<Route path="/fire-planner" element={<FirePlanner />} />
<Route path="/ai-advisor" element={<AIAdvisor />} />
          <Route path="/tax" element={<TaxWizard />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

