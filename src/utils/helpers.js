export const formatRupees = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumSignificantDigits: 3
  }).format(amount)
}

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

export const getStatusColor = (status) => {
  const colors = {
    'Good Saver': 'emerald',
    'Balanced': 'yellow',
    'High Spender': 'red',
    'Low': 'emerald',
    'Medium': 'yellow',
    'High': 'orange'
  }
  return colors[status] || 'slate'
}

