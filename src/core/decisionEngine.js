// Decision Engine - Rule-based advice from analysis

export const generateAdvice = (userData, analysis, nlp) => {
  const income = parseInt(userData.monthlyIncome) || 0
  const expenses = parseInt(userData.monthlyExpenses) || 0
  const savings = parseInt(userData.savings) || 0
  const investments = parseInt(userData.investments) || 0
  const monthlySavingsRate = income > 0 ? ((income - expenses) / income * 100) : 0

  const advice = []

  // NLP intent specific advice
  switch (nlp.intent) {
    case 'bonus':
      const bonusAdvice = getBonusAdvice(nlp.amount || 25000)
      advice.push(bonusAdvice)
      break
    case 'save':
      advice.push(getSavingAdvice(monthlySavingsRate, expenses))
      break
    case 'tax':
      advice.push("Use PF, PPF or insurance to save tax. Talk to bank for 80C options.")
      break
    case 'invest':
      advice.push("Start SIP with ₹1000/month in mutual funds. Use apps like Groww or Zerodha.")
      break
    case 'risk':
      advice.push(`Your risk level ${userData.riskLevel || 'medium'}. ${getRiskExplanation(userData.riskLevel)}`)
      break
    case 'goal':
      advice.push(getGoalAdvice(userData.goal))
      break
    case 'emergency':
      advice.push("First build 6 months expenses in savings account.")
      break
    case 'spend':
      advice.push("Track 7 days spending. Cut small daily expenses.")
      break
    default:
      advice.push(getGeneralAdvice(analysis, monthlySavingsRate))
  }

  return advice.slice(0, 2) // Max 2 advices
}

const getBonusAdvice = (amount) => {
  const save = Math.round(amount * 0.5)
  const invest = Math.round(amount * 0.3)
  const spend = amount - save - invest
  return `For ₹${amount.toLocaleString()}: Save ₹${save.toLocaleString()}, Invest ₹${invest.toLocaleString()}, Enjoy ₹${spend.toLocaleString()}.`
}

const getSavingAdvice = (savingsRate, expenses) => {
  if (savingsRate < 10) {
    return "Save 10% minimum. Track small spends like coffee, snacks."
  } else if (savingsRate < 20) {
    return `Good start. Auto transfer ₹${Math.round(expenses * 0.1).toLocaleString()} to savings monthly.`
  }
  return "Excellent saving habit!"
}

const getRiskExplanation = (riskLevel) => {
  const explanations = {
    low: "Safe approach, focus on emergency fund first.",
    medium: "Balanced, good for most people.",
    high: "Growth focused, have 6 months emergency fund ready."
  }
  return explanations[riskLevel] || "Balanced approach."
}

const getGoalAdvice = (goal) => {
  const goalTips = {
    emergency: "Keep in high interest savings account.",
    house: "SIP + FD for 5-10 year goals.",
    retirement: "Mutual funds through SIP."
  }
  return goalTips[goal] || "Stay consistent with monthly savings."
}

const getGeneralAdvice = (analysis, savingsRate) => {
  if (analysis?.healthScore < 50) {
    return "Small daily changes add up big. Start today!"
  }
  return "You're doing great. Keep learning and stay consistent."
}

