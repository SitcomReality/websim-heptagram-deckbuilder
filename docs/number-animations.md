# Damage & UI Number Animations

Specifications for all animated numbers in the game.

## Damage Numbers

Appear when damage is dealt in combat.

### Visual Properties

Font: Space Mono, bold
Size: 24px
Color: #ff4444 (red for damage)
Stroke: None
Shadow: 0 2px 4px rgba(0,0,0,0.5)

### Positioning

Spawn Location: Directly above health indicator
Initial Y: Health indicator top edge
Initial X: Health indicator horizontal center
Transform: translate(-50%, -50%) for perfect centering

### Animation Sequence

#### Phase 1: Fade In (0-100ms)

Opacity: 0 to 1
Transform: No scale change
Easing: Linear

#### Phase 2: Float Up (100-700ms)

Translate Y: 0 to -40px
Opacity: 1 (hold)
Easing: ease-out
Wobble: Slight horizontal jitter (±2px)

#### Phase 3: Fade Out (700-800ms)

Opacity: 1 to 0
Continue upward motion
Final position: -50px from start

Total Duration: 800ms

### Number Format

Display: Negative with minus sign
Example: "-12", "-8", "-25"
No decimal places
No commas (damage too small to need)

### Variations by Magnitude

Small damage (1-5): Base animation
Medium damage (6-15): +10% size, brighter red
Large damage (16+): +20% size, shake effect on spawn

## Gold Numbers

Appear when gold is gained or spent.

### Visual Properties

Font: Space Mono, bold
Size: 18px (smaller than damage)
Color: #ffd700 (gold)
Prefix: + for gains, - for costs
Stroke: None
Shadow: 0 2px 4px rgba(0,0,0,0.5)

### Positioning

Spawn Location: At gold indicator
Initial Y: Gold indicator top edge
Initial X: Gold indicator horizontal center

### Animation Sequence

#### Phase 1: Pop In (0-150ms)

Scale: 120% to 100%
Opacity: 0 to 1
Easing: Bounce (overshoot then settle)

#### Phase 2: Float Up (150-550ms)

Translate Y: 0 to -20px (less than damage)
Scale: Hold at 100%
Sparkle Particles: 3-5 gold particles trail

#### Phase 3: Fade Out (550-700ms)

Opacity: 1 to 0
Continue upward motion
Final position: -25px from start

Total Duration: 700ms

### Number Format

Display: With sign prefix
Example: "+15", "-8", "+50"
No decimal places
Gold icon optional (emoji or symbol)

### Particle Trail

Small gold sparkles follow number up
Spawn rate: 1 per 100ms
Particle size: 2-3px
Particle color: #ffd700 with shimmer
Particle lifetime: 400ms

## Health Counter

Not a floating number, but animates in place.

### Update Animation

When health changes:

#### Count Down (Damage Taken)

Duration: 400ms
Easing: ease-out
Method: Interpolate from old to new value
Frame Rate: Update every 16ms (60fps)
Color Flash: Pulse red briefly

#### Count Up (Healing)

Duration: 600ms (slower, more satisfying)
Easing: ease-out with slight overshoot
Method: Same interpolation
Color Flash: Pulse green briefly

### Critical Health

When health below 30%:
- Add pulsing red glow
- Pulse frequency: Every 1.5 seconds
- Pulse opacity: 0.3 to 0.6

## Gold Counter

Similar to health counter but different color.

### Update Animation

Duration: 500ms
Easing: ease-out
Color: Gold (#ffd700)
Flash: Brief brightness increase on change

### Insufficient Funds

When trying to buy without enough gold:
- Shake animation
- Duration: 400ms
- Amplitude: 4px horizontal
- Color: Flash red briefly
- Return to normal

## Round Counter

Simple increment, no complex animation.

### Update

Fade old number out: 200ms
Fade new number in: 200ms
Brief scale pulse: 110% to 100%
Total duration: 400ms

## Battle Log Numbers

Inline numbers within text entries.

### Appearance

Font: Inherit from log entry (Space Mono)
Size: 11px (same as log text)
Color: Context-dependent
- Damage dealt: #ff4444 (red)
- Damage taken: #ff4444 (red)
- Gold gained: #ffd700 (gold)

### Animation

Appear with parent log entry
No special animation
Bold weight for emphasis

## Performance Considerations

### DOM Element Reuse

Don't create/destroy elements constantly:
- Pre-create pool of 10 number elements
- Reset and reuse when needed
- Reduces garbage collection

### Throttling

Maximum simultaneous floating numbers: 5
Queue additional numbers if limit reached
Display queued numbers with 100ms stagger

### Mobile Optimization

Reduce particle count in gold trails
Simplify animations on low-end devices
Disable wobble/shake on very low-end

## Accessibility

### Reduced Motion

When prefers-reduced-motion:
- No floating animation
- Numbers appear/fade in place
- Duration: 200ms max
- No particle trails
- No shake effects

### Screen Readers

Floating numbers are visual only
Actual game state changes announced separately
ARIA live regions for important updates