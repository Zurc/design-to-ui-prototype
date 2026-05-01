# 🚀 Quick Start Guide

## Run the Prototype

```bash
cd design-to-ui-prototype
npm install
npm run dev
```

Visit **http://localhost:3000** to see the prototype in action.

## Test Theme Switching (2 Methods)

### Method 1: Switch Partners (Blue ↔ Green)

1. Open `tailwind.config.ts` (line 5)
2. Change:
   ```typescript
   const ACTIVE_PARTNER = "PartnerB"; // ← Change from 'PartnerA'
   ```
3. Restart dev server (`Ctrl+C`, then `npm run dev`)
4. See all components change from **blue** to **green**

### Method 2: Edit Token Colors

1. Edit `src/tokens/tokens.json`
2. Change Partner A's primary color:
   ```json
   "partnerA": {
     "value": "#ea580c"  ← Change to orange
   }
   ```
3. Run: `npm run sync:tokens`
4. Restart dev server
5. See new color applied across all components

## What You'll See

- **Multiple button variants** (primary, secondary, outline)
- **Different sizes** (small, default, large)
- **Color swatches** showing current theme tokens
- **Instructions** for testing the workflow

## Key Files to Explore

| File                           | Purpose                                               |
| ------------------------------ | ----------------------------------------------------- |
| `src/tokens/tokens.json`       | **Source of truth** - all design tokens               |
| `tailwind.config.ts`           | Connects tokens to Tailwind (line 5 = partner switch) |
| `src/components/ui/button.tsx` | shadcn button using the tokens                        |
| `src/app/page.tsx`             | Demo page showcasing all components                   |
| `style-dictionary.config.js`   | Token transformation rules                            |

## Workflow Summary

```
tokens.json
    ↓ (npm run sync:tokens)
tokens.js + CSS files
    ↓ (imported by tailwind.config.ts)
Tailwind theme colors
    ↓ (used by components)
UI renders with correct partner theme
```

## Common Commands

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run sync:tokens  # Rebuild tokens from JSON
```

---

**Read the full README.md for detailed documentation**
