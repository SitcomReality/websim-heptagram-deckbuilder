import { MAGIC_TYPES } from '../magic.js';

const ICONS = {
  // Pyromancy - Triple flame tongues
  0: `<svg viewBox="0 0 100 100" class="magic-icon">
    <path d="M 50 10 Q 40 30 45 50 Q 48 35 50 30 Q 52 35 55 50 Q 60 30 50 10 M 35 50 Q 30 70 50 90 Q 70 70 65 50 Q 60 65 50 70 Q 40 65 35 50" fill="currentColor"/>
  </svg>`,
  
  // Hydromancy - Droplet with flow lines
  1: `<svg viewBox="0 0 100 100" class="magic-icon">
    <path d="M 50 10 Q 30 30 30 50 Q 30 70 50 90 Q 70 70 70 50 Q 70 30 50 10 M 40 40 Q 35 50 40 60 M 50 35 Q 45 50 50 65 M 60 40 Q 65 50 60 60" fill="currentColor"/>
  </svg>`,
  
  // Geomancy - Crystal mountain
  2: `<svg viewBox="0 0 100 100" class="magic-icon">
    <path d="M 50 20 L 30 50 L 35 50 L 20 80 L 80 80 L 65 50 L 70 50 Z M 45 40 L 50 30 L 55 40 Z" fill="currentColor"/>
  </svg>`,
  
  // Aeromancy - Wind lines
  3: `<svg viewBox="0 0 100 100" class="magic-icon">
    <path d="M 10 30 Q 30 25 50 30 Q 70 35 90 30 M 10 50 Q 35 45 60 50 Q 80 55 90 50 M 20 70 Q 40 65 60 70 Q 75 75 90 70" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
  </svg>`,
  
  // Lumomancy - Sun with rays
  4: `<svg viewBox="0 0 100 100" class="magic-icon">
    <circle cx="50" cy="50" r="15" fill="currentColor"/>
    <path d="M 50 10 L 50 25 M 50 75 L 50 90 M 10 50 L 25 50 M 75 50 L 90 50 M 20 20 L 30 30 M 70 70 L 80 80 M 80 20 L 70 30 M 30 70 L 20 80" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
  </svg>`,
  
  // Umbramancy - Shadow tendrils
  5: `<svg viewBox="0 0 100 100" class="magic-icon">
    <path d="M 50 90 Q 20 70 20 40 Q 20 20 35 15 Q 30 30 40 35 Q 35 20 50 10 Q 65 20 60 35 Q 70 30 65 15 Q 80 20 80 40 Q 80 70 50 90" fill="currentColor"/>
  </svg>`,
  
  // Voidmancy - Concentric circles
  6: `<svg viewBox="0 0 100 100" class="magic-icon">
    <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" stroke-width="4"/>
    <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" stroke-width="3" opacity="0.6"/>
    <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" stroke-width="3" opacity="0.3"/>
  </svg>`
};

export function getMagicIcon(typeId) {
  return ICONS[typeId] || '';
}

export function getAllIcons() {
  return ICONS;
}