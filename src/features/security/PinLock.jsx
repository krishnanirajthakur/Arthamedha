import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Button'
import Card from '../../components/Card'
import { setPin, verifyPin, isPinSet, clearPin } from '../../services/pinService'

const PinLock = () => {
  const navigate = useNavigate()
  const [mode, setMode] = useState('verify') // 'verify' or 'set'
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!isPinSet()) {
      setMode('set')
    }
  }, [])

  const handlePinChange = (value) => {
    setPin(value)
    setError('')
  }

  const handleSubmit = async () => {
    if (pin.length !== 4) {
      setError('Enter 4-digit PIN')
      return
    }

    setLoading(true)
    setError('')

    try {
      if (mode === 'set') {
        setPin(pin)
        navigate('/onboarding')
      } else {
        if (verifyPin(pin)) {
          navigate('/dashboard')
        } else {
          setError('Wrong PIN')
        }
      }
    } catch {
      setError('PIN error')
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPin = () => {
    if (confirm('Reset PIN? You will need to re-enter data.')) {
      clearPin()
      setMode('set')
      setPin('')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      <Card className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl mx-auto mb-6 flex items-center justify-center">
            🔒
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Arthmedha</h2>
          <p className="text-slate-400">
            {mode === 'set' ? 'Set your 4-digit PIN' : 'Enter PIN to continue'}
          </p>
        </div>

        <div className="space-y-4 mb-8">
          <div className="relative">
            <input
              type="password"
              maxLength={4}
              value={pin}
              onChange={(e) => handlePinChange(e.target.value.replace(/[^0-9]/g, ''))}
              className="w-full text-center text-4xl font-mono tracking-widest py-8 px-8 bg-slate-800/50 border-2 border-slate-600 rounded-2xl focus:border-blue-500 focus:outline-none transition-all backdrop-blur-sm text-slate-200"
              placeholder="____"
            />
          </div>
          {error && (
            <p className="text-red-400 text-sm text-center animate-pulse">{error}</p>
          )}
        </div>

        <Button 
          onClick={handleSubmit}
          disabled={pin.length !== 4 || loading}
          className="w-full py-4 text-lg font-bold bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 shadow-xl"
        >
          {loading ? '...' : mode === 'set' ? 'Set PIN' : 'Unlock'}
        </Button>

        {mode === 'verify' && (
          <Button 
            variant="ghost"
            onClick={handleForgotPin}
            className="w-full py-3 mt-4 text-slate-400 hover:text-white hover:bg-slate-800/50"
          >
            Forgot PIN? Reset
          </Button>
        )}
      </Card>
    </div>
  )
}

export default PinLock

