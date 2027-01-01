/**
 * Scoundrel Tower is a presentation adapter over the canonical Deck Dungeon
 * rules engine. No Tower-specific gameplay rules live in this module.
 */
import {
  createGameState, equipWeapon, discardCard, usePotion, fightMonster,
  fleeRoom, advanceRoom, undoGameAction, canFleeRoom, canWeaponSlay, getRunLogText, getHpHistory
} from '../../deck_dungeon_3d/js/game.js';

export function createCanonicalRun(run) {
  return createGameState(run, { difficulty: 'normal' });
}
export function syncTowerFromCanonical(tower, game) {
  tower.deckId = game.deckId;
  tower.floor = -14 + game.roomNumber - 1;
  tower.hp = game.hp;
  tower.maxHp = game.maxHp;
  tower.weapon = game.weapon ? { ...game.weapon, slayStack: [...(game.weapon.slayStack || [])],
    animation: game.weapon.animation || 'melee', lastSlain: game.weapon.lastKillValue } : null;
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
export const equipTowerCard = equipWeapon;
export const discardTowerCard = discardCard;
export const consumeTowerCard = usePotion;
export const fightTowerMonster = fightMonster;
export const fleeCanonicalRoom = fleeRoom;
export const advanceCanonicalRoom = advanceRoom;
export const undoCanonicalAction = undoGameAction;
export const canFleeCanonicalRoom = canFleeRoom;
export function canUseCanonicalWeapon(game, value) {
  return canWeaponSlay(game.weapon, { type: 'monster', value }, game.difficulty);
}

export function getCanonicalScore(game) {
  const match = getRunLogText(game).match(/^Score: (-?\d+)/m);
  return match ? Number(match[1]) : 0;
}

// Shared final-run report data from the canonical 3D game engine.
export { getRunLogText, getHpHistory };
