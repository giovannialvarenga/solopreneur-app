'use client'

import { useAuth } from '@/app/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function LoginPage() {
  const { isLoggedIn, hasCompletedOnboarding, login, hydrated } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState('')

  useEffect(() => {
    if (!hydrated) return
    if (isLoggedIn && !hasCompletedOnboarding) {
      router.replace('/onboarding')
      return
    }
    if (isLoggedIn && hasCompletedOnboarding) {
      router.replace('/dashboard')
      return
    }
  }, [hydrated, isLoggedIn, hasCompletedOnboarding, router])

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault()
    login()
    router.replace('/onboarding')
  }

  const handleGoogle = (e: React.FormEvent) => {
    e.preventDefault()
    login()
    router.replace('/onboarding')
  }

  if (!hydrated) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-neutral-50 dark:bg-neutral-900">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Solopreneur Brain</h1>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
            Second Brain + Gestão com IA
          </p>
        </div>
        <form className="space-y-4" onSubmit={handleContinue}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-400"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-medium rounded-md hover:opacity-90"
          >
            Continuar
          </button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-300 dark:border-neutral-600" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-neutral-50 dark:bg-neutral-900 text-neutral-500">ou</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleGoogle}
            className="w-full py-2.5 px-4 border border-neutral-300 dark:border-neutral-600 rounded-md font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800"
          >
            Continuar com Google
          </button>
        </form>
        <p className="text-xs text-center text-neutral-500">
          Protótipo: login simulado. Use qualquer e-mail e clique em Continuar.
        </p>
      </div>
    </div>
  )
}
