import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import { getProfiles, addProfile, updateProfile, deleteProfile, setActiveProfile, getActiveProfile } from '../services/profileService'

const Profiles = () => {
  const navigate = useNavigate()
  const [profiles, setProfiles] = useState([])
  const [activeId, setActiveId] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({ name: '' })
  const [showForm, setShowForm] = useState(false)
  const [newProfileData, setNewProfileData] = useState({ name: '', monthlyIncome: '', monthlyExpenses: '' })

  useEffect(() => {
    const allProfiles = getProfiles()
    setProfiles(allProfiles)
    setActiveId(getActiveProfile())
  }, [])

  const handleAddProfile = () => {
    const profile = addProfile(newProfileData)
    setProfiles(getProfiles())
    setActiveId(profile.id)
    setNewProfileData({ name: '', monthlyIncome: '', monthlyExpenses: '' })
    setShowForm(false)
  }

  const startEdit = (profile) => {
    setEditingId(profile.id)
    setEditData({ name: profile.name })
  }

  const saveEdit = () => {
    updateProfile(editingId, editData)
    setProfiles(getProfiles())
    setEditingId(null)
    setEditData({ name: '' })
  }

  const deleteProfileHandler = (id) => {
    if (profiles.length <= 1) {
      alert('Keep at least one profile')
      return
    }
    if (confirm('Delete this profile? All data will be lost.')) {
      deleteProfile(id)
      setProfiles(getProfiles())
      if (activeId === id) {
        setActiveId(profiles[0]?.id || '')
      }
    }
  }

  const selectProfile = (id) => {
    setActiveProfile(id)
    setActiveId(id)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen pt-16 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
            Profiles
          </h1>
          <p className="text-xl text-slate-400">Manage family finances</p>
        </div>

        {/* New Profile Form */}
        {showForm && (
          <Card className="mb-8 animate-slide-up">
            <h3 className="text-2xl font-bold mb-6">New Profile</h3>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Input
                placeholder="Name"
                value={newProfileData.name}
                onChange={(e) => setNewProfileData({...newProfileData, name: e.target.value})}
              />
              <Input
                type="number"
                placeholder="Monthly Income"
                value={newProfileData.monthlyIncome}
                onChange={(e) => setNewProfileData({...newProfileData, monthlyIncome: e.target.value})}
              />
              <Input
                type="number"
                placeholder="Monthly Expenses"
                value={newProfileData.monthlyExpenses}
                onChange={(e) => setNewProfileData({...newProfileData, monthlyExpenses: e.target.value})}
              />
            </div>
            <div className="flex gap-4">
              <Button onClick={handleAddProfile} className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500">
                Add Profile
              </Button>
              <Button variant="secondary" onClick={() => setShowForm(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </Card>
        )}

        {/* Active Profile Highlight */}
        {profiles.length === 0 && (
          <Card className="text-center py-20">
            <p className="text-2xl text-slate-500 mb-8">No profiles</p>
            <Button onClick={() => setShowForm(true)} className="w-full">
              Create First Profile
            </Button>
          </Card>
        )}

        {/* Profiles List */}
        <div className="space-y-4">
          {profiles.map((profile) => (
            <Card key={profile.id} className="group hover:shadow-xl transition-all relative">
              <div className="flex items-center justify-between pr-20">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mr-4">
                    <span className="font-bold text-white text-lg">
                      {profile.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">{profile.name}</h3>
                    <p className="text-slate-500">
                      ₹{profile.monthlyIncome?.toLocaleString()} income
                    </p>
                  </div>
                </div>
                {activeId === profile.id && (
                  <div className="bg-emerald-500/20 border border-emerald-500/50 px-4 py-2 rounded-xl text-emerald-300 font-semibold">
                    Active
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all flex gap-2">
                <Button 
                  size="sm"
                  onClick={() => selectProfile(profile.id)}
                  className="px-4 py-2 text-xs"
                >
                  Use
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary"
                  onClick={() => startEdit(profile)}
                  className="px-4 py-2 text-xs"
                >
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="destructive"
                  onClick={() => deleteProfileHandler(profile.id)}
                  className="px-4 py-2 text-xs"
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {!showForm && profiles.length > 0 && (
          <div className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full shadow-2xl hover:shadow-emerald-500/50 transition-all flex items-center justify-center text-white text-2xl cursor-pointer z-50" 
            onClick={() => setShowForm(true)}>
            +
          </div>
        )}
      </div>
    </div>
  )
}

export default Profiles

