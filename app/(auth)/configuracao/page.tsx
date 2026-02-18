'use client'

import { useState } from 'react'
import {
  MOCK_CADENCES,
  MOCK_METRIC_DEFINITIONS,
  MOCK_GOALS,
  MOCK_WORKFLOWS,
} from '@/lib/mock-data'

const TABS = [
  { id: 'fonte', label: 'Fonte de verdade' },
  { id: 'board', label: 'Board / Fluxo' },
  { id: 'areas', label: 'Áreas e estrutura' },
  { id: 'workflows', label: 'Workflows e Agentes' },
  { id: 'cadences', label: 'Cadências' },
  { id: 'metrics', label: 'Métricas ativas' },
  { id: 'goals', label: 'Metas' },
]

const AREAS = ['Marketing', 'Vendas', 'Finanças', 'Delivery']

export default function ConfiguracaoPage() {
  const [activeTab, setActiveTab] = useState('fonte')

  return (
    <div className="space-y-4 max-w-4xl">
      <h1 className="text-xl font-semibold">Configuração</h1>

      <div className="flex gap-1 border-b border-neutral-200 dark:border-neutral-700 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-b-2 border-neutral-900 dark:border-white text-neutral-900 dark:text-white'
                : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        {activeTab === 'fonte' && (
          <div>
            <h2 className="font-medium mb-2">Fonte de verdade</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
              Conectar Notion, Google Sheets ou ClickUp para sincronizar contexto.
            </p>
            <select className="w-full max-w-xs px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800">
              <option value="">Nenhuma</option>
              <option value="notion">Notion</option>
              <option value="sheets">Google Sheets</option>
              <option value="clickup">ClickUp</option>
            </select>
            <p className="text-xs text-neutral-500 mt-2">(Protótipo: seleção não persiste.)</p>
          </div>
        )}

        {activeTab === 'board' && (
          <div>
            <h2 className="font-medium mb-2">Board / Fluxo de tarefas</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
              Indicar qual banco/board é o fluxo de tarefas (Revisão Diária).
            </p>
            <select className="w-full max-w-xs px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800">
              <option value="">Não conectado</option>
              <option value="notion">Notion</option>
              <option value="clickup">ClickUp</option>
            </select>
            <p className="text-xs text-neutral-500 mt-2">(Protótipo: placeholders.)</p>
          </div>
        )}

        {activeTab === 'areas' && (
          <div>
            <h2 className="font-medium mb-2">Áreas ativas</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
              Quais áreas do contexto estão ativas no workspace.
            </p>
            <ul className="space-y-2">
              {AREAS.map((a) => (
                <li key={a}>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded border-neutral-300" />
                    <span>{a}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'workflows' && (
          <div>
            <h2 className="font-medium mb-2">Workflows e Agentes</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
              Mapeamento workflow → agente → documentos. Cada workflow usa documentos em locais configuráveis (path,
              URL, ContextNode).
            </p>
            <ul className="space-y-4">
              {MOCK_WORKFLOWS.map((wf) => (
                <li
                  key={wf.id}
                  className="rounded-lg border border-neutral-200 dark:border-neutral-700 p-3 bg-neutral-50/50 dark:bg-neutral-800/50"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-medium">{wf.name}</span>
                    <span className="text-xs text-neutral-500">→ {wf.agent}</span>
                  </div>
                  <ul className="text-sm text-neutral-600 dark:text-neutral-400 space-y-1 ml-2">
                    {wf.docs.map((doc) => (
                      <li key={doc.name}>
                        <span className="text-neutral-500">{doc.name}:</span>{' '}
                        <code className="text-xs bg-neutral-200 dark:bg-neutral-700 px-1 rounded">
                          {doc.location} → {doc.value}
                        </code>
                      </li>
                    ))}
                  </ul>
                  <button type="button" className="mt-2 text-sm text-blue-600 dark:text-blue-400">
                    Editar localizações
                  </button>
                </li>
              ))}
            </ul>
            <p className="text-xs text-neutral-500 mt-3">(Protótipo: exibição mock. Secção 4.4 APP_DESIGN.)</p>
          </div>
        )}

        {activeTab === 'cadences' && (
          <div>
            <h2 className="font-medium mb-2">Cadências</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
              Horários das revisões diária, semanal e mensal.
            </p>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-neutral-500">Diária</label>
                <p className="text-sm">
                  {MOCK_CADENCES.daily.active ? `${MOCK_CADENCES.daily.hour}h` : 'Inativa'}
                </p>
              </div>
              <div>
                <label className="block text-sm text-neutral-500">Semanal</label>
                <p className="text-sm">
                  {MOCK_CADENCES.weekly.active ? `${MOCK_CADENCES.weekly.day} ${MOCK_CADENCES.weekly.hour}h` : 'Inativa'}
                </p>
              </div>
              <div>
                <label className="block text-sm text-neutral-500">Mensal</label>
                <p className="text-sm">
                  {MOCK_CADENCES.monthly.active ? `${MOCK_CADENCES.monthly.dayOfMonth} ${MOCK_CADENCES.monthly.hour}h` : 'Inativa'}
                </p>
              </div>
            </div>
            <p className="text-xs text-neutral-500 mt-2">(Protótipo: exibição mock.)</p>
          </div>
        )}

        {activeTab === 'metrics' && (
          <div>
            <h2 className="font-medium mb-2">Métricas ativas</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
              Ativar/desativar métricas da formação básica e adicionar da biblioteca.
            </p>
            <ul className="space-y-2">
              {MOCK_METRIC_DEFINITIONS.map((m) => (
                <li key={m.key}>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked={m.active}
                      className="rounded border-neutral-300"
                    />
                    <span>{m.name}</span>
                    <span className="text-xs text-neutral-500">({m.category})</span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="text-xs text-neutral-500 mt-2">(Protótipo: seleção não persiste.)</p>
          </div>
        )}

        {activeTab === 'goals' && (
          <div>
            <h2 className="font-medium mb-2">Metas</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
              Targets por métrica para comparação na Revisão Mensal e Crescimento.
            </p>
            <ul className="text-sm space-y-1">
              {MOCK_GOALS.map((g) => (
                <li key={g.metricKey}>
                  {g.metricKey}: {g.targetValue} até {g.targetDate}
                </li>
              ))}
            </ul>
            <button type="button" className="mt-2 text-sm text-blue-600 dark:text-blue-400">
              Adicionar meta
            </button>
            <p className="text-xs text-neutral-500 mt-2">(Protótipo: lista mock.)</p>
          </div>
        )}
      </div>
    </div>
  )
}
