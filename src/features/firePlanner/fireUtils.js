// FIRE Calculation Utils - 4% Rule (25x expenses)

export const getReturnRate = (riskLevel) => {
  const rates = {
    'low': 8,
    'medium': 10,
    'high': 12
  }
  return rates[riskLevel] || 10 // default medium
}

export const calculateFIRE = (userData) => {
  const monthlyIncome = parseInt(userData.monthlyIncome) || 0
  const monthlyExpenses = parseInt(userData.monthlyExpenses) || 0
  const currentSavings = parseInt(userData.savings) || 0
  const riskLevel = userData.riskLevel || 'medium'

  const yearlyExpenses = monthlyExpenses * 12
  const fireTarget = yearlyExpenses * 25 // Safe withdrawal rate 4%
  
  const monthlyInvestable = Math.max(0, monthlyIncome - monthlyExpenses)
  const annualReturn = getReturnRate(riskLevel)

  // Solve for years needed: FV equation rearranged
  let years = 0
  let currentValue = currentSavings
  const monthlyRate = (annualReturn / 100) / 12
  
  while (currentValue < fireTarget && years < 60) { // max 60 years
    const monthsInYear = 12
    for (let m = 0; m < monthsInYear; m++) {
      currentValue = currentValue * (1 + monthlyRate) + monthlyInvestable
    }
    years++
  }

  const finalProjection = {
    fireTarget: Math.round(fireTarget),
    yearsToFire: years,
    monthlyInvestment: monthlyInvestable,
    yearlyExpenses,
    projectedWealth: Math.round(currentValue),
    returnRate: annualReturn,
    motivation: getMotivation(years, monthlyInvestable)
  }

  return finalProjection
}

const getMotivation = (years, monthlyInvestment) => {
  if (years <= 10) return '🚀 Amazing! Financial freedom is close!'
  if (years <= 20) return '👍 Great progress! Stay consistent.'
  if (years <= 30) return '💪 Keep going - compound magic works!'
  if (monthlyInvestment <= 0) return '💡 Start saving first to see results.'
  return 'Every rupee counts - future you will thank you!'
}

// Suggest improvement
export const suggestInvestmentIncrease = (currentMonthly, yearsToFire) => {
  const targetMonthly = Math.max(currentMonthly + 2000, currentMonthly * 1.2)
  return targetMonthly
}

