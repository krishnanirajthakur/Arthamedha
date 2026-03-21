const STORAGE_KEY = 'arth_user_profile'

const safeParse = (str, fallback = {}) => {
  try {
    return str ? JSON.parse(str) : fallback
  } catch {
    console.error('JSON parse error:', str)
    return fallback
  }
}

const safeStringify = (obj) => {
  try {
    return JSON.stringify(obj)
  } catch (error) {
    console.error('JSON stringify error:', error)
    return '{}'
  }
}

export const saveData = (key, value) => {
  try {
    const stored = safeParse(localStorage.getItem(STORAGE_KEY))
    stored[key] = value
    localStorage.setItem(STORAGE_KEY, safeStringify(stored))
    return true
  } catch (error) {
    console.error('Storage save error:', error)
    return false
  }
}

export const getData = (key, defaultValue = null) => {
  try {
    const stored = safeParse(localStorage.getItem(STORAGE_KEY))
    return key in stored ? stored[key] : defaultValue
  } catch (error) {
    console.error('Storage get error:', error)
    return defaultValue
  }
}

export const getAllData = (defaults = {}) => {
  try {
    return { ...defaults, ...safeParse(localStorage.getItem(STORAGE_KEY)) }
  } catch (error) {
    console.error('Storage get all error:', error)
    return defaults
  }
}

export const updateData = (key, updaterFn) => {
  try {
    const stored = safeParse(localStorage.getItem(STORAGE_KEY))
    const currentValue = stored[key]
    const newValue = typeof updaterFn === 'function' ? updaterFn(currentValue) : updaterFn
    stored[key] = newValue
    localStorage.setItem(STORAGE_KEY, safeStringify(stored))
    return true
  } catch (error) {
    console.error('Storage update error:', error)
    return false
  }
}

export const deleteData = (key) => {
  try {
    const stored = safeParse(localStorage.getItem(STORAGE_KEY))
    delete stored[key]
    localStorage.setItem(STORAGE_KEY, safeStringify(stored))
    return true
  } catch (error) {
    console.error('Storage delete error:', error)
    return false
  }
}

export const clearData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch (error) {
    console.error('Storage clear error:', error)
    return false
  }
}
