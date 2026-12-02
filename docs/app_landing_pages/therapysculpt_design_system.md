---
name: 'TherapySculpt Patient Platform'
description: 'Warm, calming, non-clinical consumer health & longevity design system for BUILD 2036 (Health, Longevity & Biotechnology).'
title: 'TherapySculpt Patient Platform'
version: 2.0.0
generated: false
colors:
  primary: '#2563eb'
  on-primary: '#ffffff'
  primary-hover: '#1d4ed8'
  secondary: '#10b981'
  on-secondary: '#393939'
  accent: '#2563eb'
  neutral: '#0f172a'
  surface: '#ffffff'
  on-surface: '#0f172a'
  on-surface-variant: '#475569'
  surface-dim: '#f8fafc'
  surface-container: '#f1f5f9'
  background: '#ffffff'
  text-primary: '#0f172a'
  text-secondary: '#475569'
  text-muted: '#64748b'
  border: '#e2e8f0'
  outline: '#e2e8f0'
  border-subtle: '#f1f5f9'
  error: '#dc2626'
  on-error: '#ffffff'
  error-soft: '#fee2e2'
  success: '#10b981'
  soft-sky: '#e0f2fe'
  on-soft-sky: '#0369a1'
  lavender: '#ede9fe'
  on-lavender: '#5b21b6'
  warm-sand: '#fef3c7'
  on-warm-sand: '#92400e'
  emerald-soft: '#d1fae5'
  on-emerald-soft: '#065f46'
typography:
  display-lg:
    fontFamily: 'Inter'
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.15
  display-lg-mobile:
    fontFamily: 'Inter'
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.2
  headline-lg:
    fontFamily: 'Inter'
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
  headline-md:
    fontFamily: 'Inter'
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.25
  headline-sm:
    fontFamily: 'Inter'
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.3
  title-lg:
    fontFamily: 'Inter'
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  body-md:
    fontFamily: 'Inter'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: 'Inter'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-lg:
    fontFamily: 'Inter'
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  label-sm:
    fontFamily: 'Inter'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
spacing:
  unit: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
motion:
  fast:
    duration: 150ms
    timingFunction: ease-out
  standard:
    duration: 250ms
    timingFunction: ease-in-out
---

# TherapySculpt Patient Platform — Design System

## Overview
Warm, calming, non-clinical consumer health & longevity design system built for **BUILD 2036 (Health, Longevity & Biotechnology)**. Retains clean `Inter` typography, an `8px` spacing grid, and crisp `12px` card geometry (`rounded-xl`) on Pure White (`#FFFFFF`) and Soft Mist (`#F8FAFC`) surfaces.

## Colors
- **Primary Action / Trust Blue**: `#2563EB` (`on-primary`: `#FFFFFF`) — Primary CTAs (`Start Check-In`, `Try Live Demo`, `Book Session`) and active navigation states.
- **Wellness & Healthspan Emerald**: `#10B981` (`on-secondary`: `#FFFFFF`) — Preventive Healthspan Score, positive resilience trends, and verified privacy badges.
- **Warm Illustration & Highlight Tones**: Soft Sky (`#E0F2FE`), Calming Lavender (`#EDE9FE`), and Warm Sand/Amber (`#FEF3C7`) used inside custom organic vector illustrations and gentle category accents.
- **Emergency Safety Red (Strictly Isolated)**: `#DC2626` (`error`) — Reserved ONLY for the persistent top-right `Immediate Help` / `Emergency Help (112 / 14416)` button and the Gate 2 crisis safety screen.

## Typography
- **Font Family**: `Inter` across all display, headline, title, body, and label roles.
- **Numeric Precision**: All scores, HRV/HR/sleep metrics, timestamps, and SHA-256 audit rows use `tabular-nums`.

## Layout & Spacing
- **Base Grid**: 8px (`xs: 4px`, `sm: 8px`, `md: 16px`, `lg: 24px`, `xl: 32px`).
- **Card Geometry**: `rounded-xl` (`12px`) with `1px solid #E2E8F0` (`border-border`) on Pure White (`bg-surface`) or Soft Mist (`bg-surface-dim`) bands.
- **Recessed Inputs**: Cool Slate (`bg-surface-container`, `#F1F5F9`) with `border-border`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Footer** → `@components/Footer.html`
- **Navigationshell** → `@components/NavigationShell.html`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`

## Do's and Don'ts
- **Do**: Keep `#DC2626` (`bg-error` / `text-error`) strictly isolated to the persistent top-right Emergency Help button and Gate 2 crisis safety screen.
- **Do**: Include the Persistent Global Header & Role Switcher on all primary patient screens.
- **Don't**: Use clinical hospital aesthetics, dark neon blobs, or unrequested generic Tailwind colors.
