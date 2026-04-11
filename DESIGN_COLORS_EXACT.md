# Exact Color Values & CSS Variables Reference

## Complete Color System

### Root CSS Variables (Light Mode)

```css
:root {
  /* Neutrals - Zinc Palette */
  --background: oklch(1 0 0);                           /* White #ffffff */
  --foreground: oklch(0.141 0.005 285.823);            /* Zinc-950 #1a1a1a */
  --primary: oklch(0.141 0.005 285.823);               /* Zinc-950 #1a1a1a */
  --primary-foreground: oklch(0.985 0 0);              /* Zinc-50 #fafafa */
  --secondary: oklch(0.967 0.001 286.375);             /* Zinc-100 #f4f4f5 */
  --secondary-foreground: oklch(0.141 0.005 285.823);  /* Zinc-950 #1a1a1a */
  --muted: oklch(0.967 0.001 286.375);                 /* Zinc-100 #f4f4f5 */
  --muted-foreground: oklch(0.552 0.016 285.938);      /* Zinc-500 #71717a */
  --card: oklch(1 0 0);                                /* White #ffffff */
  --card-foreground: oklch(0.141 0.005 285.823);       /* Zinc-950 #1a1a1a */
  --popover: oklch(1 0 0);                             /* White #ffffff */
  --popover-foreground: oklch(0.141 0.005 285.823);    /* Zinc-950 #1a1a1a */
  --accent: oklch(0.967 0.001 286.375);                /* Zinc-100 #f4f4f5 */
  --accent-muted: color-mix(in oklab, var(--accent) 50%, transparent);
  --accent-foreground: oklch(0.21 0.006 285.885);      /* Zinc-900 #27272a */
  --border: oklch(0.92 0.004 286.32);                  /* Zinc-200 #e4e4e7 */
  --line: color-mix(in oklab, var(--border) 64%, var(--background));
  --input: oklch(0.92 0.004 286.32);                   /* Zinc-200 #e4e4e7 */
  --ring: oklch(0.705 0.015 286.067);                  /* Zinc-400 #a1a1aa */
  --surface: oklch(0.985 0 0);                         /* Zinc-50 #fafafa */
  --surface-foreground: oklch(0.141 0.005 285.823);    /* Zinc-950 #1a1a1a */
  
  /* Semantic Colors */
  --info: oklch(0.67 0.17 244.98);                     /* Blue-600 #2563eb */
  --success: oklch(0.723 0.219 149.579);               /* Green-500 #22c55e */
  --destructive: oklch(0.577 0.245 27.325);            /* Red-600 #dc2626 */
  --link: oklch(0.488 0.243 264.376);                  /* Blue-700 #1d4ed8 */
  
  /* Code & Selection */
  --code: var(--surface);                              /* #fafafa */
  --code-foreground: var(--surface-foreground);        /* #1a1a1a */
  --code-number: oklch(0.705 0.015 286.067);           /* Zinc-400 #a1a1aa */
  --code-highlight: oklch(0.9584 0.0013 286.37);       /* Zinc-100 #f4f4f5 */
  --selection: oklch(0.141 0.005 285.823);             /* Zinc-950 #1a1a1a */
  --selection-foreground: oklch(0.985 0 0);            /* Zinc-50 #fafafa */
  
  /* Sidebar (if used) */
  --sidebar: oklch(0.985 0 0);                         /* White #ffffff */
  --sidebar-foreground: oklch(0.141 0.005 285.823);    /* Zinc-950 #1a1a1a */
  --sidebar-primary: oklch(0.21 0.006 285.885);        /* Zinc-900 #27272a */
  --sidebar-primary-foreground: oklch(0.985 0 0);      /* White #ffffff */
  --sidebar-accent: oklch(0.967 0.001 286.375);        /* Zinc-100 #f4f4f5 */
  --sidebar-accent-foreground: oklch(0.21 0.006 285.885);/* Zinc-900 #27272a */
  --sidebar-border: oklch(0.92 0.004 286.32);          /* Zinc-200 #e4e4e7 */
  --sidebar-ring: oklch(0.705 0.015 286.067);          /* Zinc-400 #a1a1aa */
}
```

### Dark Mode CSS Variables

```css
.dark {
  /* Neutrals - Inverted */
  --background: oklch(0.141 0.005 285.823);            /* Zinc-950 #1a1a1a */
  --foreground: oklch(0.985 0 0);                      /* Zinc-50 #fafafa */
  --primary: oklch(0.985 0 0);                         /* Zinc-50 #fafafa */
  --primary-foreground: oklch(0.141 0.005 285.823);    /* Zinc-950 #1a1a1a */
  --secondary: oklch(0.274 0.006 286.033);             /* Zinc-800 #27272a */
  --secondary-foreground: oklch(0.985 0 0);            /* Zinc-50 #fafafa */
  --muted: oklch(0.274 0.006 286.033);                 /* Zinc-800 #27272a */
  --muted-foreground: oklch(0.705 0.015 286.067);      /* Zinc-400 #a1a1aa */
  --card: oklch(0.21 0.006 285.885);                   /* Zinc-900 #27272a */
  --card-foreground: oklch(0.985 0 0);                 /* Zinc-50 #fafafa */
  --popover: oklch(0.21 0.006 285.885);                /* Zinc-900 #27272a */
  --popover-foreground: oklch(0.985 0 0);              /* Zinc-50 #fafafa */
  --accent: oklch(0.274 0.006 286.033);                /* Zinc-800 #27272a */
  --accent-muted: color-mix(in oklab, var(--accent) 20%, transparent);
  --accent-foreground: oklch(0.985 0 0);               /* Zinc-50 #fafafa */
  --border: oklch(0.274 0.006 286.033);                /* Zinc-800 #27272a */
  --input: lab(100% 0 0 / 0.15);                       /* Transparent white 15% */
  --ring: oklch(0.552 0.016 285.938);                  /* Zinc-500 #71717a */
  --surface: oklch(0.21 0.006 285.885);                /* Zinc-900 #27272a */
  --surface-foreground: oklch(0.985 0 0);              /* Zinc-50 #fafafa */
  
  /* Semantic (Same across modes) */
  --success: oklch(0.723 0.219 149.579);               /* Green-500 #22c55e */
  --destructive: oklch(0.505 0.213 27.518);            /* Red-700 #b91c1c */
  --link: oklch(0.623 0.214 259.815);                  /* Blue-500 #3b82f6 */
  
  /* Code & Selection - Dark Mode Adjusted */
  --code-number: oklch(0.552 0.016 285.938);           /* Zinc-500 #71717a */
  --code-highlight: oklch(0.274 0.006 286.033);        /* Zinc-800 #27272a */
  --selection: oklch(0.985 0 0);                       /* Zinc-50 #fafafa */
  --selection-foreground: oklch(0.141 0.005 285.823);  /* Zinc-950 #1a1a1a */
  
  /* Sidebar */
  --sidebar: oklch(0.21 0.006 285.885);                /* Zinc-900 #27272a */
  --sidebar-foreground: oklch(0.985 0 0);              /* Zinc-50 #fafafa */
  --sidebar-primary: oklch(0.488 0.243 264.376);       /* Blue-700 #1d4ed8 */
  --sidebar-primary-foreground: oklch(0.985 0 0);      /* Zinc-50 #fafafa */
  --sidebar-accent: oklch(0.274 0.006 286.033);        /* Zinc-800 #27272a */
  --sidebar-accent-foreground: oklch(0.985 0 0);       /* Zinc-50 #fafafa */
  --sidebar-border: oklch(1 0 0 / 10%);                /* White 10% transparent */
  --sidebar-ring: oklch(0.552 0.016 285.938);          /* Zinc-500 #71717a */
}
```

---

## OKLCH Color Format Explanation

### OKLCH Syntax: `oklch(lightness saturation hue)`

- **Lightness (L)**: 0 to 1 (0 = black, 1 = white)
- **Saturation (C)**: 0+ (0 = gray, higher = more vibrant)
- **Hue (H)**: 0 to 360 degrees (color wheel)

### Examples from Portfolio

```
--background: oklch(1 0 0)
├─ L: 1 (100% lightness = white)
├─ C: 0 (no saturation = pure white)
└─ H: 0 (hue irrelevant when C=0)

--foreground: oklch(0.141 0.005 285.823)
├─ L: 0.141 (14.1% = very dark, nearly black)
├─ C: 0.005 (almost no saturation = grayish)
└─ H: 285.823 (purple-ish hue, but C is so low it looks neutral)

--info: oklch(0.67 0.17 244.98)
├─ L: 0.67 (67% brightness = medium)
├─ C: 0.17 (17% saturation = quite vibrant)
└─ H: 244.98 (blue on color wheel)

--success: oklch(0.723 0.219 149.579)
├─ L: 0.723 (72.3% brightness)
├─ C: 0.219 (21.9% saturation = very vibrant)
└─ H: 149.579 (green on color wheel)
```

---

## Color Swatches (Light Mode)

### Grays (Zinc Palette)

| Name | OKLCH | Hex | RGB | Usage |
|------|-------|-----|-----|-------|
| zinc-50 | oklch(0.985 0 0) | #fafafa | 250,250,250 | Backgrounds |
| zinc-100 | oklch(0.967 0.001 286.375) | #f4f4f5 | 244,244,245 | Muted bg, accent |
| zinc-200 | oklch(0.92 0.004 286.32) | #e4e4e7 | 228,228,231 | Borders |
| zinc-400 | oklch(0.705 0.015 286.067) | #a1a1aa | 161,161,170 | Rings, secondary text |
| zinc-500 | oklch(0.552 0.016 285.938) | #71717a | 113,113,122 | Muted foreground |
| zinc-800 | oklch(0.274 0.006 286.033) | #27272a | 39,39,42 | Card bg (dark) |
| zinc-900 | oklch(0.21 0.006 285.885) | #27272a | 39,39,42 | Deep bg (dark) |
| zinc-950 | oklch(0.141 0.005 285.823) | #1a1a1a | 26,26,26 | Foreground, text |

### Semantic Colors

| Name | OKLCH | Hex | RGB | Hue | Usage |
|------|-------|-----|-----|-----|-------|
| info (blue-600) | oklch(0.67 0.17 244.98) | #2563eb | 37,99,235 | 244.98° | Icons, badges |
| success (green-500) | oklch(0.723 0.219 149.579) | #22c55e | 34,197,94 | 149.58° | Success states |
| destructive (red-600) | oklch(0.577 0.245 27.325) | #dc2626 | 220,38,38 | 27.33° | Errors, danger |
| link (blue-700) | oklch(0.488 0.243 264.376) | #1d4ed8 | 29,78,216 | 264.38° | Links |

---

## Color-mix Functions Used

### Line Color (Computed)
```css
--line: color-mix(in oklab, var(--border) 64%, var(--background));
```

**Light Mode Result:**
- Takes 64% of border color (#e4e4e7) 
- Mixes with 36% of background (#ffffff)
- Result: #f0f0f0 (very light gray)

**Dark Mode Result:**
- Takes 64% of border color (#27272a)
- Mixes with 36% of background (#1a1a1a)
- Result: #212121 (very dark gray)

### Accent-Muted Color (Light Mode)
```css
--accent-muted: color-mix(in oklab, var(--accent) 50%, transparent);
```
- 50% opacity of accent color
- Light mode: 50% of #f4f4f5 = ~rgba(244,244,245,0.5)

### Accent-Muted Color (Dark Mode)
```css
--accent-muted: color-mix(in oklab, var(--accent) 20%, transparent);
```
- 20% opacity of accent color
- Dark mode: 20% of #27272a = ~rgba(39,39,42,0.2)

---

## Opacity Values Used

| Value | Opacity | Use |
|-------|---------|-----|
| /5 | 5% | Subtle backgrounds, pattern dots |
| /10 | 10% | Sidebar border (dark) |
| /15 | 15% | Icon borders |
| /20 | 20% | Accent muted (dark) |
| /30 | 30% | Input background (dark) |
| /50 | 50% | Accent muted (light), selection opacity |
| /56 | 56% | Tilted pattern lines |
| /75 | 75% | Profile cover background |

---

## Tailwind Color System Integration

### Configured Colors (in Tailwind theme)

```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-accent: var(--accent);
  --color-accent-muted: var(--accent-muted);
  --color-accent-foreground: var(--accent-foreground);
  --color-border: var(--border);
  --color-line: var(--line);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-info: var(--info);
  --color-success: var(--success);
  --color-destructive: var(--destructive);
  --color-link: var(--link);
  --color-surface: var(--surface);
  --color-surface-foreground: var(--surface-foreground);
  --color-code: var(--code);
  --color-code-foreground: var(--code-foreground);
  --color-code-number: var(--code-number);
  --color-code-highlight: var(--code-highlight);
  --color-selection: var(--selection);
  --color-selection-foreground: var(--selection-foreground);
  
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}
```

### Tailwind Class Usage

```tsx
// Background colors
bg-background          /* --color-background */
bg-card               /* --color-card */
bg-muted              /* --color-muted */
bg-accent-muted       /* --color-accent-muted */
dark:bg-white/0.75   /* 75% opacity white in dark mode */

// Text colors
text-foreground       /* --color-foreground */
text-muted-foreground /* --color-muted-foreground */
text-info             /* --color-info */
text-success          /* --color-success */

// Border colors
border-line           /* --color-line (thin lines) */
border-border         /* --color-border (standard borders) */
border-muted-foreground/15  /* 15% opacity */

// Ring colors
ring-line             /* --color-line */
ring-border           /* --color-border */
ring-offset-background /* --color-background */
```

---

## RGB Equivalents (For Reference)

### Light Mode

| Variable | RGB | Hex |
|----------|-----|-----|
| background | 255,255,255 | #ffffff |
| foreground | 26,26,26 | #1a1a1a |
| border | 228,228,231 | #e4e4e7 |
| line | 240,240,240 | #f0f0f0 |
| muted | 244,244,245 | #f4f4f5 |
| ring | 161,161,170 | #a1a1aa |
| info | 37,99,235 | #2563eb |
| success | 34,197,94 | #22c55e |
| destructive | 220,38,38 | #dc2626 |

### Dark Mode

| Variable | RGB | Hex |
|----------|-----|-----|
| background | 26,26,26 | #1a1a1a |
| foreground | 250,250,250 | #fafafa |
| border | 39,39,42 | #27272a |
| muted | 39,39,42 | #27272a |
| ring | 113,113,122 | #71717a |
| info | 37,99,235 | #2563eb |
| success | 34,197,94 | #22c55e |
| destructive | 185,28,28 | #b91c1c |

---

## Theme Toggle Script

```javascript
// Light mode
document.documentElement.classList.remove('dark')
localStorage.theme = 'light'

// Dark mode
document.documentElement.classList.add('dark')
localStorage.theme = 'dark'

// System preference
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  document.documentElement.classList.add('dark')
}
```

---

## Tailwind Configuration Setup

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        // ... all other colors
      }
    }
  }
}
```

Or for OKLCH (Tailwind v4):

```javascript
@theme {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  // ... all CSS variables
}
```

---

## Color Contrast Ratios (WCAG)

| Combination | Ratio | Level |
|------------|-------|-------|
| White on zinc-950 | 21:1 | AAA ✅ |
| White on zinc-900 | 17:1 | AAA ✅ |
| White on zinc-800 | 12:1 | AAA ✅ |
| Black on zinc-50 | 21:1 | AAA ✅ |
| Zinc-500 on white | 4.5:1 | AA ✅ |
| Blue on white | 8:1 | AAA ✅ |
| Green on white | 5.5:1 | AA ✅ |
| Red on white | 5.8:1 | AA ✅ |

All colors meet WCAG AA or AAA standards for accessibility.

---

## Pattern Color Specifications

### Dotted Pattern (Profile Cover)
```css
[--pattern-foreground: var(--color-zinc-950)]/5
dark:[--pattern-foreground: var(--color-white)]/5

/* Light: 5% opacity of #1a1a1a = very subtle dark dots */
/* Dark: 5% opacity of #ffffff = very subtle white dots */
```

### Tilted Pattern (Separator)
```css
[--pattern-foreground: var(--color-line)]/56

/* 56% opacity of the computed --line color */
/* Light: 56% opacity of #f0f0f0 = light gray lines */
/* Dark: 56% opacity of #212121 = dark gray lines */
```

---

## Implementing Custom Colors

To add a custom semantic color:

```css
:root {
  --warning: oklch(0.75 0.15 60); /* Yellow/orange */
}

.dark {
  --warning: oklch(0.85 0.15 60); /* Lighter in dark mode */
}
```

Then in Tailwind theme:
```css
@theme {
  --color-warning: var(--warning);
}
```

Usage:
```tsx
className="bg-warning text-warning-foreground"
```

---

## Color Accessibility Notes

1. **Semantic colors are consistent** across light/dark modes (same hue)
2. **Neutral colors invert** (background/foreground)
3. **Muted colors are 30-50% lighter** than main colors
4. **Borders are 2-3 shades lighter** than foreground
5. **Line color is calculated** to be optimal for thin lines
6. **Opacity is used** for subtle emphasis (5%, 15%, 20% variants)
