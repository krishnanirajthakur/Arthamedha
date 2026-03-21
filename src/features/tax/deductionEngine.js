// Tax Saving Suggestions - Simple language
export const getTaxSavingSuggestions = (income, currentInvestments = 0) => {
  const suggestions = [
    {
      title: "Government Saving Plans (₹1.5 Lakh)",
      description: "Put money in PPF, EPF, ELSS funds, Life insurance premium",
      potentialSaving: Math.round(150000 * 0.3)
    },
    {
      title: "NPS Retirement Plan (₹50K extra)",
      description: "National Pension Scheme gives additional tax benefit",
      potentialSaving: Math.round(50000 * 0.3)
    },
    {
      title: "Health Insurance",
      description: "Buy family health insurance (even ₹5k premium saves tax)",
      potentialSaving: Math.round(25000 * 0.3)
    },
    {
      title: "Home Loan Principal",
      description: "EMI principal repayment (if you have home loan)",
      potentialSaving: "Varies"
    },
    {
      title: "Donations",
      description: "Donate to charity (50% tax saving on amount)",
      potentialSaving: "₹ donated × your tax rate"
    }
  ]

  // Prioritize based on income
  if (income < 1000000) {
    suggestions.unshift({
      title: "Standard Deduction (₹50k)",
      description: "Everyone gets ₹50,000 automatic deduction",
      potentialSaving: 15000
    })
  }

  return suggestions.slice(0, 4)
}

