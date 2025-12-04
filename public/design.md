# Design System Guide

A clean, modern, and minimalistic design system for building consistent user interfaces.

---

## ⚠️ CRITICAL DESIGN PRINCIPLES

### **MINIMALISM & COLOR CONSISTENCY**

**DO NOT** create a colorful, varied interface. This is a **professional financial platform** that must appear:
- Clean
- Minimal  
- Trustworthy
- Consistent

### **Color Usage Rules (MUST FOLLOW)**

1. **Primary Color Only**: Use `#236CFF` (Primary Blue) for 95% of all UI accents
   - All buttons (except destructive)
   - All icons
   - All numbered steps
   - All highlights
   - All interactive elements

2. **Accent Colors Are RARE**: Only use Green/Red/Yellow for:
   - ✅ **Green**: Success confirmations ONLY (e.g., "Loan Approved")
   - ❌ **Red**: Errors and warnings ONLY (e.g., "Payment Failed")
   - ⚠️ **Yellow**: Critical warnings ONLY (e.g., "Action Required")

3. **NO Rainbow UIs**: 
   - ❌ DON'T alternate colors for visual variety
   - ❌ DON'T use different colors for steps (1, 2, 3, 4)
   - ❌ DON'T use different colors for cards in the same section
   - ✅ DO use the same Primary Blue consistently

4. **Ivory/Neutral Dominance**:
   - Background: White `#FFFFFF`
   - Cards: White with subtle gray border `#E5E5E5`
   - Secondary backgrounds: `#F5F5F5` (very light gray)
   - Text: Gray scale only (`#111111`, `#3D3D3D`, `#6B6B6B`)

### **Examples of CORRECT Usage**

```
✅ GOOD: All 4 numbered steps use Primary Blue (#236CFF)
✅ GOOD: All goal cards use Primary Blue icon backgrounds
✅ GOOD: All CTAs use Primary Blue
✅ GOOD: 90% of the page is white/gray with blue accents

❌ BAD: Steps 1 & 3 are blue, Steps 2 & 4 are green
❌ BAD: Each goal card has a different color (blue, green, purple, orange)
❌ BAD: Rainbow gradients and varied accent colors
❌ BAD: Colorful backgrounds throughout
```

---

## Color Palette

### Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Primary Blue** | `#236CFF` | **USE THIS FOR EVERYTHING**: Primary actions, links, focus states, icons, accents, numbered steps, highlights |
| **Primary Blue Light** | `#4A8AFF` | Hover states only |
| **Primary Blue Dark** | `#1A52CC` | Active/pressed states only |
| **Primary Blue Muted** | `#E8F0FF` | Backgrounds, subtle highlights |

### Accent Colors (USE SPARINGLY - SEMANTIC ONLY)

| Name | Hex | Usage |
|------|-----|-------|
| **Red** | `#D52B1E` | **Errors ONLY**: destructive actions, alerts, form validation errors |
| **Red Light** | `#E85A4F` | Error hover states |
| **Red Muted** | `#FDECEA` | Error backgrounds |
| **Green** | `#2CA01C` | **Success ONLY**: confirmations, completed states |
| **Green Light** | `#4CB83D` | Success hover states |
| **Green Muted** | `#E9F7E7` | Success backgrounds |
| **Yellow** | `#FFD200` | **Warnings ONLY**: cautions, important alerts |
| **Yellow Light** | `#FFE04D` | Warning hover states |
| **Yellow Muted** | `#FFF9E0` | Warning backgrounds |

### Neutral Colors (PRIMARY PALETTE - USE EXTENSIVELY)

| Name | Hex | Usage |
|------|-----|-------|
| **Gray 900** | `#111111` | Primary text |
| **Gray 700** | `#3D3D3D` | Secondary text |
| **Gray 500** | `#6B6B6B` | Placeholder text, disabled |
| **Gray 300** | `#D1D1D1` | Borders, dividers |
| **Gray 100** | `#F5F5F5` | Backgrounds, cards |
| **White** | `#FFFFFF` | Base background |

---

## Typography

### Font Family

- **Primary Font**: Inter, system-ui, -apple-system, sans-serif
- **Monospace**: 'Geist Mono', 'SF Mono', Monaco, monospace

### Font Sizes

| Name | Size | Line Height | Usage |
|------|------|-------------|-------|
| **xs** | 12px | 16px | Captions, labels |
| **sm** | 14px | 20px | Secondary text, buttons |
| **base** | 16px | 24px | Body text |
| **lg** | 18px | 28px | Lead paragraphs |
| **xl** | 20px | 28px | Subheadings |
| **2xl** | 24px | 32px | Section headings |
| **3xl** | 30px | 36px | Page headings |
| **4xl** | 36px | 40px | Hero headings |

### Font Weights

- **Regular**: 400 — Body text
- **Medium**: 500 — Emphasis, labels
- **Semibold**: 600 — Buttons, headings
- **Bold**: 700 — Strong emphasis

---

## Spacing

Use a consistent 4px base unit:

| Token | Value | Usage |
|-------|-------|-------|
| **1** | 4px | Tight spacing |
| **2** | 8px | Icon gaps, compact elements |
| **3** | 12px | Form field padding |
| **4** | 16px | Standard padding |
| **5** | 20px | Section gaps |
| **6** | 24px | Card padding |
| **8** | 32px | Section spacing |
| **10** | 40px | Large gaps |
| **12** | 48px | Section margins |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| **none** | 0px | Sharp edges |
| **sm** | 4px | Subtle rounding |
| **md** | 6px | Default buttons, inputs |
| **lg** | 8px | Cards, containers |
| **xl** | 12px | Modals, large cards |
| **full** | 9999px | Pills, avatars |

---

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| **sm** | `0 1px 2px rgba(0,0,0,0.05)` | Subtle depth |
| **md** | `0 4px 6px -1px rgba(0,0,0,0.1)` | Cards, dropdowns |
| **lg** | `0 10px 15px -3px rgba(0,0,0,0.1)` | Modals, popovers |
| **xl** | `0 20px 25px -5px rgba(0,0,0,0.1)` | Elevated elements |

---

## Components

### Buttons

#### Primary Button
- Background: `#236CFF`
- Text: `#FFFFFF`
- Border Radius: `6px`
- Padding: `12px 20px`
- Font Weight: `600`
- Font Size: `14px`
- Hover: `#1A52CC`
- Active: `#153FA3`
- Transition: `150ms ease`

#### Secondary Button
- Background: `#FFFFFF`
- Text: `#236CFF`
- Border: `1px solid #D1D1D1`
- Border Radius: `6px`
- Padding: `12px 20px`
- Font Weight: `600`
- Hover Background: `#F5F5F5`

#### Ghost Button
- Background: `transparent`
- Text: `#236CFF`
- Padding: `12px 20px`
- Hover Background: `#E8F0FF`

#### Danger Button
- Background: `#D52B1E`
- Text: `#FFFFFF`
- Hover: `#B52318`

#### Button Sizes
- **Small**: `8px 16px`, font-size `13px`
- **Medium**: `12px 20px`, font-size `14px` (default)
- **Large**: `16px 28px`, font-size `16px`

#### Disabled State
- Opacity: `0.5`
- Cursor: `not-allowed`

---

### Form Inputs

#### Text Input
- Background: `#FFFFFF`
- Border: `1px solid #D1D1D1`
- Border Radius: `6px`
- Padding: `12px 14px`
- Font Size: `14px`
- Focus Border: `#236CFF`
- Focus Ring: `0 0 0 3px rgba(35, 108, 255, 0.15)`
- Error Border: `#D52B1E`
- Placeholder Color: `#6B6B6B`

#### Label
- Font Size: `14px`
- Font Weight: `500`
- Color: `#3D3D3D`
- Margin Bottom: `6px`

#### Helper Text
- Font Size: `13px`
- Color: `#6B6B6B`
- Margin Top: `6px`

#### Error Text
- Font Size: `13px`
- Color: `#D52B1E`
- Margin Top: `6px`

---

### Dropdowns / Select

- Appearance matches text input styling
- Background: `#FFFFFF`
- Border: `1px solid #D1D1D1`
- Border Radius: `6px`
- Padding: `12px 14px`
- Arrow: Custom chevron icon, right-aligned
- Focus: Same as text input

#### Dropdown Menu
- Background: `#FFFFFF`
- Border: `1px solid #E5E5E5`
- Border Radius: `8px`
- Shadow: `0 4px 6px -1px rgba(0,0,0,0.1)`
- Item Padding: `10px 14px`
- Item Hover: `#F5F5F5`
- Selected Item: `#E8F0FF` with `#236CFF` text

---

### Checkboxes & Radio Buttons

#### Checkbox
- Size: `18px × 18px`
- Border: `1.5px solid #D1D1D1`
- Border Radius: `4px`
- Checked Background: `#236CFF`
- Checkmark: White, 2px stroke

#### Radio Button
- Size: `18px × 18px`
- Border: `1.5px solid #D1D1D1`
- Selected: `#236CFF` with white center dot

---

### Notices & Alerts

#### Info Notice
- Background: `#E8F0FF`
- Border Left: `4px solid #236CFF`
- Text: `#1A52CC`
- Padding: `16px`
- Border Radius: `6px`

#### Success Notice
- Background: `#E9F7E7`
- Border Left: `4px solid #2CA01C`
- Text: `#228017`
- Padding: `16px`
- Border Radius: `6px`

#### Warning Notice
- Background: `#FFF9E0`
- Border Left: `4px solid #FFD200`
- Text: `#8A7000`
- Padding: `16px`
- Border Radius: `6px`

#### Error Notice
- Background: `#FDECEA`
- Border Left: `4px solid #D52B1E`
- Text: `#B52318`
- Padding: `16px`
- Border Radius: `6px`

---

### Cards

- Background: `#FFFFFF`
- Border: `1px solid #E5E5E5`
- Border Radius: `8px`
- Padding: `24px`
- Shadow: `0 1px 2px rgba(0,0,0,0.05)`
- Hover Shadow (if interactive): `0 4px 6px -1px rgba(0,0,0,0.1)`

---

### Badges / Tags

#### Default Badge
- Background: `#F5F5F5`
- Text: `#3D3D3D`
- Padding: `4px 10px`
- Border Radius: `9999px`
- Font Size: `12px`
- Font Weight: `500`

#### Status Badges
- **Info**: Background `#E8F0FF`, Text `#236CFF`
- **Success**: Background `#E9F7E7`, Text `#2CA01C`
- **Warning**: Background `#FFF9E0`, Text `#8A7000`
- **Error**: Background `#FDECEA`, Text `#D52B1E`

---

### Modals

- Background: `#FFFFFF`
- Border Radius: `12px`
- Shadow: `0 20px 25px -5px rgba(0,0,0,0.1)`
- Padding: `24px`
- Overlay: `rgba(0,0,0,0.5)`
- Max Width: `480px` (small), `640px` (medium), `800px` (large)

---

### Tables

- Header Background: `#F5F5F5`
- Header Font Weight: `600`
- Header Font Size: `13px`
- Cell Padding: `14px 16px`
- Border: `1px solid #E5E5E5`
- Row Hover: `#FAFAFA`
- Zebra Striping (optional): `#FAFAFA` on odd rows

---

### Tooltips

- Background: `#111111`
- Text: `#FFFFFF`
- Font Size: `13px`
- Padding: `8px 12px`
- Border Radius: `6px`
- Max Width: `250px`

---

## Icons

### Icon Library: Lucide React

We exclusively use **Lucide React** for all UI icons. Never use emojis as icons.

- **Package**: `lucide-react`
- **Documentation**: https://lucide.dev/icons

### Icon Specifications

| Property | Value | Notes |
|----------|-------|-------|
| **Default Size** | `20px` | Use `size` prop or `w-5 h-5` |
| **Small Size** | `16px` | For compact UI, `w-4 h-4` |
| **Large Size** | `24px` | For emphasis, `w-6 h-6` |
| **Stroke Width** | `1.5px` | Default, adjustable via `strokeWidth` prop |
| **Color** | Inherit | Uses `currentColor` by default |

### Usage Examples

```tsx
import { Plus, Upload, Trash2, Settings, Search, Bell } from 'lucide-react';

// Basic usage
<Plus className="w-5 h-5" />

// With custom size
<Settings size={24} />

// With custom color
<Bell className="w-5 h-5 text-primary" />

// In a button
<button className="btn-primary inline-flex items-center gap-2">
  <Plus className="w-4 h-4" />
  Add Item
</button>
```

### Common Icons Reference

| Icon | Name | Usage |
|------|------|-------|
| ➕ | `Plus` | Add, create new |
| ✏️ | `Pencil` | Edit |
| 🗑️ | `Trash2` | Delete |
| ⚙️ | `Settings` | Settings, configuration |
| 🔍 | `Search` | Search |
| 🔔 | `Bell` | Notifications |
| ✓ | `Check` | Success, confirm |
| ✕ | `X` | Close, cancel |
| ⚠️ | `AlertTriangle` | Warning |
| ℹ️ | `Info` | Information |
| ⬇️ | `ChevronDown` | Dropdown, expand |
| → | `ArrowRight` | Navigate, proceed |
| 📤 | `Upload` | Upload files |
| 📥 | `Download` | Download files |
| 👤 | `User` | User, profile |
| 📅 | `Calendar` | Date, schedule |

---

## Company Logos: Clearbit Logo API

For displaying company logos, use **Clearbit Logo API**. This provides high-quality, consistent company logos.

### API Endpoint

```
https://logo.clearbit.com/{domain}
```

### Usage Examples

```tsx
// Basic usage
<img 
  src="https://logo.clearbit.com/google.com" 
  alt="Google" 
  className="w-8 h-8 rounded"
/>

// With fallback
<img 
  src="https://logo.clearbit.com/stripe.com" 
  alt="Stripe"
  className="w-10 h-10 object-contain"
  onError={(e) => {
    e.currentTarget.src = '/fallback-logo.svg';
  }}
/>

// Sized variations
<img src="https://logo.clearbit.com/apple.com?size=80" alt="Apple" />
```

### Parameters

| Parameter | Description | Example |
|-----------|-------------|---------|
| `size` | Image size in pixels | `?size=128` |
| `format` | Image format (png, jpg) | `?format=png` |

### Best Practices

1. **Always include alt text** with company name
2. **Add error handling** for missing logos
3. **Use consistent sizing** across your UI
4. **Cache logos** when possible for performance
5. **Provide fallback** for companies without logos

### Styling Company Logos

```css
.company-logo {
  width: 32px;
  height: 32px;
  object-fit: contain;
  border-radius: 6px;
  background: #F5F5F5;
}

.company-logo-lg {
  width: 48px;
  height: 48px;
}

.company-logo-sm {
  width: 20px;
  height: 20px;
}
```

---

## Animation & Transitions

- **Default Duration**: `150ms`
- **Easing**: `ease` or `cubic-bezier(0.4, 0, 0.2, 1)`
- **Hover Transitions**: Apply to background, border, shadow, transform
- **Avoid**: Jarring or slow animations

---

## Accessibility

- Maintain minimum contrast ratio of 4.5:1 for text
- All interactive elements must have visible focus states
- Use proper heading hierarchy (h1 → h2 → h3)
- Include descriptive alt text for images
- Ensure touch targets are minimum 44×44px

---

## Best Practices

1. **Consistency**: Use design tokens consistently across all components
2. **Whitespace**: Embrace generous whitespace for visual breathing room
3. **Hierarchy**: Use size, weight, and color to establish clear visual hierarchy
4. **Simplicity**: When in doubt, simplify. Remove unnecessary elements
5. **Feedback**: Provide clear visual feedback for all interactions

