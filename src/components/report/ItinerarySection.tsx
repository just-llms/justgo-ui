import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import type { ItineraryPayload } from '@/types/plan'
import { SectionCard } from './SectionCard'
import { motion, AnimatePresence } from 'framer-motion'

interface ItinerarySectionProps {
  data: ItineraryPayload
  index?: number
}

export function ItinerarySection({ data, index }: ItinerarySectionProps) {
  const hasMarkdown = data.markdown != null && data.markdown.length > 0
  const hasDays = data.days != null && data.days.length > 0
  if (!hasMarkdown && !hasDays) return null

  const [expandedDay, setExpandedDay] = useState<number | null>(
    data.days?.[0]?.day ?? null
  )

  return (
    <SectionCard title="Day-by-day itinerary" index={index}>
      {data.days && data.days.length > 0 ? (
        <div className="space-y-2">
          {data.days.map((day) => {
            const isOpen = expandedDay === day.day
            return (
              <div
                key={day.day}
                className="rounded-xl border border-white/10 bg-white/5 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedDay(isOpen ? null : day.day)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left transition hover:bg-white/5"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading font-semibold text-[#fafafa]">
                    Day {day.day}: {day.title}
                  </span>
                  <span className="text-zinc-500">{isOpen ? '−' : '+'}</span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/10 px-5 py-4 text-sm text-zinc-400 whitespace-pre-wrap leading-relaxed">
                        {day.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="itinerary-markdown space-y-4 text-sm leading-relaxed text-zinc-400 [&_h2]:font-heading [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-[#fafafa] [&_h3]:font-heading [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-zinc-200 [&_a]:text-white [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-zinc-300 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-1 [&_table]:w-full [&_th]:text-left [&_th]:font-medium [&_td]:py-1 [&_p]:my-2">
          <ReactMarkdown
            components={{
              a: ({ href, children }) => (
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              ),
            }}
          >
            {data.markdown}
          </ReactMarkdown>
        </div>
      )}
    </SectionCard>
  )
}
