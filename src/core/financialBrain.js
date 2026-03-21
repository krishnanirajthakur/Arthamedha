import { 
  behaviorAgent, 
  riskAgent, 
  goalAgent, 
  taxAgent 
} from '../agents/index.js'

export const runFinancialAnalysis = (userData) => {
  // Validate input
  if (!userData || Object.keys(userData).length === 0) {
    return {
      healthScore: 0,
      insights: ['Complete your profile to get analysis.'],
      riskLevel: 'unknown',
      recommendations: ['Start by filling your income and expenses.']
    }
  }

  // Run all agents
  const behaviorResult = behaviorAgent(userData)
  const riskResult = riskAgent(userData)
  const goalResult = goalAgent(userData)
  const taxResult = taxAgent(userData)

  // Calculate health score (0-100)
  let score = 100
  
  // Deductions
  if (behaviorResult.status === 'High Spender') score -= 30
  else if (behaviorResult.status === 'Balanced') score -= 15
  
  if (riskResult.riskLevel === 'High') score -= 25
  else if (riskResult.riskLevel === 'Medium') score -= 10
  
  if (!userData.goal) score -= 15
  
  // Clamp between 0-100
  score = Math.max(0, Math.min(100, score))

  // Combine insights
  const insights = [
    behaviorResult.message,
    riskResult.message,
    goalResult.message,
    taxResult.message
  ].filter(Boolean)

  // Recommendations
  const recommendations = [
    ...(behaviorResult.recommendations || []),
    ...(riskResult.recommendations || []),
    ...(goalResult.recommendations || []),
    ...(taxResult.recommendations || [])
  ]

  return {
    healthScore: Math.round(score),
    insights,
    riskLevel: riskResult.riskLevel,
    spendingStatus: behaviorResult.status,
    estimatedTax: taxResult.estimatedTax,
    recommendations: recommendations.slice(0, 3) // Top 3
  }
}
