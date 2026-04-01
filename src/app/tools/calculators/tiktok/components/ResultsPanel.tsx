'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'
import { formatBRL, formatPct, parseDecimal, MarketComparison, MonthlyProjection, ResultRow } from '@/components/calculator-shared'
import type { TikTokCalcResult, TikTokFormState } from '../lib/types'

interface ResultsPanelProps {
  result: TikTokCalcResult
  form: TikTokFormState
}

export function ResultsPanel({ result, form }: ResultsPanelProps) {
  const { price, listedPrice, fees, totalCost, lucro, margem, boundaryAlert, kitQty } = result
  const marketPrice = parseDecimal(form.precoMercado)
  const vendasMes = parseDecimal(form.vendasMes)
  const marginColor = margem >= 20 ? '#22C55E' : margem >= 10 ? '#F59E0B' : '#EF4444'
  const isNegative = lucro < 0
  const hasInflation = listedPrice > price + 0.01
  const pctInTaxes = price > 0 ? (fees.totalFees / price) * 100 : 0
  const badgeText = form.isNewSeller ? 'Novo Vendedor (0%)' : 'Comissão 6%'

  return (
    <motion.div
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex flex-col gap-4"
    >
      <div
        className="rounded-2xl border bg-[#FFFFFF] p-8 text-center"
        style={{
          borderColor: 'rgba(var(--accent-rgb), 0.2)',
          boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)',
        }}
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#6B7280]">
            {form.calcMode === 'price' ? 'Preço Analisado' : 'Preço Sugerido'}
          </p>
          <span
            className="shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold"
            style={{
              color: 'var(--accent-ink)',
              backgroundColor: 'rgba(var(--accent-rgb), 0.1)',
              border: '1px solid rgba(var(--accent-rgb), 0.18)',
            }}
          >
            {badgeText}
          </span>
        </div>

        <p
          className="font-[family-name:var(--font-jet)] text-[36px] font-bold leading-none tabular-nums"
          style={{ color: 'var(--accent-ink)' }}
        >
          {formatBRL(price)}
        </p>

        {hasInflation && (
          <div className="mt-2.5 flex items-center justify-center gap-2">
            <span className="text-xs text-[#6B7280]">Anunciar por:</span>
            <span className="text-sm font-bold tabular-nums text-[#1A1A1A] font-[family-name:var(--font-jet)]">
              {formatBRL(listedPrice)}
            </span>
            <span className="text-[10px] text-[#9CA3AF]">(com desconto)</span>
          </div>
        )}

        {form.isKit && kitQty > 1 && (
          <p className="mt-1.5 text-xs text-[#6B7280]">
            Kit com {kitQty} unidades · <span className="font-semibold tabular-nums text-[#1A1A1A]">{formatBRL(price / kitQty)} por unidade</span>
          </p>
        )}

        {form.isNewSeller && (
          <p className="mt-2 text-[11px] font-semibold text-[#166534]">
            Isenção de comissão por 60 dias para novos vendedores.
          </p>
        )}
      </div>

      <AnimatePresence>
        {boundaryAlert && (
          <motion.div
            key="boundary"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-start gap-3 rounded-xl border border-l-[3px] border-[#FDE68A] border-l-[#F59E0B] bg-[#FFFBEB] p-4"
          >
            <AlertTriangle size={15} className="mt-0.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[#92400E]">
              <strong>Dica:</strong> subindo para <strong className="tabular-nums">{formatBRL(boundaryAlert.precoAlternativo)}</strong> você economiza{' '}
              <strong className="tabular-nums">{formatBRL(boundaryAlert.economia)}</strong> em taxas. Acima de R$79 não há taxa fixa de R$2.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-3">
        <div className={`glass-card border-l-[3px] p-4 ${isNegative ? 'border-l-[#EF4444]' : 'border-l-[#22C55E]'}`}>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] font-[family-name:var(--font-space)]">
            Lucro por Venda
          </p>
          <p className="text-2xl font-black tabular-nums font-[family-name:var(--font-jet)]" style={{ color: isNegative ? '#EF4444' : '#22C55E' }}>
            {formatBRL(lucro)}
          </p>
          {isNegative && (
            <p className="mt-1 flex items-center gap-1 text-[11px] text-[#EF4444]">
              <AlertTriangle size={11} aria-hidden="true" /> Prejuízo
            </p>
          )}
        </div>

        <div className={`glass-card border-l-[3px] p-4 ${margem >= 0 ? 'border-l-[#22C55E]' : 'border-l-[#EF4444]'}`}>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] font-[family-name:var(--font-space)]">
            Margem de Lucro
          </p>
          <p className="text-2xl font-black tabular-nums font-[family-name:var(--font-jet)]" style={{ color: marginColor }}>
            {formatPct(margem)}
          </p>
          <p className="mt-1 text-[11px]" style={{ color: marginColor }}>
            {margem >= 20 ? 'Saudável' : margem >= 10 ? 'Baixa' : 'Crítica'}
          </p>
        </div>
      </div>

      <div className="glass-card p-4">
        <h3 className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B7280] font-[family-name:var(--font-space)]">
          Detalhamento
        </h3>
        <ResultRow label="Preço de Venda" value={formatBRL(price)} bold />
        <ResultRow label="- Custo Total do Produto" value={`-${formatBRL(totalCost)}`} deduction />
        <ResultRow
          label={`- Comissão TikTok (${form.isNewSeller ? '0%' : '6%'})`}
          value={fees.comissao > 0 ? `-${formatBRL(fees.comissao)}` : 'R$ 0,00'}
          deduction={fees.comissao > 0}
          dim={fees.comissao === 0}
        />
        {fees.taxaFixa > 0 && <ResultRow label="- Taxa Fixa (< R$79)" value={`-${formatBRL(fees.taxaFixa)}`} deduction />}
        {fees.comissaoAfiliado > 0 && <ResultRow label={`- Comissão Afiliado (${form.afiliadoPct}%)`} value={`-${formatBRL(fees.comissaoAfiliado)}`} deduction />}
        {fees.taxaFrete > 0 && <ResultRow label="- Taxa Programa de Frete (6%)" value={`-${formatBRL(fees.taxaFrete)}`} deduction />}
        {fees.imposto > 0 && <ResultRow label="- Imposto" value={`-${formatBRL(fees.imposto)}`} deduction />}
        {fees.freteCusto > 0 && <ResultRow label="- Custo do Frete" value={`-${formatBRL(fees.freteCusto)}`} deduction />}
        {fees.adsCost > 0 && <ResultRow label="- Ads" value={`-${formatBRL(fees.adsCost)}`} deduction />}

        <div className="my-2.5" style={{ borderTop: '2px solid rgba(var(--accent-rgb), 0.35)' }} />

        <ResultRow label="Total em Taxas" value={formatBRL(fees.totalFees)} bold />
        <ResultRow label="% do preço em taxas" value={formatPct(pctInTaxes)} dim />

        <div className="my-2.5 border-t border-[#F3F4F6]" />

        <ResultRow label="= Lucro Líquido por Venda" value={formatBRL(lucro)} bold accent />
      </div>

      {marketPrice > 0 && <MarketComparison price={price} marketPrice={marketPrice} />}

      {vendasMes > 0 && (
        <MonthlyProjection
          faturamentoMensal={result.faturamentoMensal}
          custoMensalTotal={result.custoMensalTotal}
          lucroMensal={result.lucroMensal}
          vendasMes={vendasMes}
        />
      )}

      <div className="glass-card flex flex-col gap-2 p-4">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B7280] font-[family-name:var(--font-space)]">
          Taxas TikTok Shop 2026
        </h3>
        <div className="space-y-1 text-[11px] leading-relaxed text-[#6B7280]">
          <p>Comissão padrão: <span className="font-semibold text-[#1A1A1A]">6%</span> (teto R$50/pedido)</p>
          <p>Taxa fixa: <span className="font-semibold text-[#1A1A1A]">R$2,00</span> para itens abaixo de R$79</p>
          <p>Programa de Frete: <span className="font-semibold text-[#1A1A1A]">6%</span> (máx. R$50/pedido)</p>
          <p>Novos vendedores: <span className="font-semibold text-[#166534]">0% comissão por 60 dias</span></p>
        </div>
      </div>
    </motion.div>
  )
}
