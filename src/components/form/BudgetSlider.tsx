import { formatCurrencyINR } from '@/lib/formatCurrency'
import { BUDGET_MIN, BUDGET_MAX } from '@/types/plan'

interface BudgetSliderProps {
  min: number
  max: number
  onMinChange: (n: number) => void
  onMaxChange: (n: number) => void
}

const STEP = 5_000

const sliderClass =
  'h-1 w-full min-w-0 appearance-none rounded-full bg-white/10 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:active:cursor-grabbing [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-grab'

export function BudgetSlider({ min, max, onMinChange, onMaxChange }: BudgetSliderProps) {
  return (
    <div className="space-y-4" role="group" aria-labelledby="budget-slider-heading">
      <div className="flex items-baseline justify-between">
        <h3
          id="budget-slider-heading"
          className="text-sm font-medium text-zinc-500"
        >
          Budget per person
        </h3>
        <span className="text-sm tabular-nums text-zinc-400" aria-live="polite">
          {formatCurrencyINR(min)} – {formatCurrencyINR(max)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="budget-min-slider" className="sr-only">
            Minimum budget (₹)
          </label>
          <input
            id="budget-min-slider"
            type="range"
            min={BUDGET_MIN}
            max={BUDGET_MAX}
            step={STEP}
            value={min}
            onChange={(e) => {
              const v = Number(e.target.value)
              onMinChange(Math.min(v, max - STEP))
            }}
            aria-label="Minimum budget in rupees"
            aria-valuemin={BUDGET_MIN}
            aria-valuemax={BUDGET_MAX}
            aria-valuenow={min}
            aria-valuetext={formatCurrencyINR(min)}
            className={sliderClass}
          />
          <span className="text-xs text-zinc-500">Min</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="budget-max-slider" className="sr-only">
            Maximum budget (₹)
          </label>
          <input
            id="budget-max-slider"
            type="range"
            min={BUDGET_MIN}
            max={BUDGET_MAX}
            step={STEP}
            value={max}
            onChange={(e) => {
              const v = Number(e.target.value)
              onMaxChange(Math.max(v, min + STEP))
            }}
            aria-label="Maximum budget in rupees"
            aria-valuemin={BUDGET_MIN}
            aria-valuemax={BUDGET_MAX}
            aria-valuenow={max}
            aria-valuetext={formatCurrencyINR(max)}
            className={sliderClass}
          />
          <span className="text-xs text-zinc-500">Max</span>
        </div>
      </div>
    </div>
  )
}
