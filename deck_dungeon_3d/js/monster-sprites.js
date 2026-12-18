/**
 * All 26 unique Scoundrel monster sprites (11x11 and under).
 * - Clubs (2–A): Living beasts & raiders — greens, browns, oranges, warm tones.
 * - Spades (2–A): Undead & apparitions — blacks, greys, bone-whites, glowing teal eyes.
 *
 * Compatible with createVoxelSprite(pattern, palette, pixelSize).
 */
export const MONSTER_SPRITES = {
    // =========================================================
    // CLUBS — LIVING (greens, browns, oranges)
    // =========================================================

    clubs2: { // Rat
        pixelSize: 0.095,
        pattern: [
            '..p..p...',
            '.bbbbbb..',
            '.bwbrbb..',
            '..bbbb...',
            '..bbbb..t',
            '.b.bb.b.t',
            '.b....bt.'
        ],
        palette: {
            b: 0x78553b,           // Brown fur
            p: 0xd69f9a,           // Pink ears/nose
            w: 0xfef3c7,           // Teeth
            r: { glow: 0xf97316 }, // Orange eye
            t: 0xa17c6b            // Tail
        }
    },

    clubs3: { // Spider
        pixelSize: 0.09,
        pattern: [
            'b.......b',
            '.b.ddd.b.',
            '..drrrd..',
            'bd.ddd.db',
            '.d.dbd.d.',
            'b..b.b..b',
            '...w.w...'
        ],
        palette: {
            b: 0x5c3a21,           // Dark brown legs
            d: 0x3b2618,           // Body
            r: { glow: 0xf97316 }, // Glowing orange eyes
            w: 0xe7e5e4            // Fangs
        }
    },

    clubs4: { // Wolf
        pixelSize: 0.1,
        pattern: [
            '.b..b...',
            '.bbbb...',
            'bybbb...',
            'b..bb..b',
            'bbbbbb.b',
            '.bbbbbbb',
            '.b.bb.b.',
            '.b....b.'
        ],
        palette: {
            b: 0x85583a,           // Warm brown coat
            y: { glow: 0xf59e0b }  // Amber glowing eye
        }
    },

    clubs5: { // Goblin
        pixelSize: 0.1,
        pattern: [
            '.g.....g.',
            '..ggggg..',
            '..gygyg..',
            '..gwwwg..',
            '...ggg...',
            '.bbggbb..',
            '..bggb.s.',
            '..g..g.s.',
            '.bb..bb..'
        ],
        palette: {
            g: 0x4d7c0f,           // Goblin green
            y: { glow: 0xfacc15 }, // Yellow eyes
            w: 0xfef3c7,           // Grin teeth
            b: 0x713f12,           // Leather tunic/boots
            s: 0xd97706            // Rust dagger
        }
    },

    clubs6: { // Orc
        pixelSize: 0.105,
        pattern: [
            '..ggggg..',
            '.gygggyg.',
            '.gwgwgwg.',
            '..ggggg..',
            'ggbbbbggg',
            'g.bbbbg.g',
            'g.bbbb..g',
            '..bb.bb..',
            '..g...g..',
            '.bb...bb.'
        ],
        palette: {
            g: 0x3f6212,           // Olive orc skin
            y: { glow: 0xf97316 }, // Fierce orange eyes
            w: 0xfef3c7,           // Tusks
            b: 0x78350f            // Brown armor
        }
    },

    clubs7: { // Shaman (orc shaman with warpaint, feathers & glowing rune staff)
        pixelSize: 0.1,
        pattern: [
            '.o.r.o...',
            '..ggg...c',
            '.gwgwg..w',
            '.googo..w',
            '..ggg..w.',
            '.gbbbg.w.',
            '.gbbbg.w.',
            '..b.b..w.',
            '..g.g..w.',
            '.bb.bb.w.'
        ],
        palette: {
            o: 0xf97316,           // Orange feathers / warpaint
            r: 0xea580c,           // Center feather
            g: 0x4d7c0f,           // Orc green skin
            w: 0x92400e,           // Wooden staff / tusks
            b: 0x5c3a21,           // Robes
            c: { glow: 0xfbbf24 }  // Glowing rune tip
        }
    },

    clubs8: { // Bandit
        pixelSize: 0.1,
        pattern: [
            '..bbbbb..',
            '.bbdddbb.',
            '.b.y.y.b.',
            '..ddddd..',
            '.bbbbbbs.',
            'b.bbbb.s.',
            '..bbbb.b.',
            '..b..b...',
            '.dd..dd..'
        ],
        palette: {
            b: 0x78350f,           // Battered leathers
            d: 0x451a03,           // Mask / boots
            y: { glow: 0xf59e0b }, // Sharp eyes
            s: 0x9ca3af            // Blade
        }
    },

    clubs9: { // Gladiator
        pixelSize: 0.105,
        pattern: [
            '...ooo...',
            '..bbbbb..',
            '.bbyyybb.',
            '..bbbbb..',
            'gboooobgs',
            'gb.bb.bgs',
            '..bbbb.b.',
            '..b..b...',
            '.bb..bb..'
        ],
        palette: {
            o: 0xd97706,           // Bronze crest & trim
            b: 0x78350f,           // Battered armor
            g: 0x4d7c0f,           // Skin
            y: { glow: 0xfde047 }, // Eyes behind visor
            s: 0xa8a29e            // Gladius sword
        }
    },

    clubs10: { // Dark Wizard
        pixelSize: 0.105,
        pattern: [
            '..ddddd..',
            '.d.ddd.d.',
            '.d.ooo.d.',
            '..ddddd..',
            '.dbbbbdo.',
            'ddbbbbd.o',
            'ddbbbbd..',
            '.dd..dd..',
            '.dd..dd..',
            'ddd..ddd.'
        ],
        palette: {
            d: 0x3b2618,           // Dark brown cloak
            b: 0x5c3a21,           // Inner robe
            o: { glow: 0xf97316 }  // Glowing orange eyes & magic orb
        }
    },

    clubsJ: { // Minotaur
        pixelSize: 0.105,
        pattern: [
            'w.......w',
            'ww.bbb.ww',
            '.bbybybb.',
            '..bbbbb..',
            'gbbbbbbbg',
            'g.bbbbb.g',
            'g.b.o.b.g',
            '..bb.bb..',
            '..b...b..',
            '.dd...dd.'
        ],
        palette: {
            w: 0xfef3c7,           // Curling horns
            b: 0x78350f,           // Bull fur
            g: 0x5c3a21,           // Shaded arms
            y: { glow: 0xf97316 }, // Burning orange eyes
            o: 0xf59e0b,           // Brass belt buckle
            d: 0x292524            // Hooves
        }
    },

    clubsQ: { // Ogre
        pixelSize: 0.11,
        pattern: [
            '..ggggg..',
            '.gygggyg.',
            '.gwgwgwg.',
            'ggggggggg',
            'gbbbbbbbg',
            'gbbbbbbbg',
            'g.bbbbb.g',
            '..gg.gg..',
            '..bb.bb..',
            '.ddd.ddd.'
        ],
        palette: {
            g: 0x4d7c0f,           // Thick green hide
            y: { glow: 0xfacc15 }, // Beady eyes
            w: 0xfef3c7,           // Tusks
            b: 0x78350f,           // Loincloth/strap
            d: 0x451a03            // Heavy feet
        }
    },

    clubsK: { // Giant
        pixelSize: 0.11,
        pattern: [
            '...ggg...',
            '..gygyg..',
            '...ggg...',
            '.bbbbbbb.',
            'gbbobobbg',
            'gbbbbbbbg',
            'g.bbbbb.g',
            '..b...b..',
            '..g...g..',
            '.dd...dd.',
            'ddd...ddd'
        ],
        palette: {
            g: 0x65a30d,           // Mossy giant skin
            y: { glow: 0xf97316 }, // Glowing eyes
            b: 0x5c3a21,           // Hide tunic
            o: 0xd97706,           // Belt plates
            d: 0x292524            // Stomping boots
        }
    },

    clubsA: { // Dragon
        pixelSize: 0.105,
        pattern: [
            'o..g...g..o',
            'oo.gg.gg.oo',
            'oogggrgggoo',
            'o.ggooogg.o',
            '..ggggggg..',
            '...gogog...',
            '..ggooogg..',
            '.gg.ggg.gg.',
            '.g..g.g..g.',
            'oo..g.g..oo'
        ],
        palette: {
            g: 0x15803d,           // Deep dragon green scales
            o: 0xf97316,           // Wings / belly / flame trim
            r: { glow: 0xfbbf24 }  // Furnace eyes
        }
    },

    // =========================================================
    // SPADES — UNDEAD (blacks, greys, bone-whites, glowing teal)
    // =========================================================

    spades2: { // Fog
        pixelSize: 0.095,
        pattern: [
            '..gggg...',
            '.gwwwwg..',
            'gwtwtwtg.',
            '.gwwwwg..',
            '..ggggg..',
            '.g..g..g.',
            '..g...g..'
        ],
        palette: {
            g: 0x4b5563,           // Mist grey
            w: 0x9ca3af,           // Pale core
            t: { glow: 0x2dd4bf }  // Glowing teal eyes
        }
    },

    spades3: { // Slime
        pixelSize: 0.095,
        pattern: [
            '...ggg...',
            '..gwwwg..',
            '.gwtwtwg.',
            'gwwwwwwwg',
            'ggggggggg',
            '.g.ggg.g.'
        ],
        palette: {
            g: 0x374151,           // Dark ooze border
            w: 0x6b7280,           // Translucent grey body
            t: { glow: 0x2dd4bf }  // Teal eyes
        }
    },

    spades4: { // Snakes
        pixelSize: 0.095,
        pattern: [
            '.gg...gg.',
            'gttg.gttg',
            '.gg...gg.',
            '..ggggg..',
            '.g.w.w.g.',
            '..ggggg..',
            '.g..g..g.',
            'g...g...g'
        ],
        palette: {
            g: 0x4b5563,           // Ash-grey scales
            w: 0xe5e7eb,           // Pale fangs/bones
            t: { glow: 0x2dd4bf }  // Teal eyes
        }
    },

    spades5: { // Skeleton
        pixelSize: 0.1,
        pattern: [
            '..wwwww..',
            '.wtwtwtw.',
            '..wwwww..',
            '...w.w...',
            '.w.www.w.',
            '..w.w.w..',
            '..wwwww..',
            '...w.w...',
            '..w...w..',
            '.ww...ww.'
        ],
        palette: {
            w: 0xe5e7eb,           // Bone white
            t: { glow: 0x2dd4bf }  // Teal eye sockets
        }
    },

    spades6: { // Zombie
        pixelSize: 0.1,
        pattern: [
            '..ggggg..',
            '.gtgggtg.',
            '..gdgdg..',
            '..ggggg..',
            '.ddddddd.',
            'g.ddddd.g',
            'g.ddddd.g',
            '..dd.dd..',
            '..g...g..',
            '.dd...dd.'
        ],
        palette: {
            g: 0x6b7280,           // Dead grey flesh
            d: 0x1f2937,           // Torn burial rags
            t: { glow: 0x2dd4bf }  // Teal eyes
        }
    },

    spades7: { // Ghost
        pixelSize: 0.1,
        pattern: [
            '..wwwww..',
            '.wwwwwww.',
            '.wtwwwtw.',
            '.wwwwwww.',
            'wwwwwwwww',
            'wwwwwwwww',
            'w.ww.ww.w',
            '..w...w..'
        ],
        palette: {
            w: 0xd1d5db,           // Spectral pale white
            t: { glow: 0x2dd4bf }  // Glowing teal eyes
        }
    },

    spades8: { // Ghoul
        pixelSize: 0.1,
        pattern: [
            '..ggggg..',
            '.gtgggtg.',
            '..gwwwg..',
            'w.ggggg.w',
            'wg.ddd.gw',
            '..ddddd..',
            '..g...g..',
            '.w.....w.'
        ],
        palette: {
            g: 0x4b5563,           // Gaunt grey skin
            d: 0x111827,           // Shadowed loincloth
            w: 0xf3f4f6,           // Hooked claws & teeth
            t: { glow: 0x2dd4bf }  // Teal eyes
        }
    },

    spades9: { // Wraith (skeletal lord)
        pixelSize: 0.105,
        pattern: [
            '.w.w.w.w.',
            '..wwwww..',
            '.wtwtwtw.',
            '..wwwww..',
            '.ddddddd.',
            'ddwwwwwdd',
            'd.dwwwd.d',
            '.d.d.d.d.',
            'd..d.d..d'
        ],
        palette: {
            w: 0xe5e7eb,           // Bone white & crown
            d: 0x1f2937,           // Dark tattered mantle
            t: { glow: 0x2dd4bf }  // Teal eyes
        }
    },

    spades10: { // Necromancer
        pixelSize: 0.105,
        pattern: [
            '..ddddd..',
            '.d.ddd.d.',
            '.d.t.t.d.',
            '.dt...td.',
            '.d.ddd.dt',
            '..ddddd.t',
            '.ddddd...',
            '.d...d...',
            'dd...dd..',
            'ddd.ddd..'
        ],
        palette: {
            d: 0x1f2937,           // Shadow robe
            t: { glow: 0x2dd4bf }  // Glowing teal eyes & spirit orb
        }
    },

    spadesJ: { // Vampire
        pixelSize: 0.105,
        pattern: [
            '..ddddd..',
            '.dwwwwwd.',
            '.dwtwtwd.',
            '..wwwww..',
            'ddgggggdd',
            'd.ggggg.d',
            'd.g.d.g.d',
            '..dd.dd..',
            '..d...d..'
        ],
        palette: {
            d: 0x111827,           // Black cloak
            w: 0xe5e7eb,           // Pallid skin
            g: 0x374151,           // Dark coat
            t: { glow: 0x2dd4bf }  // Glowing teal eyes
        }
    },

    spadesQ: { // Mummy
        pixelSize: 0.105,
        pattern: [
            '..wwwww..',
            '.wggwggw.',
            '.wtwtwtw.',
            '..wwwww..',
            '.wgwgwgw.',
            'gwgwgwgwg',
            '.wgggggw.',
            '..ww.ww..',
            '..g...g..',
            '.ww...ww.'
        ],
        palette: {
            w: 0xd1d5db,           // Aged white wrappings
            g: 0x6b7280,           // Shaded bandage gaps
            t: { glow: 0x2dd4bf }  // Teal eyes
        }
    },

    spadesK: { // Lich King
        pixelSize: 0.11,
        pattern: [
            'w.w.w.w.w',
            '.wwwwwww.',
            '.wtwtwtw.',
            '..wwwww..',
            'ddgggggdd',
            'd.gwgwg.d',
            'd.ggggg.d',
            '.dd.d.dd.',
            '.d..d..d.',
            'dd.....dd'
        ],
        palette: {
            w: 0xf3f4f6,           // Bone crown & skull
            d: 0x111827,           // Dark monarch robes
            g: 0x374151,           // Armored ribs
            t: { glow: 0x2dd4bf }  // Unholy teal glow
        }
    },

    spadesA: { // Bone Dragon
        pixelSize: 0.105,
        pattern: [
            'w..g...g..w',
            'ww.ww.ww.ww',
            'wwwwwtwwwww',
            'w.wwgggww.w',
            '..w.www.w..',
            '...w.w.w...',
            '..wwwww.w..',
            '.w..w.w..w.',
            'w...w.w...w'
        ],
        palette: {
            w: 0xe5e7eb,           // Bone white
            g: 0x4b5563,           // Grey wing/rib shadow
            t: { glow: 0x2dd4bf }  // Eerie teal socket fire
        }
    }
};
