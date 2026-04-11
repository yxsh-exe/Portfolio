# Portfolio Component Design Patterns & Code Snippets

## Complete Component Examples

### 1. PROFILE COVER (Hero Section)

```tsx
export function ProfileCover() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={containerRef}
      className={cn(
        // Size & Layout
        "aspect-2/1 border-x border-line select-none sm:aspect-3/1",
        // Flexbox centering
        "flex items-center justify-center text-black dark:text-white",
        // Screen line borders (top & bottom)
        "screen-line-top screen-line-bottom before:-top-px after:-bottom-px",
        // Dotted pattern background
        "bg-black/0.75 
        bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] 
        bg-size-[10px_10px] 
        bg-center 
        [--pattern-foreground:var(--color-zinc-950)]/5 
        dark:bg-white/0.75 
        dark:[--pattern-foreground:var(--color-white)]/5"
      )}
    >
      {/* Content */}
    </div>
  )
}
```

**Key Values:**
- Aspect: 2:1 (mobile), 3:1 (sm+)
- Pattern: 10px × 10px radial gradient
- Dot size: 1px
- Opacity: 5%
- Border width: 1px

---

### 2. PROFILE HEADER (With Avatar & Name)

```tsx
export function ProfileHeader() {
  return (
    <div className="screen-line-bottom flex border-x border-line">
      {/* Avatar Section */}
      <div className="shrink-0 border-r border-line">
        <div className="mx-0.5 my-0.75">
          <img
            className="size-30 rounded-full 
              ring-1 ring-border ring-offset-2 ring-offset-background 
              select-none sm:size-40"
            alt="Avatar"
            src={avatar}
          />
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col">
        {/* Top Label */}
        <div className="flex grow items-end pb-1 pl-4">
          <div className="line-clamp-1 font-mono text-xs 
            text-zinc-300 select-none max-sm:hidden dark:text-zinc-800">
            text-3xl font-medium
          </div>
        </div>

        {/* Name & Title */}
        <div className="border-t border-line">
          <div className="flex items-center gap-2 pl-4">
            <h1 className="-translate-y-px text-3xl 
              font-semibold tracking-tight">
              Your Name
            </h1>
            <span className="size-4.5 text-info" />
          </div>

          {/* Flip Text */}
          <div className="h-12.5 border-t border-line py-1 pl-4 sm:h-9">
            <div className="font-pixel-square text-sm 
              text-balance text-muted-foreground">
              Flip text...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
```

**Key Values:**
- Avatar sizes: 30 (7.5rem mobile), 40 (10rem sm+)
- Ring offset: 2 (0.5rem)
- Vertical spacing: py-1 (0.25rem)
- Title font: text-3xl, semibold, tracking-tight
- Margins: mx-0.5, my-0.75

---

### 3. PANEL (Reusable Section Container)

```tsx
function Panel({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="panel"
      className={cn(
        "screen-line-top screen-line-bottom border-x border-line",
        className
      )}
      {...props}
    />
  )
}

function PanelHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="panel-header"
      className={cn(
        "screen-line-bottom px-4",
        className
      )}
      {...props}
    />
  )
}

function PanelTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="panel-title"
      className={cn(
        "text-3xl font-semibold tracking-tight",
        className
      )}
      {...props}
    />
  )
}

function PanelDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="panel-description"
      className={cn(
        "py-4 font-mono text-sm text-balance text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function PanelContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div 
      data-slot="panel-body" 
      className={cn("p-4", className)} 
      {...props} 
    />
  )
}

// Usage
<Panel id="about">
  <PanelHeader>
    <PanelTitle>About</PanelTitle>
  </PanelHeader>
  <PanelContent>
    {/* Content */}
  </PanelContent>
</Panel>
```

**Key Values:**
- Header padding: px-4 (1rem horizontal)
- Content padding: p-4 (1rem all around)
- Description: py-4, text-sm, mono font
- All panels have top + bottom lines

---

### 4. SEPARATOR WITH TILTED PATTERN

```tsx
function Separator({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        // Layout & borders
        "relative flex h-8 w-full border-x border-line",
        // Pseudo-element for pattern
        "before:absolute before:-left-[100vw] before:-z-1 before:h-8 before:w-[200vw]",
        // Tilted line pattern at 315° angle
        "before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] 
        before:bg-size-[10px_10px] 
        before:[--pattern-foreground:var(--color-line)]/56",
        className
      )}
    />
  )
}
```

**Pattern Breakdown:**
- Angle: 315° (45° diagonal, bottom-left to top-right)
- Line width: 1px
- Pattern repeat: 10px × 10px
- Line to space ratio: 1px line, ~5px space (50% of 10px)
- Opacity: 56% (full opacity at color-line)
- Height: h-8 (2rem)
- Full viewport width: `-left-[100vw]` to `w-[200vw]`

---

### 5. ICON CONTAINER PATTERN

```tsx
// Standard icon container used throughout
<div className="mx-4 flex size-6 shrink-0 items-center justify-center 
  rounded-lg border border-muted-foreground/15 
  bg-muted ring-1 ring-line ring-offset-1 ring-offset-background">
  <IconComponent className="size-4 text-muted-foreground" />
</div>
```

**Variants:**

**Intro Item Icon:**
```tsx
<div
  className={cn(
    "flex size-6 shrink-0 items-center justify-center 
    rounded-lg border border-muted-foreground/15 
    bg-muted ring-1 ring-line ring-offset-1 ring-offset-background",
    "[&_svg]:pointer-events-none 
    [&_svg]:text-muted-foreground 
    [&_svg:not([class*='size-'])]:size-4",
    className
  )}
/>
```

**Key Values:**
- Container: size-6 (1.5rem)
- Icon: size-4 (1rem)
- Border: 1px, muted-foreground/15 opacity
- Ring: 1px, offset 1px (0.25rem)
- Background: muted color
- Margin: mx-4 (1rem left/right)

---

### 6. TIMELINE / EXPERIENCE ITEM

```tsx
export function ExperienceItem({ experience }: { experience: Experience }) {
  return (
    <div
      id={`experience-${experience.id}`}
      className="screen-line-bottom scroll-mt-14 space-y-4 py-4"
    >
      {/* Company Header */}
      <div className="flex items-center gap-3">
        <div className="flex size-6 shrink-0 items-center justify-center select-none">
          <Image
            src={companyLogo}
            alt="Logo"
            width={24}
            height={24}
            className="rounded-full"
          />
        </div>
        <h3 className="text-lg leading-snug font-semibold">
          {companyName}
        </h3>
        {isCurrentEmployer && (
          <span className="relative flex items-center justify-center">
            <span className="absolute inline-flex size-3 
              animate-ping rounded-full bg-info opacity-50" />
            <span className="relative inline-flex size-2 
              rounded-full bg-info" />
          </span>
        )}
      </div>

      {/* Timeline with vertical line */}
      <div className="relative space-y-4 
        before:absolute before:left-3 before:h-full before:w-px before:bg-border">
        {positions.map((position) => (
          <ExperiencePositionItem key={position.id} position={position} />
        ))}
      </div>
    </div>
  )
}
```

**Timeline Pattern:**
- Vertical line: `before:left-3 before:w-px before:h-full`
- Position offset: left-3 = 12px (matches line position)
- Spacing: space-y-4 (1rem gap between items)
- Current indicator: size-3 pulsing (animate-ping), size-2 solid dot

---

### 7. PROJECT / AWARD ITEM (Collapsible)

```tsx
export function ProjectItem({ project }: { project: Project }) {
  return (
    <Collapsible defaultOpen={project.isExpanded}>
      {/* Header Row */}
      <div className="flex items-center hover:bg-accent-muted">
        {/* Project Icon/Logo */}
        {project.logo ? (
          <Image
            src={project.logo}
            alt={project.title}
            width={32}
            height={32}
            className="mx-4 flex size-6 shrink-0 select-none"
          />
        ) : (
          <div className="mx-4 flex size-6 shrink-0 items-center justify-center 
            rounded-lg border border-muted-foreground/15 
            bg-muted text-muted-foreground ring-1 ring-line 
            ring-offset-1 ring-offset-background select-none">
            <BoxIcon className="size-4" />
          </div>
        )}

        {/* Project Info */}
        <div className="flex-1 border-l border-dashed border-line">
          <CollapsibleTrigger className="flex w-full items-center gap-2 
            p-4 pr-2 text-left">
            <div className="flex-1">
              <h3 className="mb-1 leading-snug font-medium text-balance">
                {project.title}
              </h3>
              <dl className="text-sm text-muted-foreground">
                <dd className="flex items-center gap-0.5">
                  <span>{startDate}</span>
                  <span className="font-mono">—</span>
                  <span>{endDate}</span>
                </dd>
              </dl>
            </div>

            {/* External Link */}
            <a className="relative flex size-6 shrink-0 items-center 
              justify-center text-muted-foreground 
              after:absolute after:-inset-2 hover:text-foreground">
              <LinkIcon className="pointer-events-none size-4" />
            </a>

            {/* Chevron Icon */}
            <div className="shrink-0 text-muted-foreground [&_svg]:size-4">
              <ChevronIcon />
            </div>
          </CollapsibleTrigger>
        </div>
      </div>

      {/* Content (Collapsed) */}
      <CollapsibleContent className="overflow-hidden">
        <div className="space-y-4 border-t border-line p-4">
          {/* Description */}
          {project.description && (
            <div>
              <Markdown>{project.description}</Markdown>
            </div>
          )}

          {/* Skills Tags */}
          {project.skills.length > 0 && (
            <ul className="flex flex-wrap gap-1.5">
              {project.skills.map((skill) => (
                <li key={skill} className="flex">
                  <Tag>{skill}</Tag>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
```

**Key Values:**
- Icon margin: mx-4 (1rem)
- Content padding: p-4 (1rem)
- Internal heading: mb-1 (0.25rem)
- Skills gap: gap-1.5 (0.375rem)
- Border style: dashed (for timeline separation)
- Expanded content padding: p-4 with border-t

---

### 8. INTRO ITEM (Contact/Info Block)

```tsx
export function IntroItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex items-center gap-4 font-mono text-sm", className)} {...props} />
  )
}

// Usage
<IntroItem>
  <IntroItemIcon>
    <MailIcon />
  </IntroItemIcon>
  <IntroItemContent>
    Your Email
  </IntroItemContent>
  <IntroItemLink href="mailto:...">
    Send Email
  </IntroItemLink>
</IntroItem>
```

**Spacing:**
- Gap between icon and content: gap-4 (1rem)
- Font: mono, text-sm
- Icon box: size-6 with ring styling

---

### 9. BLOG GRID LAYOUT

```tsx
export function Blog() {
  return (
    <Panel id="blog">
      <PanelHeader>
        <PanelTitle>Blog</PanelTitle>
      </PanelHeader>

      <PanelContent>
        {/* Grid lines background */}
        <div className="pointer-events-none absolute inset-0 -z-1 
          grid grid-cols-1 gap-4 max-sm:hidden sm:grid-cols-2">
          <div className="border-r border-line"></div>
          <div className="border-l border-line"></div>
        </div>

        {/* Actual grid */}
        <div className="relative py-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {blogs.map((blog) => (
              <article key={blog.slug} className="border p-4">
                {/* Content */}
              </article>
            ))}
          </div>
        </div>

        {/* View more button */}
        <div className="screen-line-top flex justify-center py-2">
          <Button className="gap-2 border-none pr-2.5 pl-3">
            View More
          </Button>
        </div>
      </PanelContent>
    </Panel>
  )
}
```

**Grid Layout:**
- Mobile: 1 column, gap-4 (1rem)
- Small+: 2 columns, gap-4
- Grid lines: 1px borders overlaid
- Container padding: py-4 (1rem vertical)
- Button area: py-2 (0.5rem), screen-line-top

---

### 10. TECH STACK (Icon Grid)

```tsx
export function TechStack() {
  return (
    <Panel id="stack">
      <PanelHeader>
        <PanelTitle>Stack</PanelTitle>
      </PanelHeader>

      <PanelContent>
        <ul className="flex flex-wrap gap-4 select-none">
          {TECH_STACK.map((tech) => (
            <li key={tech.key} className="flex">
              <Tooltip>
                <TooltipTrigger render={
                  <a href={tech.href} target="_blank">
                    <Image
                      src={`/images/tech-stack/${tech.key}.svg`}
                      alt={tech.title}
                      width={32}
                      height={32}
                      className="hidden [html.light_&]:block"
                    />
                    <Image
                      src={`/images/tech-stack/${tech.key}-dark.svg`}
                      alt={tech.title}
                      width={32}
                      height={32}
                      className="hidden [html.dark_&]:block"
                    />
                  </a>
                } />
                <TooltipContent>
                  <p>{tech.title}</p>
                </TooltipContent>
              </Tooltip>
            </li>
          ))}
        </ul>
      </PanelContent>
    </Panel>
  )
}
```

**Key Values:**
- Icon size: 32×32px (width={32} height={32})
- Gap: gap-4 (1rem)
- Flexible wrapping: flex flex-wrap
- Theme switching: [html.light_&]:block vs [html.dark_&]:block

---

### 11. MAIN PAGE LAYOUT

```tsx
export default function Page() {
  return (
    <>
      <div className="mx-auto md:max-w-3xl *:[[id]]:scroll-mt-22">
        <ProfileCover />
        <ProfileHeader />

        <Overview />
        <SocialLinks />

        <About />
        <div className="flex h-2 w-full border-x border-line" />

        <Testimonials />
        <div className="flex h-2 w-full border-x border-line" />

        <GitHubContributions />

        <Sponsors />
        <Separator />

        <TechStack />
        <Separator />

        <Components />
        <Separator />

        <Blog />
        <Separator />

        <Experiences />
        <Separator />

        <Projects />
        <Separator />

        <Awards />
        <Separator />

        <Certifications />
        <Separator />

        <Bookmarks />
        <Separator />
      </div>
    </>
  )
}
```

**Layout Details:**
- Max width: md:max-w-3xl (768px on md+)
- Centered: mx-auto
- Scroll margin: *:[[id]]:scroll-mt-22 (5.5rem for all ID elements)
- Alternating: Section > Separator > Section
- Thin dividers: h-2 (0.5rem) with border-x

---

### 12. BLOCKS LAYOUT (Wide Layout with Sidebar)

```tsx
export default function AppLayoutWide({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      data-slot="layout-wide"
      className="container mx-auto border-x border-line"
    >
      {children}
    </div>
  )
}
```

**Key Values:**
- Container: mx-auto (centered)
- Left/right borders: border-x border-line
- Full viewport height: vertical borders stretch

---

### 13. SEPARATORS & DIVIDERS

**Option 1: Full Tilted Pattern**
```tsx
<div className="relative flex h-8 w-full border-x border-line
  before:absolute before:-left-[100vw] before:-z-1 before:h-8 before:w-[200vw]
  before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] 
  before:bg-size-[10px_10px] 
  before:[--pattern-foreground:var(--color-line)]/56"
/>
```

**Option 2: Simple Line with Screen Lines**
```tsx
<div className="screen-line-top screen-line-bottom" />
```

**Option 3: Thin Divider**
```tsx
<div className="flex h-2 w-full border-x border-line" />
```

---

### 14. BUTTON STYLING

```tsx
// Primary button (with screen line)
<Button className="gap-2 border-none pr-2.5 pl-3">
  View More
  <ChevronDownIcon className="size-4" />
</Button>

// Link button
<Button
  className="h-7 gap-2 border-none px-0 text-muted-foreground hover:text-foreground"
  variant="link"
>
  Link Text
</Button>

// Icon button
<Button
  className="size-7 border-none"
  variant="secondary"
>
  <IconComponent className="size-4" />
</Button>
```

**Key Values:**
- Height: h-7 (1.75rem), size-7 (1.75rem)
- Padding: px-0, pr-2.5, pl-3
- Gap: gap-2 (0.5rem)
- Border: border-none
- Icon size: size-4 (1rem)

---

### 15. TAG / BADGE STYLING

```tsx
<Tag>{skill}</Tag>

// Typically uses:
// - rounded-pill or rounded-lg
// - px-2 py-1 (tight)
// - text-xs or text-sm
// - border border-muted
// - bg-muted/50
```

---

## Complete Color Palette

### Light Mode Colors
| Variable | OKLCH | Hex | Use |
|----------|-------|-----|-----|
| --background | oklch(1 0 0) | #ffffff | Page background |
| --foreground | oklch(0.141 0.005 285.823) | #1a1a1a | Text |
| --border | oklch(0.92 0.004 286.32) | #e4e4e7 | Borders |
| --line | color-mix (64% border) | #f0f0f0 | Thin lines |
| --accent | oklch(0.967 0.001 286.375) | #f4f4f5 | Hover states |
| --muted | oklch(0.967 0.001 286.375) | #f4f4f5 | Muted backgrounds |
| --muted-foreground | oklch(0.552 0.016 285.938) | #71717a | Muted text |
| --ring | oklch(0.705 0.015 286.067) | #a1a1aa | Focus rings |

### Dark Mode Colors
| Variable | OKLCH | Hex | Use |
|----------|-------|-----|-----|
| --background | oklch(0.141 0.005 285.823) | #1a1a1a | Page background |
| --foreground | oklch(0.985 0 0) | #ffffff | Text |
| --border | oklch(0.274 0.006 286.033) | #404040 | Borders |
| --accent | oklch(0.274 0.006 286.033) | #404040 | Hover states |
| --muted | oklch(0.274 0.006 286.033) | #404040 | Muted backgrounds |
| --muted-foreground | oklch(0.705 0.015 286.067) | #a1a1aa | Muted text |

---

## Spacing Scale

| Class | Value | Pixels |
|-------|-------|--------|
| px | 0.25rem | 4px |
| 0.5 | 0.125rem | 2px |
| 0.75 | 0.1875rem | 3px |
| 1 | 0.25rem | 4px |
| 1.5 | 0.375rem | 6px |
| 2 | 0.5rem | 8px |
| 2.5 | 0.625rem | 10px |
| 3 | 0.75rem | 12px |
| 4 | 1rem | 16px |
| 6 | 1.5rem | 24px |
| 8 | 2rem | 32px |
| 9 | 2.25rem | 36px |

---

## Complete Typography Scale

| Class | Font Size | Line Height | Usage |
|-------|-----------|------------|-------|
| text-xs | 0.75rem | 1rem | Small labels, timestamps |
| text-sm | 0.875rem | 1.25rem | Body text, descriptions |
| text-base | 1rem | 1.5rem | Default text |
| text-lg | 1.125rem | 1.75rem | Section subtitles |
| text-3xl | 1.875rem | 2.25rem | Section titles |

---

## Size Scale

| Class | Value |
|-------|-------|
| size-2 | 0.5rem (8px) |
| size-3 | 0.75rem (12px) |
| size-4 | 1rem (16px) |
| size-6 | 1.5rem (24px) |
| size-7 | 1.75rem (28px) |
| size-30 | 7.5rem (120px) |
| size-40 | 10rem (160px) |

---

## Implementation Order

1. **Setup base colors** (CSS variables in :root)
2. **Create screen-line utilities** (before/after pseudo-elements)
3. **Create pattern utilities** (radial-gradient, repeating-linear-gradient)
4. **Build base components** (Panel, Separator)
5. **Build section components** (ProfileCover, ProfileHeader)
6. **Build list items** (ProjectItem, ExperienceItem)
7. **Assemble page layout** (Main page structure)
8. **Add responsive classes** (sm:, md: variants)
9. **Test dark mode** (toggle .dark class)
10. **Fine-tune animations** (transitions, hover states)
