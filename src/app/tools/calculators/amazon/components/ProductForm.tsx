'use client'

import { InputField, ToggleGroup, Checkbox, Tooltip } from '@/components/calculator-shared'
import type { AmazonFormState, CalcMode } from '../lib/types'
import { AMAZON_CATEGORIES } from '../constants/categories'
import { TrendingUp, DollarSign, Target } from 'lucide-react'
import type { ElementType } from 'react'

interface ModeCard {
  mode: CalcMode
  label: string
  subtitle: string
  Icon: ElementType
}

const CALC_MODES: ModeCard[] = [
  { mode: 'margin', label: 'Margem de Lucro', subtitle: 'Define o lucro (%)', Icon: TrendingUp },
  { mode: 'price', label: 'Preço de Venda', subtitle: 'Define o preço (R$)', Icon: DollarSign },
  { mode: 'profit', label: 'Lucro Desejado', subtitle: 'Define o lucro (R$)', Icon: Target },
]

const PLAN_OPTIONS = [
  { value: 'individual' as const, label: 'Individual' },
  { value: 'profissional' as const, label: 'Profissional' },
]

interface ProductFormProps {
  form: AmazonFormState
  onChange: (updates: Partial<AmazonFormState>) => void
}

export function ProductForm({ form, onChange }: ProductFormProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-xl border border-[#E5E7EB]">
        <div className="flex items-center justify-between bg-gradient-to-r from-[#FF9900] to-[#E68A00] px-4 py-3">
          <h2 className="text-[13px] font-bold uppercase tracking-[1.5px] text-[#1A1A1A] font-[family-name:var(--font-space)]">
            Dados do Produto
          </h2>
          <span className="rounded-full bg-[rgba(255,255,255,0.2)] px-3 py-1 text-[11px] font-bold text-[#1A1A1A]">
            Taxas 2026
          </span>
        </div>

        <div className="flex flex-col gap-4 bg-[#FFFFFF] p-4">
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-semibold text-[#374151] font-[family-name:var(--font-space)]">
              Plano de Venda
            </label>
            <ToggleGroup
              options={PLAN_OPTIONS}
              value={form.plan}
              onChange={(v) => onChange({ plan: v })}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="amz-category" className="text-[13px] font-semibold text-[#374151] font-[family-name:var(--font-space)]">
              Categoria
              <span className="ml-1" style={{ color: 'var(--accent-ink)' }} aria-hidden="true">*</span>
            </label>
            <select
              id="amz-category"
              value={form.category}
              onChange={(e) => onChange({ category: e.target.value })}
              className="input-base w-full cursor-pointer"
              style={{ colorScheme: 'light' }}
            >
              {AMAZON_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label} ({(cat.rate * 100).toFixed(0)}%)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <InputField
              id="amz-custo-unitario"
              label="Custo do Produto"
              value={form.custoUnitario}
              onChange={(v) => onChange({ custoUnitario: v })}
              placeholder="Ex: 4,50"
              prefix="R$"
              required
            />
            <InputField
              id="amz-custo-embalagem"
              label="Custo da Embalagem"
              value={form.custoEmbalagem}
              onChange={(v) => onChange({ custoEmbalagem: v })}
              placeholder="Ex: 0,80"
              prefix="R$"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Checkbox
              id="amz-is-kit"
              label="Este anúncio é um kit com múltiplos produtos?"
              checked={form.isKit}
              onChange={(v) => onChange({ isKit: v })}
            />
            {form.isKit && (
              <div className="flex flex-col gap-2 pl-7">
                <InputField
                  id="amz-kit-quantidade"
                  label="Quantidade de produtos no kit"
                  value={form.kitQuantidade}
                  onChange={(v) => onChange({ kitQuantidade: v })}
                  placeholder="Ex: 3 (para vender 3 camisas juntas)"
                  required
                />
                <p className="text-[11px] leading-relaxed text-[#6B7280]">
                  O custo total será multiplicado por esta quantidade automaticamente.
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-semibold text-[#374151] font-[family-name:var(--font-space)]">
              Como você quer calcular o preço?
            </label>
            <div className="grid grid-cols-3 gap-3">
              {CALC_MODES.map(({ mode, label, subtitle, Icon }) => {
                const isActive = form.calcMode === mode

                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onChange({ calcMode: mode })}
                    aria-pressed={isActive}
                    className="flex flex-col items-center justify-center rounded-xl border p-2.5 min-h-[74px] text-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
                    style={
                      isActive
                        ? {
                            borderColor: 'var(--accent-color)',
                            backgroundColor: 'rgba(var(--accent-rgb), 0.04)',
                            color: 'var(--accent-ink)',
                          }
                        : {
                            borderColor: '#E5E7EB',
                            backgroundColor: '#FFFFFF',
                            color: '#6B7280',
                          }
                    }
                  >
                    <div
                      className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full border"
                      style={
                        isActive
                          ? {
                              backgroundColor: 'rgba(var(--accent-rgb), 0.1)',
                              borderColor: 'rgba(var(--accent-rgb), 0.16)',
                            }
                          : {
                              backgroundColor: '#F9FAFB',
                              borderColor: '#E5E7EB',
                              color: '#9CA3AF',
                            }
                      }
                    >
                      <Icon size={15} className="shrink-0" aria-hidden="true" />
                    </div>
                    <span className="text-[12px] font-semibold leading-tight">{label}</span>
                    <span className="mt-0.5 text-[10px] leading-tight text-[#9CA3AF]">{subtitle}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {form.calcMode === 'margin' && (
            <InputField
              id="amz-margem"
              label="Margem de Lucro Desejada"
              value={form.margem}
              onChange={(v) => onChange({ margem: v })}
              placeholder="Ex: 30"
              suffix="%"
              required
            />
          )}
          {form.calcMode === 'price' && (
            <InputField
              id="amz-preco-venda"
              label="Preço de Venda"
              value={form.precoVenda}
              onChange={(v) => onChange({ precoVenda: v })}
              placeholder="Ex: 49,90"
              prefix="R$"
              required
            />
          )}
          {form.calcMode === 'profit' && (
            <InputField
              id="amz-lucro-desejado"
              label="Lucro Desejado"
              value={form.lucroDesejado}
              onChange={(v) => onChange({ lucroDesejado: v })}
              placeholder="Ex: 5,00"
              prefix="R$"
              required
            />
          )}
        </div>
      </div>

      <div className="glass-card flex flex-col gap-4 p-4">
        <h3 className="text-[11px] font-bold uppercase tracking-[2px] text-[#9CA3AF] font-[family-name:var(--font-space)]">
          Outras Configurações
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <label htmlFor="amz-tax-rate" className="text-[13px] font-semibold text-[#374151] font-[family-name:var(--font-space)]">
                Imposto
              </label>
              <Tooltip content="Percentual de imposto sobre a receita (ex: Simples Nacional). Ex: 6 para 6%." />
            </div>
            <div className="relative">
              <input
                id="amz-tax-rate"
                type="text"
                value={form.taxRate}
                onChange={(e) => onChange({ taxRate: e.target.value })}
                placeholder="Ex: 5"
                className="input-base w-full"
                style={{ paddingRight: '40px' }}
              />
              <span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#9CA3AF]">%</span>
            </div>
            <p className="text-[10px] text-[#9CA3AF]">Salvo automaticamente</p>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <label htmlFor="amz-frete" className="text-[13px] font-semibold text-[#374151] font-[family-name:var(--font-space)]">
                Custo do Frete
              </label>
              <Tooltip content="Valor do frete. A comissão Amazon incide sobre preço + frete." />
            </div>
            <div className="relative">
              <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#9CA3AF]">R$</span>
              <input
                id="amz-frete"
                type="text"
                value={form.freteCusto}
                onChange={(e) => onChange({ freteCusto: e.target.value })}
                placeholder="Ex: 15"
                className="input-base w-full"
                style={{ paddingLeft: '40px' }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <label htmlFor="amz-fba" className="text-[13px] font-semibold text-[#374151] font-[family-name:var(--font-space)]">
                Custo FBA
              </label>
              <Tooltip content="Se usa FBA, informe o custo estimado por unidade. Deixe vazio se faz envio próprio." />
            </div>
            <div className="relative">
              <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#9CA3AF]">R$</span>
              <input
                id="amz-fba"
                type="text"
                value={form.fbaCost}
                onChange={(e) => onChange({ fbaCost: e.target.value })}
                placeholder="Ex: 8,50"
                className="input-base w-full"
                style={{ paddingLeft: '40px' }}
              />
            </div>
          </div>

          <InputField
            id="amz-preco-mercado"
            label="Preço Médio do Mercado"
            value={form.precoMercado}
            onChange={(v) => onChange({ precoMercado: v })}
            placeholder="Ex: 52,90"
            prefix="R$"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <InputField
            id="amz-vendas-mes"
            label="Vendas Estimadas / mês"
            value={form.vendasMes}
            onChange={(v) => onChange({ vendasMes: v })}
            placeholder="Ex: 100"
          />
        </div>
      </div>
    </div>
  )
}
