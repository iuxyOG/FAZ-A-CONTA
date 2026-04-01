'use client'

import { useState } from 'react'
import { Calculator, ShoppingBag, Store, Tv, Package, ChevronRight } from 'lucide-react'
import { ShopeeCalculator, DEFAULT_FORM as DEFAULT_SHOPEE } from './calculators/ShopeeCalculator'
import { MercadoLivreCalculator, DEFAULT_FORM as DEFAULT_ML } from './calculators/MercadoLivreCalculator'
import { TikTokCalculator, DEFAULT_FORM as DEFAULT_TT } from './calculators/TikTokCalculator'
import { AmazonCalculator, DEFAULT_FORM as DEFAULT_AMZ } from './calculators/AmazonCalculator'
import type { FormState as ShopeeFormState } from './calculators/shopee/lib/types'
import type { MLFormState } from './calculators/mercadolivre/lib/types'
import type { TikTokFormState } from './calculators/tiktok/lib/types'
import type { AmazonFormState } from './calculators/amazon/lib/types'
import type { ElementType, CSSProperties } from 'react'

type Marketplace = 'shopee' | 'ml' | 'tiktok' | 'amazon'

interface MarketplaceInfo {
  id: Marketplace
  name: string
  badge: string
  Icon: ElementType
  color: string
  rgb: string
  ink: string
  foreground: string
  headerGradient: string
}

const MARKETPLACES: MarketplaceInfo[] = [
  {
    id: 'shopee',
    name: 'Shopee',
    badge: 'Taxas 2026',
    Icon: ShoppingBag,
    color: '#EE4D2D',
    rgb: '238, 77, 45',
    ink: '#EE4D2D',
    foreground: '#FFFFFF',
    headerGradient: 'linear-gradient(135deg, #EE4D2D 0%, #D73211 100%)',
  },
  {
    id: 'ml',
    name: 'Mercado Livre',
    badge: 'Clássico & Premium',
    Icon: Store,
    color: '#FFE600',
    rgb: '255, 230, 0',
    ink: '#8A7A00',
    foreground: '#1A1A1A',
    headerGradient: 'linear-gradient(135deg, #FFE600 0%, #E6CF00 100%)',
  },
  {
    id: 'tiktok',
    name: 'TikTok Shop',
    badge: '6% + Afiliados',
    Icon: Tv,
    color: '#00F2EA',
    rgb: '0, 242, 234',
    ink: '#0F766E',
    foreground: '#1A1A1A',
    headerGradient: 'linear-gradient(135deg, #00F2EA 0%, #FF0050 100%)',
  },
  {
    id: 'amazon',
    name: 'Amazon',
    badge: '19 Categorias',
    Icon: Package,
    color: '#FF9900',
    rgb: '255, 153, 0',
    ink: '#B45309',
    foreground: '#1A1A1A',
    headerGradient: 'linear-gradient(135deg, #FF9900 0%, #E68A00 100%)',
  },
]

function getThemeVars(mp: MarketplaceInfo): CSSProperties {
  return {
    '--accent-color': mp.color,
    '--accent-rgb': mp.rgb,
    '--accent-foreground': mp.foreground,
    '--accent-ink': mp.ink,
  } as CSSProperties
}

export default function FazAContaPage() {
  const [active, setActive] = useState<Marketplace>('shopee')
  const [shopeeForm, setShopeeForm] = useState<ShopeeFormState>(DEFAULT_SHOPEE)
  const [mlForm, setMlForm] = useState<MLFormState>(DEFAULT_ML)
  const [ttForm, setTtForm] = useState<TikTokFormState>(DEFAULT_TT)
  const [amzForm, setAmzForm] = useState<AmazonFormState>(DEFAULT_AMZ)
  const activeMp = MARKETPLACES.find((m) => m.id === active)!

  return (
    <div
      className="min-h-screen text-[#E2E8F0] flex flex-col"
      style={{
        ...getThemeVars(activeMp),
        background:
          'radial-gradient(1200px 700px at 20% -10%, rgba(59,130,246,0.12) 0%, rgba(15,23,42,0) 55%), linear-gradient(180deg, #0B1220 0%, #0A1328 45%, #0C172D 100%)',
      }}
    >
      <header className="border-b border-[#1E293B] bg-[#0F172A]/95 backdrop-blur px-5 py-3 shrink-0">
        <div className="flex items-center gap-3.5">
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
            style={{ background: activeMp.headerGradient }}
          >
            <Calculator size={16} style={{ color: activeMp.foreground }} aria-hidden="true" />
          </div>
          <div>
            <h1
              className="text-[16px] leading-none text-[#F8FAFC] font-[family-name:var(--font-space)]"
              style={{ fontWeight: 800, letterSpacing: '-0.5px' }}
            >
              FAZ A CONTA
            </h1>
            <p
              className="mt-0.5 text-[10px] font-medium text-[#94A3B8] font-[family-name:var(--font-space)]"
              style={{ letterSpacing: '3px' }}
            >
              PRECIFICAÇÃO INTELIGENTE
            </p>
          </div>
        </div>
      </header>

      <nav
        className="grid grid-cols-4 gap-1 border-b border-[#1E293B] bg-[#0F172A] px-3 py-2 md:hidden shrink-0"
        aria-label="Marketplace"
      >
        {MARKETPLACES.map((mp) => {
          const isActive = active === mp.id

          return (
            <button
              key={mp.id}
              type="button"
              onClick={() => setActive(mp.id)}
              className="flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
              style={{
                backgroundColor: isActive ? `rgba(${mp.rgb}, 0.14)` : '#0F172A',
                color: isActive ? mp.color : '#94A3B8',
              }}
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-200"
                style={
                  isActive
                    ? {
                        backgroundColor: `rgba(${mp.rgb}, 0.12)`,
                        borderColor: `rgba(${mp.rgb}, 0.2)`,
                      }
                    : {
                        backgroundColor: '#111D34',
                        borderColor: '#23314D',
                      }
                }
              >
                <mp.Icon size={17} style={{ color: isActive ? mp.color : '#94A3B8' }} aria-hidden="true" />
              </div>
              <span className="text-[9px] font-semibold tracking-wide font-[family-name:var(--font-space)]">{mp.name}</span>
              {isActive && <div className="h-0.5 w-8 rounded-full" style={{ backgroundColor: mp.color }} />}
            </button>
          )
        })}
      </nav>

      <div className="flex flex-1 overflow-hidden">
        <aside className="hidden w-[286px] shrink-0 border-r border-[#1E293B] bg-[#0F172A]/80 p-3 md:flex">
          <div className="flex w-full flex-col rounded-[24px] border border-[#22314C] bg-[#111D34] p-4 shadow-[0_12px_30px_rgba(2,6,23,0.45)]">
            <div
              className="h-1 w-full rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, #EE4D2D 0%, #FFE600 33%, #00F2EA 66%, #FF9900 100%)',
              }}
            />

            <div className="mt-4 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#22314C] bg-[#0F172A]">
                <Calculator size={16} className="text-[#C7D2FE]" aria-hidden="true" />
              </div>
              <div>
                <p
                  className="text-[13px] leading-none text-[#E2E8F0] font-[family-name:var(--font-space)]"
                  style={{ fontWeight: 800, letterSpacing: '-0.3px' }}
                >
                  FAZ A CONTA
                </p>
                <p className="mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#64748B] font-[family-name:var(--font-space)]">
                  PRECIFICAÇÃO INTELIGENTE
                </p>
              </div>
            </div>

            <p className="mt-3 text-[12px] leading-relaxed text-[#93A6C5] font-[family-name:var(--font-space)]">
              Gerencie lucro, taxas e margem com calculadoras atualizadas por marketplace.
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              {MARKETPLACES.map((mp) => {
                const isActive = active === mp.id

                return (
                  <button
                    key={mp.id}
                    type="button"
                    onClick={() => setActive(mp.id)}
                    className="group relative flex items-center gap-2.5 rounded-xl border px-2.5 py-2.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
                    style={
                      isActive
                        ? {
                          background: `linear-gradient(135deg, rgba(${mp.rgb}, 0.2) 0%, rgba(${mp.rgb}, 0.1) 100%)`,
                          borderColor: `rgba(${mp.rgb}, 0.4)`,
                          boxShadow: `0 6px 18px rgba(${mp.rgb}, 0.16)`,
                        }
                        : {
                            backgroundColor: '#0F172A',
                            borderColor: '#22314C',
                          }
                    }
                  >
                    {isActive && (
                      <span className="absolute left-0 top-2.5 h-10 w-1 rounded-r-full" style={{ backgroundColor: mp.color }} />
                    )}

                    <div
                      className="ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200"
                      style={
                        isActive
                          ? {
                              backgroundColor: '#FFFFFF',
                              borderColor: `rgba(${mp.rgb}, 0.4)`,
                            }
                          : {
                              backgroundColor: '#111D34',
                              borderColor: '#22314C',
                            }
                      }
                    >
                      <mp.Icon size={16} style={{ color: isActive ? mp.ink : '#94A3B8' }} aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className="truncate text-[13px] font-semibold transition-colors duration-200 font-[family-name:var(--font-space)]"
                        style={{ color: isActive ? '#F8FAFC' : '#C7D2E6' }}
                      >
                        {mp.name}
                      </p>
                      <p
                        className="truncate text-[9px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 font-[family-name:var(--font-space)]"
                        style={{ color: isActive ? mp.color : '#7F91AF' }}
                      >
                        {mp.badge}
                      </p>
                    </div>

                    <ChevronRight size={14} style={{ color: isActive ? mp.ink : '#CBD5E1' }} aria-hidden="true" />
                  </button>
                )
              })}
            </div>

            <div className="mt-auto border-t border-[#22314C] pt-3">
              <p className="text-[9px] text-[#7F91AF] font-[family-name:var(--font-space)]">
                Painel de precificação por marketplace
              </p>
              <p className="mt-1 text-[9px] font-semibold text-[#A8B6CD] font-[family-name:var(--font-space)]">
                Taxas atualizadas em março de 2026
              </p>
            </div>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto px-4 py-3 sm:px-6">
          {active === 'shopee' && (
            <div style={getThemeVars(MARKETPLACES[0])}>
              <ShopeeCalculator form={shopeeForm} setForm={setShopeeForm} />
            </div>
          )}
          {active === 'ml' && (
            <div style={getThemeVars(MARKETPLACES[1])}>
              <MercadoLivreCalculator form={mlForm} setForm={setMlForm} />
            </div>
          )}
          {active === 'tiktok' && (
            <div style={getThemeVars(MARKETPLACES[2])}>
              <TikTokCalculator form={ttForm} setForm={setTtForm} />
            </div>
          )}
          {active === 'amazon' && (
            <div style={getThemeVars(MARKETPLACES[3])}>
              <AmazonCalculator form={amzForm} setForm={setAmzForm} />
            </div>
          )}
        </main>
      </div>

      <footer className="border-t border-[#1E293B] bg-[#0F172A]/90 backdrop-blur px-4 py-2 text-center shrink-0">
        <p className="text-[11px] text-[#7F91AF] font-[family-name:var(--font-space)]">
          © 2026 Value Analytics — Taxas atualizadas em março de 2026
        </p>
      </footer>
    </div>
  )
}
