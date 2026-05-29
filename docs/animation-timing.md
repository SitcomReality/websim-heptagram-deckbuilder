# Animation Timing Reference

Precise timing values for all animations in the game, ensuring consistent feel across all interactions.

## Core Timing Values

### Micro-Interactions (0-300ms)

Button Press: 100ms
Card Hover: 150ms
Selection Highlight: 200ms
Tooltip Appear: 250ms

### UI Transitions (300-500ms)

Modal Open: 400ms
Modal Close: 300ms
Screen Transition: 400ms
Card Draw: 400ms
Health Bar Update: 400ms

### Combat Sequences (500-1000ms)

Card Play Flight: 600ms
Card Reveal: 500ms
Type Advantage Display: 300ms (staggered after reveal)
Damage Number Animation: 800ms
Victory Celebration: 1000ms

### Extended Sequences (1000ms+)

Full Combat Turn: 3000ms total
Defeat Sequence: 1200ms
Victory Transition to Shop: 2000ms
Tutorial Hint Display: 1500ms

## Easing Curves

### Standard Curves

Ease Out: cubic-bezier(0.33, 1, 0.68, 1)
- Use for: Button responses, card selection, most UI feedback
- Feel: Snappy, responsive

Ease In: cubic-bezier(0.32, 0, 0.67, 0)
- Use for: Exits, dismissals, fade-outs
- Feel: Smooth departure

Ease In-Out: cubic-bezier(0.65, 0, 0.35, 1)
- Use for: Screen transitions, modal animations
- Feel: Balanced, cinematic

### Custom Curves

Bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55)
- Use for: Victory effects, reward reveals
- Feel: Playful, celebratory

Sharp Snap: cubic-bezier(0.95, 0.05, 0.795, 0.035)
- Use for: Critical hits, defeats
- Feel: Impactful, dramatic

Gentle Float: cubic-bezier(0.25, 0.46, 0.45, 0.94)
- Use for: Particle drift, ambient effects
- Feel: Organic, natural

## Combat Turn Timeline

Detailed millisecond breakdown of a complete combat turn:

0ms: Turn begins, hand cards enabled

Player selects card:
0-200ms: Selection animation completes
200ms: Play button becomes active

Player taps Play:
0-100ms: Button press feedback
100-200ms: Player card lifts from hand
200-800ms: Player card flies to battle area (600ms duration)
800-900ms: Player card lands with particle burst

900-1000ms: Brief pause for dramatic effect

1000-1100ms: Opponent card back appears
1100-1600ms: Opponent card flip animation (500ms)
1600-1700ms: Opponent card fully revealed

1700-2000ms: Type advantage calculation visible (300ms)
2000-2100ms: Advantage indicators glow

2100-2200ms: Damage numbers spawn
2200-3000ms: Damage numbers float and fade (800ms)

2300-2700ms: Health bars animate down (400ms)
2700-3000ms: Particles settle, effects fade

3000ms: Turn complete, cards fade out
3200ms: Next turn begins OR battle resolves

## Stagger Patterns

When multiple elements animate together, stagger their start times:

### Card Grid Entry

Card 1: 0ms
Card 2: 50ms
Card 3: 100ms
Card 4: 150ms
Card 5: 200ms
...etc

Each card uses same 400ms animation, but delayed start creates wave effect.

### Battle Log Entries

Entry 1: 0ms
Entry 2: 150ms
Entry 3: 300ms

Entries appear sequentially for readability.

### Particle Bursts

Burst occurs over 200ms window:
- Spawn first 40% of particles: 0-80ms
- Spawn next 40%: 80-160ms
- Spawn final 20%: 160-200ms

Creates dense initial burst that tapers off.

## Delay Patterns

Strategic delays create rhythm and prevent overwhelming the player:

### Shop Entry

Cards appear: 0ms
Gold display updates: 200ms
Enter Battle button enables: 400ms

### Victory Sequence

Damage applies: 0ms
Victory text appears: 500ms
Gold reward counts up: 800ms
Transition to shop: 2000ms

### Defeat Sequence

Final damage applies: 0ms
Screen desaturates: 200ms
Defeat text appears: 600ms
Vignette closes in: 800ms
Transition to game over: 1200ms

## Performance Considerations

Target 60fps = 16.67ms per frame budget

### Expensive Operations

Particle updates: Budget 4ms per frame
Canvas clearing and redraw: Budget 3ms per frame
DOM updates: Budget 5ms per frame
Remaining: 4.67ms for game logic

### Optimization Strategies

Batch DOM updates: Update all at once, not scattered
Use transform and opacity: GPU-accelerated properties
Limit particle count: 300-500 max on screen
Throttle particle spawning: Spread over multiple frames
Request animation frame: Never use setTimeout for animations

## Mobile-Specific Timing

Mobile devices may need adjusted timing for battery life:

Standard timing on high-end devices
+20% duration on mid-range (slower, more visible)
+40% duration on low-end (much slower, but smooth)

Detect performance and adjust timing multiplier accordingly.

## Reduced Motion

When prefers-reduced-motion is detected:

All durations: 50ms or instant
No particle effects
No screen shake
Fade only, no complex motion
Essential feedback only