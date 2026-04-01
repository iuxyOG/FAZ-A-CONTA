'use client'

interface ToggleOption<T extends string> {
  value: T
  label: string
}

interface ToggleGroupProps<T extends string> {
  options: readonly ToggleOption<T>[]
  value: T
  onChange: (value: T) => void
  size?: 'sm' | 'md'
  accentColor?: string
}

export function ToggleGroup<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
}: ToggleGroupProps<T>) {
  return (
    <div role="group" className="flex gap-0.5 rounded-[10px] border border-[#E5E7EB] bg-[#F9FAFB] p-0.5">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          aria-pressed={value === opt.value}
          className={[
            'flex-1 rounded-lg font-semibold transition-all duration-200 font-[family-name:var(--font-space)]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]',
            size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-[12px]',
            value === opt.value ? '' : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#1A1A1A]',
          ].join(' ')}
          style={
            value === opt.value
              ? {
                  backgroundColor: 'var(--accent-color)',
                  color: 'var(--accent-foreground)',
                  fontWeight: 700,
                }
              : undefined
          }
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
