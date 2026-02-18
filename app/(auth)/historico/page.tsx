'use client'

import Link from 'next/link'
import { useState } from 'react'
import { MOCK_VERSIONS } from '@/lib/mock-data'

const FILTER_TYPES = [
  { id: 'all', label: 'Todas' },
  { id: 'contexto', label: 'Contexto' },
  { id: 'anotacoes', label: 'Anotações' },
]

const PERIODS = ['Últimos 7 dias', 'Últimos 30 dias', 'Tudo']

export default function HistoricoPage() {
  const [filterType, setFilterType] = useState('all')
  const [period, setPeriod] = useState('Últimos 7 dias')
  const [diffOpenId, setDiffOpenId] = useState<string | null>(null)

  const filtered = MOCK_VERSIONS.filter((v) => {
    if (filterType === 'contexto') return v.entityType === 'Contexto'
    if (filterType === 'anotacoes') return v.entityType === 'Anotação'
    return true
  })

  return (
    <div className="space-y-4 max-w-4xl">
      <div className="flex items-center gap-2">
        <Link href="/dashboard" className="text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300">
          ← Voltar
        </Link>
        <h1 className="text-xl font-semibold">Histórico de alterações</h1>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm text-neutral-500">Filtros:</span>
        {FILTER_TYPES.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilterType(f.id)}
            className={`px-3 py-1 rounded-md text-sm ${
              filterType === f.id
                ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900'
                : 'border border-neutral-300 dark:border-neutral-600'
            }`}
          >
            {f.label}
          </button>
        ))}
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="ml-2 px-3 py-1 border border-neutral-300 dark:border-neutral-600 rounded-md text-sm bg-white dark:bg-neutral-800"
        >
          {PERIODS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      <ul className="space-y-4">
        {filtered.map((v) => (
          <li
            key={v.id}
            className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4"
          >
            <div className="text-sm font-medium">
              {v.date} · {v.entityName}
            </div>
            <div className="text-xs text-neutral-500 mt-0.5">Por: {v.trigger}</div>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{v.summary}</p>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => setDiffOpenId(diffOpenId === v.id ? null : v.id)}
                className="text-sm text-blue-600 dark:text-blue-400"
              >
                Ver diff
              </button>
              {v.entityType === 'Contexto' && (
                <button type="button" className="text-sm text-neutral-500">
                  Restaurar
                </button>
              )}
              {v.entityType === 'Anotação' && (
                <button type="button" className="text-sm text-neutral-500">
                  Ver completa
                </button>
              )}
            </div>
            {diffOpenId === v.id && (
              <div className="mt-3 p-2 rounded bg-neutral-100 dark:bg-neutral-700 text-xs font-mono">
                (Protótipo: diff não implementado.)
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
