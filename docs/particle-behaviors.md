# Particle Type Behaviors

Detailed specifications for each of the seven magic type particle systems.

## Pyromancy Particles: Embers

### Visual Properties

Shape: Circle
Base Size: 2-4px radius
Color Start: #ff4444 (bright red)
Color Mid: #ff8844 (orange)
Color End: #ffaa44 (yellow)
Opacity: 1.0 to 0.0

### Motion Properties

Initial Velocity Y: -1.5 to -2.5 (upward)
Initial Velocity X: -0.3 to 0.3 (slight wobble)
Gravity: -0.05 (negative, floats up)
Drag: 0.98
Wobble Frequency: 0.1
Wobble Amplitude: 0.2

### Spawning

Idle Rate: 3-5 per second
Active Rate: 15-20 per second
Burst Count: 25-30
Lifetime: 800-1200ms
Spawn Radius: 10px from source

### Special Behaviors

Flicker: Size pulses ±20% at 10Hz
Heat Wave: Slight position jitter
Trail: Short fade trail behind motion
Acceleration: Gradually speeds up as rises

## Hydromancy Particles: Droplets

### Visual Properties

Shape: Teardrop (elongated oval)
Base Size: 3-5px
Color: #88ccff with 0.8 opacity
Opacity: 0.8 to 0.0
Gradient: Lighter at top, darker at bottom

### Motion Properties

Initial Velocity Y: 0.5 to 1.5 (downward)
Initial Velocity X: -0.2 to 0.2 (gentle sway)
Gravity: 0.08
Drag: 0.99
Sway Frequency: 0.15
Sway Amplitude: 0.3

### Spawning

Idle Rate: 2-4 per second
Active Rate: 10-15 per second
Burst Count: 20-25
Lifetime: 1000-1500ms
Spawn Radius: 15px from source

### Special Behaviors

Splash: On reaching bottom, spawn 3-5 tiny splash particles
Merge: Droplets close together visually merge
Ripple: Slight size pulse as falls
Streak: Motion blur in direction of travel

## Geomancy Particles: Dust

### Visual Properties

Shape: Irregular polygon (3-5 sides)
Base Size: 2-3px
Color: #c19a6b with random 10% variation
Opacity: 1.0 to 0.0
Rough Edges: Jagged, not smooth

### Motion Properties

Initial Velocity Y: 0.8 to 1.2 (downward)
Initial Velocity X: -0.5 to 0.5 (scattered)
Gravity: 0.12
Drag: 0.95 (high drag, settles fast)
Rotation: Random slow spin
Rotation Speed: -0.1 to 0.1 rad/frame

### Spawning

Idle Rate: 1-3 per second
Active Rate: 20-30 per second
Burst Count: 35-40
Lifetime: 600-1000ms
Spawn Radius: 8px from source

### Special Behaviors

Settle: Particles stick when velocity low
Bounce: Small bounce when hits bottom
Cluster: Particles group together visually
Crumble: Break into smaller pieces mid-flight (10% chance)

## Aeromancy Particles: Wisps

### Visual Properties

Shape: Elongated streak
Width: 1-2px
Length: 10-20px
Color: #e0ffff with 0.6 opacity
Opacity: 0.6 to 0.0
Blur: Motion blur along length

### Motion Properties

Initial Velocity X: 2.0 to 3.0 (horizontal)
Initial Velocity Y: -0.5 to 0.5 (slight vertical)
Gravity: -0.02 (very slight float)
Drag: 0.985
Curl: Spiral motion pattern
Curl Strength: 0.05

### Spawning

Idle Rate: 2-3 per second
Active Rate: 8-12 per second
Burst Count: 15-20
Lifetime: 1200-1800ms
Spawn Radius: 12px from source

### Special Behaviors

Swirl: Particles orbit around spawn point before drifting
Accelerate: Speed increases over lifetime
Fade Streak: Trail that fades quickly
Direction Change: Random direction shifts (20% chance per second)

## Lumomancy Particles: Rays

### Visual Properties

Shape: Radial line from center
Width: 1-2px
Length: 15-40px (grows over time)
Color Start: #ffffcc
Color End: #ffd700
Opacity: 1.0 to 0.0
Glow: Bright center, soft edges

### Motion Properties

Initial Velocity: Radial outward from center
Speed: 3.0 to 5.0
Rotation: Aligned with radial direction
No Gravity: Pure radial motion
Fade: Quick expansion then fade

### Spawning

Idle Rate: 1-2 per second (subtle glow)
Active Rate: Burst only
Burst Count: 24 (one per 15 degrees)
Lifetime: 600-800ms
Spawn Radius: 0px (all from exact center)

### Special Behaviors

Synchronized Burst: All rays spawn simultaneously
Expand: Length increases over lifetime
Rotate: Entire burst can slowly rotate
Pulse: Brightness pulses before fading
Bloom: Creates lens flare effect at center

## Umbramancy Particles: Smoke

### Visual Properties

Shape: Irregular blob/cloud
Base Size: 5-10px
Color Start: #4b0082
Color Mid: #6a5acd
Color End: #9370db
Opacity: 0.7 to 0.0
Soft Edges: Heavy blur/feather

### Motion Properties

Initial Velocity Y: 0.3 to 0.8 (downward)
Initial Velocity X: -0.4 to 0.4
Gravity: 0.05
Drag: 0.97
Curl: Smoke curls as falls
Expansion: Size increases over time

### Spawning

Idle Rate: 2-3 per second
Active Rate: 8-12 per second
Burst Count: 18-22
Lifetime: 1500-2000ms
Spawn Radius: 8px from source

### Special Behaviors

Curl Down: Tendrils reach downward
Expand: Size grows to 150% over lifetime
Merge: Visual merging with nearby smoke
Dissipate: Breaks into smaller wisps at end
Shadow Cast: Darkens background slightly

## Voidmancy Particles: Fragments

### Visual Properties

Shape: Small angular pieces (triangles, shards)
Base Size: 2-4px
Color: Grayscale #404040 to #808080
Opacity: 1.0 to 0.0
Sharp Edges: Geometric, not organic
Glitch: Random pixel offset

### Motion Properties

Initial Velocity: Radial inward (toward center)
Speed: 1.5 to 2.5
Pull Strength: Increases over time
Gravity: Overridden by pull force
Rotation: Fast erratic spin
Rotation Speed: -0.3 to 0.3 rad/frame

### Spawning

Idle Rate: 3-5 per second
Active Rate: 18-25 per second
Burst Count: 30-35
Lifetime: 1000-1500ms
Spawn Radius: 25px from target (spawn far, pull in)

### Special Behaviors

Void Pull: Accelerate toward center point
Dissolve: Pixelate and fragment as approaches center
Distortion: Subtle reality warp around particles
Consume: Disappear completely at center (no fade)
Grayscale: Desaturate nearby colors slightly

## Performance Budget

Total particles on screen: 300-500 max

### Allocation by Context

Idle cards (all 7 types): 50 particles total
Active card: 80 particles
Battle effects: 150 particles
Victory celebration: 200 particles
Reserved for burst effects: 20 particles

### Culling Strategies

Cull particles outside viewport
Reduce spawn rate if fps drops below 50
Skip every other particle update on low-end devices
Use object pooling to reuse particle instances
Batch canvas draw calls for same particle type