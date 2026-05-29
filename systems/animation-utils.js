// Reusable animation utilities

export const EASING = {
  easeOut: 'cubic-bezier(0.33, 1, 0.68, 1)',
  easeIn: 'cubic-bezier(0.32, 0, 0.67, 0)',
  easeInOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  sharpSnap: 'cubic-bezier(0.95, 0.05, 0.795, 0.035)',
  gentleFloat: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
};

export const DURATION = {
  instant: 0,
  fast: 150,
  normal: 200,
  slow: 400,
  verySlow: 600,
  combat: 800,
  sequence: 1000
};

export class AnimationController {
  constructor() {
    this.activeAnimations = new Map();
    this.animationId = null;
  }
  
  animate(element, properties, duration, easing = EASING.easeOut) {
    if (!element) return Promise.resolve();
    
    return new Promise(resolve => {
      element.style.transition = `all ${duration}ms ${easing}`;
      
      Object.entries(properties).forEach(([prop, value]) => {
        element.style[prop] = value;
      });
      
      setTimeout(resolve, duration);
    });
  }
  
  stagger(elements, properties, duration, delay, easing = EASING.easeOut) {
    return Promise.all(
      Array.from(elements).map((el, i) =>
        new Promise(resolve => {
          setTimeout(() => {
            this.animate(el, properties, duration, easing).then(resolve);
          }, i * delay);
        })
      )
    );
  }
  
  sequence(animations) {
    return animations.reduce(
      (promise, anim) => promise.then(() => anim()),
      Promise.resolve()
    );
  }
  
  parallel(animations) {
    return Promise.all(animations.map(anim => anim()));
  }
  
  shake(element, intensity = 4, duration = 400) {
    if (!element) return;
    
    const keyframes = [
      { transform: 'translate(0, 0)' },
      { transform: `translate(${intensity}px, 0)` },
      { transform: `translate(-${intensity}px, 0)` },
      { transform: `translate(${intensity}px, 0)` },
      { transform: `translate(-${intensity}px, 0)` },
      { transform: 'translate(0, 0)' }
    ];
    
    element.animate(keyframes, {
      duration,
      easing: 'ease-in-out'
    });
  }
  
  pulse(element, scale = 1.05, duration = 300) {
    if (!element) return;
    
    const keyframes = [
      { transform: 'scale(1)' },
      { transform: `scale(${scale})` },
      { transform: 'scale(1)' }
    ];
    
    element.animate(keyframes, {
      duration,
      easing: EASING.easeInOut
    });
  }
  
  flash(color = '#ff4444', opacity = 0.3, duration = 300) {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.backgroundColor = color;
    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
    overlay.style.zIndex = '999';
    
    document.body.appendChild(overlay);
    
    overlay.animate([
      { opacity: 0 },
      { opacity },
      { opacity: 0 }
    ], {
      duration,
      easing: EASING.easeOut
    });
    
    setTimeout(() => overlay.remove(), duration);
  }
  
  countUp(element, start, end, duration) {
    const startTime = performance.now();
    const diff = end - start;
    
    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const current = Math.floor(start + diff * progress);
      element.textContent = current;
      
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };
    
    requestAnimationFrame(update);
  }
}

export function waitFor(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

export function throttle(fn, delay) {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn(...args);
    }
  };
}