import { useState } from 'react'
import type { SourceItem } from '@/types/plan'
import { motion, AnimatePresence } from 'framer-motion'

interface SourcesSectionProps {
  sources: SourceItem[]
  index?: number
}

export function SourcesSection({ sources, index }: SourcesSectionProps) {
  const [open, setOpen] = useState(false)
  if (sources.length === 0) return null

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: (index ?? 0) * 0.06, duration: 0.4 }}
      className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-10"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-left"
        aria-expanded={open}
      >
        <h2 className="font-heading text-sm font-semibold uppercase tracking-widest text-zinc-500">
          Sources & citations
        </h2>
        <span className="text-zinc-500">{open ? '−' : '+'}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ol
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-6 list-decimal space-y-3 overflow-hidden pl-5"
          >
            {sources.map((s, i) => (
              <li key={i} className="text-sm">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-zinc-300"
                >
                  {s.title || s.url}
                </a>
                {s.snippet && (
                  <p className="mt-0.5 text-zinc-500 line-clamp-2">{s.snippet}</p>
                )}
              </li>
            ))}
          </motion.ol>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
