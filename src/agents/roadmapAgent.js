export const generateRoadmap = (userData, analysis) => {
  const income = parseInt(userData.monthlyIncome) || 0
  const expenses = parseInt(userData.monthlyExpenses) || 0
  const savings = income - expenses
  const roadmap = []

  // Month 1: Basics
  roadmap.push({
    month: 1,
    actions: [
      `Save ₹${Math.round(savings * 0.8)} this month`,
      'Download expense tracker app',
      'Review 3 biggest expenses'
    ],
    reason: 'Build saving habit first'
  })

  // Month 2-3: Emergency fund
  const targetEmergency = expenses * 3
  roadmap.push({
    month: 2,
    actions: [
      `Build emergency fund → Target ₹${targetEmergency.toLocaleString()}`,
      'Open savings account (4% interest)'
    ],
    reason: 'Safety net before investing'
  })

  // Month 4+: Investments
  if (analysis.healthScore > 60) {
    roadmap.push({
      month: 4,
      actions: [
        'Start SIP ₹2000 in mutual fund',
        'Choose index fund for beginners'
      ],
      reason: 'Good foundation, time to grow money'
    })
  }

  // Goal-specific
  if (userData.goal === 'emergency') {
    roadmap.push({
      month: 6,
      actions: [
        `Emergency fund complete: ₹${targetEmergency.toLocaleString()}`,
        'Review and celebrate!'
      ]
    })
  }

  return {
    roadmap,
    totalMonths: roadmap.length,
    priority: analysis.healthScore < 50 ? 'urgent' : 'steady'
  }
}

