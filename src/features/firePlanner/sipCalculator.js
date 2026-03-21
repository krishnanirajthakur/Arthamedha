// SIP Calculator - Monthly compounding
export const calculateSIP = (monthlyInvestment, annualReturn, years) => {
  const monthlyRate = (annualReturn / 100) / 12
  const totalMonths = years * 12

  if (monthlyRate === 0) {
    return {
      totalInvested: monthlyInvestment * totalMonths,
      totalValue: monthlyInvestment * totalMonths,
      profit: 0
    }
  }

  // FV = P × [{(1 + i)^n - 1} / i] × (1 + i)
  const futureValue = monthlyInvestment * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate)
  
  return {
    totalInvested: monthlyInvestment * totalMonths,
    totalValue: Math.round(futureValue),
    profit: Math.round(futureValue - monthlyInvestment * totalMonths)
  }
}

// Generate chart data for wealth projection
export const generateProjectionData = (monthlyInvestment, annualReturn, maxYears) => {
  const data = []
  for (let year = 1; year <= maxYears; year++) {
    const result = calculateSIP(monthlyInvestment, annualReturn, year)
    data.push({
      year,
      invested: result.totalInvested,
      total: result.totalValue
    })
  }
  return data
}

