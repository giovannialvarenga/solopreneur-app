'use client'

import Link from 'next/link'
import { useState } from 'react'
import { MOCK_METRICS, MOCK_GOALS, MOCK_TOP_SERVICES } from '@/lib/mock-data'

export default function RevisaoMensalPage() {
  const [revenue, setRevenue] = useState(String(MOCK_METRICS[0].value))
  const [clients, setClients] = useState(String(MOCK_METRICS[2].value))
  const [leads, setLeads] = useState('24')
  const [proposals, setProposals] = useState('6')
  const [execSummary, setExecSummary] = useState('')
  const [risks, setRisks] = useState('')
  const [opportunities, setOpportunities] = useState('')
  const [decisions, setDecisions] = useState('')
  const [memoryLedger, setMemoryLedger] = useState('')
  const [priorities, setPriorities] = useState('')

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-2">
        <Link href="/dashboard" className="text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300">
          ← Voltar
        </Link>
        <h1 className="text-xl font-semibold">Revisão Mensal</h1>
      </div>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-3">Métricas do mês (entrada)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-neutral-500 mb-1">Receita (R$)</label>
            <input
              type="number"
              value={revenue}
              onChange={(e) => setRevenue(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
            />
          </div>
          <div>
            <label className="block text-sm text-neutral-500 mb-1">Clientes</label>
            <input
              type="number"
              value={clients}
              onChange={(e) => setClients(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
            />
          </div>
          <div>
            <label className="block text-sm text-neutral-500 mb-1">Leads</label>
            <input
              type="number"
              value={leads}
              onChange={(e) => setLeads(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
            />
          </div>
          <div>
            <label className="block text-sm text-neutral-500 mb-1">Propostas</label>
            <input
              type="number"
              value={proposals}
              onChange={(e) => setProposals(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
            />
          </div>
        </div>
        <p className="text-xs text-neutral-500 mt-2">Campos conforme métricas ativas no workspace. (Protótipo: dados mock.)</p>
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">Comparação com metas</h2>
        <ul className="text-sm space-y-1">
          {MOCK_GOALS.map((g) => (
            <li key={g.metricKey}>
              {g.metricKey}: {g.current} / {g.targetValue} (meta: {g.targetDate})
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">Resumo executivo (IA)</h2>
        <textarea
          value={execSummary}
          onChange={(e) => setExecSummary(e.target.value)}
          placeholder="Será preenchido ao gerar com IA..."
          rows={2}
          className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
        />
        <button type="button" className="mt-2 text-sm text-blue-600 dark:text-blue-400">
          Gerar resumo com IA
        </button>
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">Top 3 riscos + Top 3 oportunidades</h2>
        <textarea
          value={risks}
          onChange={(e) => setRisks(e.target.value)}
          placeholder="Riscos..."
          rows={1}
          className="w-full mb-2 px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
        />
        <textarea
          value={opportunities}
          onChange={(e) => setOpportunities(e.target.value)}
          placeholder="Oportunidades..."
          rows={1}
          className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
        />
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">Decisões estratégicas</h2>
        <textarea
          value={decisions}
          onChange={(e) => setDecisions(e.target.value)}
          placeholder="Decisões do mês..."
          rows={2}
          className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
        />
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">MEMORY LEDGER: padrões e anti-padrões do mês</h2>
        <textarea
          value={memoryLedger}
          onChange={(e) => setMemoryLedger(e.target.value)}
          placeholder="O que funcionou / o que evitar..."
          rows={2}
          className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
        />
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">Serviços que mais venderam (período)</h2>
        <ul className="text-sm space-y-1">
          {MOCK_TOP_SERVICES.map((s, i) => (
            <li key={i}>
              {i + 1}. {s.name} — {s.sales} vendas — R$ {s.revenue.toLocaleString('pt-BR')}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">Prioridades do próximo mês</h2>
        <textarea
          value={priorities}
          onChange={(e) => setPriorities(e.target.value)}
          placeholder="Prioridades..."
          rows={2}
          className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
        />
      </section>

      <button
        type="button"
        className="px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-medium rounded-md"
      >
        Concluir revisão mensal
      </button>
    </div>
  )
}
