'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { ToggleGroup, Checkbox } from '@/components/calculator-shared'
import type { FormState } from '../lib/types'
import { ACELERA_OPTIONS } from '../constants/tiers'

const COUPON_OPTIONS = [
  { value: 'pct' as const, label: 'Porcentagem (%)' },
  { value: 'fixed' as const, label: 'Valor Real (R$)' },
]

interface MarketingSectionProps {
  form: FormState
  onChange: (updates: Partial<FormState>) => void
}

export function MarketingSection({ form, onChange }: MarketingSectionProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="glass-card mt-3 overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between px-4 py-3 transition-colors hover:bg-[#F9FAFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-color)]"
      >
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-bold text-[#1A1A1A] font-[family-name:var(--font-space)]">Central de Marketing</span>
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-medium"
            style={{
              color: 'var(--accent-ink)',
              backgroundColor: 'rgba(var(--accent-rgb), 0.08)',
              border: '1px solid rgba(var(--accent-rgb), 0.14)',
            }}
          >
            Opcional
          </span>
        </div>
        {isOpen ? (
          <ChevronUp size={15} className="shrink-0 text-[#9CA3AF]" aria-hidden="true" />
        ) : (
          <ChevronDown size={15} className="shrink-0 text-[#9CA3AF]" aria-hidden="true" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-3 border-t border-[#F3F4F6] px-4 pt-3 pb-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="desconto" className="text-[13px] font-semibold text-[#374151]">
                  Desconto (%)
                </label>
                <div className="relative">
                  <input
                    id="desconto"
                    type="text"
                    value={form.desconto}
                    onChange={(e) => onChange({ desconto: e.target.value })}
                    placeholder="Ex: 10 (para criar a tag de promoção)"
                    className="input-base w-full"
                    style={{ paddingRight: '40px' }}
                  />
                  <span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#9CA3AF]">%</span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#6B7280]">
                  Instrução: crie uma promoção com este percentual dentro da Central de Marketing da Shopee.
                </p>
              </div>

              <div className="flex flex-col gap-3 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4">
                <label className="text-[13px] font-semibold text-[#374151]">Cupom da Loja</label>
                <ToggleGroup
                  options={COUPON_OPTIONS}
                  value={form.couponType}
                  onChange={(v) => onChange({ couponType: v })}
                  size="sm"
                />
                <div className="relative">
                  {form.couponType === 'fixed' && (
                    <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#9CA3AF]">R$</span>
                  )}
                  <input
                    type="text"
                    value={form.couponValue}
                    onChange={(e) => onChange({ couponValue: e.target.value })}
                    placeholder={form.couponType === 'pct' ? 'Ex: 5' : 'Ex: 3,50'}
                    aria-label={form.couponType === 'pct' ? 'Percentual do cupom' : 'Valor do cupom em reais'}
                    className="input-base w-full"
                    style={{ paddingLeft: form.couponType === 'fixed' ? '40px' : undefined, paddingRight: form.couponType === 'pct' ? '40px' : undefined }}
                  />
                  {form.couponType === 'pct' && (
                    <span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#9CA3AF]">%</span>
                  )}
                </div>
                <p className="text-[11px] leading-relaxed text-[#6B7280]">
                  O valor será aplicado sobre o preço já com o desconto para inflar o preço final.
                </p>
              </div>

              <Checkbox
                id="use-campanhas"
                label="Campanhas de Destaque (+2,5% taxa)"
                sublabel="Taxa adicional cobrada sobre todas as vendas durante o período da campanha"
                checked={form.useCampanhas}
                onChange={(v) => onChange({ useCampanhas: v })}
              />

              <div className="flex flex-col gap-1.5">
                <label htmlFor="acelera" className="text-[13px] font-semibold text-[#374151]">
                  Shopee Acelera (Opcional)
                </label>
                <select
                  id="acelera"
                  value={form.aceleraOption}
                  onChange={(e) => onChange({ aceleraOption: e.target.value as FormState['aceleraOption'] })}
                  className="input-base w-full cursor-pointer"
                  style={{ colorScheme: 'light' }}
                >
                  {ACELERA_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-[#6B7280]">
                  Taxa cobrada sobre o valor a receber (preço - comissão - tarifa).
                </p>
              </div>

              <Checkbox
                id="use-devolucao"
                label="Devolução Fácil Shopee (+R$ 0,49 por item)"
                checked={form.useDevolucao}
                onChange={(v) => onChange({ useDevolucao: v })}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
