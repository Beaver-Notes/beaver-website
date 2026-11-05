# Website Redesign — Design Doc (Tour-led Home)

Date: 2026-11-05
Choice: Option C (Tour-led Home) — user picked "3"

## Intent + why
Redesign beavernotes-website around inspo `Everything you need to stick around` + Beaver-Notes app UI. Goal user stated: `Get downloads and subs`. Rethink structure + content, keep copy and pricing table.

## Goals
- Home sells in 5s, then tours: sticker board → DeviceMockup proof → Bento → Roadmap teaser → FAQ → download close
- Download/Get becomes one-click installer hub (OS detect, arch, CLI, mobile)
- Pricing/Sync keeps story + comparison table exactly, rewrapped in sticker style
- One sticker token system + shared CTA/footer across pages

## Non-goals / Anti-goals
- Non-goal: rewriting marketing copy from scratch, changing tiers/prices/CTAs, changing comparison table logic
- Anti-goal: Download vs Packages confusion remains; new deps, font change, URL breakage without redirect
- Failure even if pretty: downloads/subs don't improve because funnel still splits

## Constraints
- Stack: Vue3 + Vite + Tailwind (darkMode class), Geist, primary amber-400, existing `src/components/ui/*`
- Keep routes working: / /Download /Packages /Pricing /Roadmap /Terms /Privacy /Welcome (Packages → redirect to Get if merged)
- Dark mode must work (stickers become deep tints), reduced-motion respected, no new deps
- Build must stay green: `npm run build`

## Approaches considered
- A. 3-page funnel (Home/Get/Sync) — cleanest funnel, but merges URLs
- B. Same routes, new skin — safest/fastest, but keeps Download vs Packages confusion
- C. Tour-led Home (picked) — best storytelling: Home is full tour, Get + Sync are thin closers. More copy-moving than B, less URL risk than full merge if we keep Packages as redirect.

## What C builds (as decided)
- Navbar: Home/Product, Get (/Download), Sync (/Pricing), Docs, Blog, GitHub; mobile menu same; theme toggle kept
- Home order: hero (headline + rotating pill + 2 CTAs) → StickerGrid (already built) → DeviceMockup → Bento → Roadmap teaser → Both-not-either → FAQ → final CTA → footer. Keep existing copy blocks, only restyle containers to rounded-[28px] pastel where suitable.
- Get (/Download): yellow-card hero, OS/arch auto-detect, Download Now → /welcome, CLI (scoop/brew/flatpak) copy buttons, mobile TestFlight/Play. Packages content folded in as `Other ways` section + /Packages route redirects to /Download#packages.
- Sync (/Pricing): keep hero, DeviceMockup, feature sections, persona toggle, billing Switch, plan cards, comparison table, Ready-when-you-are. Only visual: cards get `rounded-[28px] border-black/8 shadow-sticker`, pastel-tint wrappers per tier. No logic change.
- Footer: socials, Roadmap, Terms, Privacy, Cookies; consistent across pages.
- Tokens (already in tailwind.config.cjs + DESIGN.md): sticker-yellow #ffefa3, coral #ffb3ab, green #d9f0b3, blue #dde8ff, ink #111111, radius 28px, shadow sticker.

## Design language — family.co + sticker board (2026-11-05)
- Rhythm from family.co: one idea per viewport — eyebrow + giant headline + 1-line sub + visual proof (DeviceMockup/phone). Short value words: Easy / Secure / Fast / Private / Fun.
- Minimal nav + single primary CTA repeated (Download / Get Sync). Generous whitespace, black-on-white, product screenshots carry the delight.
- Sticker board stays as the signature moment (pastel 28px cards) — family.co structure, Beaver sticker skin. Micro-interactions only where they prove speed (hover lift, live presence, sync pill).
- Social proof + FAQ + final download close copied in rhythm, using existing Roadmap teaser / tweets / FAQ copy verbatim.

## Left to builder
- Exact pastel tint per Pricing tier + table wrapper (visual only)
- Packages anchor + redirect implementation in router.js
- Roadmap teaser copy selection on Home (keep short)
- One visual contrast pass for dark-mode stickers

## Reviewer check — settled (my calls, 2026-11-05)
- Canonical URLs stay `/Download` + `/Pricing`; Get/Sync are display labels only; `/Packages` redirects to `/Download#packages` — no URL breakage.
- Docs = https://docs.beavernotes.com, Blog = https://blog.beavernotes.com (external, existing Navbar) — no new pages.
- Get hub reuses existing Download.vue logic verbatim (OS detect, 5.0.0-beta.2, arch, CLI copy, TestFlight/Play, → /welcome) — restyle only.
- Home sections already exist and are reused verbatim: StickerGrid (built), DeviceMockup, Bento, Both-Not-either (Home.vue:180), FAQ.vue, Cookies component (not a route).

Approval needed before plan + build.
