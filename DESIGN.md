# Design System

## Stack
- framework: vue3 + vite
- styling: tailwind (darkMode class), Geist / Geist Mono
- components: src/components/ui/* (Card, Tabs, List, Popover, BeaverCharacter)
- animation: css ease tokens from Beaver-Notes app (`--ease-standard/spring/snappy`), reduced-motion guards
- icons: @remixicon/vue

## Tokens
- brand: #fbbf24 (amber-400 `primary`) — CTAs, active states only
- ink: #111111 (headline) / #6b7280 muted subtext
- sticker-yellow: #ffefa3 / sticker-coral: #ffb3ab / sticker-green: #d9f0b3 / sticker-blue: #dde8ff
- bg-base: #ffffff / #171717 (app `--app-theme-background`)
- card: rounded-[28px], border black/8, shadow sticker (tight + soft layered)
- radius: 28px stickers / 16px app UI / 12px pills

## Decisions
- 2026-11-04 — init: vue-vite-tailwind detected. sticker-board preset applied from inspo `Everything you need to stick around`.
- Home sells download in 5s: headline + 4 pastel sticker cards (notes / sync / tactile / dev), then DeviceMockup proof, then existing Bento.
- Download = yellow-card one-click flow; Pricing = simplified decision cards on pastel tints, keep existing tiers/prices/CTAs.
- Dark mode: stickers become deep-tinted surfaces (yellow-900/40 etc), black text -> neutral-100.

## Components
- StickerGrid (new): 4-card pastel board
- DeviceMockup, Bento, Navbar (existing, reused as-is)
- Pricing plan ui-card (existing, tint via wrapper)

## Non-Goals
- No Figma sync
- No new deps, no font change, no pricing logic change
