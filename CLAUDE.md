@AGENTS.md

# FAZ A CONTA — Calculadora de Precificação para Marketplaces

## Stack
Next.js 16.2.1 (Turbopack), TypeScript strict, Tailwind v4, Framer Motion v12, Lucide React.
Sem banco — 100% client-side. Uma rota: `/tools`.

## Estrutura
```
src/app/tools/page.tsx          — Página única com sidebar + 4 calculadoras (hidden/block, não unmount)
src/app/tools/calculators/      — 4 wrappers: ShopeeCalculator, MercadoLivreCalculator, TikTokCalculator, AmazonCalculator
src/app/tools/calculators/{marketplace}/lib/     — types, fees, calculator (solver iterativo)
src/app/tools/calculators/{marketplace}/components/ — ProductForm, MarketingSection, ResultsPanel
src/components/calculator-shared/ — InputField, ToggleGroup, Checkbox, Tooltip, ResultRow, MarketComparison, MonthlyProjection, format.ts
```

## Padrões
- Cálculo via `useMemo` síncrono (sem debounce, sem botão)
- Solver iterativo: max 100 iterações, guard price > 100k, Math.ceil no final
- Componentes compartilhados aceitam `accentColor` prop
- localStorage com prefixos: `shopee_`, `ml_`, `tt_`, `amz_` (imposto e ROAS)

## Taxas (Março 2026)
- **Shopee:** 5 faixas (50%/20%/14%) + tarifa fixa, sem teto de comissão
- **ML:** Clássico 10-14% / Premium 15-19% + custo fixo (50% até R$12.49, R$0 acima R$79)
- **TikTok:** 6% (teto R$50) + taxa fixa R$2 (<R$79) + programa frete 6% + afiliados
- **Amazon:** 21 categorias (9-15%), comissão mín R$1, Individual +R$2/item, Profissional R$19/mês

## Cores
Shopee `#F97316` | ML `#FFE600` | TikTok `#00F2EA` | Amazon `#FF9900` | BG `#0a0a0a`

## Comandos
```
npm run dev / npm run build / npm run start
```
