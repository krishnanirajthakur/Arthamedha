export const riskAgent = (userData) => {
  const income = parseInt(userData.monthlyIncome) || 0
  const expenses = parseInt(userData.monthlyExpenses) || 0
  const savings = parseInt(userData.savings) || 0
  
  const monthsCoverage = expenses > 0 ? savings / expenses : 0
  let riskLevel, message, recommendations = []

  if (monthsCoverage < 3) {
    riskLevel = 'High'
    message = `⚠️ Risk Alert: You have less than 3 months emergency money.`
    recommendations = [
      `Save ${Math.ceil((3 * expenses - savings))} more for safety`,
      'Build emergency fund before other goals'
    ]
  } else if (monthsCoverage < 6) {
    riskLevel = 'Medium'
    message = `✅ Good: You can survive ${Math.round(monthsCoverage)} months without income.`
    recommendations = ['Aim for 6 months coverage for extra safety']
  } else {
    riskLevel = 'Low'
    message = `🛡️ Safe: You have ${Math.round(monthsCoverage)} months emergency fund.`
    recommendations = ['Perfect! You can focus on other goals now']
  }

  return { riskLevel, message, recommendations }
}
