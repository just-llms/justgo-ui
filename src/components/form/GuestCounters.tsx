interface GuestCountersProps {
  adults: number
  children: number
  onAdultsChange: (n: number) => void
  onChildrenChange: (n: number) => void
}

export function GuestCounters({
  adults,
  children,
  onAdultsChange,
  onChildrenChange,
}: GuestCountersProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-zinc-300">Who&apos;s travelling</h3>
      <div className="flex flex-wrap gap-6">
        <div className="flex items-center gap-3">
          <span className="text-sm text-zinc-400">Adults</span>
          <div className="flex items-center rounded-xl border border-white/10 bg-white/5">
            <button
              type="button"
              onClick={() => onAdultsChange(Math.max(1, adults - 1))}
              disabled={adults <= 1}
              aria-label="Decrease adults"
              className="flex h-10 w-10 items-center justify-center text-zinc-500 transition hover:bg-white/10 hover:text-[#fafafa] disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-zinc-500"
            >
              −
            </button>
            <span className="min-w-[2.5rem] text-center text-sm font-medium text-[#fafafa]">
              {adults}
            </span>
            <button
              type="button"
              onClick={() => onAdultsChange(adults + 1)}
              aria-label="Increase adults"
              className="flex h-10 w-10 items-center justify-center text-zinc-500 transition hover:bg-white/10 hover:text-[#fafafa]"
            >
              +
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-zinc-500">Children</span>
          <div className="flex items-center rounded-xl border border-white/10 bg-white/5">
            <button
              type="button"
              onClick={() => onChildrenChange(Math.max(0, children - 1))}
              disabled={children <= 0}
              aria-label="Decrease children"
              className="flex h-10 w-10 items-center justify-center text-zinc-500 transition hover:bg-white/10 hover:text-[#fafafa] disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-zinc-500"
            >
              −
            </button>
            <span className="min-w-[2.5rem] text-center text-sm font-medium text-[#fafafa]">
              {children}
            </span>
            <button
              type="button"
              onClick={() => onChildrenChange(children + 1)}
              aria-label="Increase children"
              className="flex h-10 w-10 items-center justify-center text-zinc-500 transition hover:bg-white/10 hover:text-[#fafafa]"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
