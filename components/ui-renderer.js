import { MAGIC_TYPES } from '../magic.js';
import { getMagicIcon } from '../assets/magic-icons.js';

export class UIRenderer {
  constructor(state) {
    this.state = state;
  }
  
  renderMenu(onNewGame, onShowDiagram) {
    return `
      <div class="screen menu-screen">
        <h1>⬡ HEPTAGRAM ⬡</h1>
        <button id="new-game-btn">New Game</button>
        <button id="diagram-btn">View Magic Types</button>
      </div>
    `;
  }
  
  renderDiagram(onBack) {
    return `
      <div class="screen">
        <canvas id="diagram-canvas"></canvas>
        <button id="back-btn">Back</button>
      </div>
    `;
  }
  
  renderShop(onBuyCard, onStartBattle) {
    return `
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
          <button id="enter-battle-btn">Enter Battle</button>
        </div>
      </div>
    `;
  }
  
  renderBattle(onSelectCard, onPlayCard) {
    return `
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
          <button id="play-card-btn" ${!this.state.selectedCard ? 'disabled' : ''}>
            Play Card
          </button>
        </div>
      </div>
    `;
  }
  
  renderGameOver(onBackToMenu) {
    return `
      <div class="screen menu-screen">
        <h1>Game Over</h1>
        <div style="margin: 20px 0;">You survived ${this.state.currentRound} rounds</div>
        <button id="menu-btn">Main Menu</button>
      </div>
    `;
  }
  
  renderCard(card, index, context) {
    const typeClass = `type-${MAGIC_TYPES[card.type].name.toLowerCase().slice(0, -5)}`;
    const isSelected = this.state.selectedCard === card;
    const icon = getMagicIcon(card.type);
    
    return `
      <div class="card ${typeClass} ${isSelected ? 'selected' : ''}" data-card-index="${index}" data-context="${context}">
        <div class="card-icon">${icon}</div>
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