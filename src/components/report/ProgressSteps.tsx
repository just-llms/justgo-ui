import { motion } from 'framer-motion'

const STEPS = ['Research', 'Flights', 'Stays', 'Transport', 'Itinerary'] as const

interface ProgressStepsProps {
  completed: Set<string>
  current: string | null
}

export function ProgressSteps({ completed, current }: ProgressStepsProps) {
  return (
    <nav aria-label="Progress" className="mb-12">
      <ol className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
        {STEPS.map((step, i) => {
          const done = completed.has(step)
          const active = current === step
          return (
            <motion.li
              key={step}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center"
            >
              <span
                className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider sm:px-5 sm:py-2.5 sm:text-sm ${
                  done
                    ? 'bg-white/10 text-[#fafafa]'
                    : active
                      ? 'bg-white/5 text-[#fafafa] ring-1 ring-white/20'
                      : 'text-zinc-600'
                }`}
              >
                {step}
              </span>
              {i < STEPS.length - 1 && (
                <span
                  className={`mx-2 h-px w-6 sm:w-8 ${
                    done ? 'bg-white/20' : 'bg-white/10'
                  }`}
                  aria-hidden
                />
              )}
            </motion.li>
          )
        })}
      </ol>
    </nav>
  )
}
