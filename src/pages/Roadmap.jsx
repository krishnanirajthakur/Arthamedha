import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'
import { getActiveProfileData, getProfiles } from '../services/profileService'
import { generateRoadmap } from '../agents/roadmapAgent'
import { runFinancialAnalysis } from '../core/financialBrain'
import { formatRupees } from '../utils/helpers' 

const Roadmap = () => {
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [roadmap, setRoadmap] = useState([])
  const [progress, setProgress] = useState(0)

  const ROADMAP_KEY = 'arth_roadmap_progress'

  useEffect(() => {
    const data = getActiveProfileData()
    if (!data) {
      navigate('/profiles')
      return
    }

    setProfile(data)
    const result = runFinancialAnalysis(data)
    setAnalysis(result)

    const plan = generateRoadmap(data, result)
    const savedProgress = JSON.parse(localStorage.getItem(ROADMAP_KEY) || '{}')
    const roadmapWithProgress = plan.roadmap.map(month => ({
      ...month,
      actions: month.actions.map(action => ({
        ...action,
        completed: savedProgress[`month${month.month}`]?.completed || false
      }))
    }))

    setRoadmap(roadmapWithProgress)
    calculateProgress(roadmapWithProgress)
  }, [])

  const calculateProgress = (roadmapData) => {
    const totalActions = roadmapData.reduce((sum, month) => sum + month.actions.length, 0)
    const completedActions = roadmapData.reduce((sum, month) => {
      return sum + month.actions.filter(a => a.completed).length
    }, 0)
    setProgress(totalActions > 0 ? (completedActions / totalActions) * 100 : 0)
  }

  const toggleAction = (monthIndex, actionIndex) => {
    const newRoadmap = [...roadmap]
    newRoadmap[monthIndex].actions[actionIndex].completed = !newRoadmap[monthIndex].actions[actionIndex].completed
    
    // Save progress
    const progress = {}
    newRoadmap.forEach((month, monthIdx) => {
      progress[`month${month.month}`] = { completed: month.actions.map(a => a.completed) }
    })
    localStorage.setItem(ROADMAP_KEY, JSON.stringify(progress))
    
    setRoadmap(newRoadmap)
    calculateProgress(newRoadmap)
  }

  const editAction = (monthIndex, actionIndex, newTitle) => {
    const newRoadmap = [...roadmap]
    newRoadmap[monthIndex].actions[actionIndex].title = newTitle
    setRoadmap(newRoadmap)
  }

  const addCustomAction = (monthIndex) => {
    const newRoadmap = [...roadmap]
    newRoadmap[monthIndex].actions.push({
      title: 'Custom action',
      completed: false,
      type: 'custom',
      editable: true
    })
    setRoadmap(newRoadmap)
  }

  if (!profile) return <div>Loading...</div>

  const statusText = progress > 80 ? 'On Track! 🎉' : progress > 50 ? 'Good Progress ✅' : 'Get Started 🚀'

  return (
    <div className="min-h-screen pt-16 pb-20 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <Button variant="secondary" onClick={() => navigate('/dashboard')} className="mb-4">
            ← Back
          </Button>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400 bg-clip-text text-transparent mb-4">
            12-Month Plan
          </h1>
          <div className="flex items-center justify-center mb-8">
            <div className="w-full max-w-md">
              <div className="flex justify-between text-sm text-slate-400 mb-2">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-4">
                <div 
                  className={`h-4 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all duration-1000 ${
                    progress > 80 ? 'shadow-emerald-500/50' : 'shadow-blue-500/50'
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
          <p className="text-2xl text-slate-300 font-semibold">{statusText}</p>
        </div>

        {/* Timeline */}
        <div className="space-y-4 max-h-[70vh] overflow-y-auto">
          {roadmap.map((month, monthIndex) => (
            <div key={month.month} className="relative">
              {/* Month Header */}
              <div className="flex items-center mb-4 pr-8">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl mr-4 shadow-lg">
                  M{month.month}
                </div>
                <h3 className="text-2xl font-bold text-slate-200 flex-1">{month.month === 1 ? 'This Month' : `Month ${month.month}`}</h3>
                <Button size="sm" variant="secondary" onClick={() => addCustomAction(monthIndex)}>
                  +
                </Button>
              </div>

              {/* Actions */}
              <div className="space-y-3 pl-12 pr-4">
                {month.actions.map((action, actionIndex) => (
                  <div key={actionIndex} className={`p-4 rounded-xl border transition-all cursor-pointer group ${
                    action.completed 
                      ? 'bg-emerald-500/20 border-emerald-500/40 shadow-md shadow-emerald-500/25' 
                      : 'bg-slate-800/50 border-slate-700/50 hover:bg-slate-800 hover:border-slate-600'
                  }`}>
                    <div className="flex items-start space-x-4">
                      <label className="flex items-center space-x-3 cursor-pointer w-full group">
                        <input
                          type="checkbox"
                          checked={action.completed}
                          onChange={() => toggleAction(monthIndex, actionIndex)}
                          className="w-6 h-6 rounded-lg text-emerald-500 focus:ring-emerald-500 focus:ring-2 bg-slate-800 border-slate-600"
                        />
                        <span className={`font-medium text-lg flex-1 pr-4 ${action.completed ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                          {action.title}
                        </span>
                      </label>
                      {!action.completed && (
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation()
                            const newTitle = prompt('Edit action:', action.title)
                            if (newTitle) editAction(monthIndex, actionIndex, newTitle)
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded-lg"
                        >
                          ✏️
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button onClick={() => navigate('/profiles')} size="lg" className="w-full max-w-md mx-auto py-6 text-xl">
            Switch Profile
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Roadmap

