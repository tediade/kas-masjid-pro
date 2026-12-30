---
name: "Kas Masjid Pro"
description: "Clean Modern Islamic Fintech design system prioritizing financial legibility, calm emerald trust, and mobile-first transparency."
---

## Overview

Kas Masjid Pro is a transparent mosque financial management and online infaq platform built for Indonesian congregants (Jamaah), treasurers (Bendahara), and DKM verifiers. The visual language follows a **Clean Modern Islamic Fintech** direction: calm, trustworthy, and effortless to scan, with generous whitespace, crisp slate surfaces, and high-legibility `tabular-nums` figures so every rupiah is immediately accountable.

## Colors

The palette pairs a crisp neutral canvas (`#F8FAFC` background, `#FFFFFF` card surfaces) with **Hijau Zamrud** (Emerald) for primary actions, verified balances, and incoming funds, **Emas Lembut** (Warm Amber) for construction programs and pending verification states, and **Rose** for outgoing expenses.

- **Primary (`#047857`) & Emerald Accent (`#059669`):** Anchors primary CTAs, active navigation, and verified financial states while maintaining WCAG AA contrast with white text.
- **Secondary / Amber (`#D97706`):** Highlights pembangunan (renovation) progress bars and `Menunggu Verifikasi` badges on soft amber `#FFFBEB` containers.
- **Danger / Expense (`#E11D48`):** Marks outgoing cash (Pengeluaran) and rejected states on soft rose `#FFF1F2` containers.
- **Slate Hierarchy (`#0F172A`, `#334155`, `#64748B`):** Keeps headings sharp, body copy comfortable, and metadata quiet against `#E2E8F0` hairline dividers.

```yaml
colors:
  primary: "#047857"
  primary-hover: "#065F46"
  on-primary: "#FFFFFF"
  emerald-accent: "#059669"
  primary-container: "#ECFDF5"
  on-primary-container: "#065F46"
  secondary: "#B45309"
  on-secondary: "#FFFFFF"
  amber-accent: "#D97706"
  secondary-container: "#FFFBEB"
  on-secondary-container: "#92400E"
  danger: "#BE123C"
  on-danger: "#FFFFFF"
  rose-accent: "#E11D48"
  danger-container: "#FFF1F2"
  on-danger-container: "#9F1239"
  background: "#F8FAFC"
  on-background: "#0F172A"
  surface: "#FFFFFF"
  on-surface: "#0F172A"
  surface-subtle: "#F1F5F9"
  on-surface-body: "#334155"
  on-surface-muted: "#64748B"
  outline: "#E2E8F0"
  outline-strong: "#CBD5E1"
```

## Typography

All headings, UI controls, and financial figures use **Plus Jakarta Sans** for geometric clarity and warmth. Every monetary value, percentage, date stamp, and table figure MUST apply `tabular-nums` (`font-variant-numeric: tabular-nums`) so columns of rupiah amounts align cleanly.

Icons: Lucide

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile public views use a single-column **Fluid Grid** with `16px` horizontal page padding, a compact sticky top navbar, and a fixed bottom navigation bar (`Beranda`, `Mutasi`, `Donasi`, `Laporan`) with bottom clearance padding on `<main>`. Desktop admin panels (Bendahara & Ketua DKM) use a collapsible left sidebar, top header with role profile & notification bell, and a 12-column Bento Grid with `24px` gutters. Spacing follows a strict `4px` / `8px` scale.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 32px
  section: 28px
  page-mobile: 16px
  page-desktop: 24px
```

## Elevation & Depth

Hierarchy relies on tonal contrast (`#F8FAFC` page ground beneath `#FFFFFF` cards) paired with subtle `1px` borders (`#E2E8F0` at 80% opacity) and soft ambient shadows (`shadow-sm`). Heavy drop shadows and glassmorphic blurs are avoided so financial tables and balances stay crisp and distraction-free.

## Shapes

Cards use generous `16px` (`rounded-2xl`) corners, while primary buttons, inputs, and action pills use `12px` (`rounded-xl`). Status badges and quick-amount chips use `9999px` (`rounded-full`) or `8px` (`rounded-lg`) depending on density.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 10px
  xl: 12px
  2xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are understated and immediate, animating only `color`, `opacity`, and `transform` (`150ms–200ms` ease-out). Skeleton loaders pulse gently while fetching charts or transaction rows; nothing animates decoratively.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is written in clear, warm, respectful **Bahasa Indonesia** suitable for mosque congregants and pengurus DKM.

- **Tone:** Amanah (trustworthy), lugas (plain-spoken), dan menenangkan (calm). Avoid technical jargon on public jamaah screens.
- **Numbers & Dates:** Format currency as `Rp128.450.000` (dot thousands separator, no trailing `,00` in summary cards) with `tabular-nums`. Dates use Indonesian short format (`28 Des 2026`, `Jum, 26 Des 2026`).
- **Action Labels:** Use clear verb-first Indonesian labels (`Salurkan Infaq Sekarang`, `Unduh Laporan PDF`, `Lihat Bukti Nota`).
- **Privacy:** Donor names in public ledgers default to masked initials or `Hamba Allah` when requested.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
