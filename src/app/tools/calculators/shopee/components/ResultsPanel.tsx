'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'
import { formatBRL, formatPct, parseDecimal, MarketComparison, MonthlyProjection } from '@/components/calculator-shared'
import { FeeBreakdown } from './FeeBreakdown'
import { TierTable } from './TierTable'
import type { CalcResult, FormState } from '../lib/types'

interface ResultsPanelProps {
  result: CalcResult
  form: FormState
}

export function ResultsPanel({ result, form }: ResultsPanelProps) {
  const { price, listedPrice, fees, totalCost, lucro, margem, boundaryAlert, kitQty } = result
  const marketPrice = parseDecimal(form.precoMercado)
  const vendasMes = parseDecimal(form.vendasMes)
  const marginColor = margem >= 20 ? '#22C55E' : margem >= 10 ? '#F59E0B' : '#EF4444'
  const isNegative = lucro < 0
  const hasInflation = listedPrice > price + 0.01
  const isTier1 = fees.tier.tier === 1

  return (
    <motion.div
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex flex-col gap-4"
    >
      <div
        className="rounded-[14px] border bg-[#FFFFFF] p-7 text-center"
        style={{
          borderColor: 'rgba(var(--accent-rgb), 0.15)',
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
            {fees.tier.label} - {Math.round(fees.tier.rate * 100)}%
            {fees.tier.fixed > 0 ? ` + ${formatBRL(fees.tier.fixed)}` : ''}
          </span>
        </div>

        <p
          className="font-[family-name:var(--font-jet)] text-[36px] font-extrabold leading-none tabular-nums"
          style={{ color: 'var(--accent-ink)' }}
        >
          {formatBRL(price)}
        </p>

        {form.calcMode !== 'price' && (
          <p className="mt-2 text-xs text-[#9CA3AF] font-[family-name:var(--font-space)]">
            Sugerido para {formatPct(margem)} de margem
          </p>
        )}

        {hasInflation && (
          <div className="mt-2.5 flex items-center justify-center gap-2">
            <span className="text-xs text-[#6B7280]">Anunciar por:</span>
            <span className="text-sm font-bold tabular-nums text-[#1A1A1A] font-[family-name:var(--font-jet)]">
              {formatBRL(listedPrice)}
            </span>
            <span className="text-[10px] text-[#9CA3AF]">(com desconto/cupom)</span>
          </div>
        )}

        {form.isKit && kitQty > 1 && (
          <p className="mt-1.5 text-xs text-[#6B7280]">
            Kit com {kitQty} unidades · <span className="font-semibold tabular-nums text-[#1A1A1A]">{formatBRL(price / kitQty)} por unidade</span>
          </p>
        )}
      </div>

      {isTier1 && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 rounded-xl border border-l-[3px] border-[#FECACA] border-l-[#EF4444] bg-[#FEF2F2] p-4"
        >
          <AlertTriangle size={15} className="mt-0.5 shrink-0 text-[#EF4444]" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-[#991B1B]">
            <strong>Atenção:</strong> produtos abaixo de R$8 pagam 50% de comissão. Considere vender em kits para subir de faixa.
          </p>
        </motion.div>
      )}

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
              <strong>Atenção:</strong> reduzindo <strong className="tabular-nums">{formatBRL(boundaryAlert.reducao)}</strong> para{' '}
              <strong className="tabular-nums">{formatBRL(boundaryAlert.precoAlternativo)}</strong>, você economizaria{' '}
              <strong className="tabular-nums">{formatBRL(boundaryAlert.economiaFees)}</strong> em taxas.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-3">
        <div className={`glass-card border-l-[3px] p-5 ${isNegative ? 'border-l-[#EF4444]' : 'border-l-[#22C55E]'}`}>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] font-[family-name:var(--font-space)]">
            Lucro por Venda
          </p>
          <p className="text-2xl font-black tabular-nums font-[family-name:var(--font-jet)]" style={{ color: isNegative ? '#EF4444' : '#22C55E' }}>
            {formatBRL(lucro)}
          </p>
          {form.isKit && kitQty > 1 && (
            <p className="mt-1 text-[10px] tabular-nums text-[#6B7280] font-[family-name:var(--font-jet)]">
              {formatBRL(lucro / kitQty)} por unidade
            </p>
          )}
          {isNegative && (
            <p className="mt-1 flex items-center gap-1 text-[11px] text-[#EF4444]">
              <AlertTriangle size={11} aria-hidden="true" /> Prejuízo
            </p>
          )}
        </div>

        <div className={`glass-card border-l-[3px] p-5 ${margem >= 0 ? 'border-l-[#22C55E]' : 'border-l-[#EF4444]'}`}>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#6B7280] font-[family-name:var(--font-space)]">
            Margem de Lucro
          </p>
          <p className="text-2xl font-black tabular-nums font-[family-name:var(--font-jet)]" style={{ color: marginColor }}>
            {formatPct(margem)}
          </p>
          <p className="mt-1 text-[11px]" style={{ color: marginColor }}>
            {margem >= 20 ? 'Saudável' : margem >= 10 ? 'Atenção' : 'Crítica'}
          </p>
        </div>
      </div>

      <FeeBreakdown fees={fees} price={price} totalCost={totalCost} lucro={lucro} />

      {marketPrice > 0 && <MarketComparison price={price} marketPrice={marketPrice} />}

      {vendasMes > 0 && (
        <MonthlyProjection
          faturamentoMensal={result.faturamentoMensal}
          custoMensalTotal={result.custoMensalTotal}
          lucroMensal={result.lucroMensal}
          vendasMes={vendasMes}
        />
      )}

      <TierTable activeTier={fees.tier} showCpfNote={form.sellerType === 'CPF'} />
    </motion.div>
  )
}
