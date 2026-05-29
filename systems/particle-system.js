import {
  EmberParticle,
  DropletParticle,
  DustParticle,
  WispParticle,
  RayParticle,
  SmokeParticle,
  FragmentParticle
} from './particle-types.js';

export class ParticleSystem {
  constructor() {
    this.particles = [];
    this.canvas = null;
    this.ctx = null;
    this.animationId = null;
    this.isRunning = false;
  }
  
  init() {
    // Create particle canvas overlay
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'particle-canvas';
    this.canvas.style.position = 'fixed';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.pointerEvents = 'none';
    this.canvas.style.zIndex = '500';
    document.body.appendChild(this.canvas);
    
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    
    window.addEventListener('resize', () => this.resize());
  }
  
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  start() {
    if (!this.isRunning) {
      this.isRunning = true;
      this.animate();
    }
  }
  
  stop() {
    this.isRunning = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }
  
  animate() {
    if (!this.isRunning) return;
    
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Update and draw particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const particle = this.particles[i];
      particle.update();
      
      if (particle.isDead()) {
        this.particles.splice(i, 1);
      } else {
        particle.draw(this.ctx);
      }
    }
    
    this.animationId = requestAnimationFrame(() => this.animate());
  }
  
  emit(type, x, y, count = 1) {
    for (let i = 0; i < count; i++) {
      this.particles.push(this.createParticle(type, x, y));
    }
  }
  
  createParticle(type, x, y, config = {}) {
    // Import specialized particles
    const ParticleTypes = {
      0: EmberParticle,
      1: DropletParticle,
      2: DustParticle,
      3: WispParticle,
      4: RayParticle,
      5: SmokeParticle,
      6: FragmentParticle
    };
    
    const ParticleClass = ParticleTypes[type] || Particle;
    
    if (type === 4) {
      // Rays need special handling for radial burst
      return new ParticleClass(x, y, config.index || 0, config.total || 24);
    } else if (type === 6) {
      // Fragments need target position
      return new ParticleClass(x, y, config.targetX || x, config.targetY || y);
    }
    
    return new ParticleClass(x, y);
  }
  
  emitBurst(type, x, y, count = 20, config = {}) {
    if (type === 4) {
      // Lumomancy rays - synchronized radial burst
      for (let i = 0; i < count; i++) {
        this.particles.push(this.createParticle(type, x, y, { index: i, total: count }));
      }
    } else {
      for (let i = 0; i < count; i++) {
        this.particles.push(this.createParticle(type, x, y, config));
      }
    }
  }
  
  clear() {
    this.particles = [];
  }
}

class Particle {
  constructor(type, x, y) {
    this.type = type;
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 2;
    this.vy = (Math.random() - 0.5) * 2;
    this.life = 1.0;
    this.decay = 0.01 + Math.random() * 0.01;
    this.size = 2 + Math.random() * 3;
    this.color = this.getColorForType(type);
  }
  
  getColorForType(type) {
    const colors = ['#ff4444', '#4444ff', '#8b4513', '#87ceeb', '#ffd700', '#9370db', '#808080'];
    return colors[type] || '#fff';
  }
  
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= this.decay;
    this.vy += 0.1; // Gravity
  }
  
  isDead() {
    return this.life <= 0;
  }
  
  draw(ctx) {
    ctx.globalAlpha = this.life;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}