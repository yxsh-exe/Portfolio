# Portfolio Interactions, Animations & Advanced Patterns

## 1. SCROLL FADE EFFECTS

### Vertical Scroll Fade (Y-axis)

**CSS Implementation:**
```css
@utility scroll-fade-effect-y {
  --mask-height: 64px;
  --mask-offset-top: 0px;
  --mask-offset-bottom: 0px;
  --scroll-buffer: 2rem;

  /* Set up the mask layers */
  mask-image:
    linear-gradient(to top, transparent, black 90%),
    linear-gradient(to bottom, transparent 0%, black 100%),
    linear-gradient(black, black);

  mask-size:
    100% var(--top-mask-height),
    100% var(--bottom-mask-height),
    100% 100%;
  mask-repeat: no-repeat, no-repeat, no-repeat;
  mask-position:
    0 var(--mask-offset-top),
    0 calc(100% - var(--mask-offset-bottom)),
    0 0;
  /* Exclude the gradient areas from the solid mask */
  mask-composite: exclude;

  animation-name: show-top-mask, hide-bottom-mask;
  animation-timeline: scroll(self);
  animation-range:
    0 var(--scroll-buffer),
    calc(100% - var(--scroll-buffer)) 100%;
  animation-fill-mode: both;
}
```

**Variables:**
- `--mask-height`: 64px (fade area height)
- `--mask-offset-top`: 0px (start offset)
- `--mask-offset-bottom`: 0px (end offset)
- `--scroll-buffer`: 2rem (32px scroll trigger area)
- `--top-mask-height`: 0px → 64px (animated)
- `--bottom-mask-height`: 64px → 0px (animated)

**Keyframes:**
```css
@keyframes show-top-mask {
  to {
    --top-mask-height: var(--mask-height);  /* 0px → 64px */
  }
}

@keyframes hide-bottom-mask {
  to {
    --bottom-mask-height: 0px;  /* 64px → 0px */
  }
}
```

**How it works:**
1. Creates three mask layers
2. Top layer: fades in as you scroll down (top-mask-height grows)
3. Bottom layer: fades out as you scroll to bottom (bottom-mask-height shrinks)
4. Scroll timeline triggers at 2rem buffer from edges

---

### Horizontal Scroll Fade (X-axis)

**CSS Implementation:**
```css
@utility scroll-fade-effect-x {
  --mask-width: 64px;
  --mask-offset-left: 0px;
  --mask-offset-right: 0px;
  --scroll-buffer: 2rem;

  mask-image:
    linear-gradient(to left, transparent, black 90%),
    linear-gradient(to right, transparent 0%, black 100%),
    linear-gradient(black, black);

  mask-size:
    var(--left-mask-width) 100%,
    var(--right-mask-width) 100%,
    100% 100%;
  mask-repeat: no-repeat, no-repeat, no-repeat;
  mask-position:
    var(--mask-offset-left) 0,
    calc(100% - var(--mask-offset-right)) 0,
    0 0;
  mask-composite: exclude;

  animation-name: show-left-mask, hide-right-mask;
  animation-timeline: scroll(self inline);  /* inline = horizontal */
  animation-range:
    0 var(--scroll-buffer),
    calc(100% - var(--scroll-buffer)) 100%;
  animation-fill-mode: both;
}
```

**Keyframes:**
```css
@keyframes show-left-mask {
  to {
    --left-mask-width: var(--mask-width);  /* 0px → 64px */
  }
}

@keyframes hide-right-mask {
  to {
    --right-mask-width: 0px;  /* 64px → 0px */
  }
}
```

**Custom Properties:**
```css
@property --top-mask-height {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}

@property --bottom-mask-height {
  syntax: "<length>";
  inherits: true;
  initial-value: 64px;
}

@property --left-mask-width {
  syntax: "<length>";
  inherits: true;
  initial-value: 0px;
}

@property --right-mask-width {
  syntax: "<length>";
  inherits: true;
  initial-value: 64px;
}
```

---

## 2. HOVER & FOCUS STATES

### Button Hover
```tsx
className="hover:bg-accent-muted"
// Light: hover background becomes #f4f4f5 (zinc-100)
// Dark: hover background becomes rgba(39,39,42,0.2) with 20% opacity
```

### Link Hover
```tsx
className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
// Color changes from muted → full foreground
// Underline appears on hover
```

### Icon Button Hover
```tsx
className="text-muted-foreground after:absolute after:-inset-2 hover:text-foreground"
// Icon color brightens
// after pseudo-element expands touch target by 2 (0.5rem)
```

### Collapsible Hover
```tsx
className="flex items-center hover:bg-accent-muted"
// Subtle background color on hover
// No animation (instant)
```

---

## 3. COLLAPSIBLE ANIMATIONS

### Chevron Rotation
```tsx
<CollapsibleChevronsIcon duration={0.15} />
// Duration: 150ms
// Rotates on expand/collapse
// Smooth cubic-bezier transition
```

### Content Slide
```tsx
<CollapsibleContent className="overflow-hidden">
  {/* Content slides down/up */}
</CollapsibleContent>
// max-height animates from 0 to actual height
// overflow:hidden clips content during animation
// Duration inherited from Collapsible component
```

---

## 4. TEXT & TYPOGRAPHY ANIMATIONS

### Text Flip Animation (Profile Header)

```tsx
<TextFlip
  className="font-pixel-square text-sm text-balance text-muted-foreground"
  variants={{
    initial: { y: -10, opacity: 0 },
    animate: { y: -1, opacity: 1 },
    exit: { y: 10, opacity: 0 },
  }}
  interval={1.5}
>
  {flipSentences}
</TextFlip>
```

**Animation Details:**
- **Interval**: 1.5 seconds per text change
- **Initial state**: y: -10px, opacity: 0 (above, hidden)
- **Animate state**: y: -1px, opacity: 1 (slightly offset, visible)
- **Exit state**: y: 10px, opacity: 0 (below, hidden)
- **Easing**: Default (ease-in-out)

**Timing:**
1. Text slides in from above (-10px → -1px)
2. Holds visible for 1.5 seconds
3. Slides out downward (-1px → 10px) while fading
4. Next text cycles in

---

## 5. PULSING ANIMATIONS

### Current Employer Indicator
```tsx
<span className="absolute inline-flex size-3 animate-ping rounded-full 
  bg-info opacity-50" />
<span className="relative inline-flex size-2 rounded-full bg-info" />
```

**Animation:**
- **Outer circle**: size-3 (12px), animate-ping (pulsing)
- **Opacity**: 50% on pulsing circle
- **Inner circle**: size-2 (8px), solid (no animation)
- **Color**: --info (blue)

**Ping Animation:**
```css
@keyframes ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}

animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
```

---

## 6. SELECTION STYLING

### Text Selection
```css
::selection {
  @apply bg-selection text-selection-foreground;
}

/* Light mode */
background-color: #1a1a1a (zinc-950)
color: #fafafa (zinc-50)

/* Dark mode */
background-color: #fafafa (zinc-50)
color: #1a1a1a (zinc-950)
```

---

## 7. SCROLL BEHAVIOR

### Smooth Scroll with Offset
```css
[id] {
  @apply scroll-mt-18;  /* 4.5rem = 72px */
}
```

**When scrolling to #about:**
1. Browser finds `[id=about]`
2. Adds 72px margin-top for scroll position
3. Result: Content sits 72px below viewport top
4. Accounts for fixed headers

---

## 8. PSEUDO-CLASS UTILITIES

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

**Usage:**
```tsx
<ol>
  <li className="step">First step</li>
  <li className="step">Second step</li>
  <li className="step">Third step</li>
</ol>
// Output: 1️⃣ 2️⃣ 3️⃣ (numbered circles)
```

**Mobile (inline):** size-7, mr-2
**Desktop (absolute):** size-8, absolute positioning at -11.5 (ml-11.5)

---

## 9. CUSTOM DATA VARIANTS

### Radix UI Data Attributes

```css
@custom-variant data-open {
  &:where([data-state="open"]),
  &:where([data-open]:not([data-open="false"])) {
    @slot;
  }
}

@custom-variant data-closed {
  &:where([data-state="closed"]),
  &:where([data-closed]:not([data-closed="false"])) {
    @slot;
  }
}
```

**Usage:**
```tsx
<Collapsible data-state="open">
  <style>{`
    [data-state="open"] .icon {
      transform: rotate(180deg);
    }
  `}</style>
</Collapsible>
```

### All Custom Variants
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

---

## 10. FADE OVERLAY (Code Blocks)

### Scroll Fade on Code Windows

```css
[data-fade-overlay] {
  @apply pointer-events-none absolute top-0 right-0 z-1 rounded-tr-xl;

  --fade-linear-gradient: linear-gradient(
    to right,
    transparent 0,
    color-mix(in oklab, var(--fade-color, var(--background)) 20%, transparent) 10px,
    color-mix(in oklab, var(--fade-color, var(--background)) 50%, transparent) 25px,
    color-mix(in oklab, var(--fade-color, var(--background)) 80%, transparent) 35px,
    var(--fade-color, var(--background)) 45px
  );

  --fade-radial-gradient: radial-gradient(
    ellipse at top right,
    var(--fade-color, var(--background)) 30%,
    color-mix(in oklab, var(--fade-color, var(--background)) 80%, transparent) 40%,
    color-mix(in oklab, var(--fade-color, var(--background)) 50%, transparent) 50%,
    color-mix(in oklab, var(--fade-color, var(--background)) 20%, transparent) 60%,
    transparent 70%
  );

  width: var(--fade-width, 6rem);
  height: var(--fade-height, 2.5rem);
  background: var(--fade-background, var(--fade-linear-gradient));
}
```

**Variables:**
- `--fade-color`: defaults to --background
- `--fade-width`: 6rem (96px)
- `--fade-height`: 2.5rem (40px)
- `--fade-background`: linear or radial gradient

---

## 11. KEYBOARD INTERACTIONS

### Focus States

```tsx
className="focus:outline-ring/50"
// Ring color at 50% opacity
// Applied via global * selector
```

### Keyboard Navigation
```tsx
// Links
className="underline-offset-4 hover:underline"
// Focus visible handled by browser

// Buttons
className="focus-visible:outline-2 outline-offset-2"
// Custom focus ring visible on keyboard nav
```

---

## 12. TRANSITION CLASSES

### Used in Portfolio

```tsx
// Project item hover
className="transition-[background-color] ease-out"
// Only background-color animates
// ease-out curve (slow start, fast end)
// Duration: 300ms (Tailwind default)

// Collapsible chevron
duration={0.15}  // 150ms (faster)

// Text flip
interval={1.5}  // 1500ms between text changes
```

---

## 13. POINTER & TOUCH INTERACTIONS

### Pointer Events
```tsx
className="pointer-events-none"  // SVG icons, decorative elements
className="hover:text-foreground"  // Interactive elements
className="cursor-pointer"  // Clickable areas (usually auto)
```

### Touch Target Extension
```css
@utility extend-touch-target {
  @media (pointer: coarse) {
    @apply relative touch-manipulation after:absolute after:-inset-2;
  }
}
```

**Usage:**
- Detects touch devices (pointer: coarse)
- Adds `after:absolute after:-inset-2`
- Expands click target by 0.5rem on all sides
- Improves mobile usability

**Applied to:**
- Icon buttons
- Small interactive elements
- External links

---

## 14. IMAGE INTERACTIONS

### Image Zoom
```tsx
import ZoomImage from 'react-medium-image-zoom'

<ZoomImage
  src="image.jpg"
  alt="Description"
/>
```

**Features:**
- Click to zoom
- Pan with mouse/touch
- Close on escape key
- Smooth transitions

---

## 15. DARK MODE TRANSITIONS

### Color Transitions
```css
* {
  @apply transition-colors duration-200;
}
```

**Light → Dark mode:**
1. All colors transition smoothly
2. Duration: 200ms
3. Easing: ease-in-out (default)

---

## 16. CODE BLOCK INTERACTIONS

### Syntax Highlighting
```tsx
[data-line] span {
  @apply text-(--shiki-light) dark:text-(--shiki-dark);
}
```

**Per-line highlighting:**
```tsx
[data-highlighted-line] {
  @apply bg-code-highlight;
}
```

### Line Numbers
```tsx
[data-line-numbers] > [data-line]::before {
  counter-increment: line;
  content: counter(line);
  @apply sticky left-0 inline-block w-16 bg-code 
    pe-6 text-right text-sm text-code-number;
}
```

**Interaction:** Numbers stick to left during horizontal scroll

---

## 17. COMMAND PALETTE / SEARCH

### CMDk Integration
```tsx
import { Command } from "cmdk"

<Command>
  <Command.Input placeholder="Search..." />
  <Command.List>
    <Command.Empty>No results found.</Command.Empty>
    <Command.Group heading="Suggestions">
      <Command.Item>Item 1</Command.Item>
    </Command.Group>
  </Command.List>
</Command>
```

**Keyboard:** Ctrl+K / Cmd+K to open

---

## 18. TOOLTIP INTERACTIONS

### Tooltip Display
```tsx
<Tooltip>
  <TooltipTrigger>Hover me</TooltipTrigger>
  <TooltipContent>Tooltip text</TooltipContent>
</Tooltip>
```

**Interaction:**
1. Hover trigger element
2. Tooltip appears with animation
3. Move away to hide
4. Works with keyboard focus

---

## 19. MAGNET EFFECT (Profile Cover)

```tsx
<Magnet containerRef={containerRef} magnetStrength={6}>
  <ChanhDaiMark />
</Magnet>
```

**Behavior:**
- Follows cursor within container
- Magnetic attraction strength: 6
- Element moves toward cursor
- Smooth easing

---

## 20. CONTEXT MENU

### Brand Context Menu
```tsx
<BrandContextMenu>
  {/* Right-click content */}
</BrandContextMenu>
```

**Interaction:**
- Right-click on profile cover
- Custom context menu appears
- Branded/themed options

---

## 21. TRANSFORM UTILITIES

### Text Translation
```tsx
className="-translate-y-px"  // Move up 1px
className="translate-y-[0.5px]"  // Move down 0.5px
```

**Uses:**
- Visual alignment fixes
- Baseline adjustments
- Small positional tweaks

---

## 22. SCROLLBAR CUSTOMIZATION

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

**Styling:**
- Always visible: 5px wide
- Color: border color
- Rounded: 5px radius
- Track: transparent

---

## 23. WILL-CHANGE FOR PERFORMANCE

```css
.duck-follower {
  will-change: transform;
  transition: none;  /* No transition, only transform */
}
```

**Purpose:**
- Hints browser for optimization
- Used for cursor-following animations
- High-frequency updates

---

## 24. ANIMATION PERFORMANCE

### GPU Acceleration
```tsx
className="transition-[transform,opacity]"
// Only animate properties that use GPU:
// - transform
// - opacity
```

**Avoid animating:**
- left, top, width, height (layout thrashing)
- background-color (slower, but used carefully)

---

## 25. RESPONSIVE INTERACTIONS

### Mobile Touch
```tsx
className="max-sm:hidden"  // Hide on mobile
className="sm:grid-cols-2"  // 2 columns on sm+

// Touch-friendly sizes
className="size-6"  // 24px (good for touch)
className="size-8 md:size-7"  // Larger on mobile
```

### Breakpoint-specific Behaviors
```tsx
// Step counter positioning
className="md:absolute md:-mt-0.5 md:-ml-11.5 md:size-8"
// Inline on mobile, absolute on desktop
```

---

## Implementation Checklist

- [ ] Scroll fade effects (Y and X axis)
- [ ] Hover states on all interactive elements
- [ ] Collapsible animations with chevron rotation
- [ ] Text flip animation (1.5s interval)
- [ ] Pulsing indicator for current state
- [ ] Selection color styling
- [ ] Smooth scroll with offset (scroll-mt-18)
- [ ] Step counter utility
- [ ] Custom data variants for Radix UI
- [ ] Fade overlay on code blocks
- [ ] Focus states for keyboard navigation
- [ ] Transition durations (150ms, 300ms, 1.5s)
- [ ] Pointer events management
- [ ] Touch target extension
- [ ] Image zoom interactions
- [ ] Dark mode smooth transitions
- [ ] Code syntax highlighting
- [ ] Tooltip interactions
- [ ] Magnet effect on hero
- [ ] Context menu
- [ ] Scrollbar styling
- [ ] Transform utilities for alignment
- [ ] Will-change for animations
- [ ] GPU-friendly transitions
- [ ] Responsive interaction patterns
