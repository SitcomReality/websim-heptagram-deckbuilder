# Visual Design System

## Core Design Philosophy

Heptagram is built around the mystical properties of the number seven and geometric perfection. The visual language should feel:

- Ancient and mystical but with clean, modern execution
- Geometric and mathematical in its precision
- Monochromatic with strategic bursts of elemental color
- Responsive and alive through micro-interactions
- Weighty and tactile in every interaction

## Color Palette

### Base Colors

- Primary Background: #0a0a0a (near-black)
- Secondary Background: #1a1a1a (card backgrounds)
- Tertiary Background: #0f0f0f (inset areas)
- Primary Border: #333 (inactive states)
- Active Border: #666 (hover/focus)
- Highlight Border: #fff (selected/active)
- Primary Text: #fff (headings, important)
- Secondary Text: #aaa (descriptions, stats)

### UI Accent Colors

- Gold (currency, rewards): #ffd700
- Red (damage, health loss): #ff4444
- Green (healing, positive): #44ff44
- White (neutral, selection): #fff

## Typography System

### Primary Font: Space Mono

Space Mono gives the game a technical, mystical quality - like ancient runes decoded into digital glyphs.

### Hierarchy

- H1 (Game Title): 32px, letter-spacing 2px
- H2 (Screen Titles): 24px, letter-spacing 1px
- Body (Cards, Stats): 14px, normal spacing
- Small (Flavor, Details): 11px, normal spacing
- Tiny (Meta info): 9px, slight letter-spacing

### Font Weights

Space Mono is monospace, so we rely on size, spacing, and color for hierarchy rather than weight.

## Layout Principles

### Mobile-First Constraints

- Single screen height, no vertical scroll for main gameplay
- Touch targets minimum 44x44px
- Generous padding around interactive elements (12-16px)
- Progressive disclosure through modals and overlays
- Spatial consistency - UI elements stay in consistent positions

### Grid System

- Cards use auto-fill grid with minimum 140px width
- 10-12px gaps between interactive elements
- 16px screen padding
- Flex-based layouts for dynamic content areas

### Depth Layers

1. Base Layer (0): Background, static elements
2. Content Layer (1): Cards, game board
3. Interactive Layer (2): Buttons, selectable items
4. Overlay Layer (100): Modals, dialogs
5. FX Layer (500): Particle effects, animations
6. Toast Layer (1000): Notifications, feedback

## Component Design Language

### Cards

Cards are the primary interactive element and deserve special treatment:

- Base: 2px solid border, 8px border-radius
- Resting State: #333 border
- Hover/Tap: Translate up 4px, #666 border
- Selected: #fff border, #2a2a2a background, glowing edge
- Disabled: 50% opacity
- Transition: All 200ms ease-out

Special card states:
- Winning matchup: Subtle green glow pulse
- Losing matchup: Subtle red glow pulse
- Neutral matchup: No special treatment

### Buttons

Buttons should feel solid and responsive:

- Base: 12px vertical, 20px horizontal padding
- Border: 1px solid #333
- Active: Scale to 95%, background shifts to #2a2a2a
- Disabled: 50% opacity, no interaction
- Transition: Transform 200ms, background 200ms

### Modals

Modals provide focus and dramatic moments:

- Overlay: rgba(0,0,0,0.9) - nearly opaque
- Container: #1a1a1a background, 2px #333 border
- Entry Animation: Fade in overlay (300ms), scale modal from 0.8 to 1 (400ms ease-out)
- Exit Animation: Reverse of entry

## Animation Principles

### Timing

- Micro-interactions: 200ms
- Page transitions: 400ms
- Result reveals: 600ms
- Victory/defeat sequences: 1000ms+

### Easing

- Interactive feedback: ease-out (snappy response)
- Entrances: ease-out (energetic arrival)
- Exits: ease-in (smooth departure)
- Organic motion: cubic-bezier custom curves

### Transform Budget

Prioritize transforms over property changes for 60fps:
- Prefer: transform, opacity
- Avoid: width, height, top, left
- Use: will-change sparingly for critical animations

## Visual Feedback Systems

### Selection Feedback

When selecting anything:
1. Immediate border color change
2. Subtle scale increase (102%)
3. Background color shift
4. Optional sound effect

### Damage Feedback

When damage occurs:
1. Health number color flash (bright red)
2. Number shake animation
3. Particle burst from impact point
4. Screen shake for heavy hits

### Success Feedback

When player succeeds:
1. Gold shimmer effect
2. Upward floating number
3. Brief screen flash
4. Satisfying sound

### Failure Feedback

When player fails/loses:
1. Red vignette pulse
2. Downward number sink
3. Screen desaturation briefly
4. Somber sound

## Accessibility Considerations

- High contrast maintained throughout
- Touch targets meet 44px minimum
- No critical information conveyed by color alone
- Animation can be reduced via prefers-reduced-motion
- Clear visual hierarchy and readable font sizes