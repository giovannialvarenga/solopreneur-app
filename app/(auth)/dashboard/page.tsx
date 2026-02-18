'use client'

import Link from 'next/link'
import {
  MOCK_USER_NAME,
  MOCK_NEXT_SESSION,
  MOCK_QUICK_STATS,
  MOCK_BUSINESS_SUMMARY,
  MOCK_IA_SUGGESTIONS,
} from '@/lib/mock-data'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Bom dia'
  if (h < 18) return 'Boa tarde'
  return 'Boa noite'
}

function getToday() {
  const d = new Date()
  const days = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
  const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`
}

export default function DashboardPage() {
  return (
    <div className="space-y-6 w-full">
      <p className="text-neutral-600 dark:text-neutral-400">
        {getGreeting()}, {MOCK_USER_NAME}. Hoje é {getToday()}.
      </p>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-semibold mb-2">PRÓXIMA SESSÃO</h2>
        <p>
          {MOCK_NEXT_SESSION.type} — {MOCK_NEXT_SESSION.when}
        </p>
        <div className="mt-3 flex gap-2">
          <Link
            href="/revisoes/semanal"
            className="px-3 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm font-medium rounded-md"
          >
            Iniciar agora
          </Link>
          <button type="button" className="px-3 py-1.5 border border-neutral-300 dark:border-neutral-600 text-sm rounded-md">
            Adiar
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/contexto"
          className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4 hover:border-neutral-300 dark:hover:border-neutral-600"
        >
          <h3 className="font-medium">Contexto</h3>
          <p className="text-sm text-neutral-500 mt-1">{MOCK_QUICK_STATS.contextNodes} nós ativos</p>
          <span className="text-sm text-blue-600 dark:text-blue-400 mt-2 inline-block">Abrir →</span>
        </Link>
        <Link
          href="/anotacoes"
          className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4 hover:border-neutral-300 dark:hover:border-neutral-600"
        >
          <h3 className="font-medium">Anotações</h3>
          <p className="text-sm text-neutral-500 mt-1">{MOCK_QUICK_STATS.notesThisWeek} esta semana</p>
          <span className="text-sm text-blue-600 dark:text-blue-400 mt-2 inline-block">Abrir →</span>
        </Link>
        <Link
          href="/historico"
          className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4 hover:border-neutral-300 dark:hover:border-neutral-600"
        >
          <h3 className="font-medium">Histórico</h3>
          <p className="text-sm text-neutral-500 mt-1">{MOCK_QUICK_STATS.historyChanges} alterações</p>
          <span className="text-sm text-blue-600 dark:text-blue-400 mt-2 inline-block">Abrir →</span>
        </Link>
      </div>

      <Link
        href="/metricas"
        className="block rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4 hover:border-neutral-300 dark:hover:border-neutral-600"
      >
        <h3 className="font-medium">NEGÓCIO</h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
          Este mês: {MOCK_BUSINESS_SUMMARY.revenue} | {MOCK_BUSINESS_SUMMARY.clients} clientes | {MOCK_BUSINESS_SUMMARY.cacStatus}
        </p>
        <span className="text-sm text-blue-600 dark:text-blue-400 mt-2 inline-block">Ver visão completa →</span>
      </Link>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-semibold mb-2">SUGESTÕES DA IA</h2>
        <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
          {MOCK_IA_SUGGESTIONS.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
