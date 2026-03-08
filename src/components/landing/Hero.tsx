import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <h1 className="font-heading text-5xl font-extrabold leading-[1.1] tracking-tight text-[#fafafa] sm:text-7xl md:text-8xl">
          ONE FORM.
          <br />
          ONE PLAN.
          <br />
          DONE.
        </h1>
      </motion.div>
      <motion.p
        className="mt-12 max-w-lg text-lg text-zinc-500 font-body font-normal leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        Enter your trip once. Get flights, stays, transport and a day-by-day
        itinerary—in under two minutes.
      </motion.p>
    </section>
  )
}
