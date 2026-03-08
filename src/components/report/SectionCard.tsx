import { type ReactNode } from 'react'
import { motion } from 'framer-motion'

interface SectionCardProps {
  title: string
  children: ReactNode
  index?: number
}

export function SectionCard({ title, children, index = 0 }: SectionCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-10"
    >
      <h2 className="font-heading mb-6 text-sm font-semibold uppercase tracking-widest text-zinc-500">
        {title}
      </h2>
      {children}
    </motion.section>
  )
}
