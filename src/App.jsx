import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import Profiles from './pages/Profiles'
import Roadmap from './pages/Roadmap'
import AIAdvisor from './features/aiAdvisor/AIAdvisor'
import TaxWizard from './features/tax/TaxWizard'
import './index.css'
import FirePlanner from './features/firePlanner/FirePlanner'
import SplashScreen from './components/SplashScreen'
import { getProfiles } from './services/profileService'


function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadAppData = async () => {
      try {
        // Load profiles
        const profiles = getProfiles()
        
        // Preload common data (1s max)
        await new Promise(resolve => setTimeout(resolve, Math.random() * 800 + 400))
      } catch (error) {
        console.error('App load error:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadAppData()
  }, [])

  if (isLoading) {
    return <SplashScreen />
  }

  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profiles" element={<Profiles />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/fire-planner" element={<FirePlanner />} />
          <Route path="/ai-advisor" element={<AIAdvisor />} />
          <Route path="/tax" element={<TaxWizard />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

