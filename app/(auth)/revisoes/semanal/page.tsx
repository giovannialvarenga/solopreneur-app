'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function RevisaoSemanalPage() {
  const [wins, setWins] = useState('')
  const [learned, setLearned] = useState('')
  const [priorities, setPriorities] = useState<string[]>([''])
  const [decisions, setDecisions] = useState('')
  const [summary, setSummary] = useState('')

  const addPriority = () => setPriorities((p) => [...p, ''])
  const setPriority = (i: number, v: string) => setPriorities((p) => [...p.slice(0, i), v, ...p.slice(i + 1)])

  const weekLabel = 'Semana 07 (17–21 fev)'

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-2">
        <Link href="/dashboard" className="text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300">
          ← Voltar
        </Link>
        <h1 className="text-xl font-semibold">Revisão Semanal — {weekLabel}</h1>
      </div>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">1. Top 3 wins da semana</h2>
        <textarea
          value={wins}
          onChange={(e) => setWins(e.target.value)}
          placeholder="Descreva os principais resultados..."
          rows={3}
          className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
        />
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">2. O que aprendi?</h2>
        <textarea
          value={learned}
          onChange={(e) => setLearned(e.target.value)}
          placeholder="Aprendizados..."
          rows={2}
          className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
        />
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">3. Prioridades da próxima semana (máx. 5)</h2>
        {priorities.map((p, i) => (
          <input
            key={i}
            type="text"
            value={p}
            onChange={(e) => setPriority(i, e.target.value)}
            placeholder={`Prioridade ${i + 1}`}
            className="w-full mb-2 px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
          />
        ))}
        {priorities.length < 5 && (
          <button type="button" onClick={addPriority} className="text-sm text-blue-600 dark:text-blue-400">
            + Adicionar
          </button>
        )}
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">4. Atualizar contexto</h2>
        <div className="flex gap-2">
          <Link
            href="/contexto"
            className="px-3 py-1.5 border border-neutral-300 dark:border-neutral-600 rounded-md text-sm"
          >
            Ver nós de contexto
          </Link>
          <button type="button" className="px-3 py-1.5 text-sm text-neutral-500">
            Nenhuma alteração necessária
          </button>
        </div>
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">5. Decisões tomadas</h2>
        <textarea
          value={decisions}
          onChange={(e) => setDecisions(e.target.value)}
          placeholder="Decisões da semana..."
          rows={2}
          className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
        />
      </section>

      {summary && (
        <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
          <h2 className="font-medium mb-2">Resumo (IA)</h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">{summary}</p>
        </section>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSummary('Resumo gerado pela IA com base nas suas respostas. (Protótipo: texto mock.)')}
          className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md font-medium"
        >
          Gerar resumo com IA
        </button>
        <button
          type="button"
          className="px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-medium rounded-md"
        >
          Concluir sessão
        </button>
      </div>
    </div>
  )
}
