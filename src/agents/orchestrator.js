
import { getProfiles, getActiveProfileData } from '../services/profileService'
import { behaviorAgent, riskAgent, goalAgent, taxAgent } from './index.js'
import { generateRoadmap } from './roadmapAgent.js'

const AUDIT_KEY = 'arth_audit_trail'

const logStep = (step, input, output, reason) => {
  const trail = JSON.parse(localStorage.getItem(AUDIT_KEY) || '[]')
  trail.push({
    step,
    input,
    output,
    reason,
    timestamp: new Date().toISOString()
  })
  localStorage.setItem(AUDIT_KEY, JSON.stringify(trail.slice(-50))) // Keep last 50
}

export const runAgenticWorkflow = async () => {
  const trail = []
  
  try {
    // Step 1: Validate data
    const profile = getActiveProfileData()
    logStep('Validation', {}, profile, 'Retrieved active profile data')
    
    if (!profile || !profile.monthlyIncome) {
      return {
        status: 'error',
        message: 'Complete your profile first',
        trail: trail
      }
    }

    // Step 2: Financial health analysis
    const behavior = behaviorAgent(profile)
    logStep('Behavior Analysis', profile, behavior, 'Calculated spending rate and saver status')

    const risk = riskAgent(profile)
    logStep('Risk Assessment', profile, risk, 'Evaluated emergency fund coverage')

    const goal = goalAgent(profile)
    logStep('Goal Analysis', profile, goal, 'Reviewed user goals')

    const tax = taxAgent(profile)
    logStep('Tax Analysis', profile, tax, `Calculated tax for ₹${profile.monthlyIncome * 12} annual income`)

    // Step 3: Problem detection
    const problems = []
    if (behavior.status === 'High Spender') problems.push('High spending rate')
    if (risk.riskLevel === 'High') problems.push('Low emergency fund')
    if (!profile.goal) problems.push('No financial goal')
    
    logStep('Problem Detection', {behavior, risk, goal}, problems, `${problems.length} issues detected`)

    // Step 4: Health score
    let score = 100
    if (behavior.status === 'High Spender') score -= 30
    if (risk.riskLevel === 'High') score -= 25
    if (!profile.goal) score -= 15
    
    score = Math.max(0, Math.min(100, score))

    // Step 5: Roadmap
    const roadmap = generateRoadmap(profile)
    logStep('Roadmap Generation', profile, roadmap.slice(0, 2), 'Generated 12-month execution plan')

    // Step 6: Final recommendations
    const recommendations = []
    if (problems.length > 0) {
      recommendations.push('Focus on ' + problems[0])
    }
    recommendations.push(`Your health score: ${score}%`)

    return {
      status: 'success',
      score,
      problems,
      recommendations,
      roadmap,
      auditTrail: trail,
      completedSteps: 6
    }
  } catch (error) {
    logStep('Workflow Error', {}, error, error.message)
    return {
      status: 'error',
      message: 'Workflow failed. Try completing your profile.',
      trail
    }
  }
}

