'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MOCK_GOALS, MOCK_GROWTH_INSIGHTS } from '@/lib/mock-data'

export default function CrescimentoPage() {
  const [targetClients, setTargetClients] = useState(3)
  const proposalsNeeded = Math.ceil(targetClients / 0.4)
  const leadsNeeded = Math.ceil(proposalsNeeded / 0.2)

  return (
    <div className="space-y-6 max-w-4xl">
      <h1 className="text-xl font-semibold">Crescimento</h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Funnel Math, metas e insights para orientar onde focar.
      </p>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-3">Funnel Math</h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
          Quantos clientes você quer no próximo período?
        </p>
        <div className="flex items-center gap-2 mb-4">
          <input
            type="number"
            min={1}
            value={targetClients}
            onChange={(e) => setTargetClients(Number(e.target.value) || 1)}
            className="w-20 px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
          />
          <span className="text-sm">clientes/mês</span>
        </div>
        <p className="text-sm">
          Para {targetClients} clientes/mês você precisa de ~{proposalsNeeded} propostas e ~{leadsNeeded} leads
          (conversões típicas: proposta→cliente 40%, lead→proposta 20%).
        </p>
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">Metas</h2>
        <p className="text-xs text-neutral-500 mb-2">
          Configurar em <Link href="/configuracao" className="text-blue-600 dark:text-blue-400">Configuração → Metas</Link>.
        </p>
        <ul className="text-sm space-y-1">
          {MOCK_GOALS.map((g) => (
            <li key={g.metricKey}>
              {g.metricKey}: {g.current} → meta {g.targetValue} até {g.targetDate}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">Insights da IA</h2>
        <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
          {MOCK_GROWTH_INSIGHTS.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
        <p className="text-xs text-neutral-500 mt-2">(Protótipo: texto mock.)</p>
      </section>
    </div>
  )
}
