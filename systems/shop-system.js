import { createCard } from '../cards.js';

export class ShopSystem {
  constructor(state) {
    this.state = state;
  }
  
  openShop() {
    this.state.screen = 'shop';
    this.state.shopCards = [
      createCard(this.randomCardType(), Math.floor(Math.random() * 7)),
      createCard(this.randomCardType(), Math.floor(Math.random() * 7)),
      createCard(this.randomCardType(), Math.floor(Math.random() * 7))
    ];
  }
  
  buyCard(card, index) {
    if (this.state.playerGold >= card.cost) {
      this.state.playerGold -= card.cost;
      this.state.playerDeck.push(card);
      this.state.shopCards.splice(index, 1);
      return true;
    }
    return false;
  }
  
  randomCardType() {
    const types = ['strike', 'defend', 'blast', 'ward'];
    return types[Math.floor(Math.random() * types.length)];
  }
}