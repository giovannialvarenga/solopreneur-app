'use client'

import { Suspense, useState, useEffect } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { MOCK_CONTEXT_AREAS, MOCK_SERVICES } from '@/lib/mock-data'
import {
  MOCK_BRAND_KIT,
  MOCK_ICP_ONE_PAGER,
  MOCK_VOICE_GUIDE,
  MOCK_SALES_PLAYBOOK,
} from '@/lib/artefatos-mock'

const AREA_LABELS: Record<string, string> = {
  raiz: 'Oferta de valor',
  marketing: 'Marketing',
  vendas: 'Vendas',
  financas: 'Finanças',
  delivery: 'Delivery',
}

const TABS = [
  { id: 'raiz', label: 'Oferta de valor' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'vendas', label: 'Vendas' },
  { id: 'financas', label: 'Finanças' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'artefatos', label: 'Artefatos' },
]

function ContextoContent() {
  const searchParams = useSearchParams()
  const tabFromUrl = searchParams.get('tab')
  const [activeTab, setActiveTab] = useState('raiz')

  useEffect(() => {
    if (tabFromUrl && TABS.some((t) => t.id === tabFromUrl)) {
      setActiveTab(tabFromUrl)
    }
  }, [tabFromUrl])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editContent, setEditContent] = useState('')

  const nodes = MOCK_CONTEXT_AREAS.filter((n) => n.area === activeTab)
  const showArtefatos = activeTab === 'artefatos'

  const startEdit = (id: string, content: string) => {
    setEditingId(id)
    setEditContent(content)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditContent('')
  }

  return (
    <div className="space-y-4 max-w-4xl">
      <h1 className="text-xl font-semibold">Contexto</h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Segundo cérebro: nós por área. Oferta de valor na raiz é usada pela IA para gerar conteúdo.
      </p>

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

      {showArtefatos ? (
        <ArtefatosView />
      ) : (
        <>
          <ul className="space-y-4">
            {nodes.map((node) => (
              <li
                key={node.id}
                className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-medium">{node.name}</h3>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(node.id, node.content)}
                      className="text-sm text-blue-600 dark:text-blue-400"
                    >
                      Editar
                    </button>
                    <Link
                      href={`/historico?entity=contexto&id=${node.id}`}
                      className="text-sm text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
                    >
                      Ver histórico
                    </Link>
                  </div>
                </div>
                {editingId === node.id ? (
                  <div className="mt-3">
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 resize-none"
                    />
                    <div className="mt-2 flex gap-2">
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="text-sm text-neutral-500"
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="text-sm text-blue-600 dark:text-blue-400"
                      >
                        Salvar
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{node.content}</p>
                )}
              </li>
            ))}
          </ul>
          {nodes.length === 0 && (
            <p className="text-sm text-neutral-500">Nenhum nó nesta área. Adicione em Configuração → Áreas.</p>
          )}
        </>
      )}
    </div>
  )
}

export default function ContextoPage() {
  return (
    <Suspense fallback={<div className="space-y-4 max-w-4xl"><h1 className="text-xl font-semibold">Contexto</h1><p className="text-neutral-500">Carregando...</p></div>}>
      <ContextoContent />
    </Suspense>
  )
}

function ArtefatosView() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Brand kit, ICP, tom de voz, playbook de vendas e catálogo. Usados pela IA e em propostas.
      </p>

      {/* Brand Kit */}
      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h3 className="font-medium mb-3">Brand kit</h3>
        <div className="grid gap-2 text-sm text-neutral-600 dark:text-neutral-400">
          <div>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">Cores:</span>{' '}
            {MOCK_BRAND_KIT.cores.primaria}, {MOCK_BRAND_KIT.cores.secundaria} · {MOCK_BRAND_KIT.cores.uso}
          </div>
          <div>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">Tipografia:</span>{' '}
            {MOCK_BRAND_KIT.tipografia.titulos}; {MOCK_BRAND_KIT.tipografia.corpo}
          </div>
          {MOCK_BRAND_KIT.logo?.donts && (
            <div>
              <span className="font-medium text-neutral-700 dark:text-neutral-300">Logo (não):</span>{' '}
              {MOCK_BRAND_KIT.logo.donts.join('; ')}
            </div>
          )}
          {MOCK_BRAND_KIT.uso && <p>{MOCK_BRAND_KIT.uso}</p>}
        </div>
      </section>

      {/* ICP One-Pager */}
      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h3 className="font-medium mb-3">ICP one-pager</h3>
        <div className="grid gap-2 text-sm text-neutral-600 dark:text-neutral-400">
          <div>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">Persona:</span>{' '}
            {MOCK_ICP_ONE_PAGER.persona.nome} — {MOCK_ICP_ONE_PAGER.persona.empresa}
          </div>
          <div>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">Dor principal:</span>{' '}
            {MOCK_ICP_ONE_PAGER.dor.principal}
          </div>
          <div>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">CTA:</span>{' '}
            {MOCK_ICP_ONE_PAGER.cta.texto} ({MOCK_ICP_ONE_PAGER.cta.canal})
          </div>
          {MOCK_ICP_ONE_PAGER.prova.testimonials?.length ? (
            <p className="mt-1">Prova: {MOCK_ICP_ONE_PAGER.prova.testimonials[0]}</p>
          ) : null}
        </div>
      </section>

      {/* Voice Guide */}
      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h3 className="font-medium mb-3">Voice guide</h3>
        <div className="grid gap-2 text-sm text-neutral-600 dark:text-neutral-400">
          <div>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">Tom:</span> {MOCK_VOICE_GUIDE.tom}
          </div>
          <div>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">Pilares:</span>{' '}
            {MOCK_VOICE_GUIDE.pilares.join(', ')}
          </div>
          {MOCK_VOICE_GUIDE.exemplos.bom?.length ? (
            <div>
              <span className="font-medium text-neutral-700 dark:text-neutral-300">Exemplo bom:</span>{' '}
              {MOCK_VOICE_GUIDE.exemplos.bom[0]}
            </div>
          ) : null}
        </div>
      </section>

      {/* Sales Playbook */}
      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <h3 className="font-medium mb-3">Sales playbook</h3>
        <div className="grid gap-2 text-sm text-neutral-600 dark:text-neutral-400">
          <div>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">Funil:</span>{' '}
            {MOCK_SALES_PLAYBOOK.funil.etapas?.map((e) => e.nome).join(' → ')}
          </div>
          <div>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">SLAs:</span>{' '}
            contato em {MOCK_SALES_PLAYBOOK.slas.leadParaContato}; proposta em {MOCK_SALES_PLAYBOOK.slas.contatoParaProposta}; fechamento em {MOCK_SALES_PLAYBOOK.slas.propostaParaFechamento}
          </div>
          <div>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">Cenários:</span>{' '}
            {MOCK_SALES_PLAYBOOK.cenariosDeal.map((c) => c.nome).join('; ')}
          </div>
        </div>
      </section>

      {/* Service Catalog */}
      <section className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="font-medium">Service catalog</h3>
          <Link href="/servicos" className="text-sm text-blue-600 dark:text-blue-400">
            Ver / editar catálogo
          </Link>
        </div>
        <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
          {MOCK_SERVICES.map((s) => (
            <li key={s.id} className="flex justify-between gap-2">
              <span>{s.name}</span>
              <span>
                R$ {s.price.toLocaleString('pt-BR')}
                {'margin' in s && s.margin != null && ` · ${s.margin}% margem`}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
