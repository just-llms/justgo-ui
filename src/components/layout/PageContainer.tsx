import { type ReactNode } from 'react'

interface PageContainerProps {
  children: ReactNode
}

export function PageContainer({ children }: PageContainerProps) {
  return (
    <main id="main" className="mx-auto min-h-[calc(100vh-4rem)] max-w-6xl px-4 py-12 sm:px-8 sm:py-16" tabIndex={-1}>
      {children}
    </main>
  )
}
