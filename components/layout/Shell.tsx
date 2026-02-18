'use client'

import Link from 'next/link'
import { HamburgerMenu } from './HamburgerMenu'

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 flex items-center gap-3 h-14 sm:h-16 px-4 sm:px-6 border-b border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">
        <HamburgerMenu />
        <Link href="/dashboard" className="font-semibold text-lg truncate min-w-0">
          Solopreneur Brain
        </Link>
        <div className="ml-auto flex items-center">
          <Link
            href="/configuracao"
            className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white px-3 py-2 rounded-md min-h-[44px] flex items-center"
          >
            Config
          </Link>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 box-border">
        {children}
      </main>
    </div>
  )
}
