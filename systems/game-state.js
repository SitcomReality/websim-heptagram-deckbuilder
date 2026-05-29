export class GameState {
  constructor() {
    this.screen = 'menu';
    this.playerHealth = 100;
    this.playerGold = 0;
    this.playerDeck = [];
    this.currentRound = 0;
    this.selectedCard = null;
    this.battleLog = [];
    this.opponentHealth = 50;
    this.opponentCard = null;
    this.shopCards = [];
  }
  
  reset() {
    this.screen = 'menu';
    this.playerHealth = 100;
    this.playerGold = 0;
    this.playerDeck = [];
    this.currentRound = 0;
    this.selectedCard = null;
    this.battleLog = [];
    this.opponentHealth = 50;
    this.opponentCard = null;
    this.shopCards = [];
  }
  
  addLog(message) {
    this.battleLog.push(message);
    if (this.battleLog.length > 10) {
      this.battleLog.shift();
    }
  }
}