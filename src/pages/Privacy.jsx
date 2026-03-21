import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'

const Privacy = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen pt-16 pb-20 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Button variant="secondary" onClick={() => navigate('/')} className="mb-6">
            ← Back to App
          </Button>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Last updated: December 2024
          </p>
        </div>

        <div className="space-y-8 max-h-[80vh] overflow-y-auto [&>section]:py-6 [&>section]:border-b [&>section]:border-slate-800 last:pb-0 last:border-b-0">
          
          <section>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">1. Introduction</h2>
            <p className="text-slate-300 leading-relaxed">
              At Arthamedha ("we", "our", or "us"), we are committed to protecting your privacy. This Privacy Policy explains 
              how we handle data in our offline Progressive Web App. By using Arthamedha, you agree to the practices described here.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">2. No Data Collection (Our Commitment)</h2>
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 mb-4">
              <p className="text-emerald-300 font-semibold text-lg mb-2">
                ✅ We do NOT collect, store, or transmit any personal data to servers
              </p>
              <p className="text-slate-300">
                Arthamedha operates 100% offline. Your financial data never leaves your device. 
                We do not track users, usage, or any identifiable information.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">3. Local Data Storage Only</h2>
            <p className="text-slate-300 leading-relaxed">
              All data (income, expenses, goals, roadmap progress) is stored exclusively on your device using:
            </p>
            <ul className="list-disc list-inside space-y-1 mt-4 text-slate-300 ml-4">
              <li>browser localStorage</li>
              <li>IndexedDB</li>
            </ul>
            <p className="text-slate-400 mt-4 text-sm">
              You have complete control. Clear browser data to delete everything.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">4. No Third-Party Sharing</h2>
            <p className="text-slate-300 leading-relaxed">
              Since no data leaves your device, there is nothing to share. We use no:
            </p>
            <ul className="space-y-1 mt-4 text-slate-300">
              <li>• Third-party analytics (Google Analytics, etc.)</li>
              <li>• Advertising networks</li>
              <li>• Data brokers</li>
              <li>• Cloud services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">5. Security</h2>
            <p className="text-slate-300 leading-relaxed">
              Your data stays secure on your device. We implement device PIN protection and data encryption where available.
            </p>
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mt-4">
              <p className="text-amber-300 text-sm">
                ⚠️ You are responsible for device security. We cannot protect against physical device theft, malware, or unauthorized access.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">6. Data Loss Disclaimer</h2>
            <p className="text-slate-300 leading-relaxed">
              Arthamedha is not responsible for data loss caused by:
            </p>
            <ul className="space-y-1 mt-4 text-slate-300">
              <li>• Device loss or theft</li>
              <li>• Browser cache clearing</li>
              <li>• Device factory reset</li>
              <li>• Software updates</li>
              <li>• User deletion</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">7. Cookies & Tracking</h2>
            <p className="text-slate-300 leading-relaxed">
              Arthamedha uses <strong>no cookies or tracking technologies</strong>. All storage is local browser storage for app functionality only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">8. Children's Privacy</h2>
            <p className="text-slate-300 leading-relaxed">
              Arthamedha is not intended for children under 13 years of age. We do not knowingly collect data from children.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">9. Changes to This Privacy Policy</h2>
            <p className="text-slate-300 leading-relaxed">
              We may update this Privacy Policy from time to time. Changes will be posted here. Continued use constitutes acceptance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">10. Contact Us</h2>
            <p className="text-slate-300 leading-relaxed">
              Questions about privacy? Email us at:
            </p>
            <p className="text-2xl font-bold text-blue-400 mt-2">
              <a href="mailto:support@arthamedha.app" className="hover:text-blue-300 transition-colors">
                support@arthamedha.app
              </a>
            </p>
          </section>

        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-12 border-t border-slate-800">
          <Button 
            onClick={() => navigate('/')}
            className="max-w-sm mx-auto bg-gradient-to-r from-emerald-500 to-teal-500 hover:shadow-emerald-500/50 text-lg px-12 py-6"
          >
            Continue to App
          </Button>
          <p className="text-sm text-slate-600 mt-6">
            © 2024 Arthamedha. All rights reserved. | 100% Offline Privacy Guaranteed.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Privacy

