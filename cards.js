export const CARD_LIBRARY = {
  strike: {
    name: 'Strike',
    basePower: 8,
    cost: 5
  },
  defend: {
    name: 'Defend',
    basePower: 4,
    cost: 4
  },
  blast: {
    name: 'Blast',
    basePower: 12,
    cost: 8
  },
  ward: {
    name: 'Ward',
    basePower: 2,
    cost: 6
  }
};

export function createCard(cardType, magicType) {
  const template = CARD_LIBRARY[cardType];
  return {
    name: template.name,
    type: magicType,
    power: template.basePower,
    cost: template.cost
  };
}