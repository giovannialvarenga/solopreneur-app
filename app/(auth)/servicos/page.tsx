'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MOCK_SERVICES } from '@/lib/mock-data'

export default function ServicosPage() {
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [type, setType] = useState<'product' | 'service' | 'package'>('service')
  const [price, setPrice] = useState('')
  const [billing, setBilling] = useState<'one_time' | 'recurring'>('one_time')
  const [duration, setDuration] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState<'active' | 'paused' | 'discontinued'>('active')

  const typeLabel = (t: string) => ({ product: 'Produto', service: 'Serviço', package: 'Pacote' }[t] || t)
  const statusLabel = (s: string) => ({ active: 'Ativo', paused: 'Pausado', discontinued: 'Descontinuado' }[s] || s)

  return (
    <div className="space-y-4 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Serviços</h1>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="px-3 py-1.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm font-medium rounded-md"
        >
          Novo serviço
        </button>
      </div>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Catálogo do que você oferece. Usado em métricas (receita por serviço) e pela IA para propostas e conteúdo.
      </p>

      {showForm && (
        <div className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
          <h3 className="font-medium mb-3">Cadastrar / editar serviço</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-sm text-neutral-500 mb-1">Nome</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Consultoria 1:1"
                className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
              />
            </div>
            <div>
              <label className="block text-sm text-neutral-500 mb-1">Tipo</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as 'product' | 'service' | 'package')}
                className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
              >
                <option value="product">Produto</option>
                <option value="service">Serviço</option>
                <option value="package">Pacote</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-neutral-500 mb-1">Preço (R$)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0"
                className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
              />
            </div>
            <div>
              <label className="block text-sm text-neutral-500 mb-1">Cobrança</label>
              <select
                value={billing}
                onChange={(e) => setBilling(e.target.value as 'one_time' | 'recurring')}
                className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
              >
                <option value="one_time">Única</option>
                <option value="recurring">Recorrente</option>
              </select>
            </div>
            {billing === 'recurring' && (
              <div>
                <label className="block text-sm text-neutral-500 mb-1">Duração (meses)</label>
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="Ex.: 3"
                  className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
                />
              </div>
            )}
            <div className="sm:col-span-2">
              <label className="block text-sm text-neutral-500 mb-1">Descrição</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm text-neutral-500 mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'active' | 'paused' | 'discontinued')}
                className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800"
              >
                <option value="active">Ativo</option>
                <option value="paused">Pausado</option>
                <option value="discontinued">Descontinuado</option>
              </select>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => setShowForm(false)} className="text-sm text-neutral-500">
              Cancelar
            </button>
            <button type="button" className="text-sm text-blue-600 dark:text-blue-400">
              Salvar (protótipo)
            </button>
          </div>
        </div>
      )}

      <ul className="space-y-3">
        {MOCK_SERVICES.map((s) => (
          <li
            key={s.id}
            className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4 flex flex-wrap items-center justify-between gap-2"
          >
            <div>
              <h3 className="font-medium">{s.name}</h3>
              <p className="text-sm text-neutral-500">
                {typeLabel(s.type)} · R$ {s.price.toLocaleString('pt-BR')} · {s.billing === 'one_time' ? 'Única' : 'Recorrente'}
                {'margin' in s && s.margin != null ? ` · ${s.margin}% margem` : ''} · {statusLabel(s.status)}
              </p>
            </div>
            <button type="button" className="text-sm text-blue-600 dark:text-blue-400">
              Editar
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
