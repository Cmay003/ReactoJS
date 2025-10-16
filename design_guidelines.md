# ReactoJS - Custom JavaScript Library Design Guidelines

## Design Approach

**Selected Approach:** Design System with Developer Documentation Best Practices
**Justification:** This is a utility-focused, information-dense developer tool requiring clarity, consistency, and learnability above all else.

**Primary References:** 
- React Documentation (modern docs pattern)
- Tailwind CSS (developer experience)
- Linear (clean UI aesthetic)
- Stripe Docs (information hierarchy)

**Core Principles:**
1. Code-first clarity with excellent syntax highlighting
2. Instant feedback through live playground
3. Progressive disclosure of complexity
4. Visual consistency across documentation and demos

---

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background Base: 220 25% 8% (deep slate)
- Background Elevated: 220 20% 12% (cards/panels)
- Background Interactive: 220 18% 16% (hover states)
- Primary Brand: 210 100% 60% (vibrant blue)
- Primary Hover: 210 100% 55%
- Text Primary: 0 0% 98%
- Text Secondary: 220 15% 65%
- Code Background: 220 25% 10%
- Border Subtle: 220 20% 20%
- Success: 142 70% 45%
- Warning: 38 92% 50%
- Error: 0 72% 51%

**Light Mode (Alternative):**
- Background Base: 0 0% 100%
- Background Elevated: 220 20% 98%
- Primary Brand: 210 100% 50%
- Text Primary: 220 25% 12%
- Text Secondary: 220 15% 45%
- Code Background: 220 20% 96%

### B. Typography

**Font Stack:**
- Primary (UI/Body): 'Inter', system-ui, sans-serif (Google Fonts)
- Code/Monospace: 'JetBrains Mono', 'Fira Code', monospace (Google Fonts)
- Headings: 'Inter', weight 600-700

**Type Scale:**
- Hero/H1: text-5xl md:text-6xl (60px desktop), font-bold
- H2 Section: text-3xl md:text-4xl, font-semibold
- H3 Subsection: text-2xl, font-semibold
- Body Large: text-lg (18px)
- Body: text-base (16px)
- Body Small: text-sm (14px)
- Code Inline: text-sm, font-mono
- Code Block: text-sm, font-mono, line-height-relaxed

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-16 md:py-24
- Element gaps: gap-4 to gap-8
- Grid gutters: gap-6

**Container Strategy:**
- Full-width sections: w-full with inner max-w-7xl mx-auto px-6
- Documentation content: max-w-4xl (optimal reading)
- Sidebar navigation: w-64 fixed
- Code examples: max-w-full with horizontal scroll

### D. Component Library

**Navigation:**
- Top navbar: Fixed, backdrop-blur, with logo, main nav links, search, GitHub star count
- Sidebar: Sticky documentation navigation with collapsible sections, active state indicators
- Mobile: Hamburger menu with slide-out navigation

**Documentation Components:**
- Code Blocks: Syntax highlighted with copy button, line numbers optional, language badge
- Live Playground: Split view (code editor left, preview right), tabs for different examples
- API Reference Cards: Clean cards with method signatures, parameters table, usage examples
- Callout Boxes: Info, Warning, Tip variants with appropriate icons (Heroicons)

**Demo App Components:**
- Todo App: Clean card-based layout, checkbox interactions, inline editing, filter tabs
- Weather Dashboard: Card grid for weather data, API loading states, location search

**Form Elements:**
- Inputs: Rounded borders, focus rings with primary color, clear labels above
- Buttons: Primary (solid primary color), Secondary (outline), Ghost (transparent hover)
- Code editors: Monaco-like appearance with dark theme

**Data Display:**
- Tables: Striped rows, hover states, fixed header for long tables
- Cards: Elevated with subtle shadow, hover lift effect on interactive cards
- Badges: Rounded-full for tags, primary/secondary/outline variants

### E. Animations

**Use Sparingly:**
- Fade in on scroll for documentation sections: opacity and translateY
- Smooth transitions for interactive elements: transition-all duration-200
- Code playground: Smooth tab switching with fade
- NO elaborate hero animations or scroll-jacking
- Subtle hover elevations on cards: hover:translate-y-[-2px]

---

## Page-Specific Layouts

### Documentation Homepage

**Hero Section (80vh):**
- Large centered headline: "Build Reactive UIs from Scratch"
- Subheading explaining educational purpose
- Two CTAs: "Get Started" (primary), "View on GitHub" (secondary outline)
- Live code snippet preview showing ReactoJS syntax
- Background: Subtle dot pattern or geometric grid (CSS only)

**Feature Grid (3 columns desktop, 1 mobile):**
- Virtual DOM: Icon + title + description
- State Management: Icon + title + description  
- Component Lifecycle: Icon + title + description
- Event Handling: Icon + title + description
- JSX-like Syntax: Icon + title + description
- Lightweight: Icon + title + description

**Quick Start Section:**
- Step-by-step installation with code blocks
- First component example with syntax highlighting
- "Next Steps" links to detailed guides

**Demo Showcase:**
- Two-column layout with screenshots and descriptions
- Links to live Todo App and Weather Dashboard

### API Documentation Pages

**Layout:**
- Fixed sidebar navigation (left)
- Main content area (center, max-w-4xl)
- Table of contents (right, sticky)

**Content Structure:**
- Page title and description
- Method/API cards with clear signatures
- Parameters table with types and descriptions
- Live code examples for each API
- Related links at bottom

### Live Playground

**Split View:**
- Left: Monaco-style code editor (55% width)
- Right: Live preview iframe (45% width)
- Top toolbar: Example selector dropdown, reset button, copy code button
- Bottom status bar: Error/success messages

### Todo App Demo

**Clean Single-Page Layout:**
- Header with app title and description
- Input field with add button
- Todo list with checkbox, text, delete button per item
- Filter tabs: All, Active, Completed
- Stats footer: "X items left"
- Showcase state management and event handling

### Weather Dashboard Demo

**Grid Layout:**
- Location search at top
- Current weather card (large, featured)
- 5-day forecast grid (responsive columns)
- Additional metrics cards (humidity, wind, etc.)
- Loading states and error handling showcase
- Demonstrates async operations and API integration

---

## Images

**Documentation Homepage:**
- Hero: Abstract code visualization or geometric pattern (background, subtle)
- Feature icons: Use Heroicons CDN for consistency
- Demo screenshots: Actual captures of Todo App and Weather Dashboard

**No large hero image required** - Code-focused visuals and clean typography are primary

---

## Accessibility & Quality

- WCAG AA contrast ratios for all text
- Focus indicators on all interactive elements
- Skip to content link for keyboard navigation
- Semantic HTML throughout
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Code blocks with appropriate ARIA labels
- Dark mode as default with light mode toggle

---

## Technical Specifications

- Icon Library: **Heroicons** (via CDN)
- Syntax Highlighting: Prism.js or Highlight.js
- Fonts: Inter (UI), JetBrains Mono (code) via Google Fonts
- All spacing follows 4px base grid
- Component borders: rounded-lg (8px) for cards, rounded-md (6px) for inputs
- Consistent elevation: shadow-sm for subtle, shadow-lg for modals