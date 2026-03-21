import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'
import { getAllData } from '../services/storageService'
import { runFinancialAnalysis } from '../core/financialBrain'
import { calculate6DScore } from '../core/scoreEngine'
import { generateActions } from '../core/actionEngine'
import { generateRoadmap } from '../agents/roadmapAgent'
import { initDB } from '../services/indexedDBService'

const Dashboard = () => {
  const navigate = useNavigate()
  const [profile, setProfile] = useState({})
  const [analysis, setAnalysis] = useState(null)
  const [scores, setScores] = useState(null)
  const [actions, setActions] = useState([])
  const [roadmap, setRoadmap] = useState(null)
  const [loading, setLoading] = useState(true)

  const formatRupees = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumSignificantDigits: 3
    }).format(amount)
  }

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const data = getAllData()
        setProfile(data)
        
        if (Object.keys(data).length > 0) {
          // Financial Brain
          const result = runFinancialAnalysis(data)
          setAnalysis(result)

          // 6D Score
          const scoreResult = calculate6DScore(data, result)
          setScores(scoreResult)

          // Actions
          const actionList = generateActions(data, result, scoreResult)
          setActions(actionList)

          // Roadmap
          const roadMap = generateRoadmap(data, result)
          setRoadmap(roadMap)
        }
        
        initDB().catch(console.error)
      } catch (error) {
        console.error('Load error:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-xl text-slate-400">Building your financial plan...</p>
        </div>
      </div>
    )
  }

  if (Object.keys(profile).length === 0) {
    navigate('/onboarding')
    return null
  }

  return (
    <div className="min-h-screen pt-16 pb-20 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Hero Score */}
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent mb-4">
            Your Money Plan
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            {scores ? `Total Score: ${scores.totalScore}/100` : 'Complete profile to see'}
          </p>
        </div>

        {/* 6D Health Bars */}
        {scores && (
          <Card className="animate-fade-in">
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <svg className="w-8 h-8 mr-3 text-blue-400" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              6 Dimensions Score
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(scores.scores).map(([key, score]) => (
                <div key={key} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="capitalize">{key.replace('_', ' ')}</span>
                    <span>{score}/100</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full transition-all duration-500 ${
                        score > 70 ? 'bg-emerald-400' : score > 50 ? 'bg-yellow-400' : 'bg-red-400'
                      }`}
                      style={{ width: `${Math.min(100, score)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Priority Actions */}
        {actions.length > 0 && (
          <Card className="animate-fade-in">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <svg className="w-8 h-8 mr-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Next Actions
            </h3>
            <div className="space-y-4">
              {actions.map((action, index) => (
                <div key={index} className="p-6 rounded-2xl border-l-4 group hover:shadow-xl transition-all bg-gradient-to-r from-slate-800/50 to-slate-900/50 border-emerald-400/50 hover:border-emerald-400">
                  <div className="flex items-start justify-between mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      action.priority === 'high' ? 'bg-red-500/20 text-red-300 border border-red-500/30' : 
                      'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                    }`}>
                      {action.priority.toUpperCase()}
                    </span>
                  </div>
                  <h4 className="font-bold text-xl mb-2">{action.action}</h4>
                  <p className="text-slate-400 mb-4">{action.reason}</p>
                  <details className="text-xs text-slate-500">
                    <summary className="cursor-pointer hover:text-slate-300">Why? Data used</summary>
                    <p className="mt-2">{action.dataUsed}</p>
                  </details>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Roadmap */}
        {roadmap && (
          <Card className="animate-fade-in">
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <svg className="w-8 h-8 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7zM13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              12-Month Roadmap
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
              {roadmap.roadmap.map((month, index) => (
                <div key={index} className="p-6 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-all bg-gradient-to-b from-slate-800/70 to-slate-900/70">
                  <div className="text-3xl font-bold text-blue-400 mb-4">
                    Month {month.month}
                  </div>
                  <ul className="space-y-2">
                    {month.actions.map((act, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="w-5 h-5 text-emerald-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-slate-500 mt-4">{month.reason}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-8 border-t border-slate-700 mt-12">
          <Button onClick={() => navigate('/fire-planner')} className="h-20 p-4 text-lg">Future Plan</Button>
          <Button onClick={() => navigate('/tax')} className="h-20 p-4 text-lg">Tax Help</Button>
          <Button onClick={() => navigate('/ai-advisor')} className="h-20 p-4 text-lg">AI Advisor</Button>
          <Button className="h-20 p-4 text-lg md:col-span-1" onClick={() => console.log('PDF')}>
            📊 Download Plan
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

