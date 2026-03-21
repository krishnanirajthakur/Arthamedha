export const goalAgent = (userData) => {
  const hasGoal = userData.goal && userData.goal.trim()

  if (!hasGoal) {
    return {
      message: 'No goals set yet.',
      recommendations: [
        'Start with emergency fund (6 months expenses)',
        'Common goals: house, child education, retirement'
      ]
    }
  }

  const goalMessages = {
    emergency: 'Great choice! Emergency fund protects you from surprises.',
    house: 'House goal is excellent long-term planning.',
    retirement: 'Smart thinking ahead for comfortable future.',
    default: `Your "${userData.goal}" goal looks good!`
  }

  return {
    message: goalMessages[userData.goal] || goalMessages.default,
    recommendations: ['Stay consistent with your savings plan']
  }
}
