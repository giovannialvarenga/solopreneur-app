'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { MOCK_AREAS_ACTIVE } from '@/lib/mock-data'

const AREA_LABELS: Record<string, string> = {
  marketing: 'Marketing',
  vendas: 'Vendas',
  financas: 'Finanças',
  delivery: 'Delivery',
}

function buildMenuItems() {
  const areaSubItems = MOCK_AREAS_ACTIVE.map((areaId) => ({
    href: `/areas/${areaId}`,
    label: AREA_LABELS[areaId] ?? areaId,
  }))

  return [
    { href: '/dashboard', label: 'Início' },
    { href: '/contexto', label: 'Contexto' },
    { href: '/anotacoes', label: 'Anotações' },
    { href: '/historico', label: 'Histórico' },
    {
      label: 'Revisões',
      href: '/revisoes/diaria',
      sub: [
        { href: '/revisoes/diaria', label: 'Diária' },
        { href: '/revisoes/semanal', label: 'Semanal' },
        { href: '/revisoes/mensal', label: 'Mensal' },
      ],
    },
    { href: '/servicos', label: 'Serviços' },
    { href: '/metricas', label: 'Métricas' },
    { href: '/crescimento', label: 'Crescimento' },
    ...(areaSubItems.length > 0 ? [{ label: 'Áreas', href: areaSubItems[0].href, sub: areaSubItems }] : []),
    { href: '/configuracao', label: 'Configuração' },
  ] as { href: string; label: string; sub?: { href: string; label: string }[] }[]
}

export function HamburgerMenu() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const menuItems = useMemo(buildMenuItems, [])

  useEffect(() => {
    setMounted(true)
  }, [])

  const isActive = (href: string) =>
    pathname === href || (href !== '/dashboard' && pathname.startsWith(href + '/'))

  const menuContent = open ? (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-[100]"
        style={{ top: 0, left: 0, right: 0, bottom: 0 }}
        aria-hidden
        onClick={() => setOpen(false)}
      />
      <nav
        className="fixed top-0 left-0 z-[101] bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-700 shadow-xl overflow-y-auto"
        style={{
          width: 'min(320px, 90vw)',
          minHeight: '100vh',
          height: '100%',
        }}
        aria-label="Menu principal"
      >
        <div className="p-4 flex items-center justify-between border-b border-neutral-200 dark:border-neutral-700 shrink-0">
          <span className="font-semibold text-lg">Solopreneur Brain</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="p-2.5 -m-2.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Fechar menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <ul className="py-2">
          {menuItems.map((item) => (
            <li key={item.href + item.label}>
              {item.sub ? (
                <>
                  <div className="px-4 py-2 text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    {item.label}
                  </div>
                  {item.sub.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center px-6 py-3 text-sm min-h-[44px] ${
                        isActive(s.href)
                          ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white font-medium'
                          : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                      }`}
                    >
                      {s.label}
                    </Link>
                  ))}
                </>
              ) : (
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center px-4 py-3 text-sm min-h-[44px] ${
                    isActive(item.href)
                      ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white font-medium'
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  ) : null

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="p-2.5 rounded-md hover:bg-neutral-200 dark:hover:bg-neutral-700 min-w-[44px] min-h-[44px] flex items-center justify-center"
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={open}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      {mounted && menuContent && createPortal(menuContent, document.body)}
    </>
  )
}
