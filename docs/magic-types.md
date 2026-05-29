# Magic Type Design System

Each of the seven magic types needs a distinct visual identity through color, symbolism, and particle effects.

## Pyromancy (Fire)

Position: 0 (top of heptagon)

### Identity

The aggressive, consuming force. Quick and devastating.

### Color

Primary: #ff4444 (bright red)
Secondary: #ff8844 (orange for highlights)
Particle: #ffaa44 (yellow-orange embers)

### SVG Symbol

<svg viewBox="0 0 100 100">
  <path d="M 50 10 Q 40 30 45 50 Q 48 35 50 30 Q 52 35 55 50 Q 60 30 50 10 M 35 50 Q 30 70 50 90 Q 70 70 65 50 Q 60 65 50 70 Q 40 65 35 50" fill="currentColor"/>
</svg>

Stylized flame with triple tongue - aggressive upward movement.

### Particle Effects

- Small ember particles floating upward
- Flickering glow around cards
- Burn-in effect when played
- Orange trails on movement

### Thematic Keywords

Aggressive, Consuming, Quick, Volatile

## Hydromancy (Water)

Position: 1

### Identity

The flowing, adaptive force. Defensive and persistent.

### Color

Primary: #4444ff (deep blue)
Secondary: #6688ff (lighter blue for highlights)
Particle: #88ccff (cyan droplets)

### SVG Symbol

<svg viewBox="0 0 100 100">
  <path d="M 50 10 Q 30 30 30 50 Q 30 70 50 90 Q 70 70 70 50 Q 70 30 50 10 M 40 40 Q 35 50 40 60 M 50 35 Q 45 50 50 65 M 60 40 Q 65 50 60 60" fill="currentColor"/>
</svg>

Droplet shape with internal flow lines suggesting movement and adaptability.

### Particle Effects

- Flowing ripple effects
- Droplet particles falling gently
- Wave distortion on card edges
- Blue shimmer trails

### Thematic Keywords

Flowing, Adaptive, Defensive, Persistent

## Geomancy (Earth)

Position: 2

### Identity

The solid, enduring force. Stable and immovable.

### Color

Primary: #8b4513 (saddle brown)
Secondary: #a0684a (lighter earth tone)
Particle: #c19a6b (sandy particles)

### SVG Symbol

<svg viewBox="0 0 100 100">
  <path d="M 50 20 L 30 50 L 35 50 L 20 80 L 80 80 L 65 50 L 70 50 Z M 45 40 L 50 30 L 55 40 Z" fill="currentColor"/>
</svg>

Crystalline mountain formation - geometric and stable with layered depth.

### Particle Effects

- Dust particles settling downward
- Crystalline glints
- Cracking stone effect on impact
- Brown/tan rocky debris

### Thematic Keywords

Solid, Enduring, Stable, Heavy

## Aeromancy (Air)

Position: 3

### Identity

The swift, elusive force. Fast and unpredictable.

### Color

Primary: #87ceeb (sky blue)
Secondary: #b0e0e6 (powder blue highlights)
Particle: #e0ffff (light cyan wisps)

### SVG Symbol

<svg viewBox="0 0 100 100">
  <path d="M 10 30 Q 30 25 50 30 Q 70 35 90 30 M 10 50 Q 35 45 60 50 Q 80 55 90 50 M 20 70 Q 40 65 60 70 Q 75 75 90 70" fill="none" stroke="currentColor" stroke-width="3"/>
</svg>

Flowing wind lines - sweeping curves suggesting motion and freedom.

### Particle Effects

- Wisps drifting horizontally
- Swirling vortex patterns
- Trailing streaks on movement
- Soft blur effects

### Thematic Keywords

Swift, Elusive, Free, Flowing

## Lumomancy (Light)

Position: 4

### Identity

The revealing, purifying force. Illuminating and radiant.

### Color

Primary: #ffd700 (gold)
Secondary: #ffed4e (bright yellow highlights)
Particle: #ffffcc (pale yellow rays)

### SVG Symbol

<svg viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="15" fill="currentColor"/>
  <path d="M 50 10 L 50 25 M 50 75 L 50 90 M 10 50 L 25 50 M 75 50 L 90 50 M 20 20 L 30 30 M 70 70 L 80 80 M 80 20 L 70 30 M 30 70 L 20 80" stroke="currentColor" stroke-width="3"/>
</svg>

Central sun with eight radiating beams - perfect symmetry and brilliance.

### Particle Effects

- Radial light beams
- Glowing particles expanding outward
- Lens flare effects
- Golden shimmer overlay

### Thematic Keywords

Revealing, Purifying, Radiant, Divine

## Umbramancy (Shadow)

Position: 5

### Identity

The concealing, draining force. Mysterious and subtle.

### Color

Primary: #9370db (medium purple)
Secondary: #6a5acd (slate blue undertones)
Particle: #4b0082 (deep indigo smoke)

### SVG Symbol

<svg viewBox="0 0 100 100">
  <path d="M 50 90 Q 20 70 20 40 Q 20 20 35 15 Q 30 30 40 35 Q 35 20 50 10 Q 65 20 60 35 Q 70 30 65 15 Q 80 20 80 40 Q 80 70 50 90" fill="currentColor"/>
</svg>

Inverted flame/shadow tendrils reaching downward - consuming darkness.

### Particle Effects

- Smoke wisps curling downward
- Dark mist spreading
- Shadow tendrils extending
- Purple-black fade effect

### Thematic Keywords

Concealing, Draining, Mysterious, Subtle

## Voidmancy (Void)

Position: 6

### Identity

The nullifying, absolute force. Empty and infinite.

### Color

Primary: #808080 (gray)
Secondary: #696969 (dim gray)
Particle: #404040 (very dark gray fragments)

### SVG Symbol

<svg viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" stroke-width="3"/>
  <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" stroke-width="2" opacity="0.6"/>
  <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" stroke-width="2" opacity="0.3"/>
</svg>

Concentric circles suggesting infinite depth and nullification - the void consumes all.

### Particle Effects

- Particles being pulled toward center
- Reality distortion/warping
- Grayscale desaturation effect
- Fragmentation and dissolution

### Thematic Keywords

Nullifying, Absolute, Empty, Infinite

## Visual Hierarchy in Combat

When two magic types clash, the visual presentation should immediately communicate advantage:

### Dominant Type (Winning)

- Brighter, more saturated color
- Larger particle count
- Faster particle movement
- Glow effect around card
- Forward position/scale slightly larger

### Submissive Type (Losing)

- Dimmed, desaturated slightly
- Fewer particles
- Slower particle movement
- No glow or subtle only
- Slightly recessed position

### Equal Matchup

- Both at normal saturation
- Standard particle effects
- No special positioning
- Equal visual weight