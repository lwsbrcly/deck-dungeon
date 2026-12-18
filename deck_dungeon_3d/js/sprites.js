/**
 * Pure 2D ASCII pixel-art sprite definitions for Scoundrel entities.
 * Prefix a color hex string or use { glow: 0xhex } for unlit emissive voxels.
 */
export const SPRITES = {
    potion: {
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

    mace: {
        pixelSize: 0.095,
        pattern: [
            '...s...',
            '..sgs..',
            '.sgggs.',
            '..sgs..',
            '...g...',
            '...w...',
            '...w...',
            '...w...',
            '...h...',
            '...h...'
        ],
        palette: {
            s: 0xe2e8f0,
            g: 0x64748b,
            w: 0x8b4513,
            h: 0x5c3a21
        }
    },

    necromancer: {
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
