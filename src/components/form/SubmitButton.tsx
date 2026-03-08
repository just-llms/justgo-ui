import { motion } from 'framer-motion'

interface SubmitButtonProps {
  loading?: boolean
  disabled?: boolean
  children?: React.ReactNode
}

export function SubmitButton({
  loading = false,
  disabled = false,
  children = 'Plan my trip',
}: SubmitButtonProps) {
  return (
    <motion.button
      type="submit"
      disabled={disabled || loading}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      className="w-full rounded-full bg-white py-4 text-base font-semibold text-[#0a0a0a] transition hover:bg-zinc-200 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-[#0a0a0a] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-12"
    >
      {loading ? (
        <span className="inline-flex items-center gap-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#0a0a0a]/30 border-t-[#0a0a0a]" />
          Planning…
        </span>
      ) : (
        children
      )}
    </motion.button>
  )
}
