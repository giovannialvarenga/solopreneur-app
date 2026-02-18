'use client'

import { useAuth } from '@/app/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const STEPS = [
  { id: 1, title: 'Nome do workspace' },
  { id: 2, title: 'Oferta de valor' },
  { id: 3, title: 'Serviços' },
  { id: 4, title: 'Áreas ativas' },
  { id: 5, title: 'Métricas sugeridas' },
]

const AREAS = [
  { id: 'marketing', label: 'Marketing' },
  { id: 'vendas', label: 'Vendas' },
  { id: 'financas', label: 'Finanças' },
  { id: 'delivery', label: 'Delivery (Ops)' },
]

const SUGGESTED_METRICS = [
  'Receita do mês',
  'Ticket médio',
  'Clientes',
  'Leads',
  'Propostas',
  'CAC',
  'LTV/CAC',
]

export default function OnboardingPage() {
  const { isLoggedIn, hasCompletedOnboarding, completeOnboarding, hydrated } = useAuth()
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [workspaceName, setWorkspaceName] = useState('')
  const [ofertaValor, setOfertaValor] = useState('')
  const [servicesCount, setServicesCount] = useState(0)
  const [selectedAreas, setSelectedAreas] = useState<string[]>(['marketing', 'vendas', 'delivery'])
  const [metricsAccepted, setMetricsAccepted] = useState<string[]>(SUGGESTED_METRICS)

  useEffect(() => {
    if (!hydrated) return
    if (!isLoggedIn) {
      router.replace('/login')
      return
    }
    if (hasCompletedOnboarding) {
      router.replace('/dashboard')
      return
    }
  }, [hydrated, isLoggedIn, hasCompletedOnboarding, router])

  const toggleArea = (id: string) => {
    setSelectedAreas((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    )
  }

  const toggleMetric = (m: string) => {
    setMetricsAccepted((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]
    )
  }

  const canNext = () => {
    if (step === 1) return workspaceName.trim().length > 0
    if (step === 2) return true
    if (step === 3) return servicesCount >= 1
    if (step === 4) return selectedAreas.length >= 1
    if (step === 5) return true
    return false
  }

  const handleNext = () => {
    if (step < 5) setStep(step + 1)
    else {
      completeOnboarding({
        workspaceName: workspaceName.trim() || 'Meu Workspace',
        ofertaValor: ofertaValor.trim() || undefined,
        areas: selectedAreas,
        metricsAccepted,
        servicesCount: Math.max(1, servicesCount),
      })
      router.replace('/dashboard')
    }
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  if (!hydrated) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-neutral-50 dark:bg-neutral-900">
      <div className="w-full max-w-lg">
        <div className="mb-6">
          <div className="flex gap-1 mb-2">
            {STEPS.map((s) => (
              <div
                key={s.id}
                className={`h-1 flex-1 rounded ${
                  s.id <= step ? 'bg-neutral-900 dark:bg-white' : 'bg-neutral-200 dark:bg-neutral-700'
                }`}
              />
            ))}
          </div>
          <h2 className="text-lg font-semibold">{STEPS[step - 1].title}</h2>
        </div>

        <div className="bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 p-6 shadow-sm mb-6">
          {step === 1 && (
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Como você chama seu workspace?
              </label>
              <input
                type="text"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                placeholder="Ex.: Meu Negócio"
                className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
              />
            </div>
          )}
          {step === 2 && (
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Sua oferta de valor (em uma frase)
              </label>
              <textarea
                value={ofertaValor}
                onChange={(e) => setOfertaValor(e.target.value)}
                placeholder="Ex.: Ajudar líderes a tomarem decisões estratégicas com clareza."
                rows={3}
                className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
              />
            </div>
          )}
          {step === 3 && (
            <div>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 mb-4">
                Quantos serviços você quer cadastrar agora? (mínimo 1)
              </p>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setServicesCount((c) => Math.max(0, c - 1))}
                  className="w-10 h-10 rounded-full border border-neutral-300 dark:border-neutral-600 font-medium"
                >
                  −
                </button>
                <span className="text-xl font-semibold">{servicesCount}</span>
                <button
                  type="button"
                  onClick={() => setServicesCount((c) => c + 1)}
                  className="w-10 h-10 rounded-full border border-neutral-300 dark:border-neutral-600 font-medium"
                >
                  +
                </button>
              </div>
              <p className="mt-2 text-xs text-neutral-500">Você poderá adicionar mais em Serviços depois.</p>
            </div>
          )}
          {step === 4 && (
            <div>
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3">
                Quais áreas você quer ativar?
              </p>
              <ul className="space-y-2">
                {AREAS.map((a) => (
                  <li key={a.id}>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedAreas.includes(a.id)}
                        onChange={() => toggleArea(a.id)}
                        className="rounded border-neutral-300"
                      />
                      <span>{a.label}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {step === 5 && (
            <div>
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3">
                Métricas sugeridas (marque as que quer acompanhar)
              </p>
              <ul className="space-y-2 max-h-48 overflow-y-auto">
                {SUGGESTED_METRICS.map((m) => (
                  <li key={m}>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={metricsAccepted.includes(m)}
                        onChange={() => toggleMetric(m)}
                        className="rounded border-neutral-300"
                      />
                      <span>{m}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex justify-between">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className="px-4 py-2 text-neutral-600 dark:text-neutral-400 disabled:opacity-50"
          >
            Voltar
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={!canNext()}
            className="px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-medium rounded-md disabled:opacity-50"
          >
            {step === 5 ? 'Concluir' : 'Próximo'}
          </button>
        </div>
      </div>
    </div>
  )
}
