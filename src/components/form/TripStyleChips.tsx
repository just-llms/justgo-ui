import { motion } from 'framer-motion'
import { TRIP_STYLE_OPTIONS } from '@/types/plan'

interface TripStyleChipsProps {
  selected: string[]
  onChange: (selected: string[]) => void
}

export function TripStyleChips({ selected, onChange }: TripStyleChipsProps) {
  function toggle(style: string) {
    if (selected.includes(style)) {
      onChange(selected.filter((s) => s !== style))
    } else {
      onChange([...selected, style])
    }
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-zinc-500">Trip style</h3>
      <div className="flex flex-wrap gap-3">
        {TRIP_STYLE_OPTIONS.map((style) => {
          const isSelected = selected.includes(style)
          return (
            <motion.button
              key={style}
              type="button"
              onClick={() => toggle(style)}
              whileTap={{ scale: 0.98 }}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0a0a] ${
                isSelected
                  ? 'bg-white text-[#0a0a0a]'
                  : 'border border-white/10 bg-white/5 text-zinc-400 hover:border-white/20 hover:text-[#fafafa]'
              }`}
              aria-pressed={isSelected}
            >
              {style}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
