export const taxAgent = (userData) => {
  const income = parseInt(userData.monthlyIncome) || 0
  const annualIncome = income * 12

  let taxRate = 0
  if (annualIncome <= 300000) taxRate = 0
  else if (annualIncome <= 600000) taxRate = 5
  else if (annualIncome <= 900000) taxRate = 10
  else if (annualIncome <= 1200000) taxRate = 15
  else if (annualIncome <= 1500000) taxRate = 20
  else taxRate = 30

  const estimatedTax = Math.round((annualIncome * taxRate) / 100 / 10000) * 10000

  return {
    estimatedTax,
    message: `Your estimated tax rate: ${taxRate}% (₹${estimatedTax.toLocaleString()}/year)`,
    recommendations: [
      'Use 80C investments (PF, PPF, ELSS) to save tax',
      `Save ₹1.5L/year to reduce taxable income`
    ]
  }
}
