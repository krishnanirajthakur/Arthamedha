// Smart Insights Engine - Simple language only
export const generateInsights = (userData, analysis) => {
  const insights = []

  const income = parseInt(userData.monthlyIncome) || 0
  const expenses = parseInt(userData.monthlyExpenses) || 0
  const savings = parseInt(userData.savings) || 0
  const investments = parseInt(userData.investments) || 0

  // Savings insight
  const monthlySavings = income - expenses
  if (monthlySavings <= 0) {
    insights.push("Your expenses are higher than income. Try tracking small daily spends.")
  } else if (monthlySavings < income * 0.1) {
    insights.push("You save less than 10% of income. Even ₹500 more helps.")
  } else {
    insights.push("Good job saving regularly!")
  }

  // Emergency fund
  const monthsCoverage = expenses > 0 ? savings / expenses : 0
  if (monthsCoverage < 3) {
    insights.push("Build emergency money for 3-6 months expenses first.")
  } else if (monthsCoverage < 6) {
    insights.push("Your emergency fund covers medium term. Good!")
  }

  // Investments
  if (investments === 0) {
    insights.push("Start small investments to grow your money.")
  } else if (investments < monthlySavings * 0.3) {
    insights.push("Put more savings into investments for growth.")
  }

  // Health score
  if (analysis?.healthScore < 50) {
    insights.push("Small changes can improve your money situation quickly.")
  } else if (analysis?.healthScore >= 80) {
    insights.push("Excellent financial habits! Keep it up.")
  }

  // Goal specific
  if (userData.goal === 'emergency') {
    insights.push("Focus on emergency fund - it's your safety net.")
  } else if (userData.goal === 'house') {
    insights.push("House goal is great! Stay consistent with savings.")
  }

  return insights.slice(0, 5) // Max 5
}

