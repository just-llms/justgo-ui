import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const HINTS = [
  'Comparing flights…',
  'Checking stays…',
  'Finding transport…',
  'Building your days…',
]

export function StreamingPlaceholder() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % HINTS.length)
    }, 2500)
    return () => clearInterval(t)
  }, [])

  return (
    <motion.div
      className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.02] py-24 px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      <p className="mt-6 font-heading text-lg font-semibold text-[#fafafa]">
        Building your plan…
      </p>
      <motion.p
        key={index}
        className="mt-2 text-sm text-zinc-500"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {HINTS[index]}
      </motion.p>
    </motion.div>
  )
}
