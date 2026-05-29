import { createCard } from './cards.js';
import { createDiagram } from './diagram.js';
import { GameState } from './systems/game-state.js';
import { BattleSystem } from './systems/battle-system.js';
import { ShopSystem } from './systems/shop-system.js';
import { UIRenderer } from './components/ui-renderer.js';
import { ParticleSystem } from './systems/particle-system.js';

class Game {
  constructor() {
    this.state = new GameState();
    this.battleSystem = new BattleSystem(this.state);
    this.shopSystem = new ShopSystem(this.state);
    this.renderer = new UIRenderer(this.state);
    this.particles = new ParticleSystem();
    
    this.particles.init();
    this.particles.start();
    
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
    this.shopSystem.openShop();
    this.render();
  }
  
  buyCard(card, index) {
    if (this.shopSystem.buyCard(card, index)) {
      // Emit particle effect for purchase
      const rect = document.querySelector(`[data-card-index="${index}"]`).getBoundingClientRect();
      this.particles.emitBurst(card.type, rect.left + rect.width / 2, rect.top + rect.height / 2, 25);
    }
    this.render();
  }
  
  startBattle() {
    this.battleSystem.startBattle();
    this.render();
  }
  
  selectCard(card) {
    this.battleSystem.selectCard(card);
    this.render();
  }
  
  playCard() {
    // Emit particles when card is played
    const selectedCard = this.state.selectedCard;
    if (selectedCard) {
      const cardElements = document.querySelectorAll('[data-context="hand"]');
      const selectedIndex = this.state.playerDeck.indexOf(selectedCard);
      if (cardElements[selectedIndex]) {
        const rect = cardElements[selectedIndex].getBoundingClientRect();
        this.particles.emitBurst(
          selectedCard.type,
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          30
        );
      }
    }
    
    this.battleSystem.playCard(() => {
      if (this.state.screen === 'battle') {
        this.render();
      } else if (this.state.screen === 'shop') {
        this.goToShop();
      } else {
        this.render();
      }
    });
    this.render();
  }
  
  showDiagram() {
    this.state.screen = 'diagram';
    this.render();
    setTimeout(() => createDiagram(), 100);
  }
  
  render() {
    const app = document.getElementById('app');
    
    if (this.state.screen === 'menu') {
      app.innerHTML = this.renderer.renderMenu();
      this.attachMenuListeners();
    } else if (this.state.screen === 'diagram') {
      app.innerHTML = this.renderer.renderDiagram();
      this.attachDiagramListeners();
    } else if (this.state.screen === 'shop') {
      app.innerHTML = this.renderer.renderShop();
      this.attachShopListeners();
    } else if (this.state.screen === 'battle') {
      app.innerHTML = this.renderer.renderBattle();
      this.attachBattleListeners();
    } else if (this.state.screen === 'gameover') {
      app.innerHTML = this.renderer.renderGameOver();
      this.attachGameOverListeners();
    }
  }
  
  attachMenuListeners() {
    document.getElementById('new-game-btn')?.addEventListener('click', () => this.startGame());
    document.getElementById('diagram-btn')?.addEventListener('click', () => this.showDiagram());
  }
  
  attachDiagramListeners() {
    document.getElementById('back-btn')?.addEventListener('click', () => {
      this.state.screen = 'menu';
      this.render();
    });
  }
  
  attachShopListeners() {
    document.querySelectorAll('[data-context="shop"]').forEach((el, i) => {
      el.addEventListener('click', () => {
        this.buyCard(this.state.shopCards[i], i);
      });
    });
    
    document.getElementById('enter-battle-btn')?.addEventListener('click', () => this.startBattle());
  }
  
  attachBattleListeners() {
    document.querySelectorAll('[data-context="hand"]').forEach((el, i) => {
      el.addEventListener('click', () => {
        this.selectCard(this.state.playerDeck[i]);
      });
    });
    
    document.getElementById('play-card-btn')?.addEventListener('click', () => this.playCard());
  }
  
  attachGameOverListeners() {
    document.getElementById('menu-btn')?.addEventListener('click', () => {
      this.state.screen = 'menu';
      this.render();
    });
  }
}

window.game = new Game();