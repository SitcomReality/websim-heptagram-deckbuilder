# Special Effects & Visual Juice

## Particle System Architecture

### Canvas Layer Strategy

Create a dedicated canvas overlay for particles that sits above gameplay but below modals.

Structure:
- Main game container (HTML/CSS)
- Particle canvas (fullscreen, pointer-events: none)
- Modal overlay (when active)

### Particle Types

#### Embers (Pyromancy)

Properties:
- Shape: Small circles (2-4px radius)
- Color: Gradient from #ff4444 to #ffaa44
- Motion: Upward with slight wobble
- Lifetime: 800-1200ms
- Spawn rate: 20-30 per second when active
- Fade: Opacity 1 to 0 over lifetime

#### Droplets (Hydromancy)

Properties:
- Shape: Teardrop or oval (3-5px)
- Color: #88ccff with slight transparency
- Motion: Downward with gentle sway
- Lifetime: 1000-1500ms
- Spawn rate: 15-25 per second
- Fade: Opacity 0.8 to 0

#### Dust (Geomancy)

Properties:
- Shape: Irregular small shapes (2-3px)
- Color: #c19a6b with variation
- Motion: Falling + settling
- Lifetime: 600-1000ms
- Spawn rate: 30-40 per second on impact
- Fade: Quick fade after settling

#### Wisps (Aeromancy)

Properties:
- Shape: Elongated streaks (1px wide, 10-20px long)
- Color: #e0ffff with transparency
- Motion: Horizontal drift + swirl
- Lifetime: 1200-1800ms
- Spawn rate: 10-15 per second
- Fade: Smooth fade across lifetime

#### Rays (Lumomancy)

Properties:
- Shape: Radial lines from center
- Color: #ffffcc to #ffd700 gradient
- Motion: Expand outward from source
- Lifetime: 600-800ms
- Spawn rate: Burst of 20-30 on activate
- Fade: Quick expansion then fade

#### Smoke (Umbramancy)

Properties:
- Shape: Irregular blobs (5-10px)
- Color: #4b0082 to #9370db
- Motion: Curl downward + expand
- Lifetime: 1500-2000ms
- Spawn rate: 10-15 per second
- Fade: Slow fade with expansion

#### Fragments (Voidmancy)

Properties:
- Shape: Small angular pieces (2-4px)
- Color: Grayscale #404040 to #808080
- Motion: Pulled toward center then dissolve
- Lifetime: 1000-1500ms
- Spawn rate: 25-35 per second
- Fade: Dissolve to nothing

### Particle Behavior States

#### Idle Card State

Minimal ambient particles around card edges
Low spawn rate
Gentle motion
Reinforces type without overwhelming

#### Selected Card State

Increased particle density
Particles follow card movement
Brighter/more vivid colors
Medium intensity

#### Card Played State

Maximum particle burst
Explosive expansion from card
Trail particles following to battle area
High intensity

#### Victory State

Type-specific celebration
Particles fill screen area
Sustained high spawn rate
Triumphant motion patterns

## Screen Effects

### Screen Shake

Triggered by: Heavy damage, critical hits, defeats

Implementation:
- Translate entire game container
- Shake magnitude based on impact (2-8px)
- Duration: 200-400ms
- Frequency: 20-30Hz for realism
- Decay: Exponential

### Flash Effects

#### Damage Flash

- Color: Red (#ff4444)
- Opacity: 0.3 at peak
- Duration: 300ms
- Shape: Full screen overlay
- Easing: Ease-out

#### Victory Flash

- Color: Gold (#ffd700)
- Opacity: 0.2 at peak
- Duration: 500ms
- Shape: Full screen overlay
- Easing: Ease-in-out

#### Healing Flash (future)

- Color: Green (#44ff44)
- Opacity: 0.25 at peak
- Duration: 400ms
- Shape: Full screen overlay
- Easing: Ease-out

### Vignette Effects

#### Danger Vignette

Triggered: Low health (below 30%)

Properties:
- Color: Dark red radial gradient
- Opacity: 0.4 when very low
- Pulse: Gentle throb every 2 seconds
- Position: Edge of screen inward

#### Defeat Vignette

Triggered: Game over

Properties:
- Color: Black
- Opacity: Expand from 0 to 0.8
- Duration: 1200ms
- Center: From damage source if applicable

### Distortion Effects

#### Void Distortion

When Voidmancy active:
- Subtle wave distortion around void cards
- Grayscale desaturation ripple
- Reality tear visual
- Canvas filter manipulation

#### Energy Ripple

When high-power cards clash:
- Radial wave from impact
- Brief distortion ring
- Color based on winning type
- Expands then dissipates

## Number Animations

### Damage Numbers

Appearance:
- Spawn at health indicator
- Large font (24px)
- Bright red color
- Position: Above health value

Animation:
- Fade in: 100ms
- Float up: 30px over 600ms
- Shake: Subtle horizontal jitter
- Fade out: Last 200ms
- Total duration: 800ms

### Gold Gain Numbers

Appearance:
- Spawn at gold indicator
- Medium font (18px)
- Bright gold color
- Prefix with +

Animation:
- Pop in: Scale from 120% to 100% (150ms)
- Float up: 20px over 500ms
- Fade out: Last 150ms
- Sparkle particles trail
- Total duration: 700ms

### Combo Multipliers (future)

Appearance:
- Center screen
- Extra large font (32px)
- White with colored outline
- x2, x3, etc

Animation:
- Burst in: Scale from 0% to 120% to 100%
- Hold: 400ms at full size
- Fade out: 300ms
- Impact flash behind
- Total duration: 1000ms

## Card Animations

### Card Draw Animation

When new card appears in hand:
- Start position: Off-screen bottom
- End position: Hand slot
- Motion: Ease-out curve
- Duration: 400ms
- Rotation: Slight rotation during travel
- Overshoot: Brief 102% scale on arrival

### Card Play Animation

When card is played:
- Start: Hand position
- End: Battle area
- Motion: Arc trajectory
- Duration: 600ms
- Rotation: Single rotation during flight
- Trail: Type-specific particle trail
- Impact: Particle burst on landing

### Card Reveal Animation

Opponent card appears:
- Start: Face-down state (back design)
- Flip: 3D rotation around Y-axis
- Duration: 500ms
- Timing: Synchronized with player card
- Effect: Slight scale pulse on reveal

### Card Discard Animation

After battle resolution:
- Fade out: 400ms
- Scale down: To 80%
- Drift: Slight downward motion
- Particles: Type-specific dissipation

## UI Element Animations

### Button Feedback

Press down:
- Scale: 95%
- Duration: 100ms
- Easing: Ease-out

Release:
- Scale: Return to 100%
- Duration: 150ms
- Easing: Ease-out with slight bounce

Successful action:
- Brief glow pulse
- Color shift to brighter
- Duration: 300ms

### Modal Entrance

Overlay:
- Fade in: 300ms
- Final opacity: 0.9

Modal container:
- Scale: 80% to 100%
- Fade in: Simultaneous with scale
- Duration: 400ms
- Easing: Ease-out

### Modal Exit

Reverse of entrance but faster:
- Duration: 300ms
- Easing: Ease-in

### Transition Wipes

Between major screens:
- Horizontal wipe with gradient edge
- Duration: 600ms
- Direction: Left to right for forward, right to left for back
- Color: Based on destination screen theme

## Combat Sequence Choreography

### Full Turn Animation Timeline

0ms: Player selects card
100ms: Selection confirmed, button activates
200ms: Player taps play button
300ms: Player card begins animation to center
600ms: Player card lands, particles burst
700ms: Opponent card begins reveal
1200ms: Opponent card fully revealed
1300ms: Type matchup indicators appear
1600ms: Advantage calculation shows (glow/dim)
2000ms: Damage numbers spawn
2100ms: Health bars begin decreasing
2400ms: Health bars finish, particles settle
2600ms: Battle log updates final
3000ms: Resolution complete, next turn enabled

This 3-second sequence provides:
- Clear cause and effect
- Suspense through timing
- Visual feast without overwhelming
- Readable information flow
- Satisfying conclusion

## Performance Optimization

### Particle Pooling

Don't create/destroy particles constantly:
- Pre-allocate particle object pool
- Reuse particles when they expire
- Pool size: 500-1000 particles
- Reduces garbage collection

### Request Animation Frame

All animations use rAF for 60fps:
- Single animation loop
- Update all active animations
- Batch DOM updates
- Cancel inactive animations

### Canvas Clearing Strategy

Instead of clearing full canvas each frame:
- Clear only dirty rectangles
- Track particle positions
- Update only changed regions
- Improves mobile performance

### Effect Intensity Scaling

Based on device performance:
- High-end: Full particle count, all effects
- Mid-range: 60% particles, essential effects
- Low-end: 30% particles, core effects only
- Auto-detect via FPS monitoring

### Mobile-Specific Optimizations

- Reduce particle count by 40%
- Simplify particle shapes
- Disable complex filters
- Use CSS transforms over canvas when possible
- Batch particle spawns