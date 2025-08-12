import '../styles/globals.css'
import { useEffect } from 'react'
import { AuthProvider } from '../contexts/AuthContext'

export default function App({ Component, pageProps }) {
  useEffect(() => {
    // restore dark mode from localStorage
    const mode = localStorage.getItem('theme')
    if (mode === 'dark') document.documentElement.classList.add('dark')
    if (mode === 'light') document.documentElement.classList.remove('dark')
  }, [])

  return (
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  )
}
