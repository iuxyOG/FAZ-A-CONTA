import { formatBRL, formatPct } from '@/components/calculator-shared/format'
import type { FeeBreakdown as FeeBreakdownType } from '../lib/types'

interface RowProps {
  label: string
  value: string
  deduction?: boolean
  bold?: boolean
  accent?: boolean
  dim?: boolean
}

function Row({ label, value, deduction, bold, accent, dim }: RowProps) {
  const labelClass = accent
    ? 'text-[var(--accent-ink)]'
    : bold
      ? 'text-[#1A1A1A]'
      : dim
        ? 'text-[#9CA3AF]'
        : 'text-[#6B7280]'

  const valueClass = accent
    ? 'text-[var(--accent-ink)] text-base font-extrabold'
    : deduction
      ? 'text-[#EF4444]'
      : bold
        ? 'text-[#1A1A1A] font-bold'
        : dim
          ? 'text-[#9CA3AF]'
          : 'text-[#1A1A1A]'

  return (
    <div className={`flex items-center justify-between border-b border-[#F3F4F6] py-2.5 last:border-0 ${bold ? 'font-bold' : ''}`}>
      <span className={`text-[13px] ${labelClass}`}>{label}</span>
      <span className={`text-[13px] tabular-nums font-[family-name:var(--font-jet)] ${valueClass}`}>{value}</span>
    </div>
  )
}

interface FeeBreakdownProps {
  fees: FeeBreakdownType
  price: number
  totalCost: number
  lucro: number
}

export function FeeBreakdown({ fees, price, totalCost, lucro }: FeeBreakdownProps) {
  const pctInTaxes = price > 0 ? (fees.totalFees / price) * 100 : 0
  const commissionLabel = `- Comissão Shopee (${Math.round(fees.tier.rate * 100)}%)`

  return (
    <div className="glass-card p-4">
      <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[2px] text-[#9CA3AF] font-[family-name:var(--font-space)]">
        Detalhamento
      </h3>

      <Row label="Preço de Venda" value={formatBRL(price)} bold />
      <Row label="- Custo Total do Produto" value={`-${formatBRL(totalCost)}`} deduction />
      <Row label={commissionLabel} value={`-${formatBRL(fees.comissao)}`} deduction />
      {fees.tarifa > 0 && <Row label={`- Tarifa Fixa (${fees.tier.label})`} value={`-${formatBRL(fees.tarifa)}`} deduction />}
      {fees.cpfExtra > 0 && <Row label="- Taxa CPF (+450 pedidos)" value={`-${formatBRL(fees.cpfExtra)}`} deduction />}
      {fees.imposto > 0 && <Row label="- Imposto" value={`-${formatBRL(fees.imposto)}`} deduction />}
      {fees.campanhas > 0 && <Row label="- Campanhas de Destaque (2,5%)" value={`-${formatBRL(fees.campanhas)}`} deduction />}
      {fees.adsCost > 0 && <Row label="- Shopee Ads" value={`-${formatBRL(fees.adsCost)}`} deduction />}
      {fees.aceleraCost > 0 && <Row label="- Shopee Acelera" value={`-${formatBRL(fees.aceleraCost)}`} deduction />}
      {fees.devolucao > 0 && <Row label="- Devolução Fácil Shopee" value={`-${formatBRL(fees.devolucao)}`} deduction />}

      <div className="my-2.5" style={{ borderTop: '2px solid rgba(var(--accent-rgb), 0.35)' }} />

      <Row label="Total em Taxas" value={formatBRL(fees.totalFees)} bold />
      <Row label="% do preço em taxas" value={formatPct(pctInTaxes)} dim />

      <div className="my-2.5 border-t border-[#F3F4F6]" />

      <Row label="= Lucro Líquido por Venda" value={formatBRL(lucro)} bold accent />
    </div>
  )
}
