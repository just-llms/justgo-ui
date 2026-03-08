import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { z } from 'zod'
import { CityAutocomplete } from '@/components/form/CityAutocomplete'
import { DatePicker } from '@/components/form/DatePicker'
import { GuestCounters } from '@/components/form/GuestCounters'
import { BudgetSlider } from '@/components/form/BudgetSlider'
import { TripStyleChips } from '@/components/form/TripStyleChips'
import { SubmitButton } from '@/components/form/SubmitButton'
import type { PlanFormData } from '@/types/plan'
import { BUDGET_MIN, BUDGET_MAX } from '@/types/plan'

const FORM_STORAGE_KEY = 'justgo_plan_form'

const schema = z.object({
  from_city: z.string().min(1, 'From city is required'),
  to_destination: z.string().min(1, 'To destination is required'),
  departure_date: z.string().min(1, 'Departure date is required'),
  return_date: z.string().min(1, 'Return date is required'),
  adults: z.number().min(1, 'At least 1 adult'),
  children: z.number().min(0),
  budget_min: z.number().min(BUDGET_MIN).max(BUDGET_MAX),
  budget_max: z.number().min(BUDGET_MIN).max(BUDGET_MAX),
  trip_style: z.array(z.string()),
  notes: z.string(),
}).refine((d) => new Date(d.return_date) >= new Date(d.departure_date), {
  message: 'Return date must be on or after departure date',
  path: ['return_date'],
}).refine((d) => d.budget_max >= d.budget_min, {
  message: 'Max budget must be at least min budget',
  path: ['budget_max'],
})

function getDefaultDates() {
  const d = new Date()
  const dep = new Date(d)
  dep.setDate(dep.getDate() + 7)
  const ret = new Date(dep)
  ret.setDate(ret.getDate() + 2)
  return {
    departure_date: dep.toISOString().slice(0, 10),
    return_date: ret.toISOString().slice(0, 10),
  }
}

const defaults = {
  from_city: 'Bengaluru',
  to_destination: '',
  ...getDefaultDates(),
  adults: 1,
  children: 0,
  budget_min: BUDGET_MIN,
  budget_max: BUDGET_MAX,
  trip_style: [] as string[],
  notes: '',
}

export function PlanFormPage() {
  const navigate = useNavigate()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState<PlanFormData>(() => {
    try {
      const raw = sessionStorage.getItem(FORM_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PlanFormData>
        return { ...defaults, ...parsed } as PlanFormData
      }
    } catch {
      // ignore
    }
    return defaults as PlanFormData
  })

  function update<K extends keyof PlanFormData>(key: K, value: PlanFormData[K]) {
    const next = { ...form, [key]: value }
    setForm(next)
    sessionStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(next))
    if (errors[key as string]) setErrors((e) => ({ ...e, [key]: '' }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const result = schema.safeParse(form)
    if (!result.success) {
      const err: Record<string, string> = {}
      result.error.flatten().fieldErrors &&
        Object.entries(result.error.flatten().fieldErrors).forEach(([k, v]) => {
          if (v?.[0]) err[k] = v[0]
        })
      setErrors(err)
      return
    }
    const data = result.data as PlanFormData
    sessionStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(data))
    navigate('/report', { state: data })
  }

  const minReturn = form.departure_date || undefined

  return (
    <motion.div
      className="mx-auto max-w-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <h1 className="font-heading text-3xl font-bold tracking-tight text-[#fafafa] sm:text-4xl">
        Plan your trip
      </h1>
      <p className="mt-3 text-zinc-500">
        One form. We&apos;ll find flights, stays, transport, and a day-by-day plan.
      </p>

      <form onSubmit={handleSubmit} className="mt-12 space-y-12">
        <section className="space-y-5">
          <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-600">
            Where & when
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <CityAutocomplete
              label="From"
              value={form.from_city}
              onChange={(v) => update('from_city', v)}
              aria-label="From city"
            />
            <CityAutocomplete
              label="To"
              value={form.to_destination}
              onChange={(v) => update('to_destination', v)}
              aria-label="To destination"
            />
          </div>
          {errors.to_destination && (
            <p className="text-sm text-sky-400">{errors.to_destination}</p>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <DatePicker
              label="Departure"
              value={form.departure_date}
              onChange={(v) => update('departure_date', v)}
              aria-label="Departure date"
            />
            <DatePicker
              label="Return"
              value={form.return_date}
              onChange={(v) => update('return_date', v)}
              min={minReturn}
              aria-label="Return date"
            />
          </div>
          {errors.return_date && (
            <p className="text-sm text-sky-400">{errors.return_date}</p>
          )}
        </section>

        <section>
          <GuestCounters
            adults={form.adults}
            children={form.children}
            onAdultsChange={(n) => update('adults', n)}
            onChildrenChange={(n) => update('children', n)}
          />
        </section>

        <section>
          <BudgetSlider
            min={form.budget_min}
            max={form.budget_max}
            onMinChange={(n) => update('budget_min', n)}
            onMaxChange={(n) => update('budget_max', n)}
          />
        </section>

        <section>
          <TripStyleChips
            selected={form.trip_style}
            onChange={(s) => update('trip_style', s)}
          />
        </section>

        <section>
          <label className="mb-2 block text-sm font-medium text-zinc-500">
            Optional notes
          </label>
          <input
            type="text"
            value={form.notes}
            onChange={(e) => update('notes', e.target.value)}
            placeholder="e.g. window seats, vegetarian only, avoid early flights"
            aria-label="Optional notes"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 text-[#fafafa] placeholder-zinc-600 transition focus:border-sky-500/50 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
        </section>

        <div className="pt-6">
          <SubmitButton />
        </div>
      </form>
    </motion.div>
  )
}
