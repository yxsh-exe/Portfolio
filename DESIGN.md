# Portfolio Design System Documentation

## Overview
This portfolio uses a minimalist design system built with Tailwind CSS v4.2.2, featuring thin line borders, dotted patterns, and a clean grid-based layout. The design uses a zinc color palette with precise spacing and typography.

---

## 1. COLOR SYSTEM (oklch format)

### Root (Light Mode)
```css
--background: oklch(1 0 0);                           /* white */
--foreground: oklch(0.141 0.005 285.823);            /* zinc-950 */
--primary: oklch(0.141 0.005 285.823);               /* zinc-950 */
--primary-foreground: oklch(0.985 0 0);              /* zinc-50 */
--secondary: oklch(0.967 0.001 286.375);             /* zinc-100 */
--secondary-foreground: oklch(0.141 0.005 285.823);  /* zinc-950 */
--muted: oklch(0.967 0.001 286.375);                 /* zinc-100 */
--muted-foreground: oklch(0.552 0.016 285.938);      /* zinc-500 */
--card: oklch(1 0 0);                                /* white */
--card-foreground: oklch(0.141 0.005 285.823);       /* zinc-950 */
--popover: oklch(1 0 0);                             /* white */
--popover-foreground: oklch(0.141 0.005 285.823);    /* zinc-950 */
--accent: oklch(0.967 0.001 286.375);                /* zinc-100 */
--accent-muted: color-mix(in oklab, var(--accent) 50%, transparent);
--accent-foreground: oklch(0.21 0.006 285.885);      /* zinc-900 */
--border: oklch(0.92 0.004 286.32);                  /* zinc-200 */
--line: color-mix(in oklab, var(--border) 64%, var(--background));
--input: oklch(0.92 0.004 286.32);                   /* zinc-200 */
--ring: oklch(0.705 0.015 286.067);                  /* zinc-400 */
--info: oklch(0.67 0.17 244.98);                     /* blue-600 */
--success: oklch(0.723 0.219 149.579);               /* green-500 */
--destructive: oklch(0.577 0.245 27.325);            /* red-600 */
--link: oklch(0.488 0.243 264.376);                  /* blue-700 */
--surface: oklch(0.985 0 0);                         /* zinc-50 */
--surface-foreground: oklch(0.141 0.005 285.823);    /* zinc-950 */
--code: var(--surface);
--code-foreground: var(--surface-foreground);
--code-number: oklch(0.705 0.015 286.067);           /* zinc-400 */
--code-highlight: oklch(0.9584 0.0013 286.37);       /* zinc-100 */
--selection: oklch(0.141 0.005 285.823);             /* zinc-950 */
--selection-foreground: oklch(0.985 0 0);            /* zinc-50 */
```

### Dark Mode
```css
--background: oklch(0.141 0.005 285.823);            /* zinc-950 */
--foreground: oklch(0.985 0 0);                      /* zinc-50 */
--primary: oklch(0.985 0 0);                         /* zinc-50 */
--primary-foreground: oklch(0.141 0.005 285.823);    /* zinc-950 */
--secondary: oklch(0.274 0.006 286.033);             /* zinc-800 */
--secondary-foreground: oklch(0.985 0 0);            /* zinc-50 */
--muted: oklch(0.274 0.006 286.033);                 /* zinc-800 */
--muted-foreground: oklch(0.705 0.015 286.067);      /* zinc-400 */
--card: oklch(0.21 0.006 285.885);                   /* zinc-900 */
--card-foreground: oklch(0.985 0 0);                 /* zinc-50 */
--popover: oklch(0.21 0.006 285.885);                /* zinc-900 */
--popover-foreground: oklch(0.985 0 0);              /* zinc-50 */
--accent: oklch(0.274 0.006 286.033);                /* zinc-800 */
--accent-muted: color-mix(in oklab, var(--accent) 20%, transparent);
--accent-foreground: oklch(0.985 0 0);               /* zinc-50 */
--border: oklch(0.274 0.006 286.033);                /* zinc-800 */
--input: lab(100% 0 0 / 0.15);                       /* transparent white */
--ring: oklch(0.552 0.016 285.938);                  /* zinc-500 */
--success: oklch(0.723 0.219 149.579);               /* green-500 */
--destructive: oklch(0.505 0.213 27.518);            /* red-700 */
--link: oklch(0.623 0.214 259.815);                  /* blue-500 */
--surface: oklch(0.21 0.006 285.885);                /* zinc-900 */
--surface-foreground: oklch(0.985 0 0);              /* zinc-50 */
--code-highlight: oklch(0.274 0.006 286.033);        /* zinc-800 */
--selection: oklch(0.985 0 0);                       /* zinc-50 */
--selection-foreground: oklch(0.141 0.005 285.823);  /* zinc-950 */
```

---

## 2. SCREEN LINE BORDERS (Pseudo-class Utilities)

These are the signature thin line borders used throughout the portfolio:

### Screen Line Top
```css
@utility screen-line-top {
  @apply relative before:absolute before:top-0 before:-left-[100vw] before:-z-1 before:h-px before:w-[200vw] before:bg-line;
}
```
**Values:**
- **Width**: `1px` (h-px)
- **Color**: `var(--line)` 
- **Position**: Top (before:top-0)
- **Spread**: Full viewport width (`-left-[100vw]` to `w-[200vw]`)
- **Z-index**: `-1` (behind content)

### Screen Line Bottom
```css
@utility screen-line-bottom {
  @apply relative after:absolute after:bottom-0 after:-left-[100vw] after:-z-1 after:h-px after:w-[200vw] after:bg-line;
}
```
**Values:**
- **Width**: `1px` (h-px)
- **Color**: `var(--line)`
- **Position**: Bottom (after:bottom-0)
- **Spread**: Full viewport width
- **Z-index**: `-1`

### Usage Examples
```tsx
// Profile Cover
className="screen-line-top screen-line-bottom border-x border-line"

// Separator Component (with tilted line pattern)
className="relative flex h-8 w-full border-x border-line 
  before:absolute before:-left-[100vw] before:-z-1 before:h-8 before:w-[200vw]
  before:bg-[repeating-linear-gradient(315deg,...)]"

// Profile Header
className="screen-line-bottom flex border-x border-line"

// Panels
className="screen-line-top screen-line-bottom border-x border-line"
```

---

## 3. DOTTED PATTERN (Profile Cover Background)

### Pattern Details
```css
background: 
  radial-gradient(var(--pattern-foreground) 1px, transparent 0);
background-size: 10px 10px;
background-position: center;
[--pattern-foreground: var(--color-zinc-950)]/5  /* Light mode */
[--pattern-foreground: var(--color-white)]/5     /* Dark mode */
```

**In Tailwind:**
```tsx
className="bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] 
  bg-size-[10px_10px] 
  bg-center 
  [--pattern-foreground:var(--color-zinc-950)]/5 
  dark:[--pattern-foreground:var(--color-white)]/5"
```

**Profile Cover Usage:**
```tsx
className={cn(
  "aspect-2/1 border-x border-line select-none sm:aspect-3/1",
  "flex items-center justify-center text-black dark:text-white",
  "screen-line-top screen-line-bottom before:-top-px after:-bottom-px",
  "bg-black/0.75 
  bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] 
  bg-size-[10px_10px] 
  bg-center 
  [--pattern-foreground:var(--color-zinc-950)]/5 
  dark:bg-white/0.75 
  dark:[--pattern-foreground:var(--color-white)]/5"
)}
```

---

## 4. TILTED LINE PATTERN (Separator/Divider)

### Pattern Details
```css
background: repeating-linear-gradient(
  315deg,                                    /* 45° tilted angle */
  var(--pattern-foreground) 0,
  var(--pattern-foreground) 1px,            /* Line thickness */
  transparent 0,
  transparent 50%                           /* Line spacing */
);
background-size: 10px 10px;
[--pattern-foreground: var(--color-line)]/56
```

**In Tailwind:**
```tsx
className="before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] 
  before:bg-size-[10px_10px] 
  before:[--pattern-foreground:var(--color-line)]/56"
```

**Full Separator Component:**
```tsx
<div
  className={cn(
    "relative flex h-8 w-full border-x border-line",
    "before:absolute before:-left-[100vw] before:-z-1 before:h-8 before:w-[200vw]",
    "before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] 
    before:bg-size-[10px_10px] 
    before:[--pattern-foreground:var(--color-line)]/56"
  )}
/>
```

---

## 5. TYPOGRAPHY

### Font Stack
```css
--font-sans: Geist Sans (via @geist/font)
--font-mono: Geist Mono (via @geist/font)
--font-pixel-square: Geist Pixel Square (custom pixel font)
--font-heading: var(--font-sans)
```

### Text Styles
```tsx
// Profile Title
className="text-3xl font-semibold tracking-tight"

// Panel Titles
className="text-3xl font-semibold tracking-tight"

// Muted/Secondary Text
className="font-mono text-sm text-muted-foreground"

// Small Labels
className="font-mono text-xs text-muted-foreground"

// Experience/Project Headings
className="text-lg leading-snug font-semibold"

// Item Titles
className="leading-snug font-medium text-balance"

// Body Text
className="font-mono text-sm"

// Large Icons/Numbers
className="size-4" (most icons)
className="size-6" (icon containers)
```

---

## 6. SPACING & DIMENSIONS

### Key Spacing Values
```css
/* Padding */
p-4                    /* 1rem padding */
p-2                    /* 0.5rem padding */
px-4                   /* 1rem horizontal */
py-4                   /* 1rem vertical */
pl-4                   /* 1rem left */
pr-2                   /* 0.5rem right */
pr-2.5                 /* 0.625rem right */
pr-10                  /* 2.5rem right */
pe-10                  /* 2.5rem end */
pe-20                  /* 5rem end */

/* Margins */
mx-4                   /* 1rem horizontal */
mx-0.5                 /* 0.125rem horizontal */
my-0.75                /* 0.1875rem vertical */
mb-1                   /* 0.25rem bottom */
ml-1                   /* 0.25rem left */

/* Gaps */
gap-4                  /* 1rem gap */
gap-2                  /* 0.5rem gap */
gap-3                  /* 0.75rem gap */
gap-1.5                /* 0.375rem gap */
gap-0.5                /* 0.125rem gap */
gap-x-2 gap-y-1        /* Separate horizontal/vertical */

/* Heights */
h-px                   /* 1px */
h-2                    /* 0.5rem */
h-8                    /* 2rem */
h-9                    /* 2.25rem */
h-30                   /* 7.5rem (avatar light) */
h-40                   /* 10rem (avatar md) */
h-12.5                 /* 3.125rem (custom) */

/* Widths */
w-px                   /* 1px */
w-full                 /* 100% */
w-16                   /* 4rem (code line numbers) */
w-[200vw]              /* 200% viewport width */

/* Sizes (height & width) */
size-2                 /* 0.5rem */
size-3                 /* 0.75rem */
size-4                 /* 1rem */
size-4.5               /* 1.125rem */
size-6                 /* 1.5rem */
size-7                 /* 1.75rem */
size-8                 /* 2rem */
size-30                /* 7.5rem (avatar light) */
size-40                /* 10rem (avatar md) */
```

### Container & Layout
```tsx
// Main page container
className="mx-auto md:max-w-3xl"

// Blocks layout
className="container mx-auto border-x border-line"

// Blog grid
className="grid grid-cols-1 gap-4 sm:grid-cols-2"

// Tech Stack grid
className="flex flex-wrap gap-4"

// Experience timeline
className="relative space-y-4 before:absolute before:left-3 before:h-full before:w-px before:bg-border"
```

---

## 7. BORDERS & RINGS

### Border Values
```css
/* Border width */
border              /* 1px */
border-x            /* 1px left & right */
border-l            /* 1px left */
border-r            /* 1px right */
border-t            /* 1px top */
border-b            /* 1px bottom */

/* Border style */
border-solid        /* default */
border-dashed       /* dashed line (timelines) */

/* Border color */
border-border       /* var(--border) */
border-line         /* var(--line) - lighter lines */
border-input        /* var(--input) */
border-muted-foreground/15  /* opacity */

/* Ring/Focus */
ring-1              /* 1px ring */
ring-offset-1       /* 0.25rem offset */
ring-offset-2       /* 0.5rem offset */
ring-line           /* ring color = --line */
ring-border         /* ring color = --border */
ring-offset-background
ring-offset-surface
```

### Ring Examples
```tsx
// Avatar
className="ring-1 ring-border ring-offset-2 ring-offset-background"

// Icon containers
className="border border-muted-foreground/15 bg-muted ring-1 ring-line ring-offset-1 ring-offset-background"

// Step numbers
className="ring-1 ring-line ring-offset-1 ring-offset-background"
```

---

## 8. ROUNDED CORNERS

```css
rounded-full         /* 9999px - circles */
rounded-lg          /* 0.5rem (8px) */
rounded-xl          /* 0.75rem (12px) */
rounded-md          /* 0.375rem (6px) */
rounded-sm          /* 0.125rem (2px) */
rounded-pill        /* for badges/tags */
```

---

## 9. COMPONENT STRUCTURES

### Profile Cover Section
```tsx
aspect-2/1          /* 2:1 ratio on mobile */
aspect-3/1          /* 3:1 ratio on sm+ */
border-x border-line
screen-line-top screen-line-bottom
select-none
```

### Profile Header
```tsx
flex items-center
border-x border-line screen-line-bottom
  ├── Avatar Section
  │   └── shrink-0 border-r border-line
  │       └── mx-0.5 my-0.75
  │           └── size-30 sm:size-40
  │               ring-1 ring-border ring-offset-2
  │
  └── Content Section
      └── flex flex-1 flex-col
          ├── Top Label (font-mono text-xs)
          └── Name + Title Section
              └── border-t border-line
                  ├── h1 text-3xl font-semibold
                  └── Flip Text (font-pixel-square)
```

### Panel Structure
```tsx
Panel (section)
  ├── screen-line-top screen-line-bottom
  ├── border-x border-line
  │
  ├── PanelHeader
  │   └── screen-line-bottom px-4
  │       └── PanelTitle (text-3xl font-semibold tracking-tight)
  │
  └── PanelContent
      └── p-4
          └── Content...
```

### Item with Icon Pattern
```tsx
<div className="mx-4 flex size-6 shrink-0 items-center justify-center 
  rounded-lg border border-muted-foreground/15 
  bg-muted ring-1 ring-line ring-offset-1 ring-offset-background">
  <IconComponent className="size-4 text-muted-foreground" />
</div>
```

### Timeline Item
```tsx
<div className="flex-1 border-l border-dashed border-line">
  <!-- Content -->
</div>
```

### Experience Timeline (with vertical line)
```tsx
<div className="relative space-y-4 
  before:absolute before:left-3 before:h-full before:w-px before:bg-border">
  <!-- Items with 12px (left-3) spacing for line -->
</div>
```

---

## 10. ADVANCED PSEUDO-CLASS UTILITIES

### Step Counter
```css
@utility step {
  counter-increment: step;
  &::before {
    content: counter(step);
    @apply mr-2 inline-flex size-7 items-center justify-center 
      rounded-full border border-muted-foreground/15 
      bg-muted text-center text-sm font-medium 
      text-muted-foreground 
      ring-1 ring-line ring-offset-1 ring-offset-background
      md:absolute md:-mt-0.5 md:-ml-11.5 md:size-8;
  }
}
```

### Link Utility
```css
@utility link {
  @apply font-medium underline underline-offset-4;
}
```

### Scroll Fade Effects
```css
@utility scroll-fade-effect-y {
  /* Mask layers with scroll animation */
  --mask-height: 64px;
  --mask-offset-top: 0px;
  --mask-offset-bottom: 0px;
  --scroll-buffer: 2rem;
  /* Gradient masks with scroll timeline */
}

@utility scroll-fade-effect-x {
  /* Horizontal scroll fade */
  --mask-width: 64px;
  --mask-offset-left: 0px;
  --mask-offset-right: 0px;
  --scroll-buffer: 2rem;
}
```

---

## 11. CODE HIGHLIGHTING STYLES

```css
[data-rehype-pretty-code-figure]
  └── bg-code text-code-foreground rounded-xl
      ├── Pre: overflow-x-auto px-4 py-4
      ├── Code: font-mono text-sm
      ├── Lines: py-0.5
      ├── Line Numbers: sticky left-0 w-16 pe-6 text-right
      └── Line Highlight: bg-code-highlight
```

---

## 12. DATA ATTRIBUTES & CUSTOM VARIANTS

### Custom Data Variants
```css
@custom-variant data-open { &[data-state="open"] }
@custom-variant data-closed { &[data-state="closed"] }
@custom-variant data-checked { &[data-state="checked"] }
@custom-variant data-unchecked { &[data-state="unchecked"] }
@custom-variant data-selected { &[data-selected="true"] }
@custom-variant data-disabled { &[data-disabled] }
@custom-variant data-active { &[data-state="active"] }
@custom-variant data-horizontal { &[data-orientation="horizontal"] }
@custom-variant data-vertical { &[data-orientation="vertical"] }
```

### Slot-based Components
```tsx
data-slot="panel"
data-slot="panel-header"
data-slot="panel-title"
data-slot="panel-description"
data-slot="panel-body"
data-slot="layout-wide"
```

---

## 13. SCROLLBAR STYLING

```css
::-webkit-scrollbar {
  width: 5px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 5px;
}

/* Firefox */
scrollbar-width: thin;
scrollbar-color: var(--border) transparent;
```

---

## 14. ANIMATIONS & TRANSITIONS

### Built-in Utilities Used
```tsx
// Collapsible animations
duration-0.15          /* 150ms */

// Ping animation (current employer indicator)
animate-ping           /* Pulsing indicator */

// Hover states
hover:bg-accent-muted
hover:text-foreground
hover:underline
transition-[background-color] ease-out
```

---

## 15. DARK MODE

### Implementation
```tsx
@custom-variant dark (&:where(.dark, .dark *));
```

Uses:
- `.dark` class on `html` element
- `dark:` prefix for dark-only styles
- Automatic with next-themes

### Key Dark Mode Differences
- Background: `oklch(0.141 0.005 285.823)` (zinc-950)
- Foreground: `oklch(0.985 0 0)` (white/zinc-50)
- Accent-muted: `20%` opacity vs `50%` in light mode
- Sidebar border: `oklch(1 0 0 / 10%)` transparent white

---

## 16. RESPONSIVE DESIGN

### Breakpoints (Tailwind v4 defaults)
```css
sm     /* 640px */
md     /* 768px */
lg     /* 1024px */
xl     /* 1280px */
2xl    /* 1536px */
```

### Common Patterns
```tsx
// Avatar sizing
size-30 sm:size-40

// Aspect ratio
aspect-2/1 sm:aspect-3/1

// Grid layouts
grid-cols-1 sm:grid-cols-2 md:grid-cols-3

// Visibility
max-sm:hidden           /* Hide on mobile */
hidden dark:inline      /* Dark mode toggle */

// Spacing adjustments
h-12.5 sm:h-9           /* Responsive height */
```

---

## 17. Z-INDEX VALUES

```css
z-50                   /* Duck follower (fixed position) */
z-1                    /* Pseudo-element lines (before content) */
-z-1                   /* Pattern backgrounds (behind content) */
```

---

## 18. SELECTION & ACCESSIBILITY

```css
::selection {
  @apply bg-selection text-selection-foreground;
}

/* Selection colors */
--selection: oklch(0.141 0.005 285.823);           /* Light: zinc-950 */
--selection-foreground: oklch(0.985 0 0);          /* Light: zinc-50 */
/* Dark mode inverted */
```

---

## 19. GLOBAL STYLES

```css
* {
  @apply border-border outline-ring/50;
}

body {
  @apply bg-background text-foreground antialiased;
  font-synthesis-weight: none;
  text-rendering: optimizeLegibility;
}

[id] {
  @apply scroll-mt-18;                            /* 4.5rem scroll margin */
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
}
```

---

## 20. PLUGIN & EXTENSION UTILITIES

### Plugins Used
```css
@plugin "@tailwindcss/typography";
@plugin "@toolwind/corner-shape";
```

### Extended Utilities
```css
@utility prose-ncdai { /* Custom typography styles */ }
@utility code-inline { /* Inline code styling */ }
@utility prose-no-margin { /* Remove first/last margins */ }
@utility extend-touch-target { /* Mobile touch targets */ }
@utility link { /* Link styling */ }
```

---

## 21. KEY CSS VARIABLES

### Pattern Colors
```css
--pattern-foreground: var(--color-zinc-950)  /* Light mode */
--pattern-foreground: var(--color-white)      /* Dark mode */
```

### Code Variables (from Shiki)
```css
--shiki-light       /* Light theme color */
--shiki-dark        /* Dark theme color */
--code-padding-right /* Dynamic code padding */
```

### Fade Gradient Variables
```css
--fade-color: var(--background)
--fade-width: 6rem (default)
--fade-height: 2.5rem (default)
--fade-linear-gradient: custom gradient
--fade-radial-gradient: custom gradient
```

---

## 22. IMPORTANT STRUCTURAL PATTERNS

### Separator with Tilted Pattern
```tsx
<div
  className={cn(
    "relative flex h-8 w-full border-x border-line",
    "before:absolute before:-left-[100vw] before:-z-1 before:h-8 before:w-[200vw]",
    "before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] before:bg-size-[10px_10px] before:[--pattern-foreground:var(--color-line)]/56"
  )}
/>
```

### Full-width Border Lines
Use `before` or `after` pseudo-elements with:
- `before:-left-[100vw] before:w-[200vw]` → Extends beyond viewport
- `before:-z-1` → Stays behind content
- `before:h-px` → Always 1px
- `before:bg-line` or `before:bg-border` → Color

### Icon + Border Containers
```tsx
className="flex size-6 shrink-0 items-center justify-center 
  rounded-lg border border-muted-foreground/15 
  bg-muted ring-1 ring-line ring-offset-1 ring-offset-background"
```

---

## 23. IMPORTS & DEPENDENCIES

### CSS Imports
```css
@import "tailwindcss";
@import "tw-animate-css";
@import "./scroll-fade-effect.css";
```

### Typography Extensions
```css
prose prose-ncdai prose-no-margin
code-inline
link
```

---

## 24. VIEWPORT & SCALING

```css
width: device-width
initial-scale: 1
viewportFit: cover
themeColor: (auto-switches on dark mode)
  Light: #ffffff
  Dark: #000000

Scrollbar: Always 5px wide (thin)
```

---

## 25. CUSTOM FONTS

### Geist Font Family
- **Sans**: Geist (default)
- **Mono**: Geist Mono (code, timestamps)
- **Pixel**: Geist Pixel Square (flip text display)

All imported via `@geist/font` package.

---

## Implementation Checklist for Replication

- [ ] Color system with oklch values (light + dark)
- [ ] Screen line utilities (top/bottom pseudo-elements)
- [ ] Dotted radial-gradient patterns
- [ ] Tilted repeating-linear-gradient (315°)
- [ ] Thin line borders (1px) throughout
- [ ] Precise spacing (p-4, gap-4, etc.)
- [ ] Ring + ring-offset styling for depth
- [ ] Border dashed styles for timelines
- [ ] Dark mode toggle via `.dark` class
- [ ] Geist fonts setup
- [ ] Custom variants for data attributes
- [ ] Scroll fade effects (Y and X axis)
- [ ] Responsive breakpoints (sm:, md:)
- [ ] Selection styling
- [ ] Scrollbar customization
- [ ] Typography extensions (prose-ncdai)
- [ ] Aspect ratio containers
- [ ] Flex & grid layouts
- [ ] Step counter utility
- [ ] Code highlighting with Shiki
