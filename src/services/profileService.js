const PROFILES_KEY = 'arth_profiles'
const ACTIVE_PROFILE_KEY = 'arth_active_profile'

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2)

export const getProfiles = () => {
  try {
    const stored = localStorage.getItem(PROFILES_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export const addProfile = (profileData) => {
  const profiles = getProfiles()
  const newProfile = {
    id: generateId(),
    name: profileData.name || 'New User',
    monthlyIncome: profileData.monthlyIncome || 0,
    monthlyExpenses: profileData.monthlyExpenses || 0,
    savings: profileData.savings || 0,
    investments: profileData.investments || 0,
    goal: profileData.goal || '',
    riskLevel: profileData.riskLevel || 'low',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  
  profiles.unshift(newProfile)
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles))
  setActiveProfile(newProfile.id)
  return newProfile
}

export const updateProfile = (id, updatedData) => {
  const profiles = getProfiles()
  const index = profiles.findIndex(p => p.id === id)
  if (index === -1) return false
  
  profiles[index] = { 
    ...profiles[index], 
    ...updatedData, 
    updatedAt: new Date().toISOString()
  }
  
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles))
  return profiles[index]
}

export const deleteProfile = (id) => {
  const profiles = getProfiles()
  const activeId = getActiveProfile()
  
  if (profiles.length <= 1) return false
  
  const index = profiles.findIndex(p => p.id === id)
  if (index === -1) return false
  
  profiles.splice(index, 1)
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles))
  
  // Switch to first profile if deleted active
  if (activeId === id) {
    setActiveProfile(profiles[0].id)
  }
  
  return true
}

export const setActiveProfile = (id) => {
  localStorage.setItem(ACTIVE_PROFILE_KEY, id)
}

export const getActiveProfile = () => {
  return localStorage.getItem(ACTIVE_PROFILE_KEY)
}

export const getActiveProfileData = () => {
  const id = getActiveProfile()
  const profiles = getProfiles()
  return profiles.find(p => p.id === id) || null
}

