# Interaction Design & User Flow

## Core Interaction Principles

Every interaction should feel:
- Immediate (no perceived lag)
- Weighted (appropriate to action importance)
- Reversible (where possible)
- Forgiving (hard to make mistakes)
- Rewarding (positive feedback for correct actions)

## Touch & Gesture Design

### Primary Interactions

All interactions are tap-based for simplicity and universality.

#### Card Selection

- Tap to select card
- Selected state: white border, elevated slightly
- Tap again to deselect
- Only one card selectable at a time in hand

#### Card Purchase

- Tap shop card to purchase
- Immediate deduction of gold
- Card flies from shop position to deck indicator
- Shop slot collapses with smooth animation
- Insufficient funds: shake animation, red flash, brief feedback

#### Battle Action

- Select card from hand first
- Play button becomes active
- Tap play button to commit
- Action is immediate and irreversible
- Cards lock during resolution

### Secondary Interactions

#### View Diagram

- Available from main menu
- Modal overlay presentation
- Tap anywhere outside diagram to close
- Pinch to zoom on diagram (future enhancement)

#### Navigation

- Clear back buttons in top-left when applicable
- Screen transitions slide or fade based on context
- Forward progression feels like advancing
- Backward navigation feels like retreating

## Screen Flow Architecture

### State Machine

1. Menu (entry point)
2. Shop (pre-battle preparation)
3. Battle (main gameplay)
4. Victory (transition state)
5. Defeat (terminal state)
6. Diagram (information overlay)

### Transitions

Menu to Shop: Fade + slide up (400ms)
Shop to Battle: Fade to black + fade in (600ms) - builds tension
Battle to Victory: Cards fly off + gold rain (1000ms)
Battle to Defeat: Desaturate + fade to black (1200ms)
Victory to Shop: Celebration settles + fade transition (800ms)
Defeat to Menu: Fade through black (1000ms)
Any to Diagram: Modal fade + scale (300ms)
Diagram to Previous: Reverse modal animation (300ms)

## Battle Flow Deep Dive

### Turn Structure

1. Turn Start
   - Hand cards available
   - Opponent thinking (simulated delay for drama)
   - Player selects card
   
2. Selection Phase
   - Card highlights
   - Type advantage indicators appear (subtle)
   - Play button activates
   
3. Commitment Phase
   - Player taps Play
   - Both cards revealed simultaneously
   - Type matchup calculation visible
   
4. Resolution Phase
   - Damage numbers appear
   - Health bars animate down
   - Particles fly
   - Battle log updates
   
5. Outcome Check
   - Win: Victory sequence
   - Lose: Defeat sequence
   - Continue: Return to Turn Start

### Feedback Timing

- Card selection: Instant (0ms)
- Play button press: 100ms deliberation feel
- Card reveal: 200ms for opponent card to appear
- Matchup calculation: 300ms for advantage to show
- Damage application: 400ms after calculation
- Log updates: Staggered 100ms each
- Next turn: 1000ms breathing room

## Information Architecture

### Always Visible

- Current Health (top priority)
- Current Gold (when relevant)
- Current Round number
- Active/available actions

### On Demand

- Deck composition (future: deck viewer button)
- Battle history (battle log - auto-scrolling)
- Type advantages (diagram - separate screen)
- Card details (future: long-press for tooltip)

### Progressive Disclosure

Don't overwhelm with information. Reveal:
- Shop cards: Only when in shop
- Battle log: Only during battle
- Victory rewards: Only after winning
- Type matchups: Only when relevant

## Error Prevention

### Insufficient Funds

- Dim unavailable cards
- Show cost in red when cannot afford
- Prevent tap interaction
- Clear visual indicator of gold needed

### No Card Selected

- Play button disabled
- Grayed out appearance
- No interaction possible
- Selection required first

### Battle Already Resolved

- Lock all cards after play
- Disable play button
- Show resolution in progress
- Prevent double-plays

## Micro-Interactions Catalog

### Card Hover/Press

Duration: 200ms
Transform: translateY(-4px)
Border: #333 to #666
Shadow: Add subtle shadow

### Card Select

Duration: 200ms
Border: #666 to #fff
Background: #1a1a1a to #2a2a2a
Scale: 100% to 102%

### Button Press

Duration: 200ms
Transform: scale(0.95)
Background: #1a1a1a to #2a2a2a
Haptic: Light tap (mobile)

### Gold Gain

Duration: 600ms
Number: Count up animation
Particle: Gold sparkles rising
Color: Pulse bright gold
Sound: Coin jingle

### Damage Taken

Duration: 400ms
Number: Shake + count down
Screen: Subtle shake
Color: Flash red
Sound: Impact thud

### Victory

Duration: 1200ms
Screen: Brighten
Particles: Celebration burst
Sound: Triumphant chord
Transition: To shop with rewards

### Defeat

Duration: 1200ms
Screen: Desaturate
Particles: Dissipating ash
Sound: Somber tone
Transition: To game over

## Accessibility & Clarity

### Visual Clarity

- High contrast always maintained
- No reliance on color alone for information
- Clear iconography with labels
- Generous spacing prevents mis-taps

### Cognitive Load

- One decision at a time
- Clear call-to-action buttons
- Obvious next step always visible
- No hidden mechanics initially

### Learning Curve

Turn 1: Tutorial hints (future)
Turn 2-3: Players discover type advantages
Turn 4+: Strategic depth emerges
Round 2+: Deck building strategy matters

## Future Interaction Enhancements

- Long-press cards for detailed info
- Swipe to quick-play (risky but fast)
- Drag cards to play position
- Multi-select for combining (advanced mechanic)
- Gesture shortcuts for experienced players