/**
 * Tower adapter for the shared Deck Dungeon deck identity and card catalogue.
 */
import { createDeckFromId, generateDeckId } from '../../deck_dungeon_3d/js/deck.js';
import { getCardCatalogEntry } from '../../deck_dungeon_3d/js/card-catalog.js';

export const TOWER_STARTING_WEAPON_ID = 'diamonds2';

export function createTowerRun(deckId = '') {
  const id = String(deckId || '').trim() || generateDeckId();
  const run = createDeckFromId(id);
  return { ...run, cards: run.cards.map(card => ({ ...card })) };
}

export function createTowerStartingWeapon() {
  const card = getCardCatalogEntry(TOWER_STARTING_WEAPON_ID);
  if (!card) throw new Error('The starting Dagger is missing from the shared card catalogue.');
  return { ...card, lastSlain: null };
}

export function getTowerCardDescription(card) {
  if (!card) return '';
  const entry = getCardCatalogEntry(card.id);
  return entry?.description || entry?.subtitle || '';
}
