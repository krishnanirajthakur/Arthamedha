import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../../components/Card'
import Button from '../../components/Button'
import Input from '../../components/Input'
import ProgressBar from '../../components/ProgressBar'
import { compareTaxRegimes } from './taxCalculator'

const TaxWizard = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [yearlyIncome, setYearlyIncome] = useState('')
  const [deductions, setDeductions] = useState({
    investments: '',
    healthInsurance: '',
    homeLoanInterest: '',
    other: ''
  })
  const [result, setResult] = useState(null)
  const steps = 3

  const totalDeductions = parseInt(deductions.investments) || 0 +
    parseInt(deductions.healthInsurance) || 0 +
    parseInt(deductions.homeLoanInterest) || 0 +
    parseInt(deductions.other) || 0

  const handleNext = () => {
    if (step === 1 && !yearlyIncome) return

    if (step === 1) {
      setStep(2)
    } else if (step === 2) {
      const comparison = compareTaxRegimes(parseInt(yearlyIncome), totalDeductions)
      setResult(comparison)
      setStep(3)
    } else {
      // Finish
    }
  }

  const resetForm = () => {
    setStep(1)
    setYearlyIncome('')
    setDeductions({ investments: '', healthInsurance: '', homeLoanInterest: '', other: '' })
    setResult(null)
  }

  return (
    <div className="min-h-screen pt-12 pb-20 px-4 sm:px-6">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-12">
          <ProgressBar current={step} total={steps} />
          <p className="text-sm text-slate-400 mt-2">Step {step} of {steps}</p>
        </div>

        <Card className="animate-fade-in">
          {step === 1 && (
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6 text-slate-200">What's your yearly income?</h2>
              <p className="text-slate-400 mb-8 text-lg">Salary + business income (₹)</p>
              <Input
                type="number"
                placeholder="750000"
                value={yearlyIncome}
                onChange={(e) => setYearlyIncome(e.target.value)}
                className="w-full text-2xl py-8 text-center mb-4"
              />
              <p className="text-sm text-slate-500">Example: ₹6 lakh for ₹50k monthly salary</p>
            </div>
          )}

          {step === 2 && (
            <>
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-200 mb-4">Money you invest to save tax</h2>
                <p className="text-slate-400 text-lg">PPF, insurance, home loan, etc. (₹)</p>
                <p className="text-emerald-400 font-bold text-xl mt-2">
                  Total: ₹{totalDeductions.toLocaleString()}
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <Input
                  label="Investments (PPF/EPF/ELSS)"
                  type="number"
                  placeholder="0"
                  value={deductions.investments}
                  onChange={(e) => setDeductions({...deductions, investments: e.target.value})}
                />
                <Input
                  label="Health Insurance"
                  type="number"
                  placeholder="0"
                  value={deductions.healthInsurance}
                  onChange={(e) => setDeductions({...deductions, healthInsurance: e.target.value})}
                />
                <Input
                  label="Home Loan Interest"
                  type="number"
                  placeholder="0"
                  value={deductions.homeLoanInterest}
                  onChange={(e) => setDeductions({...deductions, homeLoanInterest: e.target.value})}
                />
                <Input
                  label="Other deductions"
                  type="number"
                  placeholder="0"
                  value={deductions.other}
                  onChange={(e) => setDeductions({...deductions, other: e.target.value})}
                />
              </div>
            </>
          )}

          {step === 3 && result && (
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-8 text-slate-200">Best Tax Option for You</h2>
              
              {/* Big Result */}
              <div className={`p-8 rounded-3xl mb-8 shadow-2xl text-white text-center ${
                result.betterOption === 'Old' 
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-500/50' 
                  : 'bg-gradient-to-r from-blue-500 to-indigo-500 shadow-blue-500/50'
              }`}>
                <p className="text-lg opacity-90 mb-2">Choose {result.betterOption} Regime</p>
                <p className="text-5xl font-black mb-2">₹{result[result.betterOption.toLowerCase() + 'Tax'].toLocaleString()}</p>
                <p className="text-2xl opacity-90">
                  You save ₹{result.savings.toLocaleString()} vs other option
                </p>
              </div>

              {/* Comparison */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Card className="p-6 text-center">
                  <h4 className="font-bold text-slate-200 mb-4">Old Regime</h4>
                  <p className="text-3xl font-black text-orange-400 mb-2">
                    ₹{result.oldTax.totalTax.toLocaleString()}
                  </p>
                  <p className="text-sm text-slate-400">With your investments</p>
                </Card>
                <Card className="p-6 text-center">
                  <h4 className="font-bold text-slate-200 mb-4">New Regime</h4>
                  <p className="text-3xl font-black text-blue-400 mb-2">
                    ₹{result.newTax.totalTax.toLocaleString()}
                  </p>
                  <p className="text-sm text-slate-400">Simpler but fewer benefits</p>
                </Card>
              </div>

              {/* Recommendation */}
              <Card className="mb-8 p-6">
                <h4 className="font-bold text-xl text-slate-200 mb-4">Why this option?</h4>
                <p className="text-lg text-slate-300">{result.recommendation}</p>
              </Card>

              <Button className="w-full text-lg py-6 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-xl" onClick={resetForm}>
                Try Different Numbers
              </Button>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-4 mt-12 pt-8 border-t border-slate-700">
            <Button variant="secondary" onClick={() => navigate('/dashboard')} className="flex-1">
              Dashboard
            </Button>
            <Button 
              onClick={handleNext}
              disabled={step === 1 && !yearlyIncome}
              className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
            >
              {step === 3 ? 'Done' : 'Next'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default TaxWizard

