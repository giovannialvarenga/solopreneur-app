'use client'

import { useState } from 'react'
import { MOCK_NOTES } from '@/lib/mock-data'

const TYPES = [
  { id: 'all', label: 'Todas' },
  { id: 'insight', label: 'Insight' },
  { id: 'decision', label: 'Decisão' },
  { id: 'action', label: 'Ação' },
]

export default function AnotacoesPage() {
  const [filterType, setFilterType] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [newContent, setNewContent] = useState('')
  const [newType, setNewType] = useState<'insight' | 'decision' | 'action'>('insight')

  const filtered = MOCK_NOTES.filter((n) => filterType === 'all' || n.type === filterType)

  return (
    <div className="space-y-4 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Anotações</h1>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="px-3 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm font-medium rounded-md"
        >
          Nova anotação
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {TYPES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setFilterType(t.id)}
            className={`px-3 py-1 rounded-md text-sm ${
              filterType === t.id
                ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900'
                : 'border border-neutral-300 dark:border-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {showForm && (
        <div className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
          <h3 className="font-medium mb-2">Nova anotação</h3>
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value as 'insight' | 'decision' | 'action')}
            className="mb-2 w-full max-w-xs px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
          >
            <option value="insight">Insight</option>
            <option value="decision">Decisão</option>
            <option value="action">Ação</option>
          </select>
          <textarea
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="Conteúdo..."
            rows={3}
            className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
          />
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-sm text-neutral-500"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-sm text-blue-600 dark:text-blue-400"
            >
              Salvar (protótipo)
            </button>
          </div>
        </div>
      )}

      <ul className="space-y-3">
        {filtered.map((note) => (
          <li
            key={note.id}
            className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4"
          >
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <span className="capitalize">{note.type}</span>
              <span>·</span>
              <span>{note.area}</span>
              <span>·</span>
              <span>{note.createdAt}</span>
            </div>
            <p className="mt-1 text-sm">{note.content}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
