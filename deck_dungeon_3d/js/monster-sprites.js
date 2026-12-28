/**
 * All 24 unique Scoundrel monster sprites — taller 13x21 base pass.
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
        pixelSize: 0.038,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '..................E........FF...',
            '...............E.EA.......FD....',
            '..............ECAECAAC...FD.....',
            '.......C..AEBAECEAAEC....FD.....',
            '......AAACEBDBCCEAECCCC..DFD....',
            '.....AEEAEBDFBCAAAAACCB...DFD...',
            '....AEEBBABDFBCAAAAAACCB...DF...',
            '...AEABHBAABBCAAAAAAAACB....FD..',
            '..BBEEAAEAACCCAAAAACAACCB...DD..',
            '..BEEBBAAAABCAAAAAABEAACB...FD..',
            '...IG.BBAACBCEAACABEAAACCB.DFD..',
            '......BBABBCCAAABCBAAACCBDDFD...',
            '.....GGABBBCBAAABCBAAACCBDDD....',
            '.....AAB.BBBBBAACBBBACCC........',
            '........BBB..AAC.BBBBCCCD.......',
            '......DDDB..AAAB..BB...DD.......',
            '.....GGDD..DFFB.DDD...DFD.......',
            '..........GGDG.......GGDG.......',
            '................................'
        ],
        palette: {
            A: 0x725640, // brown
            B: 0x3B2721, // Dark mauve/rose
            C: 0x5A3D2F, // brown
            D: 0xA6675E, // red
            E: 0x986C49, // brown
            F: 0xCF9188, // Light red
            G: 0xE9DBAC, // Pale ivory/sand
            H: { glow: 0xFA1D24 }, // red
            I: 0xF5ECC8 // Pale ivory/sand
        }
    },

    clubs3: { // Spider
        pixelSize: 0.04,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '.......BBAD.....................',
            '.....BBCAADB....................',
            '....BAA...ABB.......D..D........',
            '...A.......ABA.....BDBDBB.D.....',
            '............ADA..DBDBBBBDBA.....',
            '............ABC..BDBBBDDBBBAD...',
            '.......DB...ACC.CBDBBDBBBCCC....',
            '.....BBBAC...CA.CBBBBBBBCBCCA...',
            '...DBBAACC...AA.ACCBCBBCCCCAA...',
            '..BAA...ACA..AAAAAACCCCCCAACA...',
            '..BA.....AAABBCBBBAACCAAAACCA...',
            '.BA......ABDBDBCBBCAAAABDACA....',
            '.BA......FBBBBFCCCCAACBABBA.....',
            '.B....CCABGBGJCCACAAAAAAABB.....',
            '.A...DBAABBBBCCCAAACBDA..ABB....',
            '.....BA.CHAABBCAADACABB...ABA...',
            '....BA..EHAAEBAABBAA.ABB...AC...',
            '...ADA..ECCEEA..CBA...AB...AC...',
            '...BA...EC.EA...BA....ADA..AC...',
            '...BA...CC.I....BA.....AC...C...',
            '...A....C......ADA.....CB...AA..',
            '..BA...C...I...BA......CB....AA.',
            '..A............BA......CB.......',
            '..............BA........AB......',
            '..............BA.........A......',
            '.............BA.................',
            '................................'
        ],
        palette: {
            A: 0x382425, // Dark mauve/rose
            B: 0x693F33, // mauve/rose
            C: 0x3C3A3F, // grey
            D: 0xA9602C, // brown
            E: 0xF1DEA0, // Pale ivory/sand
            F: 0xE01E25, // red
            G: 0xFB4541, // Light red
            H: 0xCAB178, // Light orange/tan
            I: 0xD1DA72, // Light gold/yellow
            J: 0x9F2226 // red
        }
    },

    clubs4: { // Wolf
        pixelSize: 0.04,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '......B...B..BB.................',
            '......BBBAABBAABB...............',
            '.....BAAABABAACABBB.............',
            '....BAACAABCAAACAAABBBB.........',
            '....BCBFAAABCAAAACAAAAAB......A.',
            '..BBAAAAADAABCAAAAAAAAAACC...AB.',
            '..BAABBDDDDBCAAAAAAACAAABCCCAAB.',
            '...EE.BBDDBCCAAAABACBAAABBCAAB..',
            '.....BBABBDDCCAAABCCBAAAB.BBB...',
            '....EEAB.BBDDBAAABCBBAAAB.......',
            '....BBB..BBBBBBAABBBBBAAAB......',
            '.........CCB..BAB.CCC.BBAAB.....',
            '........CCB..BAAB..CC...BAB.....',
            '......CCCC...BAB.CCC....BAB.....',
            '.....ECEC...AAAB.......EAEB.....',
            '...........EAEC.................',
            '................................'
        ],
        palette: {
            A: 0x887B6B, // orange/tan
            B: 0x524942, // grey
            C: 0x6B6358, // brown
            D: 0xB4ACA1, // Light orange/tan
            E: 0xF1E7C3, // Pale ivory/sand
            F: { glow: 0xFB252C } // red
        }
    },

    clubs5: { // Goblin Warrior — hooded greenskin with spear
        pixelSize: 0.04,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '.............AAAA...............',
            '............AAAAAB...AA.........',
            '...........AAAAAABBAAA..........',
            '...........AAABBAAABB...........',
            '...........BABFBAABAA...........',
            '..........AAAAAAAAAA............',
            '..........AABAGAAAB.............',
            '............AAAAABBAA...........',
            '...EEEE.....AAAABBAAAA..........',
            '.....EEDD.....BCAAAABAA.........',
            '........DDAA..BBCAABBBAA........',
            '..........AADDD.ACAAB.AA........',
            '...........BBB.DDDCCCAA.........',
            '...............CCCDDDAA.........',
            '..............AACCCCBAADD.......',
            '.............AABCCCBAB..........',
            '.............AB..C..AA..........',
            '..............AB.....BB.........',
            '............AAAB....AAA.........',
            '................................'
        ],
        palette: {
            A: 0x728D30, // green
            B: 0x5A6C2C, // green
            C: 0x58361B, // brown
            D: 0x996C45, // brown
            E: 0xADB6BD, // Light grey
            F: { glow: 0xFCAA22 }, // orange
            G: 0xF6E8BB // Pale ivory/sand
        }
    },

    clubs6: { // Orc Warrior — broad greenskin with battleaxe
        pixelSize: 0.044,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................CCC.............',
            '...............CCICC............',
            '...............CIIICC...........',
            '.............AAAB..I............',
            '............AAAAAB..............',
            '...........AAAEEAAA.............',
            '...........EAELAABA..J..........',
            '...........ABAAAAAEEHJ.J........',
            '.....DH...KAAAKAAEEGHFHJ........',
            '..G.FFF...KKEEKEAEGFJFFH........',
            '..GFFFFH..AAAAAAEBGFFFGFF.......',
            '..GFFFC....EEEEEBABGGGBBB.......',
            '..GGF.DD...AEAABAAAEEBAAB.......',
            '...GG..D..BAEAABAAABEBBAAB......',
            '....G..DAAABBEBABBBBEEAAAB......',
            '.......ABABBB.AAAAABE.AAAB......',
            '.......AAEBB..CAAABCAAAAB.......',
            '........BC...CDCDDCCAAAA........',
            '.........D..AACDCCDCEAAA........',
            '...........AAABDDDCBBEE.........',
            '...........AABBCDDCBAAB.........',
            '...........BAAE.DC.BAABC........',
            '...........DDDC.....DDDC........',
            '............CCC.....CCCC........',
            '...........DDDC......CDDC.......',
            '..........DDDCC......DDDC.......',
            '................................'
        ],
        palette: {
            A: 0x849142, // green
            B: 0x5C6634, // green
            C: 0x4F382B, // brown
            D: 0x845333, // brown
            E: 0x474D27, // green
            F: 0x7A8187, // grey
            G: 0xA6AEB1, // Light grey
            H: 0x61656D, // grey
            I: 0x33241D, // Dark brown
            J: 0xD4D1BE, // Pale ivory/sand
            K: 0xEFE2A9, // Pale ivory/sand
            L: { glow: 0xF1A928 } // orange
        }
    },

    clubs7: { // Orc Shaman — feathered headdress and glowing rune staff
        pixelSize: 0.044,
        pattern: [
            '................................',
            '................................',
            '................................',
            '.......................I........',
            '.......................I........',
            '..............HH.....DIMI.......',
            '...........G.HJ......DIMID......',
            '..........GGHOH.GLG..DDIDD......',
            '..........GGHJHGLG....DDD.......',
            '..........GLJHGLG......D........',
            '...........CCCCGHHJH...DD.......',
            '..........AAAACCJJ......D.......',
            '.........AAAAAACAALG...AAA......',
            '.........BABPBAABA.....ABA......',
            '.........ABAAAAAAFFCC..BAA......',
            '....I...KAAAKAABFFCCFF.CCD......',
            '........KKBBKBABFCCFAABACD......',
            '.....I..AAAAAAABECFAAAAABD......',
            '....IM...AAAABBAECABBAAB.DD.....',
            '.....M....BFEBACKAABBFF...D.....',
            '....A.A..BBBNCNABBBBFFF...D.....',
            '....ABBACABB.AAAAAABFF....D.....',
            '.....AAAEBB..CABAABEF.....DD....',
            '............EECCCEEEE......D....',
            '...........CCCEEECEBEE.....D....',
            '..........AAACECCCEAAE..........',
            '..........AABBEECCBAAA..........',
            '..........BAB..ECC.BBAD.........',
            '..........DDE...C...DDE.........',
            '..........EEE.......EEE.........',
            '........DDDEE.......EDDD........',
            '................................'
        ],
        palette: {
            A: 0x738D2C, // green
            B: 0x5C6D2A, // green
            C: 0x784C2A, // brown
            D: 0x9C6C41, // brown
            E: 0x664326, // brown
            F: 0x563622, // brown
            G: 0xC45638, // red
            H: 0xEBD088, // Light ivory/sand
            I: 0xB5FA64, // Light green
            J: 0xD4A357, // Light orange/tan
            K: 0xF9E9B6, // Pale ivory/sand
            L: 0xA63B30, // red
            M: 0xFBFB5F, // Light gold/yellow
            N: 0xF2DEA5, // Pale ivory/sand
            O: 0xDFBB6F, // Light orange/tan
            P: 0xFBAA1A // orange/tan
        }
    },
    clubs8: { // Bandit
        pixelSize: 0.064,
        pattern: [
            '.............',
            '....ddddd....',
            '...ddddddd...',
            '..dbybbbybd..',
            '..dbdddddbd..',
            '...bbbbbbb...',
            '..bbbbbbbbb..',
            '.dbbbbbbbbbd.',
            '.d.bbobobb.s.',
            '.d.bbbbbbb.s.',
            '.d.bbbbbbb.s.',
            '...bbbbbbb.s.',
            '...bbbbbbb.w.',
            '...bb...bb...',
            '...bb...bb...',
            '...dd...dd...',
            '...dd...dd...',
            '...dd...dd...',
            '..ddd...ddd..',
            '..ddd...ddd..',
            '.............'
        ],
        palette: {
            d: 0x451a03,           // Hood / mask / boots
            b: 0x78350f,           // Battered leathers
            y: { glow: 0xf59e0b }, // Sharp eyes
            o: 0xd97706,           // Belt buckle
            s: 0x9ca3af,           // Blade
            w: 0xfef3c7            // Hilt
        }
    },

    clubs9: { // Gladiator
        pixelSize: 0.064,
        pattern: [
            '.....ooo.....',
            '....ooooo....',
            '...bbbbbbb...',
            '..bbybbbybb..',
            '..bbbbbbbbb..',
            '...bobobob...',
            '..obbbbbbbo..',
            '.gboooooobgs.',
            '.gbbbbbbbbgs.',
            '.gb.bbbbb.gs.',
            '..g.bbbbb..s.',
            '...bbbbbbb.s.',
            '...bbbbbbb.w.',
            '...bb...bb...',
            '...gg...gg...',
            '...gg...gg...',
            '...bb...bb...',
            '...bb...bb...',
            '..ooo...ooo..',
            '..ddd...ddd..',
            '.............'
        ],
        palette: {
            o: 0xd97706,           // Bronze crest & trim
            b: 0x78350f,           // Battered armor
            g: 0x4d7c0f,           // Skin
            y: { glow: 0xfde047 }, // Eyes behind visor
            s: 0xa8a29e,           // Gladius blade
            w: 0xfef3c7,           // Hilt
            d: 0x451a03            // Sandals
        }
    },

    clubs10: { // Dark Wizard
        pixelSize: 0.064,
        pattern: [
            '.....ddd.....',
            '....ddddd....',
            '...ddddddd...',
            '..dbdddddbd..',
            '..dbodddobd..',
            '..dbdooodbd..',
            '...ddddddd...',
            '..ddbbbbbdd..',
            '.ddbbbbbbbdd.',
            '.ddbbbbbbbdd.',
            'dd.bbbbbbb.oo',
            'dd.bbbbbbb.oo',
            '...bbbbbbb.o.',
            '...bbbbbbb...',
            '...ddddddd...',
            '...dd...dd...',
            '...dd...dd...',
            '..ddd...ddd..',
            '..ddd...ddd..',
            '..ddd...ddd..',
            '.............'
        ],
        palette: {
            d: 0x3b2618,           // Dark cloak
            b: 0x5c3a21,           // Inner robe
            o: { glow: 0xf97316 }  // Glowing orange eyes & magic orb
        }
    },

    clubsJ: { // Minotaur
        pixelSize: 0.069,
        pattern: [
            'w...........w',
            'ww.........ww',
            'www..bbb..www',
            '.wwbbbbbbbww.',
            '..bbybbbybb..',
            '..bbbbbbbbb..',
            '...bwwwwwb...',
            '.gbbbbbbbbbg.',
            'ggbbbbbbbbbgg',
            'ggbbobbbobbgg',
            'gg.bbbbbbb.gg',
            'gg.bbbbbbb.gg',
            '...bbbbbbb...',
            '...bb...bb...',
            '...bb...bb...',
            '...bb...bb...',
            '...bb...bb...',
            '..ddd...ddd..',
            '..ddd...ddd..',
            '..ddd...ddd..',
            '.............'
        ],
        palette: {
            w: 0xfef3c7,           // Curling horns & muzzle
            b: 0x78350f,           // Bull fur
            g: 0x5c3a21,           // Shaded muscle
            y: { glow: 0xf97316 }, // Burning eyes
            o: 0xf59e0b,           // Brass nose/belt ring
            d: 0x292524            // Hooves
        }
    },

    clubsQ: { // Ogre
        pixelSize: 0.074,
        pattern: [
            '.............',
            '...ggggggg...',
            '..ggggggggg..',
            '..ggygggygg..',
            '..ggggggggg..',
            '.gwgwggwgwgg.',
            '.ggggggggggg.',
            'ggggggggggggg',
            'ggbbbbbbbbbgg',
            'ggbbbbbbbbbgg',
            'ggbbbbbbbbbgg',
            'ggbbbbbbbbbgg',
            'gg.bbbbbbb.gg',
            '...bbbbbbb...',
            '...ggg.ggg...',
            '...ggg.ggg...',
            '...ggg.ggg...',
            '...bbb.bbb...',
            '..bbbb.bbbb..',
            '..dddd.dddd..',
            '.............'
        ],
        palette: {
            g: 0x4d7c0f,           // Thick green hide
            y: { glow: 0xfacc15 }, // Beady eyes
            w: 0xfef3c7,           // Tusks
            b: 0x78350f,           // Hide belt / tunic
            d: 0x451a03            // Heavy feet
        }
    },

    clubsK: { // Giant
        pixelSize: 0.1,
        pattern: [
            '....ggggg....',
            '...ggggggg...',
            '...gygggyg...',
            '...ggggggg...',
            '....ggggg....',
            '.gbbbbbbbbbg.',
            'ggbbbbbbbbbgg',
            'ggbbbbbbbbbgg',
            'ggbbbbbbbbbgg',
            'gg.bbooobb.gg',
            'gg.ooobooo.gg',
            '...bbooobb...',
            '...bbbbbbb...',
            '...bb...bb...',
            '...gg...gg...',
            '...gg...gg...',
            '...gg...gg...',
            '..ddd...ddd..',
            '..ddd...ddd..',
            '.dddd...dddd.',
            '.............'
        ],
        palette: {
            g: 0x65a30d,           // Mossy giant skin
            y: { glow: 0xf97316 }, // Glowing eyes
            b: 0x5c3a21,           // Tunic
            o: 0xd97706,           // Belt plates
            d: 0x292524            // Boots
        }
    },

    // =========================================================
    // SPADES — UNDEAD (blacks, greys, bone-whites, glowing teal)
    // =========================================================

    spades2: { // Spooky Fog — high, scattered wisps
        pixelSize: 0.059,
        pattern: [
            '....g...g....',
            '...g.g.g.g...',
            '..g...w...g..',
            '...ggwwwgg...',
            '.g..gwwww..g.',
            '..g.gwwwwwg..',
            '.g..gwtwwtwg.',
            '.g.gwwwwwg...',
            '..g..gwwwg...',
            '...g..g.g....',
            '.....g...g...',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............'
        ],
        palette: {
            g: { color: 0x55c8c4, opacity: 0.33 }, // Mostly faint, evaporating cyan mist
            w: { color: 0xc8fffb, opacity: 0.66 }, // Occasional denser wisps
            t: { glow: 0x00ffff }                  // Fully opaque glowing cyan eyes
        }
    },

    spades3: { // Slime — low, spreading floor blob
        pixelSize: 0.059,
        pattern: [
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.............',
            '.....ggg.....',
            '...ggwwwwwg..',
            '..gwwwwwwwwg.',
            '.gwwwwwwwwwgg',
            'gwwtwwwwtwwwg',
            'gwwwwwwwwwwwg',
            '.gwwwwwwwwwg.',
            '..ggggggggg..',
            '.............'
        ],
        palette: {
            g: { color: 0x55c8c4, opacity: 0.33 }, // Faint translucent cyan edge
            w: { color: 0xc8fffb, opacity: 0.66 }, // Translucent slime body
            t: { glow: 0x00ffff }                  // Fully opaque glowing cyan eyes
        }
    },

    spades4: { // Ghost — classic arcade ghost silhouette
        pixelSize: 0.059,
        pattern: [
            '.............',
            '.....ggg.....',
            '...ggwwggg...',
            '..gwwwwwwwg..',
            '.gwwwwwwwwwg.',
            '.gwwtwwwtwwg.',
            '.gwwwwwwwwwg.',
            'gwwwwtttwwwwg',
            'gwwwwtttwwwwg',
            'gwwwwwwwwwwwg',
            'gwwwwwwwwwwwg',
            'gwwwwwwwwwwwg',
            'gwwwwwwwwwwwg',
            'gwwwwwwwwwwwg',
            'gwwwwwwwwwwwg',
            'gwwwwwwwwwwwg',
            'gwwwwwwwwwwwg',
            'gwwwwwwwwwwwg',
            'gwwwwwwwwwwwg',
            'gggwwgggwwggg',
            '.............'
        ],
        palette: {
            g: { color: 0x55c8c4, opacity: 0.33 }, // Faint cyan outline
            w: { color: 0xc8fffb, opacity: 0.66 }, // Translucent spectral body
            t: { glow: 0x00ffff }                  // Fully opaque glowing cyan eyes
        }
    },

    spades5: { // Skeleton
        pixelSize: 0.059,
        pattern: [
            '.............',
            '....wwwww....',
            '...wwwwwww...',
            '..wwtwwwtww..',
            '...wwwwwww...',
            '....w.w.w....',
            '.....www.....',
            '..w..www..w..',
            '.w..w.w.w..w.',
            '.w..w.w.w..w.',
            '.w..wwwww..w.',
            '.w..w.w.w..w.',
            '....wwwww....',
            '.....w.w.....',
            '....w...w....',
            '....w...w....',
            '....w...w....',
            '...ww...ww...',
            '...ww...ww...',
            '.............',
            '.............'
        ],
        palette: {
            w: 0xe5e7eb,           // Bone white
            t: { glow: 0x2dd4bf }  // Teal eye sockets
        }
    },

    spades6: { // Zombie
        pixelSize: 0.059,
        pattern: [
            '.............',
            '....ggggg....',
            '...ggggggg...',
            '..ggtgggtgg..',
            '...ggdgdgg...',
            '...ggggggg...',
            '....ggggg....',
            '..ddddddddd..',
            '.ggdddddddgg.',
            '.g.ddddddd.g.',
            '.g.ddddddd.g.',
            '...ddddddd...',
            '...dd...dd...',
            '...dd...dd...',
            '...gg...gg...',
            '...gg...gg...',
            '...dd...dd...',
            '..ddd...ddd..',
            '..ddd...ddd..',
            '.............',
            '.............'
        ],
        palette: {
            g: 0x6b7280,           // Dead grey flesh
            d: 0x1f2937,           // Torn burial rags
            t: { glow: 0x2dd4bf }  // Teal eyes
        }
    },

    spades7: { // Ghoul
        pixelSize: 0.059,
        pattern: [
            '.............',
            '....ggggg....',
            '...ggggggg...',
            '..ggtgggtgg..',
            '...ggwwwgg...',
            '....ggggg....',
            '.w..ggggg..w.',
            'ww.gdddddg.ww',
            '.g.ddddddd.g.',
            '...ddddddd...',
            '...dd...dd...',
            '...gg...gg...',
            '...gg...gg...',
            '...gg...gg...',
            '...dd...dd...',
            '..w.w...w.w..',
            '.w.w.....w.w.',
            '.............',
            '.............',
            '.............',
            '.............'
        ],
        palette: {
            g: 0x4b5563,
            d: 0x111827,
            w: 0xf3f4f6,
            t: { glow: 0x2dd4bf }
        }
    },

    spades8: { // Wraith (skeletal lord)
        pixelSize: 0.064,
        pattern: [
            '.............',
            '....ggggg....',
            '...ggggggg...',
            '..ggtgggtgg..',
            '...ggwwwgg...',
            '....ggggg....',
            '.w..ggggg..w.',
            'ww.gdddddg.ww',
            '.g.ddddddd.g.',
            '...ddddddd...',
            '...dd...dd...',
            '...gg...gg...',
            '...gg...gg...',
            '...gg...gg...',
            '...dd...dd...',
            '..w.w...w.w..',
            '.w.w.....w.w.',
            '.............',
            '.............',
            '.............',
            '.............'
        ],
        palette: {
            g: 0x4b5563,           // Gaunt grey skin
            d: 0x111827,           // Shadowed loincloth
            w: 0xf3f4f6,           // Hooked claws & teeth
            t: { glow: 0x2dd4bf }  // Teal eyes
        }
    },

    spades9: { // Mummy
        pixelSize: 0.064,
        pattern: [
            '..w.w.w.w.w..',
            '...wdwdwdw...',
            '...wwwwwww...',
            '..wwtwwwtww..',
            '...wwwwwww...',
            '....ddddd....',
            '..ddddddddd..',
            '.ddwwwwwwwdd.',
            '.d.dwwwwwd.d.',
            '.d.dbdbdbd.d.',
            '.d..ddddd..d.',
            '...ddddddd...',
            '...dddbbdd...',
            '...dbdbbbd...',
            '..dbbbdbbbd..',
            '..dbbbdbbbd..',
            '.dbbbd.dbbbd.',
            '.............',
            '.............',
            '.............',
            '.............'
        ],
        palette: {
            w: 0xe5e7eb,           // Bone white & crown
            d: 0x1f2937,           // Dark tattered mantle
            b: 0x161212,           // Black cloak
            t: { glow: 0x2dd4bf }  // Teal eyes
        }
    },

    spades10: { // Flesh Golem
        pixelSize: 0.064,
        pattern: [
            '.....ddd.....',
            '....ddddd....',
            '...ddddddd...',
            '..d.ddddd.d..',
            '..d.t...t.d..',
            '..d..ttt..d..',
            '...ddddddd...',
            '..ddddddddd..',
            '.dddddddddd..',
            '.ddddddddddt.',
            'dd.ddddddd.tt',
            'dd.ddddddd.t.',
            '...ddddddd...',
            '...ddddddd...',
            '...dd...dd...',
            '...dd...dd...',
            '...dd...dd...',
            '..ddd...ddd..',
            '..ddd...ddd..',
            '..ddd...ddd..',
            '.............'
        ],
        palette: {
            d: 0x1f2937,           // Shadow robe
            t: { glow: 0x2dd4bf }  // Glowing teal eyes & spirit flame
        }
    },

    spadesJ: { // Vampire — faithful 13x21 pixel translation of the original Jack of Spades sprite
        pixelSize: 0.069,
        pattern: [
            '.............',
            '....BBBBB....',
            '.RRRBBBBBRRR.',
            'RRRRSSBSSRRRR',
            '.RRRSESESRRR.',
            'CCRRSSSSSRRCC',
            'CCCRSWSWSRCCC',
            'CCCBBBBBBBCCC',
            'CCCBBBWBBBCCC',
            'CCCBBBRBBBCCC',
            'CCCBBBWBBBCCC',
            'CCCBBBWBBBCCC',
            'CCCBBBWBBBCCC',
            'CCCBBBBBBBCCC',
            'CCCBBBBBBBCCC',
            'CCCBBBBBBBCCC',
            'CCCBBBBBBBCCC',
            'CCCBBBBBBBCCC',
            'CCCBBBBBBBCCC',
            'CCCBBBBBBBCCC',
            'CCCBBBBBBBCCC'
        ],
        palette: {
            C: 0x991b1b, // Crimson cape
            R: 0xdc2626, // Raised collar and cravat
            B: 0x09090b, // Black hair and formal suit
            S: 0xc2fdfb, // Pale skin
            W: 0xf8fafc, // Shirt and fangs
            E: { glow: 0xef4444 }  // Individual crimson eyes
        }
    },

    spadesQ: { // Necromancer (Ommadon)
        pixelSize: 0.074,
        pattern: [
        '.......RC....', //  0 tip of pointed red hood
        '......RRC....', //  1 pointed hood
        '...B.RRR.B...', //  2 upper spikes + hood
        '..B.BRRRB.B..', //  3 black spiky collar + hood
        '.B.BBRWRBB.B.', //  4 spiky collar + stud highlight
        'B.BBBRRRBBB.B', //  5 wide jagged collar
        '.BBBRESERBBB.', //  6 pale face + single-pixel glowing eyes in hood
        '..CBRSSSRBC..', //  7 giant arching cloak shoulders + face
        '.CCBBSSSBBCC.', //  8 arched cloak + dark collar points + chin
        'CCCCBRRRBCCCC', //  9 cloak folds + collar base
        'CCCCBCRCBCCCC', // 10 massive sleeves sweeping down
        'CCCCCBSBCCCCC', // 11 upper creepy hand curled in front
        'CCCCBSSSBCCCC', // 12 dark cuffs + grasping fingers
        'CCCCBCSCBCCCC', // 13 lower curled hand
        'CCCCCCCCCCCCC', // 14 deep cloak folds
        'CCCCCCBCCCCCC', // 15 shadow gap inside cloak
        'CCCCCCBCCCCCC', // 16 cloak sweeping to the floor
        'CCCCCCBCCCCCC', // 17 inner darkness
        'CCCCCCBCCCCCC', // 18 lower hem
        'CCCCCBBBCCCCC', // 19 floor shadow
        'CCCCCBBBCCCCC'  // 20 full-width cloak base on floor
        ],
        palette: {
            C: 0x991b1b, // Crimson cloak
            R: 0xdc2626, // Pointed red hood & inner highlights
            B: 0x09090b, // Black spiky collar, cuffs & deep shadow
            S: 0xc2fdfb, // Pale blue-tinted face & creepy hands
            W: 0xf8fafc, // Hood stud / fang highlight
            E: { glow: 0xefef44 } // Individual yellow glowing eyes
        }
    },

    spadesK: { // Lich King — floating undead monarch
        pixelSize: 0.079,
        pattern: [
            '..R...R...R..',
            '..RR.RRR.RR..',
            '..RRRRRRRRR..',
            '..CRCRERCRC..',
            '...WWWWWWW...',
            '..WWWWWWWWW..',
            '..WWEWWWEWW..',
            '...WWBWBWW...',
            '...WWWWWWW...',
            '....W.W.W....',
            'W...WWWWW...W',
            'WW..BWWWB..WW',
            '.W.BWWWWWB.W.',
            '..BBBW.WBBB..',
            '..BB.WWW.BB..',
            '..CCBBWBBCC..',
            '.CCCB.B.BCCC.',
            '.C.CB.B.BC.C.',
            '.B..C...C..B.',
            '....B...B....',
            '.............'
        ],
        palette: {
            C: 0x991b1b,           // Dark crimson tattered robes
            R: 0xdc2626,           // Big bright red crown
            B: 0x09090b,           // Deep black robe shadows & voids
            S: 0xc2fdfb,           // Unused; retained for palette consistency
            W: 0xf8fafc,           // White bony skull, ribs & reaching arms
            E: { glow: 0xef4444 }  // Individual crimson glowing eyes
        }
    },
    spadesA: {//Bone Dragon
        pixelSize: 0.06,
        pattern: [
            '................................',
            '................................',
            '...........I.....I..............',
            '..........IA.....I........QQAAA.',
            '.........IB.....IA......PQNNNN..',
            '.........IT...IIAA....PQNNNSS...',
            '.........PIIAIIBB...IIANNSSS....',
            '........IIIIIQBD.....ITAPSS.....',
            '.......AIIDDITBBtt...QANNAAS....',
            '......IIIDEDIIABD....PNANNNA....',
            '.....IDIIIIIIDBDttt..PNBNSSNA...',
            '.....IIIAINNTADtTD...PNNASSSS...',
            '.....I.I.NNNQADuutt..ANSBSS.....',
            '..C......NNIPB.TTD..ANNSBS......',
            '..CC.C..NNIQ..DttDTANNSSSB......',
            '.CcccC.INIP..QDDIITvNSS.SA......',
            '.CccC..PQP..TDIADDIINS...A......',
            '..CC........TIIIIADIA...........',
            '...........ttDIADDBDI.......QB..',
            '..........PtTIAIIBDIAP.....Qt...',
            '......PQQttt.ADDDDIDIB.....BT...',
            '.....QtTP.....D.AIAID......QB...',
            '.....BT.B....AIDIDIDBT......tT...',
            '......B.....PTAIDIDtBB.B....IB...',
            '...........QPTTPDPTTIBTB.P.QTt...',
            '..........QQT..B.BTIIDTBuPtQT....',
            '...........tt......IID.TttTt.....',
            '............BT......tB...........',
            '.........QBPPTB......BT..........',
            '........QBItB.......BITt.........',
            '...................Q.Q.P.........',
            '.................................'
    ],
    palette: {
        S: 0x464C5D, // Slate blue-grey
        N: 0x2D3441, // Dark navy
        D: 0x3F4347, // Dark grey
        C: 0x3DC9E6, // Cyan
        c: 0x69FCFC, // Light cyan
        E: 0x01FEFD, // Bright cyan eye
        I: 0xEDE7D5, // Pale ivory
        P: 0xDED2BB, // Light sand
        Q: 0xDFD3C0, // Warm sand
        T: 0x928269, // Dark tan
        A: 0xC7B79C, // Medium bone
        B: 0xC2B297, // Bone shadow
        t: 0xBBAB90, // Darker bone
        u: 0xB0A086, // Deep bone shadow
        v: 0xAEA99D  // Muted bone detail
    }
}


};
