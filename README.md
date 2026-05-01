# 🧪 Figma → Tailwind → shadcn Prototype

A working prototype demonstrating a **design token sync workflow** using free, open-source tools. This prototype shows how changes to design tokens in Figma can flow through to production code via Tailwind CSS and shadcn UI components.

## 🎯 What This Demonstrates

- **Design token export** from Figma format to JSON
- **Token transformation** via Style Dictionary
- **Tailwind CSS integration** with design tokens
- **Multi-brand theming** with Partner A (blue) and Partner B (green)
- **Component-level styling** using shadcn UI

## 🏗️ Project Structure

```
design-to-ui-prototype/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles with Tailwind v4 @theme
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Demo page showcasing tokens
│   ├── components/ui/
│   │   └── button.tsx            # shadcn Button component
│   ├── config/
│   │   └── theme.ts              # Active partner configuration
│   ├── lib/
│   │   └── utils.ts              # Utility functions (cn helper)
│   └── tokens/
│       ├── tokens.json           # Source design tokens (Partner A & B)
│       ├── tokens.js             # Generated JS tokens
│       ├── partnerA.css          # Generated CSS variables for Partner A
│       └── partnerB.css          # Generated CSS variables for Partner B
├── scripts/
│   └── switch-partner.js         # Automated partner switching script
├── style-dictionary.config.js    # Token transformation config
├── tailwind.config.ts            # Tailwind v4 config (minimal)
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Build tokens (already done, but you can rebuild)
npm run sync:tokens

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the prototype.

## 🎨 Testing the Token Workflow

### Method 1: Switch Between Partners (Automated) ⚡

Use the built-in npm scripts to switch partners instantly:

```bash
# Switch to Partner A (Blue theme)
npm run theme:partnerA

# Switch to Partner B (Green theme)
npm run theme:partnerB
```

**These commands automatically:**

- ✅ Update the active partner in `src/config/theme.ts`
- ✅ Update CSS imports in `src/app/globals.css` to load the correct theme
- ✅ Update all CSS variable references
- ✅ Clear the Next.js cache
- ✅ Restart the development server

**That's it!** Watch all components switch from **blue** (Partner A) to **green** (Partner B) 🎨

### Method 2: Manual Partner Switch (Advanced)

If you prefer manual control:

1. Open `src/config/theme.ts`
2. Change line 2:
   ```typescript
   export const ACTIVE_PARTNER = "PartnerB"; // Change to 'PartnerA' or 'PartnerB'
   ```
3. Open `src/app/globals.css`
4. Change line 4:
   ```css
   @import "../tokens/partnerB.css"; /* Change to partnerA.css or partnerB.css */
   ```
5. Update the CSS variable suffixes in the `@theme` block (lines 9-17) to match:
   ```css
   --color-primary: var(
     --color-primary-partner-b
   ); /* Change -partner-b to -partner-a */
   ```
6. Run:
   ```bash
   npm run dev:clean
   ```

### Method 3: Modify Token Values

To simulate receiving updated design tokens from Figma:

1. Edit `src/tokens/tokens.json`
2. Change a color value, for example:
   ```json
   "partnerA": {
     "value": "#ea580c", // Changed from blue to orange
     "type": "color"
   }
   ```
3. Run the sync command:
   ```bash
   npm run sync:tokens
   ```
4. Restart the dev server:
   ```bash
   npm run dev:clean
   ```
5. See your changes reflected in all components!

## 📋 Design Tokens Reference

### Partner A (Blue Theme)

| Token     | Value     | Usage                             |
| --------- | --------- | --------------------------------- |
| Primary   | `#2563eb` | Main brand color, primary buttons |
| Secondary | `#64748b` | Secondary actions                 |
| Accent    | `#f1f5f9` | Backgrounds, subtle highlights    |
| Border    | `#e2e8f0` | Component borders                 |
| Ring      | `#2563eb` | Focus rings                       |

### Partner B (Green Theme)

| Token     | Value     | Usage                             |
| --------- | --------- | --------------------------------- |
| Primary   | `#16a34a` | Main brand color, primary buttons |
| Secondary | `#737373` | Secondary actions                 |
| Accent    | `#f5f5f5` | Backgrounds, subtle highlights    |
| Border    | `#e5e5e5` | Component borders                 |
| Ring      | `#16a34a` | Focus rings                       |

## 🛠️ How It Works

### 1. Design Tokens (Source of Truth)

Tokens are defined in `src/tokens/tokens.json` in a format compatible with Tokens Studio for Figma:

```json
{
  "color": {
    "primary": {
      "partnerA": { "value": "#2563eb", "type": "color" },
      "partnerB": { "value": "#16a34a", "type": "color" }
    }
  }
}
```

### 2. Token Transformation (Style Dictionary)

The `style-dictionary.config.js` transforms tokens into:

- CSS custom properties (`partnerA.css`, `partnerB.css`)
- JavaScript exports (`tokens.js`)

Run transformation with:

```bash
npm run sync:tokens
```

### 3. Tailwind v4 Integration

This project uses **Tailwind CSS v4**, which uses CSS-based configuration instead of the traditional JavaScript config file.

In `src/app/globals.css`, tokens are imported and mapped to Tailwind's theme:

```css
/* Import design tokens - Switch between partnerA.css or partnerB.css */
@import "../tokens/partnerB.css";

@theme {
  /* Map partner-specific tokens to Tailwind theme */
  --color-primary: var(--color-primary-partner-b);
  --color-primary-foreground: var(--color-primary-foreground-partner-b);
  /* ... more mappings */
}
```

When you switch partners (via the automated script), both the `@import` and CSS variable references are automatically updated.

### 4. Component Usage

shadcn components use these Tailwind utilities automatically:

```tsx
<Button variant="default">Click Me</Button>
// Renders with bg-primary text-primary-foreground
```

## 📦 Available Scripts

| Command                  | Description                                              |
| ------------------------ | -------------------------------------------------------- |
| `npm run dev`            | Start development server                                 |
| `npm run dev:clean`      | Clear cache and start fresh dev server                   |
| `npm run build`          | Build for production                                     |
| `npm run start`          | Start production server                                  |
| `npm run lint`           | Run ESLint                                               |
| `npm run sync:tokens`    | Rebuild tokens from JSON source (after Figma changes)    |
| `npm run theme:partnerA` | Switch to Partner A theme (Blue) and restart dev server  |
| `npm run theme:partnerB` | Switch to Partner B theme (Green) and restart dev server |

## 🔄 Simulating a Figma Workflow

In a real implementation with Figma:

1. **Designer** updates colors in Figma using Variables
2. **Designer** exports tokens using Tokens Studio plugin → `tokens.json`
3. **Developer** commits `tokens.json` to repo
4. **CI/CD** runs `npm run sync:tokens` automatically
5. **Developer** (or automated script) switches to desired partner theme
6. **Build** includes updated tokens → deployed to production

This prototype simulates steps 3-6.

### Quick Workflow Example

```bash
# After receiving updated tokens.json from Figma
npm run sync:tokens

# Switch to Partner B theme
npm run theme:partnerB

# Verify changes at http://localhost:3000
# Commit and push when satisfied
```

## 🎓 What You've Learned

- ✅ Design tokens can be version-controlled as JSON
- ✅ Style Dictionary transforms tokens to any format (CSS, JS, etc.)
- ✅ Tailwind CSS v4 uses CSS-based configuration with `@theme`
- ✅ CSS custom properties enable dynamic theme switching
- ✅ Component libraries (shadcn) inherit token changes automatically
- ✅ Multi-brand theming is achievable with a single codebase
- ✅ Automated scripts can streamline the theme switching workflow

## 🚀 Next Steps

To extend this prototype:

1. **Add more token types**: Typography, spacing, border radius, shadows
2. **Automate with GitHub Actions**: Auto-sync tokens on commit
3. **Add Storybook**: Document components with both themes
4. **Environment-based theming**: Use env vars to switch partners
5. **Create build-time variants**: Generate separate builds per partner
6. **Integrate with real Figma**: Connect to actual Figma files via API

## 📚 Resources

- [Tokens Studio for Figma](https://tokens.studio/)
- [Style Dictionary](https://amzn.github.io/style-dictionary)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)

## 📄 License

MIT - Free to use for learning and prototyping

---

**Built with free tools** | No proprietary software required ✨
