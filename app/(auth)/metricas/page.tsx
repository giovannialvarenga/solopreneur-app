'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  MOCK_METRICS,
  MOCK_TOP_SERVICES,
} from '@/lib/mock-data'

const PERIODS = ['Este mês', 'Mês anterior', 'Último trimestre']

export default function MetricasPage() {
  const [period, setPeriod] = useState('Este mês')

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Visão de métricas</h1>
        <div className="flex gap-2">
          {PERIODS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-md text-sm ${
                period === p
                  ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900'
                  : 'border border-neutral-300 dark:border-neutral-600'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Apenas as métricas ativas do workspace. <Link href="/configuracao" className="text-blue-600 dark:text-blue-400">Configurar métricas</Link>.
      </p>

      <section>
        <h2 className="font-medium mb-3">Receita e funil</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_METRICS.map((m) => (
            <div
              key={m.key}
              className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4"
            >
              <div className="text-sm text-neutral-500">{m.name}</div>
              <div className="text-xl font-semibold mt-1">
                {m.unit === 'R$' ? `R$ ${m.value.toLocaleString('pt-BR')}` : m.value}
              </div>
              {m.change !== undefined && (
                <div className={`text-xs mt-1 ${m.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {m.change >= 0 ? '+' : ''}{m.change}% vs período anterior
                </div>
              )}
              {m.vsMeta && <div className="text-xs text-neutral-500 mt-0.5">vs. meta</div>}
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">Serviços que mais vendem</h2>
        <ul className="text-sm space-y-1">
          {MOCK_TOP_SERVICES.map((s, i) => (
            <li key={i}>
              {i + 1}. {s.name} — {s.sales} vendas — R$ {s.revenue.toLocaleString('pt-BR')}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
