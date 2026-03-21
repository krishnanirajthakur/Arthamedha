// Secure PIN Storage (hashed)
const PIN_KEY = 'arth_pin_hash'

const simpleHash = (pin) => {
  // Simple hash for 4-digit PIN (not cryptographic but good enough for PWA)
  let hash = 0
  for (let i = 0; i < pin.length; i++) {
    const char = pin.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return Math.abs(hash).toString().slice(-8)
}

export const setPin = (pin) => {
  if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
    throw new Error('PIN must be 4 digits')
  }
  localStorage.setItem(PIN_KEY, simpleHash(pin))
  return true
}

export const verifyPin = (pin) => {
  const stored = localStorage.getItem(PIN_KEY)
  if (!stored) return false
  return simpleHash(pin) === stored
}

export const isPinSet = () => {
  return !!localStorage.getItem(PIN_KEY)
}

export const clearPin = () => {
  localStorage.removeItem(PIN_KEY)
}

