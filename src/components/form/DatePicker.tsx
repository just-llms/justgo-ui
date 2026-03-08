interface DatePickerProps {
  label: string
  value: string
  onChange: (value: string) => void
  min?: string
  'aria-label'?: string
}

export function DatePicker({
  label,
  value,
  onChange,
  min,
  'aria-label': ariaLabel,
}: DatePickerProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-zinc-500">
        {label}
      </label>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        min={min}
        aria-label={ariaLabel ?? label}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 text-[#fafafa] transition focus:border-sky-500/50 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
      />
    </div>
  )
}
