import { Link } from 'react-router-dom'

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl">
      <a
        href="#main"
        className="absolute left-4 top-4 z-[100] -translate-y-[200%] rounded px-3 py-2 text-sm font-medium text-[#0a0a0a] bg-white transition focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
        <Link
          to="/"
          className="font-heading text-xl font-bold tracking-tight text-[#fafafa] transition hover:text-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
        >
          JustGo
        </Link>
      </div>
    </header>
  )
}
