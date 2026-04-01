'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Checkbox, Tooltip } from '@/components/calculator-shared'
import type { TikTokFormState } from '../lib/types'

interface MarketingSectionProps {
  form: TikTokFormState
  onChange: (updates: Partial<TikTokFormState>) => void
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
          <span className="text-[13px] font-bold text-[#1A1A1A]">Central de Marketing</span>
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
                <label htmlFor="tt-desconto" className="text-sm font-semibold text-[#1A1A1A]">
                  Desconto (%)
                </label>
                <div className="relative flex items-center">
                  <input
                    id="tt-desconto"
                    type="text"
                    value={form.desconto}
                    onChange={(e) => onChange({ desconto: e.target.value })}
                    placeholder="Ex: 10"
                    className="input-base w-full pr-8"
                  />
                  <span aria-hidden="true" className="pointer-events-none absolute right-3 text-sm text-[#9CA3AF]">%</span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5">
                  <label htmlFor="tt-roas" className="text-sm font-semibold text-[#1A1A1A]">
                    ROAS (Ads)
                  </label>
                  <Tooltip content="Retorno sobre investimento em Ads. Ex: ROAS 10 = R$1 gasto a cada R$10 vendidos." />
                </div>
                <input
                  id="tt-roas"
                  type="text"
                  value={form.roas}
                  onChange={(e) => onChange({ roas: e.target.value })}
                  placeholder="Ex: 10"
                  className="input-base w-full"
                />
              </div>

              <Checkbox
                id="tt-programa-frete"
                label="Participa do Programa de Frete (+6% taxa de serviço, máx R$50)"
                sublabel="Taxa adicional cobrada sobre o valor do pedido."
                checked={form.useProgramaFrete}
                onChange={(v) => onChange({ useProgramaFrete: v })}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
