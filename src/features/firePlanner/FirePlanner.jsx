import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import Card from '../../components/Card'
import Button from '../../components/Button'
import { getAllData } from '../../services/storageService'
import { calculateFIRE, suggestInvestmentIncrease } from './fireUtils'
import { generateProjectionData } from './sipCalculator'

const FirePlanner = () => {
  const navigate = useNavigate()
  const [userData, setUserData] = useState({})
  const [customMonthly, setCustomMonthly] = useState(0)
  const [fireData, setFireData] = useState(null)
  const [projectionData, setProjectionData] = useState([])

  // Load user data
  useEffect(() => {
    const data = getAllData()
    if (Object.keys(data).length === 0) {
      navigate('/onboarding')
      return
    }
    setUserData(data)
  }, [navigate])

  // Calculate FIRE when data changes
  const calculatedFireData = useMemo(() => {
    if (!userData.monthlyIncome || !userData.monthlyExpenses) return null
    return calculateFIRE(userData)
  }, [userData])

  // Update fireData with custom investment
  useEffect(() => {
    if (!calculatedFireData) return

    const monthly = customMonthly || calculatedFireData.monthlyInvestment
    const fireTarget = calculatedFireData.fireTarget
    const riskLevel = userData.riskLevel || 'medium'
    const annualReturn = calculatedFireData.returnRate

    // Recalculate years with custom amount
    let years = 0
    let currentValue = parseInt(userData.savings) || 0
    const monthlyRate = (annualReturn / 100) / 12

    while (currentValue < fireTarget && years < 60) {
      for (let m = 0; m < 12; m++) {
        currentValue = currentValue * (1 + monthlyRate) + monthly
      }
      years++
    }

    const suggested = suggestInvestmentIncrease(monthly, years)

    setFireData({
      ...calculatedFireData,
      monthlyInvestment: monthly,
      yearsToFire: years,
      suggestedInvestment: suggested,
      projectedWealth: Math.round(currentValue)
    })

    // Generate chart data
    setProjectionData(generateProjectionData(monthly, annualReturn, Math.min(40, years + 5)))
  }, [calculatedFireData, customMonthly, userData.savings, userData.riskLevel])

  const handleInvestmentChange = (e) => {
    setCustomMonthly(parseInt(e.target.value) || 0)
  }

  if (!fireData) {
    return (
      <div className="min-h-screen pt-24 pb-20 px-4 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-2xl">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-slate-200 mb-4">Your Future Plan</h1>
          <p className="text-slate-400 mb-8">Complete your profile to see your path to financial freedom</p>
          <Button onClick={() => navigate('/onboarding')} className="max-w-sm mx-auto">
            Complete Profile
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-orange-500 bg-clip-text text-transparent mb-6">
            Your Path to Financial Freedom
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            See how your money grows over time. Small steps today lead to big freedom tomorrow.
          </p>
        </div>

        {/* FIRE Summary */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <Card className="lg:col-span-1 animate-fade-in">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-slate-200 mb-8">Financial Freedom Goal</h2>
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-slate-400 uppercase tracking-wide mb-2">Total Money Needed</p>
                  <p className="text-4xl font-black text-slate-100">{(fireData.fireTarget / 10000000).toLocaleString('en-IN')} Cr</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 uppercase tracking-wide mb-2">Time Needed</p>
                  <p className={`text-4xl font-black ${fireData.yearsToFire <= 15 ? 'text-emerald-400' : fireData.yearsToFire <= 25 ? 'text-yellow-400' : 'text-orange-400'}`}>
                    {fireData.yearsToFire} years
                  </p>
                </div>
                <div className="pt-6 border-t border-slate-700">
                  <p className="text-slate-400 mb-4">Money to invest monthly</p>
                  <div className="flex items-center justify-center space-x-4">
                    <input
                      type="range"
                      min={0}
                      max={Math.max(fireData.monthlyInvestment * 2, 50000)}
                      value={customMonthly || fireData.monthlyInvestment}
                      onChange={handleInvestmentChange}
                      className="w-64 h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                    />
                    <span className="text-2xl font-bold text-purple-400 min-w-[120px]">
                      ₹{fireData.monthlyInvestment.toLocaleString()}
                    </span>
                  </div>
                  {customMonthly > 0 && calculatedFireData && (
                    <p className={`mt-2 text-sm font-semibold ${fireData.yearsToFire < calculatedFireData.yearsToFire ? 'text-emerald-400' : ''}`}>
                      Saves {calculatedFireData.yearsToFire - fireData.yearsToFire} years!
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {/* Yearly Expenses */}
          <Card className="animate-fade-in" style={{animationDelay: '0.2s'}}>
            <h3 className="text-2xl font-bold mb-6 text-slate-200">Why this amount?</h3>
            <div className="space-y-4 text-lg">
              <div className="flex justify-between">
                <span>Your yearly spending:</span>
                <span className="font-bold text-emerald-400">₹{fireData.yearlyExpenses.toLocaleString()}</span>
              </div>
              <div className="p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl border border-blue-500/20">
                <p className="text-slate-300 mb-2">Safe rule: Keep 25 years of expenses</p>
                <p className="text-2xl font-bold text-blue-400">₹{fireData.yearlyExpenses.toLocaleString()} × 25</p>
              </div>
              <p className="text-sm text-slate-400 mt-6 italic">
                "This money lets you live without working forever"
              </p>
            </div>
          </Card>
        </div>

        {/* Wealth Growth Chart */}
        <Card className="mb-16 animate-fade-in">
          <h3 className="text-3xl font-bold mb-8 text-center text-slate-200 flex items-center justify-center gap-3">
            <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            Watch Your Money Grow
          </h3>
          <ResponsiveContainer width="100%" height={500}>
            <LineChart data={projectionData}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(220 20% 15%)" />
              <XAxis 
                dataKey="year" 
                tickLine={false}
                axisLine={false}
                tickMargin={20}
                tick={{ fill: '#94a3b8', fontSize: 14, fontWeight: 500 }}
              />
              <YAxis 
                tickLine={false}
                axisLine={false}
                tickMargin={20}
                tickFormatter={(value) => `₹${(value/10000000).toLocaleString('en-IN')} Cr`}
                tick={{ fill: '#94a3b8', fontSize: 14, fontWeight: 500 }}
              />
              <Tooltip 
                contentStyle={{
                  background: 'hsl(220 25% 10%)',
                  border: '1px solid hsl(220 25% 20%)',
                  borderRadius: '12px'
                }}
                formatter={(value, name) => [
                  name === 'total' ? `₹${value.toLocaleString()}` : `₹${value.toLocaleString()}`,
                  name === 'total' ? 'Total Money' : 'Amount Invested'
                ]}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="invested" 
                name="Amount Invested"
                stroke="#10b981" 
                strokeWidth={3}
                strokeDasharray="5 5"
                dot={false}
                connectNulls={false}
              />
              <Line 
                type="monotone" 
                dataKey="total" 
                name="Total Money (with growth)"
                stroke="#8b5cf6" 
                strokeWidth={4}
                dot={{ fill: '#8b5cf6', strokeWidth: 2 }}
                activeDot={{ r: 8, strokeWidth: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Motivation */}
        <Card className="max-w-2xl mx-auto text-center animate-fade-in">
          <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 p-8 rounded-3xl border border-emerald-500/20">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-2xl shadow-emerald-500/25">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 8l-6-6-4 4" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-emerald-400 mb-4">{fireData.motivation}</h3>
            <p className="text-slate-300 text-lg mb-6">
              Try investing ₹{fireData.suggestedInvestment.toLocaleString()} monthly to reach your goal {fireData.yearsToFire > 20 ? 'much faster' : 'even sooner'}
            </p>
            <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-lg px-12 py-4 shadow-2xl">
              Start Investing Today
            </Button>
          </div>
        </Card>

        <div className="text-center mt-16">
          <Button onClick={() => navigate('/dashboard')} variant="secondary" className="max-w-md mx-auto">
            ← Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}

export default FirePlanner

