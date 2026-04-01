'use client'

interface CheckboxProps {
  id: string
  label: string
  sublabel?: string
  checked: boolean
  onChange: (checked: boolean) => void
  accentColor?: string
}

export function Checkbox({ id, label, sublabel, checked, onChange }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="group flex cursor-pointer items-start gap-2.5 rounded-xl px-1.5 py-1.5 select-none transition-colors duration-150"
      style={checked ? { backgroundColor: 'rgba(var(--accent-rgb), 0.04)' } : undefined}
    >
      <div className="relative mt-0.5 shrink-0">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div
          aria-hidden="true"
          className="flex items-center justify-center transition-all duration-150"
          style={{
            width: 18,
            height: 18,
            borderRadius: 6,
            border: checked ? 'none' : '2px solid #D1D5DB',
            backgroundColor: checked ? 'var(--accent-color)' : '#FFFFFF',
          }}
        >
          {checked && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
              <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      </div>
      <div className="py-0.5">
        <span className="text-[12px] font-medium leading-tight text-[#1A1A1A] font-[family-name:var(--font-space)]">{label}</span>
        {sublabel && (
          <p className="mt-0.5 text-[10px] leading-relaxed text-[#6B7280] font-[family-name:var(--font-space)]">{sublabel}</p>
        )}
      </div>
    </label>
  )
}
