import { formatBRL } from './format'

interface MonthlyProjectionProps {
  faturamentoMensal: number
  custoMensalTotal: number
  lucroMensal: number
  vendasMes: number
  accentColor?: string
}

export function MonthlyProjection({
  faturamentoMensal,
  custoMensalTotal,
  lucroMensal,
  vendasMes,
}: MonthlyProjectionProps) {
  if (vendasMes <= 0) return null

  return (
    <div className="glass-card flex flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-[11px] font-bold uppercase tracking-[2px] text-[#9CA3AF] font-[family-name:var(--font-space)]">
          Projeção Mensal
        </h3>
        <span
          className="rounded-full px-2.5 py-0.5 text-[10px] font-medium tabular-nums font-[family-name:var(--font-jet)]"
          style={{
            color: 'var(--accent-ink)',
            backgroundColor: 'rgba(var(--accent-rgb), 0.08)',
            border: '1px solid rgba(var(--accent-rgb), 0.16)',
          }}
        >
          {vendasMes} {vendasMes === 1 ? 'venda' : 'vendas'}/mês
        </span>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center justify-between border-b border-[#F3F4F6] py-2.5">
          <span className="text-[13px] text-[#6B7280] font-[family-name:var(--font-space)]">Faturamento Mensal</span>
          <span className="text-[13px] font-semibold tabular-nums text-[#1A1A1A] font-[family-name:var(--font-jet)]">{formatBRL(faturamentoMensal)}</span>
        </div>
        <div className="flex items-center justify-between border-b border-[#F3F4F6] py-2.5">
          <span className="text-[13px] text-[#6B7280] font-[family-name:var(--font-space)]">Custo Total Mensal</span>
          <span className="text-[13px] tabular-nums text-[#EF4444] font-[family-name:var(--font-jet)]">-{formatBRL(custoMensalTotal)}</span>
        </div>

        <div className="my-2" style={{ borderTop: '2px solid rgba(var(--accent-rgb), 0.35)' }} />

        <div className="flex items-center justify-between py-2.5">
          <span className="text-sm font-bold text-[#1A1A1A] font-[family-name:var(--font-space)]">Lucro Mensal Estimado</span>
          <span
            className="text-base font-extrabold tabular-nums font-[family-name:var(--font-jet)]"
            style={{ color: lucroMensal >= 0 ? 'var(--accent-ink)' : '#EF4444' }}
          >
            {formatBRL(lucroMensal)}
          </span>
        </div>
      </div>
    </div>
  )
}
