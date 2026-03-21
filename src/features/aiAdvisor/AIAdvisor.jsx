import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../../components/Card'
import Button from '../../components/Button'
import Input from '../../components/Input'
import { getAllData } from '../../services/storageService'
import { runFinancialAnalysis } from '../../core/financialBrain'
import { getAIResponse, loadChatHistory, saveChatMessage } from './chatEngine'

const AIAdvisor = () => {
  const navigate = useNavigate()
  const [userData, setUserData] = useState({})
  const [analysis, setAnalysis] = useState(null)
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    const data = getAllData()
    if (Object.keys(data).length === 0) {
      navigate('/onboarding')
      return
    }
    setUserData(data)
    const result = runFinancialAnalysis(data)
    setAnalysis(result)

    // Load chat history
    const history = loadChatHistory()
    setMessages(history)
  }, [navigate])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!inputMessage.trim() || loading) return

    const userMsg = inputMessage.trim()
    setMessages(prev => [...prev, { type: 'user', text: userMsg }])
    setInputMessage('')
    setLoading(true)

    // Simulate typing delay
    setTimeout(() => {
      const aiReply = getAIResponse(userMsg, userData, analysis)
      setMessages(prev => [...prev, { type: 'ai', text: aiReply }])
        saveChatMessage([...messages, { type: 'user', text: userMsg }, { type: 'ai', text: aiReply }])
        setLoading(false)
    }, 800)
  }

  const quickActions = [
    "How can I save more?",
    "Tell me about tax",
    "Where should I invest?", 
    "What is my risk level?",
    "What about my goals?",
    "I got bonus ₹25000"
  ]

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-2xl shadow-indigo-500/25">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Your AI Money Helper
          </h1>
          <p className="text-xl text-slate-300">Ask me anything about your money. I'll give simple advice.</p>
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <h3 className="text-xl font-bold mb-6 text-slate-200 flex items-center">
            Quick Questions
            <svg className="w-5 h-5 ml-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="secondary"
                onClick={() => setInputMessage(action)}
                className="h-14 px-6 text-left justify-start hover:bg-white/20 transition-all"
              >
                {action}
              </Button>
            ))}
          </div>
        </Card>

        {/* Chat Container */}
        <Card className="relative h-[600px] md:h-[700px] flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 pr-2 scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-900">
            {messages.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-slate-800 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                  <svg className="w-12 h-12 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-slate-400 text-lg">Start chatting about your money!</p>
                <p className="text-slate-500 mt-2">Try "How can I save more?"</p>
              </div>
            ) : (
              messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-4 rounded-2xl shadow-lg ${
                    msg.type === 'user' 
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-br-sm' 
                      : 'bg-gradient-to-r from-slate-700 to-slate-600 text-slate-100 rounded-bl-sm'
                  }`}>
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))
            )}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gradient-to-r from-slate-700 to-slate-600 text-slate-100 p-4 rounded-2xl rounded-bl-sm max-w-[80%]">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-6 border-t border-slate-700 bg-slate-900/50">
            <div className="flex gap-3">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask about saving, investing, tax..."
                onKeyPress={(e) => e.key === 'Enter' && !loading && handleSend()}
                className="flex-1"
                disabled={loading}
              />
              <Button onClick={handleSend} disabled={!inputMessage.trim() || loading} className="px-8">
                {loading ? '...' : 'Send'}
              </Button>
            </div>
          </div>
        </Card>

        <div className="text-center mt-8">
          <Button onClick={() => navigate('/dashboard')} variant="secondary" className="max-w-sm mx-auto">
            ← Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}

export default AIAdvisor

