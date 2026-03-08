import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { searchLocations, formatLocationLabel, type GeocodingResult } from '@/lib/geocoding'

const DEBOUNCE_MS = 300

interface CityAutocompleteProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  'aria-label'?: string
}

export function CityAutocomplete({
  label,
  value,
  onChange,
  placeholder = 'Type city or destination (e.g. Tokyo, London)',
  'aria-label': ariaLabel,
}: CityAutocompleteProps) {
  const [open, setOpen] = useState(false)
  const [inputValue, setInputValue] = useState(value)
  const [options, setOptions] = useState<GeocodingResult[]>([])
  const [loading, setLoading] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setInputValue(value)
  }, [value])

  const fetchOptions = useCallback(async (query: string) => {
    if (query.trim().length < 2) {
      setOptions([])
      return
    }
    setLoading(true)
    try {
      const results = await searchLocations(query)
      setOptions(results)
    } catch {
      setOptions([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    const q = inputValue.trim()
    if (q.length < 2) {
      setOptions([])
      return
    }
    debounceRef.current = setTimeout(() => {
      debounceRef.current = null
      fetchOptions(inputValue)
    }, DEBOUNCE_MS)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [inputValue, fetchOptions])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const showDropdown = open && (options.length > 0 || loading)
  const displayOptions = options.map((r) => ({ result: r, label: formatLocationLabel(r) }))

  return (
    <div ref={containerRef} className="relative">
      <label className="mb-2 block text-sm font-medium text-zinc-500">
        {label}
      </label>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value)
          onChange(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? label}
        aria-expanded={open}
        aria-autocomplete="list"
        aria-busy={loading}
        role="combobox"
        className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 text-[#fafafa] placeholder-zinc-600 transition focus:border-sky-500/50 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
      />
      <AnimatePresence>
        {showDropdown && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 mt-2 max-h-52 w-full overflow-auto rounded-xl border border-white/10 py-2 shadow-2xl"
            style={{ backgroundColor: '#141414' }}
            role="listbox"
          >
            {loading ? (
              <li className="px-5 py-3 text-sm text-zinc-500" role="status">
                Searching…
              </li>
            ) : (
              displayOptions.map(({ result, label }) => (
                <li
                  key={`${result.id}-${result.name}-${result.country_code}`}
                  role="option"
                  aria-selected={value === label}
                  onClick={() => {
                    onChange(label)
                    setInputValue(label)
                    setOpen(false)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      onChange(label)
                      setInputValue(label)
                      setOpen(false)
                    }
                  }}
                  className="cursor-pointer px-5 py-2.5 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-[#fafafa] focus:bg-white/5 focus:outline-none"
                >
                  {label}
                </li>
              ))
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
