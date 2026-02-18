'use client'

import { useAuth } from '@/app/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Shell } from '@/components/layout/Shell'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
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
  }, [hydrated, isLoggedIn, hasCompletedOnboarding, router])

  if (!hydrated || !isLoggedIn || !hasCompletedOnboarding) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-neutral-500">Carregando...</p>
      </div>
    )
  }

  return <Shell>{children}</Shell>
}
