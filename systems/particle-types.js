// Specialized particle classes for each magic type

export class EmberParticle {
  constructor(x, y) {
    this.x = x + (Math.random() - 0.5) * 10;
    this.y = y + (Math.random() - 0.5) * 10;
    this.vx = (Math.random() - 0.5) * 0.6;
    this.vy = -1.5 - Math.random();
    this.size = 2 + Math.random() * 2;
    this.life = 1.0;
    this.maxLife = 800 + Math.random() * 400;
    this.age = 0;
    this.wobblePhase = Math.random() * Math.PI * 2;
    this.flickerPhase = Math.random() * Math.PI * 2;
  }
  
  update(deltaTime = 16) {
    this.age += deltaTime;
    this.life = 1 - (this.age / this.maxLife);
    
    // Upward float with acceleration
    this.vy -= 0.05;
    this.vx += Math.sin(this.wobblePhase) * 0.02;
    
    this.x += this.vx;
    this.y += this.vy;
    
    this.wobblePhase += 0.1;
    this.flickerPhase += 0.1;
  }
  
  isDead() {
    return this.life <= 0;
  }
  
  draw(ctx) {
    const flicker = 0.8 + Math.sin(this.flickerPhase) * 0.2;
    const size = this.size * flicker;
    
    // Color gradient: red -> orange -> yellow
    let r, g, b;
    if (this.life > 0.6) {
      r = 255;
      g = 68 + (1 - this.life) * 180;
      b = 68;
    } else {
      r = 255;
      g = 136 + (0.6 - this.life) * 200;
      b = 68;
    }
    
    ctx.globalAlpha = this.life;
    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, size);
    gradient.addColorStop(0, `rgb(${r}, ${g}, ${b})`);
    gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

export class DropletParticle {
  constructor(x, y) {
    this.x = x + (Math.random() - 0.5) * 15;
    this.y = y + (Math.random() - 0.5) * 15;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = 0.5 + Math.random();
    this.size = 3 + Math.random() * 2;
    this.life = 1.0;
    this.maxLife = 1000 + Math.random() * 500;
    this.age = 0;
    this.swayPhase = Math.random() * Math.PI * 2;
  }
  
  update(deltaTime = 16) {
    this.age += deltaTime;
    this.life = 1 - (this.age / this.maxLife);
    
    this.vy += 0.08;
    this.vx = Math.sin(this.swayPhase) * 0.3;
    this.vx *= 0.99;
    this.vy *= 0.99;
    
    this.x += this.vx;
    this.y += this.vy;
    
    this.swayPhase += 0.15;
  }
  
  isDead() {
    return this.life <= 0;
  }
  
  draw(ctx) {
    ctx.globalAlpha = this.life * 0.8;
    ctx.fillStyle = '#88ccff';
    ctx.beginPath();
    ctx.ellipse(this.x, this.y, this.size * 0.7, this.size, Math.PI / 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

export class DustParticle {
  constructor(x, y) {
    this.x = x + (Math.random() - 0.5) * 8;
    this.y = y + (Math.random() - 0.5) * 8;
    this.vx = (Math.random() - 0.5);
    this.vy = 0.8 + Math.random() * 0.4;
    this.size = 2 + Math.random();
    this.life = 1.0;
    this.maxLife = 600 + Math.random() * 400;
    this.age = 0;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.2;
    this.settled = false;
  }
  
  update(deltaTime = 16) {
    this.age += deltaTime;
    this.life = 1 - (this.age / this.maxLife);
    
    if (!this.settled) {
      this.vy += 0.12;
      this.vx *= 0.95;
      this.vy *= 0.95;
      
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotationSpeed;
      
      if (Math.abs(this.vx) < 0.1 && Math.abs(this.vy) < 0.1) {
        this.settled = true;
      }
    }
  }
  
  isDead() {
    return this.life <= 0;
  }
  
  draw(ctx) {
    ctx.globalAlpha = this.life;
    ctx.fillStyle = '#c19a6b';
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}

export class WispParticle {
  constructor(x, y) {
    this.x = x + (Math.random() - 0.5) * 12;
    this.y = y + (Math.random() - 0.5) * 12;
    this.vx = 2.0 + Math.random();
    this.vy = (Math.random() - 0.5);
    this.length = 10 + Math.random() * 10;
    this.width = 1 + Math.random();
    this.life = 1.0;
    this.maxLife = 1200 + Math.random() * 600;
    this.age = 0;
    this.curlPhase = Math.random() * Math.PI * 2;
  }
  
  update(deltaTime = 16) {
    this.age += deltaTime;
    this.life = 1 - (this.age / this.maxLife);
    
    this.vy += Math.sin(this.curlPhase) * 0.05;
    this.vy -= 0.02; // Slight float
    
    this.vx *= 0.985;
    this.x += this.vx;
    this.y += this.vy;
    
    this.curlPhase += 0.05;
    
    // Accelerate over time
    this.vx *= 1.002;
  }
  
  isDead() {
    return this.life <= 0;
  }
  
  draw(ctx) {
    const angle = Math.atan2(this.vy, this.vx);
    const endX = this.x + Math.cos(angle) * this.length;
    const endY = this.y + Math.sin(angle) * this.length;
    
    ctx.globalAlpha = this.life * 0.6;
    ctx.strokeStyle = '#e0ffff';
    ctx.lineWidth = this.width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

export class RayParticle {
  constructor(x, y, index, total) {
    this.centerX = x;
    this.centerY = y;
    this.angle = (index / total) * Math.PI * 2;
    this.length = 15;
    this.maxLength = 30 + Math.random() * 10;
    this.width = 1.5;
    this.life = 1.0;
    this.maxLife = 600 + Math.random() * 200;
    this.age = 0;
  }
  
  update(deltaTime = 16) {
    this.age += deltaTime;
    this.life = 1 - (this.age / this.maxLife);
    
    // Expand
    if (this.length < this.maxLength) {
      this.length += (this.maxLength - this.length) * 0.1;
    }
  }
  
  isDead() {
    return this.life <= 0;
  }
  
  draw(ctx) {
    const startX = this.centerX;
    const startY = this.centerY;
    const endX = this.centerX + Math.cos(this.angle) * this.length;
    const endY = this.centerY + Math.sin(this.angle) * this.length;
    
    ctx.globalAlpha = this.life;
    const gradient = ctx.createLinearGradient(startX, startY, endX, endY);
    gradient.addColorStop(0, '#ffffcc');
    gradient.addColorStop(1, '#ffd700');
    ctx.strokeStyle = gradient;
    ctx.lineWidth = this.width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

export class SmokeParticle {
  constructor(x, y) {
    this.x = x + (Math.random() - 0.5) * 8;
    this.y = y + (Math.random() - 0.5) * 8;
    this.vx = (Math.random() - 0.5) * 0.8;
    this.vy = 0.3 + Math.random() * 0.5;
    this.size = 5 + Math.random() * 5;
    this.maxSize = this.size * 1.5;
    this.life = 1.0;
    this.maxLife = 1500 + Math.random() * 500;
    this.age = 0;
    this.curlPhase = Math.random() * Math.PI * 2;
  }
  
  update(deltaTime = 16) {
    this.age += deltaTime;
    this.life = 1 - (this.age / this.maxLife);
    
    this.vy += 0.05;
    this.vx += Math.sin(this.curlPhase) * 0.04;
    this.vx *= 0.97;
    this.vy *= 0.97;
    
    this.x += this.vx;
    this.y += this.vy;
    
    this.curlPhase += 0.08;
    
    // Expand
    this.size += (this.maxSize - this.size) * 0.02;
  }
  
  isDead() {
    return this.life <= 0;
  }
  
  draw(ctx) {
    ctx.globalAlpha = this.life * 0.7;
    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
    gradient.addColorStop(0, '#6a5acd');
    gradient.addColorStop(0.5, '#4b0082');
    gradient.addColorStop(1, 'rgba(75, 0, 130, 0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

export class FragmentParticle {
  constructor(x, y, targetX, targetY) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 25;
    this.x = targetX + Math.cos(angle) * distance;
    this.y = targetY + Math.sin(angle) * distance;
    this.targetX = targetX;
    this.targetY = targetY;
    this.vx = 0;
    this.vy = 0;
    this.size = 2 + Math.random() * 2;
    this.life = 1.0;
    this.maxLife = 1000 + Math.random() * 500;
    this.age = 0;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.6;
    this.pullStrength = 0.02;
    this.sides = 3 + Math.floor(Math.random() * 2); // 3 or 4 sided
  }
  
  update(deltaTime = 16) {
    this.age += deltaTime;
    this.life = 1 - (this.age / this.maxLife);
    
    // Pull toward center
    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist > 1) {
      this.vx += (dx / dist) * this.pullStrength;
      this.vy += (dy / dist) * this.pullStrength;
      this.pullStrength *= 1.05; // Accelerate pull
    }
    
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.rotationSpeed;
  }
  
  isDead() {
    return this.life <= 0;
  }
  
  draw(ctx) {
    ctx.globalAlpha = this.life;
    const gray = 64 + Math.random() * 64;
    ctx.fillStyle = `rgb(${gray}, ${gray}, ${gray})`;
    
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    
    // Draw angular shape
    ctx.beginPath();
    for (let i = 0; i < this.sides; i++) {
      const angle = (i / this.sides) * Math.PI * 2;
      const px = Math.cos(angle) * this.size;
      const py = Math.sin(angle) * this.size;
      if (i === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.closePath();
    ctx.fill();
    
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}