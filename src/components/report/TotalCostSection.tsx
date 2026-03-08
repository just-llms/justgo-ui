import type { TotalCostPayload } from '@/types/plan'
import { formatBudgetRange } from '@/lib/formatCurrency'
import { SectionCard } from './SectionCard'

interface TotalCostSectionProps {
  data: TotalCostPayload
  index?: number
}

export function TotalCostSection({ data, index }: TotalCostSectionProps) {
  return (
    <SectionCard title="Estimated total cost" index={index}>
      <p className="font-heading text-3xl font-bold text-[#fafafa]">
        {formatBudgetRange(data.min, data.max)}
      </p>
      <p className="mt-2 text-sm text-zinc-500">Total for your trip (INR)</p>
    </SectionCard>
  )
}
