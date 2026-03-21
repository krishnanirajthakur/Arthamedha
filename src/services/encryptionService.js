// Simple reversible encryption for financial data
const ENCRYPTION_KEY = 'arthmedha_secure_2024'

// Simple XOR cipher with key rotation (good enough for PWA, not bank level)
export const encryptData = (data) => {
  try {
    const key = ENCRYPTION_KEY
    let result = ''
    for (let i = 0; i < data.length; i++) {
      result += String.fromCharCode(data.charCodeAt(i) ^ key.charCodeAt(i % key.length))
    }
    return btoa(result) // Base64 encode
  } catch {
    return btoa(JSON.stringify(data))
  }
}

export const decryptData = (encrypted) => {
  try {
    const key = ENCRYPTION_KEY
    const decoded = atob(encrypted)
    let result = ''
    for (let i = 0; i < decoded.length; i++) {
      result += String.fromCharCode(decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length))
    }
    return JSON.parse(result)
  } catch {
    try {
      return JSON.parse(atob(encrypted))
    } catch {
      return {}
    }
  }
}

// Wrap storageService
export const secureStorage = {
  saveData: (key, value) => {
    const encrypted = encryptData(JSON.stringify(value))
    return localStorage.setItem(key, encrypted)
  },
  getData: (key) => {
    const encrypted = localStorage.getItem(key)
    if (!encrypted) return null
    return decryptData(encrypted)
  },
  getAllData: () => {
    const allData = {}
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      const encrypted = localStorage.getItem(key)
      if (encrypted) {
        allData[key] = decryptData(encrypted)
      }
    }
    return allData
  }
}

