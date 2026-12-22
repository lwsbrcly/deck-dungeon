import { MONSTER_SPRITES } from './monster-sprites.js';
import { FOOD_SPRITES } from './food-sprites.js';

/**
 * Entity sprite definitions. Weapon artwork is loaded from transparent PNGs;
 * the remaining entities retain their authored voxel patterns for now.
 */
export const SPRITES = {
    potion: {
        cardId: 'hearts10',
        pixelSize: 0.09,
        pattern: [
            '..yyy..',
            '...g...',
            '..ggg..',
            '.gpppg.',
            'gppwppg',
            'gpwwppg',
            'gpppppg',
            '.gpppg.',
            '..ggg..'
        ],
        palette: {
            y: 0xfacc15,
            g: { color: 0x94a3b8, opactiy: 0.33 },
            p: 0x9333ea,
            w: { glow: 0xd8b4fe }
        }
    },

    dagger: { cardId: 'diamonds2', image: ['./assets/dagger_outer.png',
                                          './assets/dagger.png',
                                          './assets/dagger_outer.png'], pixelSize: 0.045, depth: 1 },
    club: { cardId: 'diamonds3', image: ['./assets/club_outer.png',
                                        './assets/club_inner.png',
                                        './assets/club.png',
                                        './assets/club_inner.png',
                                        './assets/club_outer.png'], pixelSize: 0.075, depth: 1 },
    short_sword: { cardId: 'diamonds4', image: './assets/short_sword.png', pixelSize: 0.095, depth: 1 },
    mace: { cardId: 'diamonds5', image: ['./assets/mace_outer.png',
                                        './assets/mace_inner.png',
                                        './assets/mace.png',
                                        './assets/mace_inner.png',
                                        './assets/mace_outer.png',], pixelSize: 0.075, depth: 1 },
    long_sword: { cardId: 'diamonds6', image: './assets/longsword.png', pixelSize: 0.095, depth: 1 },
    battle_axe: { cardId: 'diamonds7', image: ['./assets/battle_axe_outer.png',
                                              './assets/battle_axe.png',
                                              './assets/battle_axe_outer.png',], pixelSize: 0.075, depth: 1 },
    warhammer: { cardId: 'diamonds8', image: './assets/warhammer.png', pixelSize: 0.095, depth: 1 },
    great_axe: { cardId: 'diamonds9', image: ['./assets/great_axe_outer.png',
                                             './assets/great_axe.png',
                                             './assets/great_axe_outer.png',], pixelSize: 0.025, depth: 1 },
    greatsword: { cardId: 'diamonds10', image: './assets/greatsword.png', pixelSize: 0.095, depth: 1 },

    necromancer: {
        cardId: 'spades10',
        pixelSize: 0.11,
        pattern: [
            '..dddd...',
            '.dbbbbd..',
            '.dcbbcd..',
            '.dbbbbd..',
            '.dbbbbd.o',
            '..dddd.oo',
            '.ddddddoo',
            '.dbbbbd..',
            'ddbbbbdd.',
            'ddbbbbdd.',
            '.ddd.ddd.'
        ],
        palette: {
            d: 0x334155,
            b: 0x111111,
            c: { glow: 0x38bdf8 },
            o: { glow: 0x60a5fa }
        }
    },

    wolf: {
        cardId: 'clubs4',
        pixelSize: 0.115,
        pattern: [
            '.g..g...',
            '.gggg...',
            'gygyg...',
            'gbbgg..g',
            'gggggg.g',
            '.ggggggg',
            '.g.gg.g.',
            '.g....g.'
        ],
        palette: {
            g: 0x475569,
            b: 0x111111,
            y: { glow: 0xfacc15 }
        }
    }
};

// Adding an entity's cardId here automatically connects it to the renderer.
const SPRITES_BY_CARD_ID = Object.freeze(
    Object.fromEntries([
        ...Object.values(SPRITES).filter(sprite => sprite.cardId),
        ...Object.entries(FOOD_SPRITES).map(([cardId, sprite]) => [
            cardId,
            { ...sprite, cardId }
        ]),
        ...Object.entries(MONSTER_SPRITES).map(([cardId, sprite]) => [
            cardId,
            { ...sprite, cardId }
        ])
    ].map(sprite => Array.isArray(sprite) ? sprite : [sprite.cardId, sprite]))
);

export function getSpriteForCard(cardId) {
    return SPRITES_BY_CARD_ID[cardId] || null;
}
