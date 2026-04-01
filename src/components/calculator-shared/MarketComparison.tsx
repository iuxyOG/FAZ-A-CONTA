import { formatBRL, formatPct } from './format'

interface MarketComparisonProps {
  price: number
  marketPrice: number
}

export function MarketComparison({ price, marketPrice }: MarketComparisonProps) {
  if (marketPrice <= 0) return null

  const diffPct = ((price - marketPrice) / marketPrice) * 100
  const absDiff = Math.abs(diffPct)

  const status = (() => {
    if (absDiff < 5) return { color: '#22C55E', text: 'Preço competitivo' }
    if (diffPct > 15) return { color: '#EF4444', text: 'Significativamente acima da média' }
    if (diffPct > 5) return { color: '#F59E0B', text: 'Acima da média do mercado' }
    return { color: '#F59E0B', text: 'Abaixo da média, revise a margem' }
  })()

  return (
    <div className="glass-card flex flex-col gap-3 p-5">
      <h3 className="text-[11px] font-bold uppercase tracking-[2px] text-[#9CA3AF] font-[family-name:var(--font-space)]">
        Comparação com Mercado
      </h3>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] p-3.5">
          <p className="mb-1 text-[9px] font-semibold uppercase tracking-wider text-[#6B7280] font-[family-name:var(--font-space)]">Seu Preço</p>
          <p className="text-lg font-extrabold tabular-nums text-[#1A1A1A] font-[family-name:var(--font-jet)]">{formatBRL(price)}</p>
        </div>
        <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5">
          <p className="mb-1 text-[9px] font-semibold uppercase tracking-wider text-[#6B7280] font-[family-name:var(--font-space)]">Média do Mercado</p>
          <p className="text-lg font-bold tabular-nums text-[#1A1A1A] font-[family-name:var(--font-jet)]">{formatBRL(marketPrice)}</p>
        </div>
      </div>

      <div
        className="flex items-center gap-3 rounded-xl border p-3"
        style={{ backgroundColor: `${status.color}08`, borderColor: `${status.color}20` }}
      >
        <div aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: status.color }} />
        <div>
          <p className="text-sm font-bold font-[family-name:var(--font-space)]" style={{ color: status.color }}>
            {status.text}
          </p>
          <p className="mt-0.5 text-[11px] text-[#6B7280] font-[family-name:var(--font-space)]">
            {diffPct > 0 ? '+' : ''}
            {formatPct(diffPct)} em relação à média
          </p>
        </div>
      </div>
    </div>
  )
}
