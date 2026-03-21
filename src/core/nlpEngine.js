// NLP Engine - Offline intent detection and entity extraction

export const parseUserInput = (message) => {
  const lowerMsg = message.toLowerCase().trim()
  let intent = 'general'
  let amount = 0

  // Extract amount first
  const amountMatch = lowerMsg.match(/₹?(\d+(?:\.\d+)?(?:,\d{3})*(?:\.\d+)?)/) || lowerMsg.match(/(\d+(?:,\d{3})*)/)
  if (amountMatch) {
    amount = parseInt(amountMatch[1].replace(/,/g, ''))
  }

  // Intent matching (prioritized)
  if (lowerMsg.includes('bonus') || lowerMsg.includes('got money') || lowerMsg.includes('extra money')) {
    intent = 'bonus'
  } else if (lowerMsg.includes('save') || lowerMsg.includes('saving')) {
    intent = 'save'
  } else if (lowerMsg.includes('tax')) {
    intent = 'tax'
  } else if (lowerMsg.includes('invest') || lowerMsg.includes('sip')) {
    intent = 'invest'
  } else if (lowerMsg.includes('risk')) {
    intent = 'risk'
  } else if (lowerMsg.includes('goal') || lowerMsg.includes('target')) {
    intent = 'goal'
  } else if (lowerMsg.includes('emergency')) {
    intent = 'emergency'
  } else if (lowerMsg.includes('spend') || lowerMsg.includes('expense')) {
    intent = 'spend'
  }

  return {
    intent,
    amount,
    confidence: 0.9, // Always high for simplicity
    rawText: message
  }
}

