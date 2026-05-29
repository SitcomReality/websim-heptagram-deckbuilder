import { MAGIC_TYPES, getTypeAdvantage } from '../magic.js';
import { createCard } from '../cards.js';

export class BattleSystem {
  constructor(state) {
    this.state = state;
  }
  
  startBattle() {
    this.state.screen = 'battle';
    this.state.selectedCard = null;
    this.state.battleLog = [];
    this.state.opponentHealth = 40 + (this.state.currentRound * 10);
    this.state.opponentCard = null;
  }
  
  selectCard(card) {
    this.state.selectedCard = card;
  }
  
  playCard(onComplete) {
    if (!this.state.selectedCard) return;
    
    const playerCard = this.state.selectedCard;
    const opponentCard = createCard(
      this.randomCardType(),
      Math.floor(Math.random() * 7)
    );
    this.state.opponentCard = opponentCard;
    
    this.state.addLog(`You play ${playerCard.name} (${MAGIC_TYPES[playerCard.type].name})`);
    this.state.addLog(`Opponent plays ${opponentCard.name} (${MAGIC_TYPES[opponentCard.type].name})`);
    
    const advantage = getTypeAdvantage(playerCard.type, opponentCard.type);
    
    let playerDamage = playerCard.power;
    let opponentDamage = opponentCard.power;
    
    if (advantage === 'win') {
      playerDamage = Math.floor(playerDamage * 1.5);
      this.state.addLog('Type advantage! +50% damage');
    } else if (advantage === 'lose') {
      playerDamage = Math.floor(playerDamage * 0.5);
      this.state.addLog('Type disadvantage! -50% damage');
    }
    
    if (getTypeAdvantage(opponentCard.type, playerCard.type) === 'win') {
      opponentDamage = Math.floor(opponentDamage * 1.5);
    } else if (getTypeAdvantage(opponentCard.type, playerCard.type) === 'lose') {
      opponentDamage = Math.floor(opponentDamage * 0.5);
    }
    
    this.state.opponentHealth -= playerDamage;
    this.state.playerHealth -= opponentDamage;
    
    this.state.addLog(`You deal ${playerDamage} damage`);
    this.state.addLog(`Opponent deals ${opponentDamage} damage`);
    
    this.state.selectedCard = null;
    
    const result = {
      playerDamage: opponentDamage,
      opponentDamage: playerDamage,
      victory: false,
      defeat: false
    };
    
    setTimeout(() => {
      if (this.state.opponentHealth <= 0) {
        this.winBattle((victoryResult) => {
          onComplete({ ...result, ...victoryResult });
        });
      } else if (this.state.playerHealth <= 0) {
        this.loseBattle((defeatResult) => {
          onComplete({ ...result, ...defeatResult });
        });
      } else {
        this.state.opponentCard = null;
        onComplete(result);
      }
    }, 1500);
  }
  
  winBattle(onComplete) {
    this.state.playerGold += 15;
    this.state.currentRound++;
    this.state.addLog('Victory!');
    setTimeout(() => {
      onComplete({ victory: true });
    }, 2000);
  }
  
  loseBattle(onComplete) {
    this.state.addLog('Defeated!');
    setTimeout(() => {
      this.state.screen = 'gameover';
      onComplete({ defeat: true });
    }, 2000);
  }
  
  randomCardType() {
    const types = ['strike', 'defend', 'blast', 'ward'];
    return types[Math.floor(Math.random() * types.length)];
  }
}