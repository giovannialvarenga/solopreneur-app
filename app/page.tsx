'use client'

import { useAuth } from './context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function HomePage() {
  const { isLoggedIn, hasCompletedOnboarding, hydrated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!hydrated) return
    if (!isLoggedIn) {
      router.replace('/login')
      return
    }
    if (!hasCompletedOnboarding) {
      router.replace('/onboarding')
      return
    }
    router.replace('/dashboard')
  }, [hydrated, isLoggedIn, hasCompletedOnboarding, router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-neutral-500">Carregando...</p>
    </div>
  )
}
