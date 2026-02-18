'use client'

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import {
  getMockAuthState,
  setMockAuthState,
  type MockAuthState,
} from '@/lib/mock-auth'

type AuthContextValue = MockAuthState & {
  login: () => void
  completeOnboarding: (data: {
    workspaceName: string
    ofertaValor?: string
    areas?: string[]
    metricsAccepted?: string[]
    servicesCount?: number
  }) => void
  logout: () => void
  hydrated: boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<MockAuthState>({
    isLoggedIn: false,
    hasCompletedOnboarding: false,
  })
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setState(getMockAuthState())
    setHydrated(true)
  }, [])

  const updateState = useCallback((next: Partial<MockAuthState>) => {
    setMockAuthState(next)
    setState((prev) => ({ ...prev, ...next }))
  }, [])

  const login = useCallback(() => {
    updateState({ isLoggedIn: true })
  }, [updateState])

  const completeOnboarding = useCallback(
    (data: {
      workspaceName: string
      ofertaValor?: string
      areas?: string[]
      metricsAccepted?: string[]
      servicesCount?: number
    }) => {
      updateState({
        hasCompletedOnboarding: true,
        workspaceName: data.workspaceName,
        ofertaValor: data.ofertaValor,
        areas: data.areas,
        metricsAccepted: data.metricsAccepted,
        servicesCount: data.servicesCount,
      })
    },
    [updateState]
  )

  const logout = useCallback(() => {
    setMockAuthState({
      isLoggedIn: false,
      hasCompletedOnboarding: false,
      userName: undefined,
      workspaceName: undefined,
      ofertaValor: undefined,
      areas: undefined,
      metricsAccepted: undefined,
      servicesCount: undefined,
    })
    setState({
      isLoggedIn: false,
      hasCompletedOnboarding: false,
    })
  }, [])

  const value: AuthContextValue = {
    ...state,
    login,
    completeOnboarding,
    logout,
    hydrated,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
