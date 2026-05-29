# Combat Choreography & Timing

Complete timing breakdown for combat sequences with integrated visual feedback.

## Full Combat Turn Timeline

Detailed millisecond-by-millisecond choreography of a complete turn.

### Phase 1: Player Selection (0-200ms)

0ms: Player taps card in hand
- Card element immediately gets selected class
- Border changes to white
- Background shifts to lighter shade
- Scale increases to 102%
- Type-specific glow appears

100ms: Selection animation completes
- Play button becomes enabled
- Play button border lightens

200ms: Selection fully settled
- Player can now tap Play button

### Phase 2: Card Play Initiation (0-900ms)

0ms: Player taps Play button
- Button scales down to 95%
- Button background darkens

100ms: Button press completes
- Button returns to normal state
- Player card begins particle burst

200ms: Player card particle burst
- 30 type-specific particles spawn
- Particles begin their motion patterns
- Card element begins animation

300ms: Player card flying to center
- Card translates from hand to battle area
- Arc motion with slight rotation
- Particle trail follows

600ms: Card motion duration
- Card arrives at battle position
- Additional particle burst on landing

800ms: Landing particle burst
- 25 particles spawn at impact
- Screen pulse effect

900ms: Player card settled
- Card fully in position
- Particles still active

### Phase 3: Opponent Reveal (900-1700ms)

900ms: Brief dramatic pause
- All motion settles
- Suspense builds

1000ms: Opponent card back appears
- Card element fades in
- Face-down state visible

1100ms: Opponent card begins flip
- 3D rotation starts around Y-axis
- Card back rotates away

1300ms: Mid-flip (90 degrees)
- Card back fully rotated
- Card face begins to appear

1500ms: Card face visible
- Type and stats revealed
- Particle effects start for opponent type

1600ms: Flip complete
- Card fully revealed
- Particles at full intensity

1700ms: Opponent card settled

### Phase 4: Type Advantage Calculation (1700-2100ms)

1700ms: Matchup calculation begins
- Type advantage logic runs
- Advantage indicators prepare

1800ms: Visual advantage indicators appear
- Winning card: brighter glow, saturated color
- Losing card: dimmed glow, slight desaturation
- Neutral: no special treatment

2000ms: Advantage fully visible
- Clear visual hierarchy established
- Player can read the matchup

2100ms: Advantage indicators at peak
- Ready for damage application

### Phase 5: Damage Resolution (2100-2800ms)

2100ms: Damage numbers spawn
- Floating number elements created
- Positioned at health indicators
- Initial opacity 0

2200ms: Damage numbers visible
- Fade in complete
- Begin floating upward
- Font size: 24px, bold, colored

2300ms: Health bars begin decreasing
- Animated count down
- Duration: 400ms
- Easing: ease-out

2400ms: Screen shake (if heavy damage)
- Intensity based on damage amount
- Duration: 300-400ms
- Frequency: 20-30Hz

2500ms: Damage flash
- Screen overlay flash
- Red for damage taken
- Duration: 300ms

2700ms: Health bars finish updating
- New values fully displayed
- Damage numbers at peak height

2800ms: Damage numbers fading out
- Opacity decreasing to 0
- Continue upward motion

### Phase 6: Turn Cleanup (2800-3200ms)

2800ms: Particles begin settling
- Spawn rate decreases
- Existing particles continue decay

2900ms: Battle log updates
- New entries append
- Scroll to show latest

3000ms: Cards begin fade out
- Opacity decreasing
- Scale down to 90%

3100ms: Cards fully faded
- Elements removed from DOM

3200ms: Turn complete
- Next turn can begin OR
- Battle resolution if game over

### Phase 7: Battle End Sequences

#### Victory Path (3200-5200ms)

3200ms: Victory detected
- Opponent health <= 0

3400ms: Victory flash
- Gold screen flash
- Opacity 0.2
- Duration: 500ms

3600ms: Victory particles
- Type-specific celebration
- High spawn rate (200 particles)
- Fills screen area

3800ms: Gold reward count up
- Floating +15 appears at gold indicator
- Count up animation
- Duration: 600ms
- Gold sparkle particles

4200ms: Victory message
- "Victory!" in battle log
- Large font, centered

4800ms: Screen transition begins
- Fade to shop screen
- Duration: 800ms

5200ms: Shop screen visible
- New cards available
- Gold updated

#### Defeat Path (3200-4400ms)

3200ms: Defeat detected
- Player health <= 0

3400ms: Defeat vignette begins
- Radial gradient overlay
- Opacity 0 to 0.9
- Duration: 1200ms
- Color: dark to black

3600ms: Screen desaturation
- Grayscale filter applied
- Transition: 600ms

4000ms: Defeat message
- "Defeated!" in battle log

4200ms: Screen shake
- Intensity: 8px
- Duration: 400ms

4400ms: Transition to game over
- Vignette fully closed
- Fade to game over screen

## Particle Timing by Phase

### Card Play Particles

Spawn: 200ms mark
Initial burst: 30 particles over 200ms
Trail duration: 600ms (matches card flight)
Landing burst: 25 particles at 800ms mark

### Damage Particles

Spawn: 2500ms mark
Burst: 20 particles at impact point
Duration: 800ms
Type: Winning card's type

### Victory Particles

Spawn: 3600ms mark
Rate: 50 particles per second
Duration: 1600ms (until transition)
Type: Winning card's type

### Ambient Idle Particles

Always active for selected card
Spawn rate: 3-5 per second
Subtle, low intensity
Reinforces type without overwhelming

## Screen Effect Timing

### Damage Flash

Trigger: 2500ms mark
Duration: 300ms
Peak opacity: 0.3
Color: #ff4444 (red)

### Victory Flash

Trigger: 3400ms mark
Duration: 500ms
Peak opacity: 0.2
Color: #ffd700 (gold)

### Screen Shake

Trigger: 2400ms mark (if damage > 10)
Duration: 300-400ms based on intensity
Intensity: 2-10px based on damage
Pattern: Horizontal jitter with decay

### Danger Vignette

Trigger: Continuous when health < 30%
Opacity: Scales with health (0.4 at very low)
Pulse: Every 2 seconds
Color: Dark red radial gradient

## Audio Cue Points

### Card Selection

0ms: Selection click
Subtle, crisp

### Card Play

100ms: Whoosh sound
Type-specific timbre

### Card Landing

800ms: Impact sound
Thud or splash based on type

### Damage

2400ms: Damage sound
Volume based on amount

### Victory

3400ms: Victory chord
Triumphant, major key

### Defeat

3600ms: Defeat tone
Somber, minor key

## Performance Optimizations

### Batched Updates

Group DOM updates at specific frames:
- 0ms: Selection update
- 800ms: Card position update
- 2300ms: Health bar update
- 3000ms: Card removal

### Particle Culling

Maximum particles on screen: 500
Cull oldest when spawning new over limit
Skip particles outside viewport

### Animation Frame Budget

Target: 60fps (16.67ms per frame)
Reserve 5ms for game logic
Reserve 8ms for particle updates
Reserve 3ms for DOM updates

## Mobile Adjustments

Durations +20% on mobile for battery life
Particle count -40% on mobile
Simplified easing curves
Reduced shake intensity