// Indian Income Tax - Old vs New Regime FY 2024-25 (Offline)
export const calculateOldTax = (income, deductions = 0) => {
  const standardDeduction = 50000
  const taxableIncome = Math.max(0, income - deductions - standardDeduction)
  let tax = 0
  const breakdown = []

  const slabs = [
    { upper: 250000, rate: 0 },
    { upper: 500000, rate: 0.05 },
    { upper: 1000000, rate: 0.20 },
    { upper: Infinity, rate: 0.30 }
  ]

  let remaining = taxableIncome
  slabs.forEach((slab, index) => {
    const lower = index === 0 ? 0 : slabs[index - 1].upper
    const slabSize = slab.upper - lower
    const taxedAmount = Math.min(remaining, slabSize)
    const slabTax = taxedAmount * slab.rate
    if (slabTax > 0) {
      breakdown.push({
        range: `₹${lower.toLocaleString()}-₹${slab.upper.toLocaleString()}`,
        tax: Math.round(slabTax)
      })
    }
    tax += slabTax
    remaining -= taxedAmount
  })

  // 4% Cess
  tax *= 1.04
  tax = Math.round(tax)

  return {
    totalTax: tax,
    taxableIncome,
    breakdown,
    cess: Math.round(tax * 0.04 / 1.04)
  }
}

export const calculateNewTax = (income) => {
  const standardDeduction = 50000
  const taxableIncome = Math.max(0, income - standardDeduction)
  let tax = 0
  const breakdown = []

  const slabs = [
    { upper: 300000, rate: 0 },
    { upper: 600000, rate: 0.05 },
    { upper: 900000, rate: 0.10 },
    { upper: 1200000, rate: 0.15 },
    { upper: 1500000, rate: 0.20 },
    { upper: Infinity, rate: 0.30 }
  ]

  let remaining = taxableIncome
  slabs.forEach((slab, index) => {
    const lower = index === 0 ? 0 : slabs[index - 1].upper
    const slabSize = slab.upper - lower
    const taxedAmount = Math.min(remaining, slabSize)
    const slabTax = taxedAmount * slab.rate
    if (slabTax > 0) {
      breakdown.push({
        range: `₹${lower.toLocaleString()}-₹${slab.upper.toLocaleString()}`,
        tax: Math.round(slabTax)
      })
    }
    tax += slabTax
    remaining -= taxedAmount
  })

  // Section 87A rebate if taxable <= 7L
  if (taxableIncome <= 700000) {
    tax = 0
    breakdown.push({ range: 'Rebate u/s 87A', tax: 0 })
  }

  // 4% Cess
  tax *= 1.04
  tax = Math.round(tax)

  return {
    totalTax: tax,
    taxableIncome,
    breakdown,
    cess: Math.round(tax * 0.04 / 1.04)
  }
}

export const compareTaxRegimes = (income, deductions = 0) => {
  const oldTax = calculateOldTax(income, deductions)
  const newTax = calculateNewTax(income)

  const betterOption = oldTax.totalTax <= newTax.totalTax ? 'Old' : 'New'
  const savings = Math.abs(oldTax.totalTax - newTax.totalTax)

  return {
    oldTax,
    newTax,
    betterOption,
    savings,
    recommendation: getRecommendation(oldTax.totalTax, newTax.totalTax, deductions)
  }
}

const getRecommendation = (oldTax, newTax, deductions) => {
  if (oldTax < newTax) {
    return "Old regime is better because your investments save more tax than new rates."
  } else if (newTax < oldTax) {
    return "New regime gives lower tax. You don't have enough tax-saving investments yet."
  } else {
    return "Both regimes same. Consider new for simplicity."
  }
}

