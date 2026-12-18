/**
 * Pure 2D ASCII pixel-art sprite definitions for Scoundrel entities.
 * Prefix a color hex string or use { glow: 0xhex } for unlit emissive voxels.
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
            g: 0x94a3b8,
            p: 0x9333ea,
            w: { glow: 0xd8b4fe }
        }
    },

    dagger: {
        cardId: 'diamonds2',
        pixelSize: 0.095,
        pattern: [
            '..s..',
            '.gsd.',
            '.gsd.',
            '.gsd.',
            '.gsd.',
            'ooooo',
            '..h..',
            '..h..'
        ],
        palette: {
            s: 0xe2e8f0,
            g: 0xa0a0a0,
            d: 0x808080,
            o: 0xc4681f,
            h: 0x5c3a21
        }
    },

    club: {
        cardId: 'diamonds3',
        pixelSize: 0.095,
        pattern: [
            'swsws',
            '.www.',
            'swsws',
            '.www.',
            'swsws',
            '..w..',
            '..w..',
            '..h..',
            '..h..'
        ],
        palette: {
            s: 0xe2e8f0,
            w: 0x8b4513,
            h: 0x5c3a21
        }
    },

    short_sword: {
        cardId: 'diamonds4',
        pixelSize: 0.095,
        pattern: [
            '..s..',
            '.gsd.',
            '.gsd.',
            '.gsd.',
            '.gsd.',
            '.gsd.',
            'bbbbb',
            '..h..',
            '..t..'
        ],
        palette: {
            s: 0xe2e8f0,
            g: 0xa0a0a0,
            d: 0x808080,
            b: 0x0094ff,
            h: 0x4800ff,
            t: 0x00137f
        }
    },

    mace: {
        cardId: 'diamonds5',
        pixelSize: 0.095,
        pattern: [
            '..s..',
            '.sgs.',
            'sgsgs',
            '.sgs.',
            '..s..',
            '..w..',
            '..w..',
            '..h..',
            '..h..'
        ],
        palette: {
            s: 0xe2e8f0,
            g: 0x64748b,
            w: 0x8b4513,
            h: 0x5c3a21
        }
    },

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

// Sprite-to-card mapping lives beside the artwork, so adding a sprite only
// requires defining its cardId here; the catalogue does not need editing.
const SPRITES_BY_CARD_ID = Object.freeze(
    Object.fromEntries(
        Object.values(SPRITES)
            .filter(sprite => sprite.cardId)
            .map(sprite => [sprite.cardId, sprite])
    )
);

export function getSpriteForCard(cardId) {
    return SPRITES_BY_CARD_ID[cardId] || null;
}
