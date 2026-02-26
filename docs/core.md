# CORE — Product & Architecture

## 1. Product Overview

**Product Name:** Syahravi Bio Link v2  
**Type:** Static Personal Micro Landing  
**Positioning:** Founder Engineer — Builder, Thinker, Writer  
**Goal:** Signature personal asset that is immersive, bilingual, fast, and conversion-focused.

Core Characteristics:

- Fully static (Netlify CDN)
- No database
- No authentication
- No admin panel
- Config-driven content
- Daily theme engine (no flicker)
- Subtle pastel gradient system
- Slightly tinted cards
- Outline social icons
- Instant bilingual toggle (ID/EN)

---

## 2. MVP Scope

### ✅ In Scope

- Daily theme engine (client-side, no flicker)
- `<html>` class theme injection (pre-hydration)
- CSS variable-driven design system
- Subtle diagonal gradient background
- Slightly tinted card system
- Primary CTA (most dominant element)
- Config-driven link list
- TextCard closing reflection
- Social icon row (outline style)
- Bilingual system (ID/EN)
- Auto-detect browser language
- Instant language switch (no reload)
- Responsive layout

### ❌ Out of Scope

- Database
- CMS
- Auth
- SSR-based theme
- Analytics system
- Dark mode
- Theme manual override
- SaaS capability

---

## 3. Core Features

### 3.1 Daily Theme Engine (No Flicker)

- Determined via `new Date().getDay()`
- Inline script in `<head>`
- Adds `theme-{day}` class to `<html>`
- CSS variables control all color tokens

Acceptance Criteria:

- No visual flash
- No hydration mismatch
- Fully static compatible
- Based on user timezone

---

### 3.2 Gradient System

- Linear gradient 135deg
- Brightness difference ≤ 6%
- No animation
- Controlled by:
  - `--bg-light`
  - `--bg-base`

---

### 3.3 Tinted Card System

Variables:

- `--card-bg`
- `--card-border`
- `--accent`

Rules:

- Link cards: scale 1.02 on hover
- Primary CTA: scale 1.03 + subtle glow
- TextCard: no scale
- Border opacity 10–15%
- Outline only social icons

---

### 3.4 Bilingual System

Language:

- `id` | `en`
- Auto-detect browser language
- Persist via localStorage
- Instant switch
- No page reload

All content follows:

type I18NText = {
  id: string
  en: string
}

No hardcoded strings inside components.

---

### 3.5 Config-Driven Content

All text and links live in:

- /config/content.ts
- /config/links.ts
- /config/textcards.ts
- /config/socials.ts
- /config/themes.ts
- /config/i18n.ts

Single source of truth.

---

### 3.6 TextCard (Closing Reflection)

- Appears after link list
- 3 items (can be more)
- Non-clickable
- Calm styling
- Slight tint
- Bilingual

Purpose: emotional layer after action layer.

---

### 3.7 Social Icon Row

Icons:

- GitHub
- LinkedIn
- Instagram
- YouTube
- Email

Style:

- Outline only
- 20px
- Opacity 65%
- Hover: opacity 100%, translateY(-2px)

Position:

After TextCard, before footer.

---

## 4. Roles & Permissions

No roles.
Public-only static page.

---

## 5. Data Model

No database.

All content sourced from static config files.

---

## 6. Core User Flow

Visitor opens page →  
Theme applied instantly →  
Language auto-detected →  
Reads hero →  
Clicks CTA or links →  
Scrolls →  
Reads reflection →  
Optional social click →  
Exit.

---

## 7. Architecture Decisions

### Static-First Rendering

- Fully static
- No API routes
- No server functions

### Theme Strategy

- Pre-hydration inline script
- `<html>` class-based
- CSS variable system

### Language Strategy

- Client state
- localStorage persistence
- Browser detection fallback

### Styling Strategy

- Tailwind utilities
- CSS variables for dynamic theme
- No theme logic in React state

---

## 8. Build Order

1. Project setup
2. Global CSS variable system
3. Pre-hydration theme script
4. Hero section
5. Primary CTA
6. Link list
7. TextCard
8. Social icons
9. Language toggle
10. Performance optimization

---

## 9. Non-Functional Requirements

Performance:

- Lighthouse ≥ 95
- No layout shift
- No theme flicker
- Minimal JS

Accessibility:

- Keyboard navigable
- aria-label on icons
- Visible focus states

Maintainability:

- Centralized config
- No duplicated text
- Clean token system

Security:

- rel="noopener noreferrer"
- mailto for email