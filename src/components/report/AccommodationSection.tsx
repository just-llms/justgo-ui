import type { AccommodationPayload } from '@/types/plan'
import { formatCurrencyINR } from '@/lib/formatCurrency'
import { SectionCard } from './SectionCard'

interface AccommodationSectionProps {
  data: AccommodationPayload
  index?: number
}

export function AccommodationSection({ data, index }: AccommodationSectionProps) {
  const hasBest = data.best != null
  const hasCheapest = data.cheapest != null
  if (!hasBest && !hasCheapest) return null

  return (
    <SectionCard title="Accommodation" index={index}>
      <div className="grid gap-4 sm:grid-cols-2">
        {data.best && (
          <div className="rounded-xl border border-white/10 bg-white/5 overflow-hidden">
            {data.best.photo_url && (
              <img
                src={data.best.photo_url}
                alt=""
                className="h-36 w-full object-cover"
              />
            )}
            <div className="p-5">
              <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                Best
              </p>
              <p className="mt-2 font-heading text-xl font-bold text-[#fafafa]">
                {formatCurrencyINR(data.best.price_inr)}
              </p>
              <p className="text-sm text-zinc-400">{data.best.title}</p>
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
          </div>
        )}
        {data.cheapest && (
          <div className="rounded-xl border border-white/10 bg-white/5 overflow-hidden">
            {data.cheapest.photo_url && (
              <img
                src={data.cheapest.photo_url}
                alt=""
                className="h-36 w-full object-cover"
              />
            )}
            <div className="p-5">
              <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                Cheapest
              </p>
              <p className="mt-2 font-heading text-xl font-bold text-[#fafafa]">
                {formatCurrencyINR(data.cheapest.price_inr)}
              </p>
              <p className="text-sm text-zinc-400">{data.cheapest.title}</p>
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
          </div>
        )}
      </div>
    </SectionCard>
  )
}
