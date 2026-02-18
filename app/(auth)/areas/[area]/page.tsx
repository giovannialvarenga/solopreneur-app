'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { MOCK_CONTEXT_AREAS, MOCK_AREA_ACTIONS, MOCK_AREAS_ACTIVE } from '@/lib/mock-data'

const AREA_LABELS: Record<string, string> = {
  marketing: 'Marketing',
  vendas: 'Vendas',
  financas: 'Finanças',
  delivery: 'Delivery',
}

export default function AreaPage() {
  const params = useParams()
  const areaId = String(params.area ?? '')

  if (!MOCK_AREAS_ACTIVE.includes(areaId as (typeof MOCK_AREAS_ACTIVE)[number])) {
    return (
      <div className="space-y-4">
        <h1 className="text-xl font-semibold">Área não encontrada</h1>
        <p className="text-sm text-neutral-500">
          Esta área não está ativa ou não existe. Verifique em Configuração → Áreas.
        </p>
        <Link href="/dashboard" className="text-blue-600 dark:text-blue-400">
          ← Voltar ao Início
        </Link>
      </div>
    )
  }

  const nodes = MOCK_CONTEXT_AREAS.filter((n) => n.area === areaId)
  const actions = MOCK_AREA_ACTIONS[areaId] ?? []
  const areaLabel = AREA_LABELS[areaId] ?? areaId

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-semibold">{areaLabel}</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
          Contexto e ações rápidas desta área. O agente especializado usa este contexto ao executar workflows.
        </p>
      </div>

      <section>
        <h2 className="font-medium mb-3">Ações rápidas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="flex items-center justify-between rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4 hover:border-neutral-300 dark:hover:border-neutral-600 transition-colors"
            >
              <span className="font-medium">{action.label}</span>
              <span className="text-sm text-neutral-500">{action.agent}</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-medium mb-3">Contexto desta área</h2>
        {nodes.length > 0 ? (
          <ul className="space-y-2">
            {nodes.map((node) => (
              <li
                key={node.id}
                className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-3"
              >
                <h3 className="text-sm font-medium">{node.name}</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1 line-clamp-2">{node.content}</p>
                <Link
                  href={`/contexto?tab=${areaId}`}
                  className="text-xs text-blue-600 dark:text-blue-400 mt-2 inline-block"
                >
                  Editar no Contexto →
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-neutral-500">Nenhum nó configurado. Adicione em Contexto ou Configuração → Áreas.</p>
        )}
      </section>
    </div>
  )
}
