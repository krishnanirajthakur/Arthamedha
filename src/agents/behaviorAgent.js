export const behaviorAgent = (userData) => {
  const income = parseInt(userData.monthlyIncome) || 0
  const expenses = parseInt(userData.monthlyExpenses) || 0
  const savings = income - expenses
  const spendingRate = income > 0 ? (expenses / income) * 100 : 100

  let status, message, recommendations = []

  if (spendingRate > 80) {
    status = 'High Spender'
    message = '🔴 You spend most of your income. Small changes can make a big difference.'
    recommendations = [
      'Track your daily expenses for 1 week',
      `Try saving just ₹500 more each month`,
      'Review subscriptions and eating out'
    ]
  } else if (spendingRate > 50) {
    status = 'Balanced'
    message = '⚡ Good balance! Room to save a bit more.'
    recommendations = [
      `Increase savings by 5-10% of income`,
      'Automate savings transfers'
    ]
  } else {
    status = 'Good Saver'
    message = '💰 Excellent! You save well regularly.'
    recommendations = [
      'Consider investing some savings',
      'Review if goals need more allocation'
    ]
  }

  return { 
    status, 
    message, 
    recommendations,
    action: recommendations[0],
    reason: `Spending rate: ${spendingRate.toFixed(0)}%`,
    dataUsed: `income: ${income}, expenses: ${expenses}`
  }
}
