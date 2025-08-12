import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { useAuth } from '../contexts/AuthContext'

export default function Home() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (user) {
        router.push('/dashboard')
      } else {
        router.push('/login')
      }
    }
  }, [user, loading, router])

  // Show loading spinner while checking auth
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center">
      <div className="text-center">
        {/* Logo */}
        <div className="flex items-center justify-center space-x-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            CryptoDash
          </span>
        </div>

        {/* Loading Animation */}
        <div className="w-16 h-16 mx-auto mb-6">
          <div className="absolute rounded-full border-4 border-slate-200 dark:border-slate-700 w-16 h-16"></div>
          <div className="absolute rounded-full border-4 border-blue-600 border-t-transparent animate-spin w-16 h-16"></div>
        </div>

        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
          Loading CryptoDash
        </h1>
        <p className="text-muted-foreground">
          Preparing your crypto dashboard experience...
        </p>
      </div>
    </div>
  )
}
