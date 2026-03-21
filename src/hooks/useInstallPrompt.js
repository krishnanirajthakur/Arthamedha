import { useState, useEffect } from 'react'

export const useInstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    let promptEvent

    window.addEventListener('beforeinstallprompt', (e) => {
      // Prevent Chrome from auto-showing prompt
      e.preventDefault()
      
      // Save for manual trigger
      promptEvent = e
      setDeferredPrompt(promptEvent)
    })

    window.addEventListener('appinstalled', () => {
      setIsInstalled(true)
      setDeferredPrompt(null)
    })

    return () => {
      window.removeEventListener('beforeinstallprompt', () => {})
      window.removeEventListener('appinstalled', () => {})
    }
  }, [])

  const triggerInstall = async () => {
    if (!deferredPrompt) return false

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    setDeferredPrompt(null)
    
    return outcome === 'accepted'
  }

  const dismissPrompt = () => {
    setDeferredPrompt(null)
  }

  return {
    isInstallable: !!deferredPrompt && !isInstalled,
    triggerInstall,
    dismissPrompt,
    isInstalled
  }
}

