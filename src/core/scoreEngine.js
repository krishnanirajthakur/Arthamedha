export const calculate6DScore = (userData, analysis) => {
  const scores = {}

  // 1. Emergency Fund (30%)
  const income = parseInt(userData.monthlyIncome) || 0
  const expenses = parseInt(userData.monthlyExpenses) || 0
  const savings = parseInt(userData.savings) || 0
  const monthsCoverage = expenses > 0 ? savings / expenses : 0
  scores.emergency = Math.min(100, Math.max(0, (monthsCoverage / 6) * 100))
  
  // 2. Debt Control (15%)
  const spendingRatio = income > 0 ? expenses / income : 1
  scores.debt = Math.max(0, 100 - (spendingRatio * 100))

  // 3. Investments (20%)
  const investments = parseInt(userData.investments) || 0
  const investScore = income > 0 ? Math.min(100, (investments / income) * 200) : 0
  scores.investments = investScore

  // 4. Tax Optimization (10%)
  scores.tax = analysis?.estimatedTax && income > 0 
    ? Math.max(0, 100 - ((analysis.estimatedTax / (income * 12)) * 100))
    : 50

  // 5. Retirement Progress (15%)
  scores.retirement = analysis.healthScore > 70 ? 80 : 40

  // 6. Insurance (10%) - Basic placeholder
  scores.insurance = 50 // Improve with future questions

  // Weighted total
  const totalScore = 
    scores.emergency * 0.3 +
    scores.debt * 0.15 +
    scores.investments * 0.2 +
    scores.tax * 0.1 +
    scores.retirement * 0.15 +
    scores.insurance * 0.1

  return {
    scores,
    totalScore: Math.round(totalScore),
    strengths: Object.entries(scores)
      .filter(([key, score]) => score >= 70)
      .map(([key, score]) => key),
    weaknesses: Object.entries(scores)
      .filter(([key, score]) => score < 50)
      .map(([key, score]) => key)
  }
}

