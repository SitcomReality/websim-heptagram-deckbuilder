import { AnimationController } from './animation-utils.js';

export class ScreenEffects {
  constructor() {
    this.animator = new AnimationController();
    this.vignette = null;
  }
  
  init() {
    // Create vignette overlay
    this.vignette = document.createElement('div');
    this.vignette.id = 'vignette';
    this.vignette.style.position = 'fixed';
    this.vignette.style.top = '0';
    this.vignette.style.left = '0';
    this.vignette.style.width = '100%';
    this.vignette.style.height = '100%';
    this.vignette.style.pointerEvents = 'none';
    this.vignette.style.opacity = '0';
    this.vignette.style.zIndex = '900';
    this.vignette.style.transition = 'opacity 400ms ease-out';
    document.body.appendChild(this.vignette);
  }
  
  shake(intensity = 6, duration = 400) {
    const app = document.getElementById('app');
    this.animator.shake(app, intensity, duration);
  }
  
  flash(color = '#ff4444', intensity = 0.3, duration = 300) {
    this.animator.flash(color, intensity, duration);
  }
  
  damageFlash() {
    this.flash('#ff4444', 0.3, 300);
  }
  
  victoryFlash() {
    this.flash('#ffd700', 0.2, 500);
  }
  
  healFlash() {
    this.flash('#44ff44', 0.25, 400);
  }
  
  showDangerVignette(healthPercent) {
    if (!this.vignette) return;
    
    if (healthPercent < 0.3) {
      const intensity = 1 - (healthPercent / 0.3); // 0 to 1 as health drops
      this.vignette.style.background = 
        `radial-gradient(circle, transparent 30%, rgba(139, 0, 0, ${0.4 * intensity}) 100%)`;
      this.vignette.style.opacity = '1';
    } else {
      this.vignette.style.opacity = '0';
    }
  }
  
  defeatVignette(duration = 1200) {
    if (!this.vignette) return;
    
    return new Promise(resolve => {
      this.vignette.style.background = 
        'radial-gradient(circle, transparent 10%, rgba(0, 0, 0, 0.9) 80%)';
      this.vignette.style.transition = `opacity ${duration}ms ease-in`;
      this.vignette.style.opacity = '1';
      
      setTimeout(resolve, duration);
    });
  }
  
  clearVignette() {
    if (!this.vignette) return;
    this.vignette.style.opacity = '0';
  }
  
  screenShakeOnDamage(damage) {
    const intensity = Math.min(2 + damage / 5, 10);
    this.shake(intensity, 300);
  }
  
  screenPulse(scale = 1.02, duration = 200) {
    const app = document.getElementById('app');
    this.animator.pulse(app, scale, duration);
  }
}