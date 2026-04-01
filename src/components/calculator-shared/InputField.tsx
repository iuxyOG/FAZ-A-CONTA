'use client'

interface InputFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  note?: string
  required?: boolean
  prefix?: string
  suffix?: string
}

export function InputField({
  id,
  label,
  value,
  onChange,
  placeholder,
  note,
  required,
  prefix,
  suffix,
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[#374151] text-[13px] font-semibold leading-none font-[family-name:var(--font-space)]">
        {label}
        {required && (
          <span className="text-[var(--accent-color)] ml-1" aria-hidden="true">*</span>
        )}
      </label>

      <div className="relative">
        {prefix && (
          <span
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-sm pointer-events-none select-none"
          >
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-required={required}
          className="input-base w-full"
          style={{
            paddingLeft: prefix ? '40px' : undefined,
            paddingRight: suffix ? '40px' : undefined,
          }}
        />
        {suffix && (
          <span
            aria-hidden="true"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-sm pointer-events-none select-none"
          >
            {suffix}
          </span>
        )}
      </div>

      {note && (
        <p className="text-[#9CA3AF] text-[10px] leading-relaxed font-[family-name:var(--font-space)]">{note}</p>
      )}
    </div>
  )
}
