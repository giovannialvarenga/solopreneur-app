export const AUTH_STORAGE_KEY = 'solopreneur_mock_auth'

export type MockAuthState = {
  isLoggedIn: boolean
  hasCompletedOnboarding: boolean
  userName?: string
  workspaceName?: string
  ofertaValor?: string
  areas?: string[]
  metricsAccepted?: string[]
  servicesCount?: number
}

const defaultState: MockAuthState = {
  isLoggedIn: false,
  hasCompletedOnboarding: false,
}

export function getMockAuthState(): MockAuthState {
  if (typeof window === 'undefined') return defaultState
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return defaultState
    return { ...defaultState, ...JSON.parse(raw) }
  } catch {
    return defaultState
  }
}

export function setMockAuthState(state: Partial<MockAuthState>) {
  if (typeof window === 'undefined') return
  const prev = getMockAuthState()
  const next = { ...prev, ...state }
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next))
}

export function mockLogin() {
  setMockAuthState({ isLoggedIn: true })
}

export function mockCompleteOnboarding(data: {
  workspaceName: string
  ofertaValor?: string
  areas?: string[]
  metricsAccepted?: string[]
  servicesCount?: number
}) {
  setMockAuthState({
    hasCompletedOnboarding: true,
    workspaceName: data.workspaceName,
    ofertaValor: data.ofertaValor,
    areas: data.areas,
    metricsAccepted: data.metricsAccepted,
    servicesCount: data.servicesCount,
  })
}
