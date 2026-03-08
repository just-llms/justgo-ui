import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plane,
  Hotel,
  Car,
  MapPin,
  Calendar,
  DollarSign,
  Search,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { formatCurrencyINR } from '@/lib/formatCurrency'
import type { BackendReport } from '@/types/plan'
import type { PlanFormData } from '@/types/plan'

function formatTime(iso: string): string {
  try {
    const d = new Date(iso)
    return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false })
  } catch {
    return iso
  }
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h === 0) return `${m}m`
  if (m === 0) return `${h}h`
  return `${h}h ${m}m`
}

const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  const renderMarkdown = (text: string) => {
    const lines = text.split('\n')
    const elements: React.ReactNode[] = []
    let listItems: string[] = []

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={elements.length} className="list-disc list-inside space-y-1 mb-4 text-zinc-400">
            {listItems.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )
        listItems = []
      }
    }

    lines.forEach((line, index) => {
      if (line.startsWith('# ')) {
        flushList()
        elements.push(
          <h1 key={index} className="font-heading text-3xl font-bold mb-4 mt-6 text-[#fafafa]">
            {line.substring(2)}
          </h1>
        )
      } else if (line.startsWith('## ')) {
        flushList()
        elements.push(
          <h2 key={index} className="font-heading text-2xl font-bold mb-3 mt-5 text-[#fafafa]">
            {line.substring(3)}
          </h2>
        )
      } else if (line.startsWith('### ')) {
        flushList()
        elements.push(
          <h3 key={index} className="font-heading text-xl font-semibold mb-2 mt-4 text-zinc-200">
            {line.substring(4)}
          </h3>
        )
      } else if (line.startsWith('- ') || line.startsWith('* ')) {
        listItems.push(line.substring(2))
      } else if (line.trim() === '') {
        flushList()
        elements.push(<div key={index} className="h-2" />)
      } else {
        flushList()
        elements.push(
          <p key={index} className="mb-3 text-zinc-400 leading-relaxed">
            {line}
          </p>
        )
      }
    })

    flushList()
    return elements
  }

  return <div className="prose prose-invert max-w-none">{renderMarkdown(content)}</div>
}

const budgetBreakdown = (b: BackendReport['budget']) => [
  { category: 'Flights', amount: b.flight_budget, description: 'Round-trip' },
  { category: 'Stays', amount: b.hotel_budget, description: 'Accommodation' },
  { category: 'Transport', amount: b.transport_budget, description: 'Local transport' },
  { category: 'Activities', amount: b.activities_budget, description: 'Tours & entries' },
]

interface TravelPlanReportProps {
  data: BackendReport
  formData: PlanFormData
}

export function TravelPlanReport({ data, formData }: TravelPlanReportProps) {
  const [expandedSections, setExpandedSections] = React.useState<Record<string, boolean>>({
    budget: true,
    research: false,
    flights: true,
    hotels: true,
    transport: false,
    itinerary: true,
  })

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  const prefersReducedMotion =
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false

  const sectionVariants = {
    hidden: { opacity: 0, height: 0, overflow: 'hidden' as const },
    visible: {
      opacity: 1,
      height: 'auto',
      overflow: 'visible' as const,
      transition: {
        duration: prefersReducedMotion ? 0.1 : 0.3,
        ease: [0.2, 0.65, 0.3, 0.9] as [number, number, number, number],
      },
    },
  }

  const breakdown = budgetBreakdown(data.budget)

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#fafafa]">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-sm sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-heading text-3xl font-bold mb-2 sm:text-4xl">
                {formData.from_city} → {formData.to_destination}
              </h1>
              <div className="flex items-center gap-4 text-sm text-zinc-500">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {formData.departure_date} – {formData.return_date}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>
                    {formData.adults + formData.children} traveler
                    {formData.adults + formData.children !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            </div>
            <Badge variant="outline" className="text-base px-4 py-2">
              {formatCurrencyINR(data.budget.total_budget)}
            </Badge>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-4 py-8 space-y-6">
        {/* Budget */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardHeader className="cursor-pointer" onClick={() => toggleSection('budget')}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <DollarSign className="h-6 w-6 text-white" />
                  <CardTitle>Budget breakdown</CardTitle>
                </div>
                {expandedSections.budget ? <ChevronUp className="h-5 w-5 text-zinc-500" /> : <ChevronDown className="h-5 w-5 text-zinc-500" />}
              </div>
            </CardHeader>
            <AnimatePresence>
              {expandedSections.budget && (
                <motion.div variants={sectionVariants} initial="hidden" animate="visible" exit="hidden">
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      {breakdown.map((item, index) => (
                        <motion.div
                          key={item.category}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className="p-4 rounded-xl border border-white/10 bg-white/5"
                        >
                          <h4 className="font-semibold text-zinc-300 mb-1">{item.category}</h4>
                          <p className="text-2xl font-bold text-[#fafafa] mb-1">{formatCurrencyINR(item.amount)}</p>
                          <p className="text-sm text-zinc-500">{item.description}</p>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </motion.div>

        {/* Research */}
        {data.research.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card>
              <CardHeader className="cursor-pointer" onClick={() => toggleSection('research')}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Search className="h-6 w-6 text-white" />
                    <CardTitle>Research & resources</CardTitle>
                  </div>
                  {expandedSections.research ? <ChevronUp className="h-5 w-5 text-zinc-500" /> : <ChevronDown className="h-5 w-5 text-zinc-500" />}
                </div>
              </CardHeader>
              <AnimatePresence>
                {expandedSections.research && (
                  <motion.div variants={sectionVariants} initial="hidden" animate="visible" exit="hidden">
                    <CardContent>
                      <div className="space-y-4">
                        {data.research.map((item, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/[0.07] transition-colors"
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <h4 className="font-semibold text-[#fafafa] mb-1">{item.title}</h4>
                                <p className="text-sm text-zinc-500 mb-2">{item.summary}</p>
                                <Badge variant="secondary" className="text-xs">
                                  {item.category}
                                </Badge>
                              </div>
                              {item.source_url && (
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => window.open(item.source_url!, '_blank')}
                                >
                                  <ExternalLink className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        )}

        {/* Flights */}
        {data.flights.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card>
              <CardHeader className="cursor-pointer" onClick={() => toggleSection('flights')}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Plane className="h-6 w-6 text-white" />
                    <CardTitle>Flights</CardTitle>
                  </div>
                  {expandedSections.flights ? <ChevronUp className="h-5 w-5 text-zinc-500" /> : <ChevronDown className="h-5 w-5 text-zinc-500" />}
                </div>
              </CardHeader>
              <AnimatePresence>
                {expandedSections.flights && (
                  <motion.div variants={sectionVariants} initial="hidden" animate="visible" exit="hidden">
                    <CardContent>
                      <div className="space-y-4">
                        {data.flights.map((flight, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-4 rounded-xl border border-white/10 bg-white/5"
                          >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <h4 className="font-semibold text-[#fafafa]">{flight.airline}</h4>
                                  <Badge variant="outline" className="text-xs">
                                    {flight.flight_number}
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-4 text-sm">
                                  <div>
                                    <p className="font-semibold text-lg text-[#fafafa]">{formatTime(flight.departure_time)}</p>
                                    <p className="text-zinc-500">Departure</p>
                                  </div>
                                  <div className="flex-1 text-center">
                                    <p className="text-zinc-500 text-xs mb-1">{formatDuration(flight.duration_minutes)}</p>
                                    <Separator className="my-1" />
                                    <p className="text-xs text-white">
                                      {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop(s)`}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="font-semibold text-lg text-[#fafafa]">{formatTime(flight.arrival_time)}</p>
                                    <p className="text-zinc-500">Arrival</p>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-2xl font-bold text-[#fafafa]">{formatCurrencyINR(flight.price)}</p>
                                {flight.booking_url && (
                                  <Button
                                    variant="ghost"
                                    size="default"
                                    className="mt-2 text-sm"
                                    onClick={() => window.open(flight.booking_url!, '_blank')}
                                  >
                                    Book <ExternalLink className="ml-1 h-3 w-3" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        )}

        {/* Hotels */}
        {data.hotels.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card>
              <CardHeader className="cursor-pointer" onClick={() => toggleSection('hotels')}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Hotel className="h-6 w-6 text-white" />
                    <CardTitle>Accommodation</CardTitle>
                  </div>
                  {expandedSections.hotels ? <ChevronUp className="h-5 w-5 text-zinc-500" /> : <ChevronDown className="h-5 w-5 text-zinc-500" />}
                </div>
              </CardHeader>
              <AnimatePresence>
                {expandedSections.hotels && (
                  <motion.div variants={sectionVariants} initial="hidden" animate="visible" exit="hidden">
                    <CardContent>
                      <div className="space-y-4">
                        {data.hotels.map((hotel, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col md:flex-row gap-4 p-4 rounded-xl border border-white/10 bg-white/5"
                          >
                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <h4 className="font-semibold text-lg text-[#fafafa] mb-1">{hotel.name}</h4>
                                <div className="flex items-center gap-2 mb-2">
                                  <MapPin className="h-4 w-4 text-zinc-500" />
                                  <span className="text-sm text-zinc-500">{hotel.location}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge variant="secondary">⭐ {hotel.rating}</Badge>
                                </div>
                              </div>
                              <div className="mt-4">
                                <p className="text-sm text-zinc-500">{formatCurrencyINR(hotel.price_per_night)}/night</p>
                                <p className="text-2xl font-bold text-[#fafafa]">{formatCurrencyINR(hotel.total_price)} total</p>
                                {hotel.booking_url && (
                                  <Button
                                    variant="ghost"
                                    size="default"
                                    className="mt-2 text-sm"
                                    onClick={() => window.open(hotel.booking_url, '_blank')}
                                  >
                                    View & book <ExternalLink className="ml-1 h-3 w-3" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        )}

        {/* Transport */}
        {data.transport.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Card>
              <CardHeader className="cursor-pointer" onClick={() => toggleSection('transport')}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Car className="h-6 w-6 text-white" />
                    <CardTitle>Local transport</CardTitle>
                  </div>
                  {expandedSections.transport ? <ChevronUp className="h-5 w-5 text-zinc-500" /> : <ChevronDown className="h-5 w-5 text-zinc-500" />}
                </div>
              </CardHeader>
              <AnimatePresence>
                {expandedSections.transport && (
                  <motion.div variants={sectionVariants} initial="hidden" animate="visible" exit="hidden">
                    <CardContent>
                      <div className="space-y-3">
                        {data.transport.map((item, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-white/10 bg-white/5"
                          >
                            <div>
                              <h4 className="font-semibold text-[#fafafa] mb-1">{item.mode}</h4>
                              <p className="text-sm text-zinc-500">{item.description}</p>
                              {item.availability_notes && (
                                <p className="text-xs text-zinc-600 mt-1">{item.availability_notes}</p>
                              )}
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              {item.estimated_cost && (
                                <p className="text-lg font-bold text-[#fafafa]">{item.estimated_cost}</p>
                              )}
                              {item.source_url && (
                                <Button variant="ghost" size="icon" onClick={() => window.open(item.source_url!, '_blank')}>
                                  <ExternalLink className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        )}

        {/* Itinerary */}
        {data.itinerary && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <Card>
              <CardHeader className="cursor-pointer" onClick={() => toggleSection('itinerary')}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-6 w-6 text-white" />
                    <CardTitle>Detailed itinerary</CardTitle>
                  </div>
                  {expandedSections.itinerary ? <ChevronUp className="h-5 w-5 text-zinc-500" /> : <ChevronDown className="h-5 w-5 text-zinc-500" />}
                </div>
              </CardHeader>
              <AnimatePresence>
                {expandedSections.itinerary && (
                  <motion.div variants={sectionVariants} initial="hidden" animate="visible" exit="hidden">
                    <CardContent>
                      <MarkdownRenderer content={data.itinerary} />
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}
