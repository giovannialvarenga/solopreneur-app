'use client'

import Link from 'next/link'
import { useState } from 'react'
import { MOCK_BOARD_COLUMNS } from '@/lib/mock-data'

export default function RevisaoDiariaPage() {
  const [connected, setConnected] = useState(false)
  const [yesterday, setYesterday] = useState('')
  const [priorities, setPriorities] = useState<string[]>([''])
  const [blockers, setBlockers] = useState('')

  const addPriority = () => setPriorities((p) => [...p, ''])
  const setPriority = (i: number, v: string) => setPriorities((p) => [...p.slice(0, i), v, ...p.slice(i + 1)])

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-2">
        <Link href="/dashboard" className="text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300">
          ← Voltar
        </Link>
        <h1 className="text-xl font-semibold">Revisão Diária</h1>
      </div>

      {/* Conexão board */}
      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">Board de tarefas</h2>
        {!connected ? (
          <div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
              Conecte seu board (Notion, ClickUp) para ver tarefas na revisão diária.
            </p>
            <button
              type="button"
              onClick={() => setConnected(true)}
              className="px-3 py-1.5 border border-neutral-300 dark:border-neutral-600 rounded-md text-sm font-medium"
            >
              Conectar Notion / Board
            </button>
          </div>
        ) : (
          <div>
            <p className="text-sm text-neutral-500 mb-2">Conectado. Preview do board:</p>
            <div className="grid grid-cols-3 gap-2 overflow-x-auto">
              {MOCK_BOARD_COLUMNS.map((col) => (
                <div
                  key={col.id}
                  className="min-w-[140px] rounded border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 p-2"
                >
                  <div className="text-xs font-medium text-neutral-500 mb-2">{col.title}</div>
                  {col.cards.map((card) => (
                    <div
                      key={card.id}
                      className="text-sm p-2 mb-1 rounded bg-white dark:bg-neutral-700 border border-neutral-200 dark:border-neutral-600"
                    >
                      {card.title}
                      <span className="block text-xs text-neutral-400">{card.class}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">O que entreguei ontem?</h2>
        <textarea
          value={yesterday}
          onChange={(e) => setYesterday(e.target.value)}
          placeholder="Descreva o que foi entregue..."
          rows={2}
          className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
        />
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">Prioridades hoje (máx. 3)</h2>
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
        {priorities.length < 3 && (
          <button type="button" onClick={addPriority} className="text-sm text-blue-600 dark:text-blue-400">
            + Adicionar
          </button>
        )}
      </section>

      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h2 className="font-medium mb-2">Algum bloqueio?</h2>
        <textarea
          value={blockers}
          onChange={(e) => setBlockers(e.target.value)}
          placeholder="Opcional..."
          rows={2}
          className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
        />
      </section>

      <button
        type="button"
        className="px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-medium rounded-md"
      >
        Concluir revisão diária
      </button>
    </div>
  )
}
