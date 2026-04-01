interface ResultRowProps {
  label: string
  value: string
  deduction?: boolean
  bold?: boolean
  accent?: boolean
  dim?: boolean
  accentColor?: string
}

export function ResultRow({ label, value, deduction, bold, accent, dim }: ResultRowProps) {
  return (
    <div className={`flex items-center justify-between border-b border-[#F3F4F6] py-2.5 last:border-0 ${bold ? 'font-bold' : ''}`}>
      <span
        className={`text-[13px] font-[family-name:var(--font-space)] ${
          accent ? 'text-[var(--accent-ink)]' : deduction ? 'text-[#6B7280]' : dim ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
        }`}
      >
        {label}
      </span>
      <span
        className={`font-[family-name:var(--font-jet)] tabular-nums ${
          accent
            ? 'text-[var(--accent-ink)] text-base font-extrabold'
            : deduction
              ? 'text-[13px] text-[#EF4444]'
              : dim
                ? 'text-[13px] text-[#9CA3AF]'
                : bold
                  ? 'text-[13px] text-[#1A1A1A] font-bold'
                  : 'text-[13px] text-[#1A1A1A]'
        }`}
      >
        {value}
      </span>
    </div>
  )
}
