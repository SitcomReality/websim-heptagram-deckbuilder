// Paley/Fano 7-tournament
// Type i beats j if (j - i) mod 7 is in {1, 2, 4}

export const MAGIC_TYPES = [
  { id: 0, name: 'Pyromancy', color: '#ff4444' },
  { id: 1, name: 'Hydromancy', color: '#4444ff' },
  { id: 2, name: 'Geomancy', color: '#8b4513' },
  { id: 3, name: 'Aeromancy', color: '#87ceeb' },
  { id: 4, name: 'Lumomancy', color: '#ffd700' },
  { id: 5, name: 'Umbramancy', color: '#9370db' },
  { id: 6, name: 'Voidmancy', color: '#808080' }
];

export function getTypeAdvantage(attackerType, defenderType) {
  const diff = (defenderType - attackerType + 7) % 7;
  if ([1, 2, 4].includes(diff)) {
    return 'win'; // attacker wins
  } else if ([3, 5, 6].includes(diff)) {
    return 'lose'; // attacker loses
  }
  return 'neutral'; // same type
}

export function getBeatenTypes(typeId) {
  return [
    (typeId + 1) % 7,
    (typeId + 2) % 7,
    (typeId + 4) % 7
  ];
}