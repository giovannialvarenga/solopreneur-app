'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { MOCK_AREA_ACTIONS, MOCK_AREAS_ACTIVE } from '@/lib/mock-data'

const AREA_LABELS: Record<string, string> = {
  marketing: 'Marketing',
  vendas: 'Vendas',
  financas: 'Finanças',
  delivery: 'Delivery',
}

function getActionLabel(areaId: string, actionSlug: string): string | null {
  const actions = MOCK_AREA_ACTIONS[areaId]
  if (!actions) return null
  const action = actions.find((a) => a.href.endsWith(`/${actionSlug}`))
  return action?.label ?? null
}

export default function AreaActionPage() {
  const params = useParams()
  const areaId = String(params.area ?? '')
  const actionSlug = String(params.action ?? '')

  const areaLabel = AREA_LABELS[areaId] ?? areaId
  const actionLabel = getActionLabel(areaId, actionSlug) ?? actionSlug.replace(/-/g, ' ')

  if (!MOCK_AREAS_ACTIVE.includes(areaId as (typeof MOCK_AREAS_ACTIVE)[number])) {
    return (
      <div className="space-y-4">
        <h1 className="text-xl font-semibold">Área não encontrada</h1>
        <Link href="/dashboard" className="text-blue-600 dark:text-blue-400">
          ← Voltar ao Início
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center gap-2">
        <Link
          href={`/areas/${areaId}`}
          className="text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
        >
          ← {areaLabel}
        </Link>
      </div>

      <div className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-6">
        <h1 className="text-xl font-semibold capitalize">{actionLabel}</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
          Workflow acionado via agente especializado. O fluxo será conversacional: o agente faz perguntas, você responde.
        </p>
        <p className="text-xs text-neutral-500 mt-4">
          (Protótipo: tela de ação em desenvolvimento. Integração com IA e mapeamento workflow → documentos na secção 4.4.)
        </p>
        <div className="mt-6">
          <button
            type="button"
            className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md text-sm font-medium"
          >
            Simular início do fluxo
          </button>
        </div>
      </div>
    </div>
  )
}
