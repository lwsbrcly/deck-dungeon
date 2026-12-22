/**
 * Scoundrel food & healing sprites (Hearts 2–9) — compact 11x7 base pass.
 * Hearts 10 remains the existing Magic Potion sprite in sprites.js.
 *
 * Compatible with createVoxelSprite(pattern, palette, pixelSize).
 */
export const FOOD_SPRITES = {
    hearts2: { // Stale Bread
        pixelSize: 0.075,
        pattern: [
            '..ddddddd..',
            '.dcccccccd.',
            'dcbbcbcbcdd',
            'dcbbccbcbbd',
            'dcbbbbbbcbd',
            '.dccbbbccd.',
            '..ddddddd..'
        ],
        palette: {
            d: 0x5c4033,
            c: 0x8b6b4a,
            b: 0xa89f91
        }
    },

    hearts3: { // Sus Mushrooms
        pixelSize: 0.075,
        pattern: [
            '..rrr...pp.',
            '.rwrwr.pwpw',
            'rrrrrrrpppp',
            '.dwwwd..ww.',
            '..www...ww.',
            '..w.w...w..',
            '..ddd...dd.'
        ],
        palette: {
            r: 0xdc2626,
            p: 0x9333ea,
            w: 0xf5f5f4,
            d: 0x78716c
        }
    },

    hearts4: { // Apple
        pixelSize: 0.075,
        pattern: [
            '.....b.g...',
            '...rrbrgg..',
            '..rrwrrrr..',
            '..rrwrrrr..',
            '..rrrrrrr..',
            '...rrrrr...',
            '....r.r....'
        ],
        palette: {
            b: 0x78350f,
            g: 0x4ade80,
            r: 0xef4444,
            w: { glow: 0xfca5a5 }
        }
    },

    hearts5: { // Fresh Bread
        pixelSize: 0.075,
        pattern: [
            '..bbbbbbb..',
            '.bybybybyb.',
            'byyyyyyyyyb',
            'bybbbybbyyb',
            'byyyyyyyyyb',
            '.bbbbbbbbb.',
            '..ddddddd..'
        ],
        palette: {
            b: 0xb45309,
            y: 0xfbbf24,
            d: 0x78350f
        }
    },

    hearts6: { // Cooked Meats
        pixelSize: 0.075,
        pattern: [
            '..mmmmm....',
            '.mmpmmmm...',
            'mmpmmmwmm..',
            'mmmmmmwwwww',
            '.mmmmmmwmm.',
            '..ddddd.w..',
            '...........'
        ],
        palette: {
            m: 0x9a3412,
            p: 0xfb923c,
            d: 0x5c200b,
            w: 0xf5f5f4
        }
    },

    hearts7: { // Roast Chicken
        pixelSize: 0.075,
        pattern: [
            '...bbbb....',
            '..byyyyb...',
            '.byyyyyyb.w',
            '.bybyyybbww',
            '..bbbbbb..w',
            '...dddd.ww.',
            '...........'
        ],
        palette: {
            y: 0xf59e0b,
            b: 0xb45309,
            d: 0x78350f,
            w: 0xf5f5f4
        }
    },

    hearts8: { // Hearty Stew
        pixelSize: 0.075,
        pattern: [
            '...w...w...',
            '....w.w....',
            '.gbborbbbg.',
            'gbboorbbobg',
            '.sssssssss.',
            '..sssssss..',
            '...ddddd...'
        ],
        palette: {
            w: 0xe2e8f0,
            b: 0x92400e,
            o: 0xf97316,
            r: 0xef4444,
            g: 0x4ade80,
            s: 0x64748b,
            d: 0x334155
        }
    },

    hearts9: { // Healing Elixir
        pixelSize: 0.075,
        pattern: [
            '....yyy....',
            '.....g.....',
            '....ggg....',
            '...gwrrg...',
            '..gwrrrrg..',
            '..grrrrrg..',
            '...ggggg...'
        ],
        palette: {
            y: 0xfacc15,
            g: { color: 0x94a3b8, opacity: 0.33 } ,
            r: 0xef4444,
            w: { glow: 0xfca5a5 }
        }
    },

    hearts10: {
        pixelSize: 0.09,
        pattern: [
            '..yyy..',
            '...g...',
            '..ggg..',
            '.gwppg.',
            'gwwpppg',
            'gpppppg',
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

};
