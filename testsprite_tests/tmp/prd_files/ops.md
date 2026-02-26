# OPS — Execution & Shipping Guide

==================================================
SECTION A — CLI PROJECT BOOTSTRAP
==================================================

### 1. Create Next.js Project

npm create next-app@latest syahravi-biolink

Select:

✔ TypeScript  
✔ App Router  
✔ Tailwind  
✔ src directory  
✔ ESLint  

cd syahravi-biolink

### 2. Install Icon Library

npm install lucide-react

(No DB, no Clerk, no Drizzle.)

### 3. No Environment Variables Required

Static-only project.

### 4. Prepare Folder Structure

Create:

- /src/config
- /src/components
- /src/lib

==================================================
SECTION B — EXECUTION RULES
==================================================

- Fully static deploy
- No SSR theme logic
- No database
- No API routes
- All text from config
- Theme applied before hydration
- No hardcoded strings
- No unnecessary libraries

==================================================
SECTION C — EXECUTION STEPS
==================================================

STEP 1 — Theme System

- Define CSS variables per theme
- Create `.theme-mon` etc.
- Add inline script in `<head>`
- Script sets `<html class="theme-x">`

Smoke Test:
Hard refresh → no flicker.

---

STEP 2 — Gradient & Layout

- Apply subtle gradient (135deg)
- Confirm readability
- Confirm responsive width (max 480–560px)

---

STEP 3 — Hero Section

- Avatar
- Name
- Role
- Narrative (bilingual)

---

STEP 4 — Primary CTA

- Accent solid
- Scale 1.03 hover
- Subtle glow
- Highest visual hierarchy

---

STEP 5 — Link List

- Render from config
- Slight tint
- Hover scale 1.02

---

STEP 6 — TextCard

- Render after links
- Non-clickable
- Calm styling

---

STEP 7 — Social Icon Row

- Outline icons
- 20px size
- Hover translateY(-2px)
- New tab for external links

---

STEP 8 — Language Toggle

- Top right small
- ID | EN
- Auto-detect browser language
- Persist localStorage
- Instant switch (no reload)

Smoke Test:
Switch language repeatedly → no layout shift.

---

STEP 9 — Performance & Polish

- Lighthouse check
- Remove unused imports
- Confirm no hydration mismatch
- Test mobile & desktop

==================================================
SECTION D — REVIEW CHECKLIST
==================================================

- No theme flicker?
- `<html>` class correct?
- All content from config?
- CTA most prominent?
- Social icons secondary?
- Language persists?
- No console errors?
- Lighthouse ≥ 95? (testsprite mcp)

==================================================
SECTION E — TEST CASES (testsprite mcp)
==================================================

[TC-001] Theme matches day  
[TC-002] No flicker on hard refresh  
[TC-003] Auto language detection works  
[TC-004] Toggle instant without reload  
[TC-005] CTA hover animation correct  
[TC-006] Social links open correctly  
[TC-007] Mobile layout stable  

==================================================
SECTION F — REFACTOR RULES
==================================================

Refactor only if:

- Duplicate styling
- Repeated config patterns
- Excess client components
- Bundle unnecessarily large

No feature expansion.

==================================================
SECTION G — SHIP CHECKLIST
==================================================

Pre-Deploy:

- Hard refresh test
- Mobile responsiveness test
- All links validated
- No console warnings
- Lighthouse ≥ 95

Deploy:

- Push to GitHub
- Connect Netlify
- Verify production domain

Rollback:

- Revert last commit
- Redeploy previous version

==================================================
END OF EXECUTION GUIDE
==================================================