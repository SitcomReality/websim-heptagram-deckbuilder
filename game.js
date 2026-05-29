import { MAGIC_TYPES, getTypeAdvantage } from './magic.js';
import { createCard, CARD_LIBRARY } from './cards.js';
import { createDiagram } from './diagram.js';

class Game {
  constructor() {
    this.state = {
      screen: 'menu',
      playerHealth: 100,
      playerGold: 0,
      playerDeck: [],
      currentRound: 0,
      selectedCard: null,
      battleLog: [],
      opponentHealth: 50,
      opponentCard: null
    };
    
    this.render();
  }
  
  startGame() {
    // Initialize with basic starter deck
    this.state.playerDeck = [
      createCard('strike', 0),
      createCard('strike', 1),
      createCard('strike', 2),
      createCard('defend', 0),
      createCard('defend', 1)
    ];
    
    this.state.playerHealth = 100;
    this.state.playerGold = 10;
    this.state.currentRound = 1;
    this.goToShop();
  }
  
  goToShop() {
    this.state.screen = 'shop';
    this.state.shopCards = [
      createCard(this.randomCardType(), Math.floor(Math.random() * 7)),
      createCard(this.randomCardType(), Math.floor(Math.random() * 7)),
      createCard(this.randomCardType(), Math.floor(Math.random() * 7))
    ];
    this.render();
  }
  
  randomCardType() {
    const types = ['strike', 'defend', 'blast', 'ward'];
    return types[Math.floor(Math.random() * types.length)];
  }
  
  buyCard(card, index) {
    if (this.state.playerGold >= card.cost) {
      this.state.playerGold -= card.cost;
      this.state.playerDeck.push(card);
      this.state.shopCards.splice(index, 1);
      this.render();
    }
  }
  
  startBattle() {
    this.state.screen = 'battle';
    this.state.selectedCard = null;
    this.state.battleLog = [];
    this.state.opponentHealth = 40 + (this.state.currentRound * 10);
    this.state.opponentCard = null;
    this.render();
  }
  
  selectCard(card) {
    this.state.selectedCard = card;
    this.render();
  }
  
  playCard() {
    if (!this.state.selectedCard) return;
    
    const playerCard = this.state.selectedCard;
    const opponentCard = createCard(
      this.randomCardType(),
      Math.floor(Math.random() * 7)
    );
    this.state.opponentCard = opponentCard;
    
    this.addLog(`You play ${playerCard.name} (${MAGIC_TYPES[playerCard.type].name})`);
    this.addLog(`Opponent plays ${opponentCard.name} (${MAGIC_TYPES[opponentCard.type].name})`);
    
    const advantage = getTypeAdvantage(playerCard.type, opponentCard.type);
    
    let playerDamage = playerCard.power;
    let opponentDamage = opponentCard.power;
    
    if (advantage === 'win') {
      playerDamage = Math.floor(playerDamage * 1.5);
      this.addLog('Type advantage! +50% damage');
    } else if (advantage === 'lose') {
      playerDamage = Math.floor(playerDamage * 0.5);
      this.addLog('Type disadvantage! -50% damage');
    }
    
    if (getTypeAdvantage(opponentCard.type, playerCard.type) === 'win') {
      opponentDamage = Math.floor(opponentDamage * 1.5);
    } else if (getTypeAdvantage(opponentCard.type, playerCard.type) === 'lose') {
      opponentDamage = Math.floor(opponentDamage * 0.5);
    }
    
    this.state.opponentHealth -= playerDamage;
    this.state.playerHealth -= opponentDamage;
    
    this.addLog(`You deal ${playerDamage} damage`);
    this.addLog(`Opponent deals ${opponentDamage} damage`);
    
    this.state.selectedCard = null;
    
    setTimeout(() => {
      if (this.state.opponentHealth <= 0) {
        this.winBattle();
      } else if (this.state.playerHealth <= 0) {
        this.loseBattle();
      } else {
        this.state.opponentCard = null;
        this.render();
      }
    }, 1500);
    
    this.render();
  }
  
  addLog(message) {
    this.state.battleLog.push(message);
    if (this.state.battleLog.length > 10) {
      this.state.battleLog.shift();
    }
  }
  
  winBattle() {
    this.state.playerGold += 15;
    this.state.currentRound++;
    this.addLog('Victory!');
    setTimeout(() => this.goToShop(), 2000);
  }
  
  loseBattle() {
    this.addLog('Defeated!');
    setTimeout(() => {
      this.state.screen = 'gameover';
      this.render();
    }, 2000);
  }
  
  showDiagram() {
    this.state.screen = 'diagram';
    this.render();
    setTimeout(() => createDiagram(), 100);
  }
  
  render() {
    const app = document.getElementById('app');
    
    if (this.state.screen === 'menu') {
      app.innerHTML = `
        <div class="screen menu-screen">
          <h1>⬡ HEPTAGRAM ⬡</h1>
          <button onclick="game.startGame()">New Game</button>
          <button onclick="game.showDiagram()">View Magic Types</button>
        </div>
      `;
    } else if (this.state.screen === 'diagram') {
      app.innerHTML = `
        <div class="screen">
          <canvas id="diagram-canvas"></canvas>
          <button onclick="game.state.screen='menu'; game.render()">Back</button>
        </div>
      `;
    } else if (this.state.screen === 'shop') {
      app.innerHTML = `
        <div class="screen">
          <div class="game-header">
            <div class="stats">
              <div class="health">HP: ${this.state.playerHealth}</div>
              <div class="gold">Gold: ${this.state.playerGold}</div>
              <div>Round: ${this.state.currentRound}</div>
            </div>
          </div>
          <div style="margin-bottom: 12px; font-size: 14px;">Shop - Buy cards for your deck</div>
          <div class="card-grid">
            ${this.state.shopCards.map((card, i) => this.renderCard(card, i, 'shop')).join('')}
          </div>
          <div class="action-buttons">
            <button onclick="game.startBattle()">Enter Battle</button>
          </div>
        </div>
      `;
    } else if (this.state.screen === 'battle') {
      app.innerHTML = `
        <div class="screen">
          <div class="game-header">
            <div class="stats">
              <div class="health">HP: ${this.state.playerHealth}</div>
              <div>Round: ${this.state.currentRound}</div>
            </div>
          </div>
          <div class="battle-area">
            <div class="opponent-area">
              <div class="combatant">
                <div class="combatant-name">Opponent</div>
                <div class="combatant-health">HP: ${this.state.opponentHealth}</div>
              </div>
              ${this.state.opponentCard ? this.renderCard(this.state.opponentCard, 0, 'opponent') : ''}
            </div>
            <div class="battle-log">
              ${this.state.battleLog.map(log => `<div>${log}</div>`).join('')}
            </div>
            <div style="margin: 8px 0; font-size: 13px;">Your hand - Select a card</div>
            <div class="card-grid">
              ${this.state.playerDeck.map((card, i) => this.renderCard(card, i, 'hand')).join('')}
            </div>
          </div>
          <div class="action-buttons">
            <button onclick="game.playCard()" ${!this.state.selectedCard ? 'disabled' : ''}>
              Play Card
            </button>
          </div>
        </div>
      `;
    } else if (this.state.screen === 'gameover') {
      app.innerHTML = `
        <div class="screen menu-screen">
          <h1>Game Over</h1>
          <div style="margin: 20px 0;">You survived ${this.state.currentRound} rounds</div>
          <button onclick="game.state.screen='menu'; game.render()">Main Menu</button>
        </div>
      `;
    }
  }
  
  renderCard(card, index, context) {
    const typeClass = `type-${MAGIC_TYPES[card.type].name.toLowerCase().slice(0, -5)}`;
    const isSelected = this.state.selectedCard === card;
    
    let onclick = '';
    if (context === 'shop') {
      onclick = `onclick="game.buyCard(game.state.shopCards[${index}], ${index})"`;
    } else if (context === 'hand') {
      onclick = `onclick="game.selectCard(game.state.playerDeck[${index}])"`;
    }
    
    return `
      <div class="card ${typeClass} ${isSelected ? 'selected' : ''}" ${onclick}>
        <div class="card-type ${typeClass}">${MAGIC_TYPES[card.type].name}</div>
        <div class="card-name">${card.name}</div>
        <div class="card-stats">
          <span class="card-power">⚔ ${card.power}</span>
          ${context === 'shop' ? `<span>💰${card.cost}</span>` : ''}
        </div>
      </div>
    `;
  }
}

window.game = new Game();