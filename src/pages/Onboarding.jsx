
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import Input from '../components/Input'
import Button from '../components/Button'
import Card from '../components/Card'
import { saveData } from '../services/storageService'

const STEPS = 4

const Onboarding = () => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    monthlyIncome: '',
    monthlyExpenses: '',
    savings: '',
    investments: '',
    goal: '',
    riskLevel: ''
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Check if user already onboarded
    const existingData = JSON.parse(localStorage.getItem('arth_user_profile') || '{}')
    if (Object.keys(existingData).length > 0) {
      navigate('/dashboard')
    }
  }, [navigate])

  const updateFormData = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const validateStep = () => {
    switch (currentStep) {
      case 1:
        return formData.monthlyIncome && formData.monthlyExpenses
      case 2:
        return true
      case 3:
        return formData.goal
      case 4:
        return formData.riskLevel
      default:
        return false
    }
  }

  const handleNext = async () => {
    if (!validateStep()) return

    setLoading(true)
    
    // Save current step data
    Object.entries(formData).forEach(([key, value]) => {
      if (value) saveData(key, value)
    })

    if (currentStep < STEPS) {
      setCurrentStep(prev => prev + 1)
      setLoading(false)
    } else {
      // Complete onboarding
      setTimeout(() => {
        navigate('/dashboard')
      }, 1000)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const stepConfigs = [
    {
      title: "Tell us about your monthly money",
      description: "How much money comes in and goes out every month?"
    },
    {
      title: "Do you already save or invest?",
      description: "How much money do you put aside each month?"
    },
    {
      title: "What are your goals?",
      description: "What do you want your money to do for you?"
    },
    {
      title: "How comfortable are you with risk?",
      description: "How do you feel about possible ups and downs in your money?"
    }
  ]

  const currentConfig = stepConfigs[currentStep - 1]

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <ProgressBar current={currentStep} total={STEPS} />
          <p className="text-sm text-slate-500 mt-3">
            Step {currentStep} of {STEPS}
          </p>
        </div>

        <Card className="animate-fade-in">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">{currentConfig.title}</h2>
            <p className="text-slate-400 text-lg">{currentConfig.description}</p>
          </div>

          <div className="space-y-6">
            {currentStep === 1 && (
              <>
                <Input
                  label="Monthly Income"
                  helperText="Money you receive every month (salary, business, etc.)"
                  type="number"
                  placeholder="₹25,000"
                  value={formData.monthlyIncome}
                  onChange={(e) => updateFormData('monthlyIncome', e.target.value)}
                  required
                />
                <Input
                  label="Monthly Expenses"
                  helperText="Money you spend every month (rent, food, bills, etc.)"
                  type="number"
                  placeholder="₹18,000"
                  value={formData.monthlyExpenses}
                  onChange={(e) => updateFormData('monthlyExpenses', e.target.value)}
                  required
                />
              </>
            )}

            {currentStep === 2 && (
              <>
                <Input
                  label="Current Savings"
                  helperText="Money you already save each month"
                  type="number"
                  placeholder="₹3,000"
                  value={formData.savings}
                  onChange={(e) => updateFormData('savings', e.target.value)}
                />
                <Input
                  label="Current Investments"
                  helperText="Money you already put in investments"
                  type="number"
                  placeholder="₹0"
                  value={formData.investments}
                  onChange={(e) => updateFormData('investments', e.target.value)}
                />
              </>
            )}

            {currentStep === 3 && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {[
                    { value: 'emergency', label: 'Emergency Fund (6 months expenses)' },
                    { value: 'house', label: 'Buying House' },
                    { value: 'retirement', label: 'Retirement' }
                  ].map((option) => (
                    <Button
                      key={option.value}
                      variant="secondary"
                      fullWidth
                      onClick={() => updateFormData('goal', option.value)}
                      className={formData.goal === option.value ? 'border-blue-400 border-2 bg-blue-500/20' : ''}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
                <Input
                  label="Other goal"
                  helperText="Tell us your specific goal"
                  placeholder="Child education, marriage, etc."
                  value={formData.goal}
                  onChange={(e) => updateFormData('goal', e.target.value)}
                />
              </>
            )}

            {currentStep === 4 && (
              <div className="space-y-4">
                {[
                  { value: 'low', label: 'Low risk - I don\'t want to lose money' },
                  { value: 'medium', label: 'Medium risk - Some risk is okay' },
                  { value: 'high', label: 'High risk - I want high returns' }
                ].map((option) => (
                  <Button
                    key={option.value}
                    variant="secondary"
                    fullWidth
                    onClick={() => updateFormData('riskLevel', option.value)}
                    className={formData.riskLevel === option.value ? 'border-green-400 border-2 bg-green-500/20' : ''}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-4 mt-12">
            <Button
              variant="secondary"
              onClick={handleBack}
              disabled={currentStep === 1}
              className="flex-1"
            >
              Back
            </Button>
            <Button
              onClick={handleNext}
              className="flex-1"
              disabled={!validateStep() || loading}
            >
              {loading ? 'Saving...' : currentStep === STEPS ? 'Finish' : 'Next'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Onboarding

