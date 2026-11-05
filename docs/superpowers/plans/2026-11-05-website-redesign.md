# Website Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reskin beavernotes-website in family.co rhythm + sticker-board skin, keeping copy and pricing table.

**Architecture:** Keep Vue3 + Vite + Tailwind, reuse existing sections verbatim, restyle containers to rounded-[28px] pastel stickers with family.co eyebrow-headline-visual order.

**Tech Stack:** Vue3, Vite, Tailwind (darkMode class), @remixicon/vue, existing src/components/ui/*

**Spec:** docs/superpowers/specs/2026-11-05-website-redesign-design.md

## Global Constraints
- Keep tiers/prices/CTAs and comparison table logic unchanged — visual wrap only.
- Keep routes working: / /Download /Packages /Pricing /Roadmap /Terms /Privacy /Welcome; /Sync redirects to /Pricing; /Packages redirects to /Download#packages.
- Docs = https://docs.beavernotes.com, Blog = https://blog.beavernotes.com (external).
- No new deps, no font change, dark mode must work, reduced-motion respected.
- Verify each task with `npm run build`.

## Review Focus
- OS/arch auto-detect on Get must still pick correct binary — wrong pick breaks install.
- /Packages deep links must land on /Download#packages, not 404.
- Pricing persona/billing toggles must not change prices — visual-only guard.
- Dark-mode sticker text must stay readable (neutral-100 on deep tints).
- Reduced-motion users must see static content without animation.

---

### Task 1: Home tour rhythm

**Files:**
- Modify: `src/Home.vue:1-240`
- Modify: `src/components/home/StickerGrid.vue`
- Modify: `DESIGN.md`

**Interfaces:**
- Consumes: existing DeviceMockup, Bento, FAQ.vue, Cookies.vue, Both-Not-either block (Home.vue:180)
- Produces: Home section order hero → StickerGrid → DeviceMockup → Bento → Roadmap teaser → Both-not-either → FAQ → final CTA

- [ ] **Step 1: Add eyebrow + headline wrappers to Home sections keeping copy verbatim**
- [ ] **Step 2: Run build**

Run: `npm run build 2>&1 | tail -5`
Expected: PASS / built

- [ ] **Step 3: Commit**

```bash
git add src/Home.vue src/components/home/StickerGrid.vue DESIGN.md
git commit -m "feat: home tour rhythm with sticker board"
```

### Task 2: Get hub (Download + Packages)

**Files:**
- Modify: `src/Download.vue`
- Modify: `src/router.js:12-23`

**Interfaces:**
- Consumes: existing Download.vue logic (OS detect, 5.0.0-beta.2, arch, scoop/brew/flatpak copy, TestFlight/Play, → /welcome)
- Produces: `/Download#packages` anchor section; `/Packages` redirect

- [ ] **Step 1: Restyle Download hero to yellow sticker card, keep logic untouched**
- [ ] **Step 2: Add Other-ways/Packages anchor section reusing Packages.vue copy**
- [ ] **Step 3: Add redirect `{ path: "/Packages", redirect: "/Download" }` keeping hash anchor support in `src/router.js:12-23`**
- [ ] **Step 4: Run build**

Run: `npm run build 2>&1 | tail -5`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/Download.vue src/router.js
git commit -m "feat: unify Get hub with packages redirect"
```

### Task 3: Sync rewrapping (Pricing visual only)

**Files:**
- Modify: `src/Pricing.vue`

**Interfaces:**
- Consumes: existing persona toggle, billing Switch, plan ui-cards, comparison table
- Produces: pastel-tint wrappers, rounded-[28px] cards, unchanged prices/table

- [ ] **Step 1: Wrap plan cards + table in pastel tints (visual classes only, no logic change)**
- [ ] **Step 2: Run build**

Run: `npm run build 2>&1 | tail -5`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add src/Pricing.vue
git commit -m "feat: pricing sticker rewrapping, table unchanged"
```

### Task 4: Navbar + footer + contrast pass

**Files:**
- Modify: `src/components/home/Navbar.vue`
- Modify: `src/App.vue:52-120`
- Modify: `tailwind.config.cjs`

**Interfaces:**
- Consumes: sticker tokens (yellow #ffefa3, coral #ffb3ab, green #d9f0b3, blue #dde8ff)
- Produces: labels Get (/Download) + Sync (/Pricing), consistent footer, dark-mode readable stickers

- [ ] **Step 1: Rename nav labels to Get/Sync keeping paths /Download /Pricing, externals unchanged**
- [ ] **Step 2: Unify footer CTA + socials across pages**
- [ ] **Step 3: Dark-mode contrast check (neutral-100 on deep tints) + reduced-motion guard**
- [ ] **Step 4: Run build**

Run: `npm run build 2>&1 | tail -5`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/home/Navbar.vue src/App.vue tailwind.config.cjs
git commit -m "feat: nav footer and sticker contrast pass"
```
