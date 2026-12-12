import { useEffect, useState } from 'react'

// Keeps the browser's beforeinstallprompt event so a button can show it later.
export function useInstallPrompt() {
 const [promptEvent, setPromptEvent] = useState(null)

 useEffect(() => {
  const onPrompt = (event) => {
   event.preventDefault() // stop the browser's own mini-bar
   setPromptEvent(event)
  }
  const onInstalled = () => setPromptEvent(null)
  window.addEventListener('beforeinstallprompt', onPrompt)
  window.addEventListener('appinstalled', onInstalled)
  return () => {
   window.removeEventListener('beforeinstallprompt', onPrompt)
   window.removeEventListener('appinstalled', onInstalled)
  }
 }, [])

 async function install() {
  if (!promptEvent) return
  promptEvent.prompt()
  await promptEvent.userChoice
  setPromptEvent(null) // the event can only be used once
 }

 return { canInstall: promptEvent !== null, install }
}
