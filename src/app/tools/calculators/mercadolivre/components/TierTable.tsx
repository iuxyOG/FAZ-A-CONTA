import { formatBRL } from '@/components/calculator-shared/format'
import { ML_TIERS } from '../constants/tiers'
import { getMLTier } from '../lib/ml-fees'

interface TierTableProps {
  activePrice: number
}

export function TierTable({ activePrice }: TierTableProps) {
  const activeTier = getMLTier(activePrice)

  return (
    <div className="glass-card flex flex-col gap-3 p-4">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B7280] font-[family-name:var(--font-space)]">
        Custo Fixo por Faixa · Mercado Livre 2026
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#F3F4F6]">
              {['Faixa', 'Preço do Produto', 'Custo Fixo'].map((header) => (
                <th
                  key={header}
                  className="px-1.5 pb-2.5 text-left text-[9px] font-black uppercase tracking-[0.2em] text-[#6B7280] first:pl-0 font-[family-name:var(--font-space)]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ML_TIERS.map((tier, index) => {
              const isActive = tier.tier === activeTier.tier
              const rowBackground = isActive
                ? 'rgba(var(--accent-rgb), 0.06)'
                : index % 2 === 0
                  ? '#FFFFFF'
                  : '#F9FAFB'

              return (
                <tr key={tier.tier} className="border-b border-[#F3F4F6]" style={{ backgroundColor: rowBackground }}>
                  <td className="px-1.5 py-2.5 pl-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-bold" style={{ color: isActive ? 'var(--accent-ink)' : '#1A1A1A' }}>
                        {tier.label}
                      </span>
                      {isActive && (
                        <span className="text-[9px] font-black uppercase" style={{ color: 'var(--accent-ink)' }}>
                          Atual
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-1.5 py-2.5 text-[11px] text-[#6B7280]">
                    {tier.maxPrice === Infinity
                      ? `>= ${formatBRL(tier.minPrice)}`
                      : tier.minPrice === 0
                        ? `Até ${formatBRL(tier.maxPrice)}`
                        : `${formatBRL(tier.minPrice)} - ${formatBRL(tier.maxPrice)}`}
                  </td>
                  <td className="px-1.5 py-2.5">
                    <span className="text-[12px] font-bold tabular-nums font-[family-name:var(--font-jet)]" style={{ color: isActive ? 'var(--accent-ink)' : '#1A1A1A' }}>
                      {tier.isPercentage ? '50% do valor' : tier.fixed > 0 ? formatBRL(tier.fixed) : '—'}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="text-[10px] text-[#9CA3AF]">
        Acima de R$79 não há custo fixo e o produto ganha selo de frete grátis.
      </p>
    </div>
  )
}
