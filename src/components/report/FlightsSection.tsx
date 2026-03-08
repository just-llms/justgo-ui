import type { FlightsPayload } from '@/types/plan'
import { formatCurrencyINR } from '@/lib/formatCurrency'
import { SectionCard } from './SectionCard'

interface FlightsSectionProps {
  data: FlightsPayload
  index?: number
}

export function FlightsSection({ data, index }: FlightsSectionProps) {
  const hasBest = data.best != null
  const hasCheapest = data.cheapest != null
  if (!hasBest && !hasCheapest) return null

  return (
    <SectionCard title="Flights" index={index}>
      <div className="grid gap-4 sm:grid-cols-2">
        {data.best && (
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
              Best
            </p>
            <p className="mt-2 font-heading text-xl font-bold text-[#fafafa]">
              {formatCurrencyINR(data.best.price_inr)}
            </p>
            <p className="text-sm text-zinc-400">{data.best.airline}</p>
            <p className="text-sm text-zinc-500">{data.best.duration}</p>
            {data.best.link && (
              <a
                href={data.best.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-medium text-white hover:text-zinc-300"
              >
                View & book →
              </a>
            )}
          </div>
        )}
        {data.cheapest && (
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
              Cheapest
            </p>
            <p className="mt-2 font-heading text-xl font-bold text-[#fafafa]">
              {formatCurrencyINR(data.cheapest.price_inr)}
            </p>
            <p className="text-sm text-zinc-400">{data.cheapest.airline}</p>
            <p className="text-sm text-zinc-500">{data.cheapest.duration}</p>
            {data.cheapest.link && (
              <a
                href={data.cheapest.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-medium text-white hover:text-zinc-300"
              >
                View & book →
              </a>
            )}
          </div>
        )}
      </div>
    </SectionCard>
  )
}
