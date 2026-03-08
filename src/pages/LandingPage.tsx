import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Hero } from '@/components/landing/Hero'

export function LandingPage() {
  return (
    <motion.div
      className="flex flex-col justify-center min-h-[calc(100vh-4rem)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <Hero />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-16"
      >
        <Link
          to="/plan"
          className="inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-base font-semibold text-[#0a0a0a] transition hover:bg-zinc-200 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
        >
          Plan my trip
        </Link>
      </motion.div>
    </motion.div>
  )
}
