/**
 * Deck Dungeon card and deck definitions.
 *
 * This module is intentionally self-contained: it contains no DOM access,
 * game-state access, theme lookups, rendering, or imports from the 2D game.
 * The Deck ID format and seeded shuffle are stable game data contracts.
 */

export const SUITS = Object.freeze({
  spades: '♠',
  clubs: '♣',
  diamonds: '♦',
  hearts: '♥'
});

export const RANKS = Object.freeze([
  '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'
]);

export const DECK_ID_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
export const DECK_ID_LENGTH = 11;
export const DECK_SIZE = 43;
export const ROOM_COUNT = 14;

const CARD_NAMES = Object.freeze({
  clubs: Object.freeze({
    2: 'Rat', 3: 'Cave Spider', 4: 'Wolf', 5: 'Goblin',
    6: 'Orc', 7: 'Shaman', 8: 'Bandit', 9: 'Gladiator',
    10: 'Dark Wizard', J: 'Minotaur', Q: 'Ogre', K: 'Giant', A: 'Dragon'
  }),
  spades: Object.freeze({
    2: 'Spooky Fog', 3: 'Slime', 4: 'Ghost', 5: 'Skeleton',
    6: 'Zombie', 7: 'Ghoul', 8: 'Wraith', 9: 'Mummy',
    10: 'Flesh Golem', J: 'Vampire', Q: 'Necromancer', K: 'Lich King', A: 'Bone Dragon'
  }),
  diamonds: Object.freeze({
    3: 'Club', 4: 'Short Sword', 5: 'Mace', 6: 'Longsword',
    7: 'Battle Axe', 8: 'Warhammer', 9: 'Great Axe', 10: 'Greatsword'
  }),
  hearts: Object.freeze({
    2: 'Stale Bread', 3: 'Sus Mushrooms', 4: 'Apple', 5: 'Fresh Bread',
    6: 'Cooked Meats', 7: 'Roast Chicken', 8: 'Hearty Stew',
    9: 'Healing Elixir', 10: 'Magic Potion'
  })
});

const CARD_ANIMATIONS = Object.freeze({
  weapon: 'melee',
  potion: Object.freeze({
    2: 'eat', 3: 'eat', 4: 'eat', 5: 'eat', 6: 'eat',
    7: 'eat', 8: 'eat', 9: 'drink', 10: 'drink'
  })
});

export function getCardValue(rank) {
  if (rank === 'A') return 14;
  if (rank === 'J') return 11;
  if (rank === 'Q') return 12;
  if (rank === 'K') return 13;
  const number = Number(rank);
  if (!Number.isInteger(number) || number < 2 || number > 10) {
    throw new Error(`Invalid card rank: ${rank}`);
  }
  return number;
}

function getCardType(suit) {
  if (suit === 'clubs' || suit === 'spades') return 'monster';
  if (suit === 'diamonds') return 'weapon';
  if (suit === 'hearts') return 'potion';
  throw new Error(`Invalid card suit: ${suit}`);
}

export const CARD_DEFINITIONS = Object.freeze(
  Object.keys(SUITS).flatMap(suit =>
    RANKS.filter(rank => {
      if ((suit === 'diamonds' || suit === 'hearts') &&
          ['A', 'J', 'Q', 'K'].includes(rank)) return false;
      if (suit === 'diamonds' && rank === '2') return false;
      return true;
    }).map(rank => {
      const type = getCardType(suit);
      const name = CARD_NAMES[suit][rank];
      return Object.freeze({
        id: suit + rank,
        suit,
        suitSymbol: SUITS[suit],
        rank,
        value: getCardValue(rank),
        type,
        name,
        animation: type === 'weapon'
          ? CARD_ANIMATIONS.weapon
          : type === 'potion'
            ? CARD_ANIMATIONS.potion[rank]
            : 'eat'
      });
    })
  )
);

const CARD_BY_ID = new Map(CARD_DEFINITIONS.map(card => [card.id, card]));

export function getCardDefinition(cardId) {
  return CARD_BY_ID.get(cardId) || null;
}

export function createSeededRandom(seed) {
  let state = BigInt(seed) & 0xffffffffffffffffn;
  if (state === 0n) state = 0x9e3779b97f4a7c15n;

  return function random() {
    state ^= state >> 12n;
    state ^= (state << 25n) & 0xffffffffffffffffn;
    state ^= state >> 27n;
    state &= 0xffffffffffffffffn;
    const result = (state * 0x2545f4914f6cdd1dn) & 0xffffffffffffffffn;
    return Number(result >> 11n) / 9007199254740992;
  };
}

export function shuffleDeck(cards, random = Math.random) {
  const shuffled = cards.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function shuffleDeckSeeded(cards, seed) {
  return shuffleDeck(cards, createSeededRandom(seed));
}

export function createDeck(seed) {
  const cards = CARD_DEFINITIONS.map(card => ({ ...card }));
  return seed === undefined || seed === null
    ? shuffleDeck(cards)
    : shuffleDeckSeeded(cards, seed);
}

export function encodeDeckIdSeed(seed) {
  const value = BigInt(seed);
  if (value < 0n || value > 0xffffffffffffffffn) {
    throw new Error('Deck ID seed must be a 64-bit unsigned integer.');
  }

  let output = '';
  for (let i = 0; i < DECK_ID_LENGTH; i++) {
    const shift = BigInt((10 - i) * 6);
    output += DECK_ID_ALPHABET[Number((value >> shift) & 63n)];
  }
  return output;
}

export function decodeDeckId(deckId) {
  if (typeof deckId !== 'string' || deckId.length !== DECK_ID_LENGTH) {
    throw new Error(`Deck ID must be exactly ${DECK_ID_LENGTH} characters.`);
  }

  let seed = 0n;
  for (const character of deckId) {
    const value = DECK_ID_ALPHABET.indexOf(character);
    if (value < 0) throw new Error('Deck ID contains an invalid character.');
    seed = (seed << 6n) | BigInt(value);
  }

  if (seed > 0xffffffffffffffffn) {
    throw new Error('Deck ID is not a valid 64-bit seed.');
  }
  return seed;
}

export function generateDeckId() {
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error('Secure random number generation is unavailable in this browser.');
  }
  const bytes = new Uint8Array(8);
  globalThis.crypto.getRandomValues(bytes);
  let seed = 0n;
  for (const byte of bytes) seed = (seed << 8n) | BigInt(byte);
  return encodeDeckIdSeed(seed);
}

export function createDeckFromId(deckId) {
  const seed = decodeDeckId(deckId);
  return Object.freeze({
    deckId,
    seed,
    cards: createDeck(seed)
  });
}

/**
 * Insert cards at seeded positions while preserving the relative order of all
 * cards already in the deck. Useful for deterministic flee/reinsert rules.
 */
export function insertSeeded(cards, insertedCards, seed) {
  const random = createSeededRandom(seed);
  const result = cards.slice();
  const inserted = insertedCards.slice();

  for (let i = inserted.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [inserted[i], inserted[j]] = [inserted[j], inserted[i]];
  }

  for (const card of inserted) {
    const position = Math.floor(random() * (result.length + 1));
    result.splice(position, 0, card);
  }
  return result;
}
