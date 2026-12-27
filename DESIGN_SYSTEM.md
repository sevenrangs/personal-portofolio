# 🎨 Design System & Style Guide

Panduan lengkap untuk mempertahankan konsistensi desain Neubrutalism portfolio Anda.

---

## 📐 Design Principles

### 1. Neubrutalism Core
```
✓ Bold borders (3px-5px)
✓ Thick offset shadows
✓ Geometric simplicity
✓ Limited color palette
✓ Strong typography
✓ Functional beauty
✗ Decorative flourishes
✗ Subtle gradients
✗ Soft shadows
```

### 2. Functional First
```
✓ Clear hierarchy
✓ Easy navigation
✓ Readable typography
✓ Accessible colors
✓ Fast performance
✓ Mobile responsive
```

### 3. Gen Z Friendly
```
✓ Bold & confident
✓ Authentic & honest
✓ Fresh & modern
✓ Interactive & playful
✓ Accessible & inclusive
✗ Corporate & boring
✗ Overly polished
✗ Pretentious
```

---

## 🎯 Typography System

### Font Stack (Default)
```css
-apple-system, 
BlinkMacSystemFont, 
'Segoe UI', 
'Roboto', 
'Helvetica Neue', 
sans-serif
```

### Font Sizes (Responsive)
```
H1: clamp(2.5rem, 8vw, 4rem)    /* Hero Name */
H2: clamp(1.75rem, 5vw, 2.5rem) /* Section Title */
H3: 1.25rem                       /* Subsection */
Body: 1rem                        /* Regular text */
Small: 0.85rem                    /* Fine print */
```

### Font Weights
```
Normal: 400    /* Paragraphs, descriptions */
Bold: 700      /* Strong, emphasis */
Extra Bold: 900 /* Headings, important */
```

### Line Height
```
Headings: 1.1
Body Text: 1.6
Compact: 1.3
```

### Letter Spacing
```
Normal: 0
Headings: 1px uppercase
Buttons: 1px uppercase
Labels: 1px uppercase
```

---

## 🌈 Color System

### Core Colors
```css
/* Light Mode */
--primary-bg: #FFFFFF      /* Main background */
--primary-text: #000000    /* Main text */
--secondary-bg: #F5F5F5    /* Card background */
--border-color: #000000    /* Borders */
--shadow-color: rgba(0, 0, 0, 0.3)

/* Dark Mode */
--dark-bg: #121212
--dark-text: #FFFFFF
--dark-secondary-bg: #1E1E1E
--dark-shadow: rgba(0, 0, 0, 0.6)
```

### Accent Colors
```css
--accent-yellow: #FFD700      /* Primary accent */
--accent-blue: #1E90FF        /* Secondary accent */
--accent-red: #FF1493         /* Tertiary accent */
--accent-dark-blue: #4169E1   /* Alternative */
```

### Usage Guidelines

| Element | Color | Reason |
|---------|-------|--------|
| Primary buttons | Blue | Trust & action |
| Secondary buttons | Yellow | Attention |
| Links on hover | Blue border | Clear focus |
| Cards background | Yellow hover | Interactive feedback |
| Text highlight | Red/Pink | Important info |
| Section title border | Blue | Visual anchor |

---

## 📏 Spacing System

### Base Unit: 8px

```css
--spacing-xs: 8px        /* Minimal spacing */
--spacing-sm: 16px       /* Small spacing */
--spacing-md: 24px       /* Medium spacing */
--spacing-lg: 32px       /* Large spacing */
--spacing-xl: 48px       /* Extra large */
--spacing-xxl: 64px      /* Section spacing */
```

### Padding Guidelines
```
Cards: var(--spacing-lg)         /* 32px */
Sections: var(--spacing-xxl)     /* 64px top/bottom */
Mobile: var(--spacing-md)        /* 24px */
Compact: var(--spacing-sm)       /* 16px */
```

### Gap Guidelines
```
Component gap: var(--spacing-md)  /* 24px between elements */
Section gap: var(--spacing-lg)    /* 32px between items */
Grid gap: var(--spacing-lg)       /* 32px */
```

---

## 🎨 Border & Shadow System

### Border
```css
Border Width: 4px (3px-5px acceptable)
Border Color: Black (#000000)
Border Radius: 0px or 12px (slight rounded)
```

### Shadow (Neubrutalism Style)
```css
Offset X: 6px
Offset Y: 6px
Blur: 0px (hard shadow)
Spread: 0px
Color: rgba(0, 0, 0, 0.3)

Example:
box-shadow: 6px 6px 0px 0px rgba(0, 0, 0, 0.3);
```

### Shadow Elevation Levels

| Level | X | Y | Blur | Use Case |
|-------|---|---|------|----------|
| Flat | 0 | 0 | 0 | Inputs, subtle elements |
| Low | 3 | 3 | 0 | Hover states |
| Medium | 6 | 6 | 0 | Cards, buttons |
| High | 8 | 8 | 0 | Modal, popups |

---

## 🔘 Component Styles

### Buttons

**Primary Button**
```css
Background: var(--accent-blue)
Text: White
Border: var(--border-width) solid
Padding: var(--spacing-sm) var(--spacing-md)
Transform on hover: translate(2px, 2px)
```

**Secondary Button**
```css
Background: var(--accent-yellow)
Text: #000000
Border: var(--border-width) solid black
Padding: var(--spacing-sm) var(--spacing-md)
Transform on hover: translate(2px, 2px)
```

### Cards

**Card Base**
```css
Border: var(--border-width) solid black
Background: var(--secondary-bg)
Shadow: 6px 6px 0px 0px rgba(0, 0, 0, 0.3)
Padding: var(--spacing-lg)
Transform on hover: translate(-3px, -3px)
```

**Skill Card**
```css
Base + Border + Shadow
Icon size: 2.5rem
Text center
Hover background: var(--accent-yellow)
```

**Project Card**
```css
Base + Image section (200px height)
Image transform on hover: scale(1.05)
Transform on hover: translate(-4px, -4px)
Flex direction: column
```

### Links

**Navbar Link**
```css
Border-bottom: 3px transparent
Hover: border-bottom: 3px var(--accent-blue)
Transition: 0.3s ease-in-out
Text transform: uppercase
Font weight: bold
```

**Footer Link**
```css
Color: #FFFFFF
Hover: 
  - color: var(--accent-yellow)
  - text-decoration: underline
Border: 2px solid var(--accent-yellow)
Padding: var(--spacing-xs) var(--spacing-sm)
```

---

## 🎬 Animation System

### Timing Functions
```css
Fast: 0.2s ease-in-out
Normal: 0.3s ease-in-out
Slow: 0.5s ease-in-out
```

### Common Animations

**Hover Lift**
```css
transform: translate(-3px, -3px);
box-shadow: updated shadow;
```

**Scroll Reveal**
```css
opacity: 0 → 1
transform: translateY(30px) → translateY(0)
```

**Click Press**
```css
transform: translate(x, y) to 0
box-shadow: large → 0
```

### Animation Checklist
- [ ] Smooth transitions (no jumpy movements)
- [ ] Readable speeds (not too fast/slow)
- [ ] Purposeful animations (not decorative)
- [ ] Performance optimized (60fps target)
- [ ] Mobile friendly (reduced motion preference)

---

## 📱 Responsive Breakpoints

### Desktop
```css
min-width: 1025px
Columns: 3-4
Padding: var(--spacing-lg)
Font: Default
```

### Tablet
```css
768px - 1024px
Columns: 2
Padding: var(--spacing-md)
Font: Slight reduction
```

### Mobile
```css
480px - 767px
Columns: 1-2
Padding: var(--spacing-md)
Font: Reduced further
Hamburger menu: Active
```

### Small Mobile
```css
< 480px
Columns: 1
Padding: var(--spacing-sm)
Font: 14px base
Simplified layout
```

---

## 🚀 Performance Guidelines

### Image Optimization
```
Format: WebP preferred, JPG/PNG fallback
Size: < 200kb per image
Dimensions: 2x pixel density
Lazy loading: For below-fold images
Responsive: srcset for different devices
```

### CSS Performance
```
Selectors: Avoid deep nesting
Specificity: Keep low
Custom properties: Use efficiently
Media queries: Mobile-first
```

### JavaScript Performance
```
Bundle size: < 50kb (gzipped)
Runtime: < 100ms for interactions
No layout thrashing
Debounce scroll events
Throttle resize events
```

---

## ♿ Accessibility Standards

### WCAG 2.1 Level AA

**Color Contrast**
```
Text on background: 4.5:1 minimum
Large text: 3:1 minimum
```

**Interactive Elements**
```
Minimum tap target: 44x44px
Focus indicator: Visible
Hover states: Clear
```

**Semantic HTML**
```
✓ Proper heading hierarchy (H1, H2, H3)
✓ Semantic tags (nav, main, section, etc)
✓ Form labels associated
✓ ARIA attributes where needed
```

**Keyboard Navigation**
```
✓ Tab through all interactive elements
✓ Enter/Space to activate
✓ Escape to close
✓ Arrow keys for navigation
```

### Accessibility Checklist
- [ ] Color contrast ratio 4.5:1 minimum
- [ ] Keyboard accessible
- [ ] Screen reader friendly
- [ ] Focus indicators visible
- [ ] Semantic HTML
- [ ] Alternative text for images
- [ ] Proper heading hierarchy
- [ ] No auto-playing audio

---

## 🌙 Dark Mode Implementation

### CSS Variables Strategy
```css
:root {
    /* Light mode by default */
    --primary-bg: #FFFFFF;
    --primary-text: #000000;
}

body.dark-mode {
    /* Dark mode overrides */
    --primary-bg: var(--dark-bg);
    --primary-text: var(--dark-text);
}
```

### Dark Mode Checklist
- [ ] Sufficient contrast maintained
- [ ] Images readable
- [ ] Backgrounds not too bright/dark
- [ ] Borders visible
- [ ] Shadows still apparent
- [ ] Hover states clear

---

## 📋 Design Consistency Checklist

### Before Committing Changes

**Typography**
- [ ] Using defined font sizes
- [ ] Font weights: 400, 700, 900 only
- [ ] Letter spacing consistent
- [ ] Line height appropriate

**Colors**
- [ ] Using CSS variables only
- [ ] No hardcoded colors
- [ ] Contrast ratio checked
- [ ] Works in dark mode

**Spacing**
- [ ] Using spacing system
- [ ] No arbitrary margins/padding
- [ ] Alignment consistent
- [ ] Whitespace balanced

**Borders & Shadows**
- [ ] Border width: 3px-5px only
- [ ] Using standard shadow
- [ ] Neubrutalism aesthetic maintained
- [ ] No soft/blurred shadows

**Responsive**
- [ ] Mobile looks good
- [ ] Tablet layout works
- [ ] Desktop polished
- [ ] Images responsive

**Animations**
- [ ] Purposeful transitions
- [ ] 0.2s - 0.5s duration
- [ ] Smooth easing
- [ ] Performance optimized

---

## 🎓 Common Mistakes to Avoid

### ❌ Typography
- Mixing too many font sizes
- Using light colors on light backgrounds
- Text too small on mobile
- Using decorative fonts

### ❌ Colors
- Hardcoded colors (should use CSS variables)
- Poor contrast ratios
- Too many colors (use < 5)
- Ignoring dark mode

### ❌ Spacing
- Inconsistent padding/margins
- Using arbitrary values
- Unbalanced whitespace
- Too cramped on mobile

### ❌ Borders & Shadows
- Soft/blurred shadows (breaks neubrutalism)
- Borders too thin or too thick
- Drop shadows instead of offset shadows
- Inconsistent shadow offset

### ❌ Animations
- Decorative animations that distract
- Too fast or too slow
- No purpose to animation
- Poor performance

### ❌ Responsive
- Not testing on mobile
- Horizontal scrolling on mobile
- Unreadable fonts on small screens
- Touch targets too small

---

## 🔗 External References

### Design Inspiration
- **Neubrutalism**: https://en.wikipedia.org/wiki/Brutalism
- **Design Trends**: https://www.webdesign.org
- **Color Theory**: https://www.interaction-design.org/literature/topics/color-theory

### Tools & Resources
- **Color Palette**: https://coolors.co
- **Font Pairing**: https://fontjoy.com
- **Accessibility Check**: https://webaim.org
- **Performance Test**: https://web.dev/lighthouse

### Learning
- **MDN Web Docs**: https://developer.mozilla.org
- **CSS-Tricks**: https://css-tricks.com
- **Web.dev**: https://web.dev

---

## 📞 Questions?

Lihat dokumentasi lengkap di:
- **README.md** - Panduan lengkap
- **GETTING_STARTED.md** - Quick start
- **COLOR_EMOJI_REFERENCE.md** - Warna & emoji

---

**Konsistensi desain adalah kunci untuk website yang professional! 🎨**
