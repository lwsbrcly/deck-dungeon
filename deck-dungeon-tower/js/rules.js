/**
 * Scoundrel Tower is a presentation adapter over the canonical Deck Dungeon
 * rules engine. No Tower-specific gameplay rules live in this module.
 */
import {
  createGameState, equipWeapon, discardCard, usePotion, fightMonster,
  fleeRoom, advanceRoom, undoGameAction, canFleeRoom, canWeaponSlay,
  STARTING_HP, STARTING_WEAPON
} from '../../deck_dungeon_3d/js/game.js';

export function createCanonicalRun(run) {
  return createGameState(run, { difficulty: 'normal' });
}

export function syncTowerFromCanonical(tower, game) {
  tower.deckId = game.deckId;
  tower.floor = -14 + game.roomNumber - 1;
  tower.hp = game.hp;
  tower.maxHp = game.maxHp;
  tower.weapon = game.weapon ? {
    ...game.weapon,
    animation: game.weapon.animation || 'melee',
    lastSlain: game.weapon.lastKillValue
  } : null;
  tower.deck = game.deck.map(card => ({ ...card }));
  tower.room = game.room.map(card => card ? ({ ...card }) : null);
  tower.resolvedThisRoom = game.resolvedThisRoom;
  tower.actionsTaken = game.resolvedThisRoom;
  tower.potionUsedThisRoom = game.potionUsedThisRoom;
  tower.healedThisFloor = game.potionUsedThisRoom;
  tower.fledLastRoom = game.fledLastRoom;
  tower.monstersSlain = game.runStats.monstersSlain;
  return tower;
}

export function equipTowerCard(game, slot) { return equipWeapon(game, slot); }
export function discardTowerCard(game, slot) { return discardCard(game, slot); }
export function consumeTowerCard(game, slot) { return usePotion(game, slot); }
export function fightTowerMonster(game, slot, options) { return fightMonster(game, slot, options); }
export function fleeCanonicalRoom(game) { return fleeRoom(game); }
export function advanceCanonicalRoom(game) { return advanceRoom(game); }
export function undoCanonicalAction(game) { return undoGameAction(game); }
export function canFleeCanonicalRoom(game) { return canFleeRoom(game); }
export function canUseCanonicalWeapon(game, value) {
  return canWeaponSlay(game.weapon, { type: 'monster', value }, game.difficulty);
}
export { STARTING_HP, STARTING_WEAPON };
