// Register the service worker (only in the production build).
export function registerSW() {
 if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
   navigator.serviceWorker
    .register('/sw.js')
    .then((reg) => console.log('Service worker registered, scope:', reg.scope))
    .catch((err) => console.error('Registration failed:', err))
  })
 }
}
