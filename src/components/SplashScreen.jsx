import { useState, useEffect } from 'react'

const LOADING_MESSAGES = [
  "Loading your data...",
  "Preparing insights...",
  "Generating roadmap...",
  "Almost ready...",
  "Optimizing for you..."
]

const SplashScreen = ({ onReady }) => {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [showSpinner, setShowSpinner] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length)
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    // Simulate real async loading completion (called by parent)
    const timeout = setTimeout(() => {
      setShowSpinner(false)
    }, 500)
    
    return () => clearTimeout(timeout)
  }, [])

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 z-50 flex items-center justify-center overflow-hidden">
      <div className="text-center">
        {/* Logo */}
        <div className="w-32 h-32 bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-2xl shadow-emerald-500/30 animate-pulse">
          <span className="text-4xl font-black text-white drop-shadow-lg">A</span>
        </div>

        {/* App Name */}
        <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent mb-4 drop-shadow-2xl">
          Arthmedha
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-slate-400 font-medium mb-8 animate-pulse">
          Your Financial Brain, Offline
        </p>

        {/* Loading Messages */}
        <div className="animate-fade-in-up">
          <p className="text-lg md:text-xl text-slate-300 mb-4 font-medium tracking-wide">
            {LOADING_MESSAGES[currentMessageIndex]}
          </p>
          
          {/* Dots Animation */}
          <div className="flex justify-center space-x-1">
            <div className={`w-2.5 h-2.5 rounded-full ${showSpinner ? 'bg-emerald-400 animate-bounce' : 'bg-slate-600'}`} />
            <div className={`w-2.5 h-2.5 rounded-full animate-bounce ${showSpinner ? 'bg-teal-400 delay-150' : 'bg-slate-600 delay-150'}`} />
            <div className={`w-2.5 h-2.5 rounded-full animate-bounce ${showSpinner ? 'bg-blue-400 delay-300' : 'bg-slate-600 delay-300'}`} />
          </div>
        </div>

        {/* Subtle background animation */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-2000" />
        </div>
      </div>
    </div>
  )
}

export default SplashScreen

