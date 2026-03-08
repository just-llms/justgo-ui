import type { BackendBudget } from '@/types/plan'
import { formatCurrencyINR } from '@/lib/formatCurrency'
import { SectionCard } from './SectionCard'

interface BudgetBreakdownSectionProps {
  data: BackendBudget
  index?: number
}

const ROWS: { key: keyof BackendBudget; label: string }[] = [
  { key: 'flight_budget', label: 'Flights' },
  { key: 'hotel_budget', label: 'Stays' },
  { key: 'transport_budget', label: 'Transport' },
  { key: 'activities_budget', label: 'Activities' },
]

export function BudgetBreakdownSection({ data, index }: BudgetBreakdownSectionProps) {
  return (
    <SectionCard title="Budget breakdown" index={index}>
      <p className="font-heading text-2xl font-bold text-[#fafafa]">
        {formatCurrencyINR(data.total_budget)}
      </p>
      <p className="mt-1 text-sm text-zinc-500">Total (INR)</p>
      <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
        {ROWS.map(({ key, label }) => (
          <li
            key={key}
            className="flex items-center justify-between text-sm text-zinc-400"
          >
            <span>{label}</span>
            <span>{formatCurrencyINR(data[key] as number)}</span>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
