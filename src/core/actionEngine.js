export const generateActions = (userData, analysis, scores) => {
  const actions = []

  // Emergency fund action
  const expenses = parseInt(userData.monthlyExpenses) || 0
  const savings = parseInt(userData.savings) || 0
  const emergencyTarget = expenses * 6
  if (scores.scores.emergency < 70) {
    const monthlySave = Math.ceil((emergencyTarget - savings) / 12)
    actions.push({
      priority: 'high',
      action: `Save ₹${monthlySave.toLocaleString()}/month towards emergency fund`,
      target: `₹${emergencyTarget.toLocaleString()} total`,
      reason: '3-6 months expenses for safety',
      dataUsed: `current savings: ₹${savings}, expenses: ₹${expenses}`
    })
  }

  // Investment action
  const income = parseInt(userData.monthlyIncome) || 0
  if (scores.scores.investments < 50 && income > expenses * 1.2) {
    const sipAmount = Math.round((income - expenses) * 0.5)
    actions.push({
      priority: 'medium',
      action: `Start SIP with ₹${sipAmount.toLocaleString()} monthly`,
      target: 'Index fund / Mutual fund',
      reason: 'Grow money instead of saving only',
      dataUsed: `surplus money: ₹${(income - expenses).toLocaleString()}`
    })
  }

  // Spending action
  if (analysis.spendingStatus === 'High Spender') {
    actions.push({
      priority: 'high',
      action: 'Cut 2 non-essential expenses (coffee, eating out)',
      target: 'Save ₹2000 extra',
      reason: 'Small changes = big results',
      dataUsed: `spending 80%+ of income`
    })
  }

  // Tax action
  if (scores.scores.tax < 60) {
    actions.push({
      priority: 'medium',
      action: 'Invest ₹5000 in PPF this month',
      target: 'Up to ₹1.5 lakh / year tax free',
      reason: 'Immediate tax saving',
      dataUsed: `low tax optimization score`
    })
  }

  return actions.slice(0, 5) // Top 5
}

