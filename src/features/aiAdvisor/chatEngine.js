import { parseUserInput } from '../../core/nlpEngine'
import { generateAdvice } from '../../core/decisionEngine'

// Enhanced Offline Chat Engine - NLP + Decision
export const getAIResponse = (message, userData, analysis) => {
  const nlp = parseUserInput(message)
  const advice = generateAdvice(userData, analysis, nlp)
  
  // Add personality to first advice
  let response = advice[0] || "I can help with saving, investing, tax, goals, risk, or bonuses."
  
  // Add follow-up if bonus
  if (nlp.intent === 'bonus') {
    response += " Want me to recalculate for different amounts?"
  }
  
  return response
}

// Load chat history
export const loadChatHistory = () => {
  return JSON.parse(localStorage.getItem('arth_chat_history') || '[]')
}

// Save chat history
export const saveChatMessage = (messages) => {
  localStorage.setItem('arth_chat_history', JSON.stringify(messages.slice(-50))) // Keep last 50
}

