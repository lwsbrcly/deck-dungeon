/**
 * Canonical visual/content catalog for the Deck Dungeon 3D rebuild.
 *
 * Card identity and gameplay values remain defined in deck.js. This catalog
 * joins those IDs to the original Deck Dungeon theme artwork, the original
 * 3D game's procedural sprite identifiers, and available voxel sprites.
 *
 * The 2D artwork paths are copied from THEMES.dungeon in the original
 * js/themes.js. The legacy3D entries refer to drawMonsterSprite(),
 * drawWeaponPedestalSprite(), and drawFoodSprite() in /3d/index.html;
 * those functions are not imported into this standalone project.
 */

import { CARD_DEFINITIONS, SUITS, getCardDefinition } from './deck.js';

const MONSTERS = Object.freeze({
  clubs2:  { tier: 'rat',         description: 'A scurrying dungeon vermin with sharp teeth and a nasty bite.' },
  clubs3:  { tier: 'spider',      description: 'A skittering cave-dweller, all twitching legs and venomous fangs.' },
  clubs4:  { tier: 'wolf',        description: 'A lean, hungry predator with bared teeth and a low growl.', voxelSprite: 'wolf' },
  clubs5:  { tier: 'goblin',      description: 'A wiry green raider, quick with a blade and quicker to ambush.' },
  clubs6:  { tier: 'orc',         description: 'A hulking brute with tusks, muscle and a brutal temper.' },
  clubs7:  { tier: 'shaman',      description: 'An orc shaman daubed in warpaint, crowned with feathers and clutching a glowing, rune-carved wooden staff.' },
  clubs8:  { tier: 'bandit',      description: 'A ruthless cut-throat in battered leathers, watching for weakness.' },
  clubs9:  { tier: 'gladiator',   description: 'A seasoned arena fighter in battered armour, weapon at the ready.' },
  clubs10: { tier: 'dark_wizard', description: 'A sinister mage wrapped in shadow, with magic gathering at their fingertips.' },
  clubsJ:  { tier: 'minotaur',    description: 'A towering bull-headed beast with curling horns and immense strength.' },
  clubsQ:  { tier: 'ogre',        description: 'A lumbering giant of a creature, thick-necked and monstrously strong.' },
  clubsK:  { tier: 'giant',       description: 'A colossal humanoid whose shadow swallows the dungeon floor.' },
  clubsA:  { tier: 'dragon',      description: 'An ancient scaled terror with vast wings, burning eyes and a furnace breath.' },
  spades2:  { tier: 'fog',          description: 'A cold, drifting apparition that swallows the light around it.' },
  spades3:  { tier: 'slime',        description: 'A quivering mass of ooze that creeps forward and engulfs whatever it touches.' },
  spades4:  { tier: 'snakes',       description: 'A writhing knot of serpents, hissing and striking from every direction.' },
  spades5:  { tier: 'skeleton',     description: 'A clattering pile of animated bones, still clutching its weapon.' },
  spades6:  { tier: 'zombie',       description: 'A shambling corpse with rotting flesh and dead, hungry eyes.' },
  spades7:  { tier: 'ghost',        description: 'A pale, floating spirit that flickers in and out of view.' },
  spades8:  { tier: 'ghoul',        description: 'A gaunt grave-feeder with hooked claws and a ravenous stare.' },
  spades9:  { tier: 'wraith',       description: 'The skeletal remains of a lord from a bygone age, now ruling over the legions of the dead.' },
  spades10: { tier: 'necromancer',  description: 'A death-mage surrounded by whispering spirits and dark flames.', voxelSprite: 'necromancer' },
  spadesJ:  { tier: 'vampire',      description: 'An elegant predator with pallid skin, crimson eyes and a cruel smile.' },
  spadesQ:  { tier: 'mummy',        description: 'An ancient wrapped corpse, risen from its tomb after centuries.' },
  spadesK:  { tier: 'lich_king',    description: 'A skeletal monarch crowned in darkness, radiating unholy power.' },
  spadesA:  { tier: 'bone_dragon',  description: 'A colossal dragon skeleton, its empty eye sockets burning with eerie fire.' }
});

const WEAPONS = Object.freeze({
  diamonds2:  { description: 'Your trusty dagger, with a sharp blade and a well-worn grip.', color: '#9ca3af', accent: '#78350f', startingWeapon: true },
  diamonds3:  { description: 'A scarred wooden club, studded with iron spikes and darkened with age.', color: '#92400e', accent: '#d97706' },
  diamonds4:  { description: 'A compact steel sword with a blue-wrapped grip and a quick, easy draw.', color: '#d1d5db', accent: '#38bdf8' },
  diamonds5:  { description: 'A battered iron mace, its heavy head dented from hard use.', color: '#94a3b8', accent: '#f59e0b', voxelSprite: 'mace' },
  diamonds6:  { description: 'A bright yellow-steel blade marked by a vivid red stripe.', color: '#fef08a', accent: '#dc2626' },
  diamonds7:  { description: 'A broad-bladed battle axe, its handle worn smooth where you grip it.', color: '#cbd5e1', accent: '#b45309' },
  diamonds8:  { description: 'A hefty warhammer with a chipped striking face and a solid haft.', color: '#64748b', accent: '#ef4444' },
  diamonds9:  { description: 'A double-headed great axe, heavy in the hands and viciously sharp.', color: '#f1f5f9', accent: '#a855f7' },
  diamonds10: { description: 'A broad, finely bevelled greatsword with a red-gem gold guard and a blue-striped grip.', color: '#fef08a', accent: '#dc2626' }
});

const FOOD = Object.freeze({
  hearts2:  { animation: 'eat',   subtitle: 'Hard crust, barely edible' },
  hearts3:  { animation: 'eat',   subtitle: 'Glowing spotted dungeon fungi' },
  hearts4:  { animation: 'eat',   subtitle: 'Crisp red orchard fruit' },
  hearts5:  { animation: 'eat',   subtitle: "Warm golden baker's loaf" },
  hearts6:  { animation: 'eat',   subtitle: 'Char-grilled savory cuts' },
  hearts7:  { animation: 'eat',   subtitle: 'Juicy seasoned whole bird' },
  hearts8:  { animation: 'eat',   subtitle: 'Thick steaming cauldron broth' },
  hearts9:  { animation: 'drink', subtitle: 'Bubbling ruby restorative tonic', voxelSprite: 'potion' },
  hearts10: { animation: 'drink', subtitle: 'Radiant enchanted draught', voxelSprite: 'potion' }
});

const MONSTER_ART = Object.freeze({
  clubs2: 'rat', clubs3: 'cave_spider', clubs4: 'wolf', clubs5: 'goblin',
  clubs6: 'something', clubs7: 'shaman', clubs8: 'bandit', clubs9: 'gladiator',
  clubs10: 'dark_wizard', clubsJ: 'minotaur', clubsQ: 'ogre', clubsK: 'giant',
  clubsA: 'dragon',
  spades2: 'fog', spades3: 'slime', spades4: 'snakes', spades5: 'skeleton',
  spades6: 'zombie', spades7: 'ghost', spades8: 'ghoul', spades9: 'wraith',
  spades10: 'necromancer', spadesJ: 'vampire', spadesQ: 'mummy',
  spadesK: 'lich_king', spadesA: 'bone_dragon'
});

const WEAPON_ART = Object.freeze({
  diamonds2: 'dagger', diamonds3: 'club', diamonds4: 'short_sword',
  diamonds5: 'mace', diamonds6: 'long_sword', diamonds7: 'battle_axe',
  diamonds8: 'warhammer', diamonds9: 'great_axe', diamonds10: 'greatsword'
});

const FOOD_ART = Object.freeze({
  hearts2: 'stale_bread', hearts3: 'sus_mushrooms', hearts4: 'apple',
  hearts5: 'fresh_bread', hearts6: 'cooked_meats', hearts7: 'roast_chicken',
  hearts8: 'hearty_stew', hearts9: 'healing_elixir', hearts10: 'magic_potion'
});

function get2DArtwork(card) {
  const key = `${card.suit}_${card.rank}`;
  if (card.type === 'monster') return `assets/dungeon/monsters/${MONSTER_ART[card.id]}.png`;
  if (card.type === 'weapon') return `assets/dungeon/weapons/${WEAPON_ART[card.id]}.png`;
  return `assets/dungeon/food/${FOOD_ART[card.id]}.png`;
}

function getCategoryMetadata(card) {
  if (card.type === 'monster') return MONSTERS[card.id];
  if (card.type === 'weapon') return WEAPONS[card.id];
  return FOOD[card.id];
}

function createCatalogEntry(card) {
  const metadata = getCategoryMetadata(card) || {};
  return Object.freeze({
    id: card.id,
    name: card.name,
    type: card.type,
    suit: card.suit,
    suitSymbol: SUITS[card.suit],
    rank: card.rank,
    value: card.value,
    animation: metadata.animation || card.animation,
    description: metadata.description || metadata.subtitle || '',
    subtitle: metadata.subtitle || '',
    startingWeapon: metadata.startingWeapon === true,
    artwork2D: get2DArtwork(card),
    legacy3D: Object.freeze({
      renderer: card.type === 'monster'
        ? 'drawMonsterSprite'
        : card.type === 'weapon'
          ? 'drawWeaponPedestalSprite'
          : 'drawFoodSprite',
      key: `${card.suit}_${card.value}`,
      size: 48
    }),
    voxelSprite: metadata.voxelSprite || null,
    weaponColors: card.type === 'weapon'
      ? Object.freeze({ color: metadata.color, accent: metadata.accent })
      : null,
    monsterTier: metadata.tier || null
  });
}

// The playable deck contains 43 cards. The original 2♦ Dagger is starting
// equipment, not a card in that deck, so it is exposed separately below.
const entries = Object.fromEntries(
  CARD_DEFINITIONS.map(card => [card.id, createCatalogEntry(card)])
);

const daggerDefinition = Object.freeze({
  id: 'diamonds2',
  suit: 'diamonds',
  rank: '2',
  value: 2,
  type: 'weapon',
  name: 'Dagger',
  animation: 'melee'
});
entries.diamonds2 = createCatalogEntry(daggerDefinition);

export const CARD_CATALOG = Object.freeze(entries);
export const STARTING_WEAPON_ID = 'diamonds2';
export const DECK_CARD_CATALOG = Object.freeze(
  CARD_DEFINITIONS.map(card => CARD_CATALOG[card.id])
);

export function getCardCatalogEntry(cardId) {
  return CARD_CATALOG[cardId] || null;
}

export function getCardCatalogEntryForCard(card) {
  return card ? getCardCatalogEntry(card.id) : null;
}

export function getCardArtwork(cardId) {
  return getCardCatalogEntry(cardId)?.artwork2D || null;
}

export function getCardVoxelSprite(cardId) {
  return getCardCatalogEntry(cardId)?.voxelSprite || null;
}
