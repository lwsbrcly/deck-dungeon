/**
 * All 26 unique Scoundrel monster sprites — 32x32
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
            '.......AADG.....................',
            '.....BBEDDGA....................',
            '....BDD...DAB.......G..G........',
            '...D.......DAD.....AHAHAA.G.....',
            '............DHD..GAHAAAAHBD.....',
            '............DBF..BIAAAIHBBBDG...',
            '.......GA...DEE.EBHBBHBBBEEE....',
            '.....BBBDE...ED.EBBBBBBBEBEED...',
            '...GABDDEE...DD.DEEBEBBEEEEDD...',
            '..BDD...DED..DDDDDDEEEEEEDDED...',
            '..BD.....DDDBBEBBBDDEEDDDDEED...',
            '.BD......DBHAHBEBBEDDDDBHDED....',
            '.BD......JBBBBJEEEEDDEBDBBD.....',
            '.B....EEDAKAKLEEDEDDDDDDDBB.....',
            '.D...GADDBBBBEEEDDDEBHD..DBB....',
            '.....BD.EMDDAAEDDHDEDBB...DBD...',
            '....BD..NMDDNBDDBBDD.DBB...DE...',
            '...DHD..NEENND..EBD...DB...DE...',
            '...BD...NE.ND...BD....DHD..DE...',
            '...BD...EE.O....BD.....DE...E...',
            '...D....E......DHD.....EB...DD..',
            '..BD...E...O...BD......EB....DD.',
            '..D............BD......EB.......',
            '..............BD........DB......',
            '..............AD.........D......',
            '.............CD.................',
            '................................'
        ],
        palette: {
            A: 0x683E32, // mauve/rose
            B: 0x653D33, // mauve/rose
            C: 0x674037, // mauve/rose
            D: 0x382425, // Dark mauve/rose
            E: 0x3B393E, // grey
            F: 0x3C3B3F, // grey
            G: 0xAA622C, // brown
            H: 0xA65F29, // brown
            I: 0xA6602C, // brown
            J: 0xE01E25, // red
            K: 0xFC4541, // Light red
            L: 0x9F2226, // red
            M: 0xCBB279, // Light orange/tan
            N: 0xF1DF9F, // Pale ivory/sand
            O: 0xD2DB72 // Light gold/yellow
        }
    },

    clubs4: { // Wolf
        pixelSize: 0.044,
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
        pixelSize: 0.044,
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
        pixelSize: 0.048,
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
        pixelSize: 0.048,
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
        pixelSize: 0.048,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '.........F......AAAB............',
            '.........F....AAAAABB...........',
            '........FAC..AAAAAAABB..........',
            '.......FA..CAABBAAAAB...........',
            '......FA....CBGGGAAAB...J.......',
            '......FA....ACHHBBAAAB..JMJ.....',
            '.....FA.....ABCHKHGAAB..MJJ.....',
            '.....FA.....AKICIIKABB.BCM......',
            '.....FA.....AIIICKKABBDBBB......',
            '...N.FA......BKIICBBBAADD.......',
            '..NNCCCCCCCCCCCCCCHHHBBBH.......',
            '...P.HHGBBHGBABIJJGHHBBBHG......',
            '.....HGGBBGGBBABBCBGGBBBG.......',
            '.....AA.....BEAACEABBBDD........',
            '.....FA.......BCAEEABBD.........',
            '.....FA.......CAAAEEEED.........',
            '......FA.....C.LOOOLLL..........',
            '......FA....C.AABBBBBB..........',
            '.......FA..C.AAAADAAABB.........',
            '........FAC..EDADDDADD..........',
            '.........F..EEEDD..DEED.........',
            '.........F..EEDD...DDEDD........',
            '............DDD.....DDDB........',
            '............AAB......AAE........',
            '............EEE.......EEE.......',
            '...........AAAE.......AAE.......',
            '................................'
        ],
        palette: {
            A: 0x815028, // brown
            B: 0x683F25, // brown
            C: 0xC6A477, // Light orange/tan
            D: 0x4A2E26, // mauve/rose
            E: 0x4F3019, // brown
            F: 0xAB6D3C, // orange/tan
            G: 0xD0895F, // Light orange/tan
            H: 0xF8BB88, // Light orange/tan
            I: 0x373737, // grey
            J: 0xE9DEC2, // Pale ivory/sand
            K: 0x1A1A19, // Black
            L: 0x6D311A, // red
            M: 0xA58762, // orange/tan
            N: 0xD7D8D2, // Pale grey
            O: 0x874022, // red
            P: 0xAEB1B1 // Light grey
        }
    },

    clubs9: { // Gladiator
        pixelSize: 0.05,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '...........IIHI.....KK..........',
            '...........IIHIHI...JKK.........',
            '............IIHHIH..JJK.........',
            '.............ABBHH...JJK........',
            '............AGAABHH...JJK.......',
            '...........AGAGAABH....JJK......',
            '..........AGGGAAABH.....JKM.....',
            '.........ABBBBGGAB.......MM.....',
            '..........BLALLBBB......MDDD....',
            '..........ALALGABAB......DFD....',
            '..........AGLGAABCAGA...CEFCM...',
            '......GGB..GLGABFCAAABDCECC.M...',
            '.....GBBAB.DDBBFDECBBDDECC......',
            '....GBAABABDFDDDEEDFFFFFC.......',
            '...GBGAAABABFDDEEDDFF...........',
            '...GBAOBABAB.FEEFFFF............',
            '...ABAABABAB..CDDDFF............',
            '...ABAAAABAB..CEEECC............',
            '....ABAABAB..ECCCCCNC...........',
            '.....ABBAB..ENECECENCC..........',
            '......AAB..DDNECEPENFC..........',
            '..........DDDFCEENEFDF..........',
            '..........EDF..EE..FDFC.........',
            '..........EEC.......CCE.........',
            '..........CCF........CCC........',
            '.........DEDC........FDF........',
            '........CCCCC........CCC........',
            '................................'
        ],
        palette: {
            A: 0xCF8F42, // orange/tan
            B: 0x98642B, // brown
            C: 0x6E4124, // brown
            D: 0xFABC89, // Light orange/tan
            E: 0x985731, // brown
            F: 0xDA8B64, // Light orange/tan
            G: 0xEDB56A, // Light orange/tan
            H: 0x99262C, // red
            I: 0xC83838, // red
            J: 0x95999D, // Light grey
            K: 0xD1D1D1, // Pale grey
            L: 0x583A22, // brown
            M: 0xA06B43, // brown
            N: 0x852A2A, // red
            O: 0xF7D192, // Light orange/tan
            P: 0x7B3926 // red
        }
    },

    clubs10: { // Dark Wizard
        pixelSize: 0.048,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '..............AAAA..............',
            '............AAAAAAAA............',
            '...........AAAAAAACAA....CC.....',
            '......H....ADDDAAACB....CDDC....',
            '..........ABDDDDAACC....CDCB....',
            '....H.....ABGDDGDACCC....CB.....',
            '.....GG...ABJFFJCDACC....B......',
            '....GKHG..ABEEEIDDACC.....B.....',
            '....GHHG...AEDDEDDABC.....B.....',
            '.....GG....BDEEDDABAAA...C......',
            '..........AAEEEEDCAABBB..B......',
            '....F.F...BBDEEDDABBAACAAB......',
            '.....FFFAACCDEEDCBCCCAAAFFF.....',
            '.......BAAACCEDDCAACBCAABFF.....',
            '.......BAACCBDDCAAACBCCABB......',
            '.......BAC.BBACAAACBBBCABI......',
            '........C..BBBBBBBBCBB.CBI......',
            '..........ABBABCBACCCB...I......',
            '.........ABBAABABAACCB...B......',
            '........ABBBAABACBAACC..C.......',
            '.......ABBBAAAAAABAACC..C.......',
            '......ABBBBAACACAAAACCC.B.......',
            '......A..BBAACACCACAACC.B.......',
            '...........AACAACAACACC.B.......',
            '..........CCAACAACCAAACCB.......',
            '..........BBBBAAAAABBBB.B.......',
            '................................'
        ],
        palette: {
            A: 0x613D22, // brown
            B: 0x3F2715, // Dark brown
            C: 0x50301B, // brown
            D: 0x1C1C1A, // Black
            E: 0x2E2E2E, // Dark grey
            F: 0xF3B481, // Light orange/tan
            G: 0xCB3032, // red
            H: 0xFE5253, // Light red
            I: 0x523627, // brown
            J: 0xFBEEBA, // Pale ivory/sand
            K: 0xFD906A // Light red
        }
    },

    clubsJ: { // Minotaur
        pixelSize: 0.054,
        pattern: [
            '................................',
            '................................',
            '................................',
            '..........D.......D.............',
            '.........DH........D............',
            '.........DD........DH...........',
            '.........HDDDABBDDDDH...........',
            '..........HHAAAADDHH............',
            '...........AAAAABHC.............',
            '.I..K.G...BABAACBBAAC...........',
            '.IG.GGGG...CACNBABCCB...........',
            '.IGGLGGG..JJJAAAABBBBBB.........',
            '.IGGGGL...CJCJAAACBBBAAB........',
            '.IGG.EE...OPBCACCBBBAAAAB.......',
            '..IG..E....AAACCBBAABAAABB......',
            '...I..KE....CCBBBAAAAAABBA......',
            '......KE....ABAAAAAAACAAAAB.....',
            '......AAA..AACAABAAACBCAAAAB....',
            '......ABABABABCBABBBBBC.BAAB....',
            '......AACBAABB.ABAABBB..AABB....',
            '.......BEBBBB..BABBBBF..BAB.....',
            '........E.....FFEEEFFF.AAAB.....',
            '........KE...AAEFFFEFFFBAAB.....',
            '............AAAFEFEFBBF.BB......',
            '...........AAABCEEEFAAB.........',
            '...........AABBBFEFBAAAB........',
            '............BBC..E..AABBB.......',
            '.............BBB.....BBBB.......',
            '............AAB........BB.......',
            '...........DAAB.......AAAB......',
            '..........DHDH........DMDM......',
            '................................'
        ],
        palette: {
            A: 0xA7482D, // red
            B: 0x843320, // red
            C: 0x5D2518, // mauve/rose
            D: 0xE8CB94, // Light orange/tan
            E: 0x7B4D2D, // brown
            F: 0x4D2C1D, // brown
            G: 0x8E97A0, // Light blue
            H: 0xC2A16C, // Light orange/tan
            I: 0xB6BDC3, // Light grey
            J: 0xCA6848, // red
            K: 0x9E6939, // brown
            L: 0x6C737E, // blue
            M: 0xB58750, // orange/tan
            N: 0xF2552A, // red
            O: 0xE19A47, // Light orange/tan
            P: 0xEAB730 // gold/yellow
        }
    },

    clubsQ: { // Ogre
        pixelSize: 0.058,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '.............AAAB...............',
            '............AAAABB..............',
            '...EE......AAAAAABAA............',
            '..EEEC....AABADDAABA............',
            '..EECC.....DADHAABADB...........',
            '..CEECC....ABAAABADBBBBB........',
            '..CEECC...GAAAGAADBBAAABB.......',
            '...CEEC...GGDDGDADBAAAAAB.......',
            '...CEEC...AAAAAADBAAAAAABB......',
            '....CEE....DDDDDBAAABAABBAB.....',
            '....CCE....BDBBBAAAAADAAAAB.....',
            '.....CEC..BBDAABAAAADDAAABAB....',
            '......CAA.BBDBBABBBBBBDBBAAB....',
            '.....ABABAABDAAAAAABBBD.AAAB....',
            '.....BBDBBBBBAAAAAAABBD.AABB....',
            '.....AADBBB.BAAAAAAABBDAAAB.....',
            '......BCC...BAABAAABBFABAAB.....',
            '.......EC...CFBBBBBFFFBAAAB.....',
            '...........CCCFFFFFCCFFBBB......',
            '..........AAAFCFCFCCFBBF........',
            '..........AAABCCFCCFBAAB........',
            '..........BABB.CCCF.BAABB.......',
            '...........BBB..C....BBBB.......',
            '...........BBB.......BBBB.......',
            '..........AAAB........BAAB......',
            '.........ABABB........ABAB......',
            '................................'
        ],
        palette: {
            A: 0x5D7430, // green
            B: 0x3A4D20, // green
            C: 0x532F15, // brown
            D: 0x2A3A16, // Dark green
            E: 0x7A4920, // brown
            F: 0x392615, // Dark brown
            G: 0xEEE3A6, // Pale ivory/sand
            H: 0xFAB225 // orange/tan
        }
    },

    clubsK: { // Giant
        pixelSize: 0.07,
        pattern: [
            '................................',
            '................................',
            '................................',
            '.......................HAA......',
            '.....................IHFAAA.....',
            '............AAAA....HFFFFAA.....',
            '...........AAAEAE...FHFHEEE.....',
            '...........CACCEEE..HHAEI.......',
            '...........CCCACEE...AEIMI......',
            '...........EDECCEC......MM......',
            '...........CDCCDECAJJJ...MI.....',
            '...........AAACAEDHJNNL..ICC....',
            '..........HACCAAEDJJNJJL.CDCC...',
            '.........HHAAAAEDDJJJJLL.DDCC...',
            '.........HBBAEEDDABLLLCCBBDII...',
            '.........DABBADDABBAADCCBBAIMI..',
            '........CCDBBBAABBBBADDCBBA.II..',
            '.......BCCCABBBABBBAAEDDDAA.....',
            '.....CCBBDDDABBBBAABAA..DD......',
            '....CDCDBAD.BBBBBBBAAA..........',
            '....CCDDAA...EAAABAAEE..........',
            '....CCDD....BAEFFEEEAA..........',
            '.....DD....BBBAAAAABAAA.........',
            '...........GGBBABBBBEAA.........',
            '..........KKKEBBBBBEGGG.........',
            '..........KKGGGBBBEGKKG.........',
            '..........GKGG.....GKKGG........',
            '..........FAFF......GGGF........',
            '..........AFA........FFA........',
            '.........FFAA.........AAA.......',
            '........FFFFA.........FFFA......',
            '................................'
        ],
        palette: {
            A: 0x61351C, // brown
            B: 0x834C26, // brown
            C: 0xE99B6B, // Light orange/tan
            D: 0xD17949, // orange/tan
            E: 0x4A2814, // Dark brown
            F: 0x975A2E, // brown
            G: 0x573820, // brown
            H: 0x784322, // brown
            I: 0x572E10, // brown
            J: 0x89929B, // blue
            K: 0x785132, // brown
            L: 0x6D757F, // blue
            M: 0x7E4419, // brown
            N: 0xB7C0C7 // Light grey
        }
    },
    clubsA: { // Dragon
        pixelSize: 0.062,
        pattern: [
            '................................',
            '................................',
            '...........D.....D..............',
            '..........DE.....D........AAAAB.',
            '.........DE.....DE......AABBBB..',
            '.........DB...DDEE....AABBCCC...',
            '.........BAABDDEE....DABCCAA....',
            '........AAAAABEB.....ACCCAAA....',
            '.......AAAFFCABBBB....AFFAAA....',
            '.......BAFJFAAAAB.....AFAHHA....',
            '.....ACAAAAAAABBCBB...AHAAAHA...',
            '.....ACAAAFFAAACBB....AFAAAAC...',
            '.....A.DFFFAACBBCCB..ACCHAA.....',
            '..G.....FCFAABECACC.ACCAHA......',
            '..GG.G..FCAABEEEAACCCCAAAC......',
            '.GIIIG.DFDA..EEDAAABCCAAAC......',
            '.GIIG...AA...DDEAAAABC...B......',
            '..GG........DEEDAAAAB...........',
            '...........BDDDDABAAA.......AB..',
            '..........CBEDDECCBAAA.....AB...',
            '......AAAACBDDDBBBAAAB.....AB...',
            '.....ABCA...DDBABAAABCC....AAB..',
            '.....E..E...EDBBDBABCCC.....AB..',
            '...........ABDDDBDBBAACCB..AAB..',
            '..........AABEDDEBBAAACBCCAACB..',
            '..........AACBEEEEBAAACBCCCCE...',
            '..........ACCBBBEEBAACCBEEEE....',
            '...........BCC.....CCCC.........',
            '.........BBCCC......BCC.........',
            '........DBAAC......BCACC........',
            '...................DBDBE........',
            '................................'
        ],
        palette: {
            A: 0xD02A24, // red
            B: 0x841A20, // red
            C: 0x901920, // red
            D: 0xEDCD80, // Light gold/yellow
            E: 0xCA9A59, // orange/tan
            F: 0x5B191F, // mauve/rose
            G: 0xEB5620, // red
            H: 0x63161F, // red
            I: 0xFCB01F, // orange/tan
            J: 0xF4811A // orange/tan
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
        pixelSize: 0.044,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '............AAAC................',
            '...........ADDAAC...............',
            '..........ADDAACCB..............',
            '..........AAAAABCB..............',
            '..........FAAFBABB..............',
            '..........ABAAABB...............',
            '...........AABEHEBB.............',
            '............EEABBCBB............',
            '...........AAAEECBAAB...........',
            '............BEECBAAACB..........',
            '...........CABBBAABAAC..........',
            '...........CBACAACEBCAC.........',
            '......DDDCAABCACCBBAAAC.........',
            '.....DBBDBECCECCDDDBACCB........',
            '......B.D.ECB.CDBDBEECBCC.......',
            '..........BC..GBCDBBECB..A......',
            '...........C..GBBBBBBEDC........',
            '.............CAABBABBB..........',
            '.............ACAABAABCCC........',
            '.............A.CAACAAB..DD......',
            '..............D.AACCAAA.........',
            '.................AA...AA........',
            '...................DD...........',
            '................................',
            '................................',
            '................................',
            '................................'
        ],
        palette: {
            A: 0xCDD9E9, // Pale blue
            B: 0x92A5BD, // Light blue
            C: 0xB4C6D7, // Light blue
            D: 0xDFE7F2, // Pale blue
            E: 0x6A7D95, // blue
            F: 0x03FCFD, // cyan
            G: 0x9EAEC7, // Light blue
            H: 0xA9B8CF // Light blue
        }
    },

    spades5: { // Skeleton
        pixelSize: 0.044,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '.............AAAAAB.............',
            '............AAAAAAAB............',
            '............AAAAAABB............',
            '............CAACCABB............',
            '............CAAFCABB............',
            '............ACAAAAC.............',
            '.............AAACB..............',
            '...EE........CACCBCDED..........',
            '...DEE.......AAABCBDEDD.........',
            '....DEE......DCCBBCCDDB.........',
            '.....DEE.....BCAAAABC.BA........',
            '......DEE....B.CAACCB..AA.......',
            '.......DEED.AB.A.CAAB..AB.......',
            '........DDCAB.....C....AB.......',
            '........DCAB....A.BCA..AB.......',
            '.........ABC....ACCAB.AAA.......',
            '...........D...ABAABB..AB.......',
            '..............AB....A...........',
            '.............AB.....AA..........',
            '.............EB.....AED.........',
            '.............ED......DD.........',
            '.............ED.......DD........',
            '............AAB.......BB........',
            '...........AABB......AAB........',
            '................................'
        ],
        palette: {
            A: 0xE3D6C5, // Pale orange/tan
            B: 0xC0AF91, // Light orange/tan
            C: 0x352C23, // Dark brown
            D: 0xA2562F, // brown
            E: 0xB96738, // orange/tan
            F: 0x55DBD4 // Light cyan
        }
    },

    spades6: { // Zombie
        pixelSize: 0.048,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '.............HHC................',
            '............HHHAACC.............',
            '...........HAHAAHHC.............',
            '...........AAAAAACCC............',
            '...........AAAFFACAA............',
            '...........GCAFLFAGA............',
            '...........AAHAGAGG.............',
            '............AAAAFGCCH...........',
            '....AA......ACCAGFCHBB..........',
            '...FFFA.....BAAAFFCBBBB.........',
            '.....FAAAAABBBBCFCBBBBBB........',
            '....G.KKGGAGCCBBCBBBCBGA........',
            '..........BCC.BBBBBBCCGAA.......',
            '...........C...CCBFFCC.AG.......',
            '...............BBCBFCC.AA.......',
            '...............BDBBBCC.AA.......',
            '...............DEDBCDC.AAA......',
            '..............EEEDDEED.AAA......',
            '.............EEED..EED..A.......',
            '.............AED...EMD..........',
            '.............EED...EADD.........',
            '.............EID....DDID........',
            '.............II.....D.IDD.......',
            '............NDD.......DDD.......',
            '...........JJJD......JJD........',
            '................................'
        ],
        palette: {
            A: 0xA7C3D4, // Light cyan
            B: 0x333C45, // blue
            C: 0x242B33, // Dark grey
            D: 0x332E2A, // Dark grey
            E: 0x3E352C, // brown
            F: 0x6B8FA2, // cyan
            G: 0x87A7BB, // Light cyan
            H: 0x2E353D, // grey
            I: 0x81796E, // orange/tan
            J: 0x575048, // grey
            K: 0x8FAFC4, // Light cyan
            L: 0xEEECC2, // Pale ivory/sand
            M: 0x7599AC, // cyan
            N: 0x787066 // brown
        }
    },

    spades7: { // Ghoul
        pixelSize: 0.048,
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
            '........AAAA....................',
            '......AAAAAAB..A................',
            '......AAAAABBAA.................',
            '.....AAAAABBAAB.B.B.............',
            '.....BFABFBAABABAAABA...........',
            '.....AABAAAAAABAAAAAA...........',
            '......AAAABABBBBAAAAAB..........',
            '......CBCBBABABAAAAABAB.........',
            '........BBAABBAAAABAAAA.........',
            '.......CBCABBAABAABBBAAD........',
            '.......AAA.BBBBBAABBBBDDE.......',
            '...........BB...AAADDDEEE.......',
            '..........AGB...DAADDEEBE.......',
            '........AABB...BAAADDEBAB.......',
            '.....AAAAB....BAAABDEEAAB.......',
            '....CABBA.....AAAB..E.AAAA......',
            '....C.B.C..AAAAABBB....AAAAA....',
            '....C.C...ABAAA..HBB......BA....',
            '.........C.ABA...BBB......AA....',
            '.........C.C.C.BBBB.....ABAA....',
            '...........C.C..................',
            '................................'
        ],
        palette: {
            A: 0x919F8D, // Light green
            B: 0x677265, // grey
            C: 0xF3E8C5, // Pale ivory/sand
            D: 0x4A3422, // brown
            E: 0x593E28, // brown
            F: 0xF43E3F, // Light red
            G: 0x7E8A7B, // grey
            H: 0x717D6D // grey
        }
    },

    spades8: { // Wraith (skeletal lord)
        pixelSize: 0.05,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '...........B.......A............',
            '..........BA..IA...BA...........',
            '..........BA.IAAAA.BA...........',
            '..........AABIABBABAA...........',
            '...........BIBBIBAAA............',
            '...........ADBADDBAA............',
            '...........ANBGNDBAA............',
            '...........BHDHHBAAA............',
            '...........BDHHGBAADIA..........',
            '...DD......BDDGDBAJIOIA.........',
            '...DKD.......HHGDJFBBBAA........',
            '....DKD.....BAFJJEFJBBBJ........',
            '.....DKD....AAFFEEGGDCGG........',
            '......DKD....GCEEHJJGCLHL.......',
            '.......DDDK.BHCHCGHGCCLIB.......',
            '........DKDBAA.CCCGCCCCBA.......',
            '........KDBAA..CEEEFFCCAAP......',
            '.........BAD...EFFFFFCBBBCE.....',
            '...........D..EEFEFEFFCBACFL....',
            '.............CHCEFECEFCCCC.L....',
            '............IBGCEEECHCFCCC......',
            '............BBC.EEECIBCCM.L.....',
            '.............AA.M.E.BBA.M.......',
            '.............BA...M..AA.........',
            '............BAA.......AA........',
            '...........BBAA......BBA........',
            '................................'
        ],
        palette: {
            A: 0x3C434E, // blue
            B: 0x697586, // blue
            C: 0x202430, // Black
            D: 0x1D1E23, // Black
            E: 0x404C5F, // blue
            F: 0x2C3343, // blue
            G: 0xBDAD93, // Light orange/tan
            H: 0xDDD1C1, // Pale orange/tan
            I: 0x8E9CAB, // Light blue
            J: 0x1C1F28, // Black
            K: 0x78442C, // brown
            L: 0x333B4D, // blue
            M: 0x4E7C93, // cyan
            N: 0x00FAFC, // cyan
            O: 0x57616D, // blue
            P: 0x394558 // blue
        }
    },

    spades9: { // Mummy
        pixelSize: 0.054,
        pattern: [
            '................................',
            '................................',
            '................................',
            '..............J.................',
            '............J.H.F.G.............',
            '............H.H.F.G.............',
            '............HGHGF.G.............',
            '............HJHFFKG.............',
            '............FJFFFGG.............',
            '............AABBBAA.............',
            '............BBAAAAA.............',
            '............IAILIBC.............',
            '............BBBCCBA.............',
            '............ABBBBCC.............',
            '....BB.......IICBACABA..........',
            '...BCCB.....ABBBACABABA.........',
            '.....CABABABAACCCABABBBB........',
            '....C.BCCBCACCAABBABCCBAA.......',
            '.........A....ABBAAAC.CBB.......',
            '.........A.....AABBBA..AC.......',
            '................CAACC..BA.......',
            '...............DEEEEDD.AC.......',
            '...............EDDDDDDBBBA......',
            '..............ABEDEDCD.BAA......',
            '.............ABAEEEDCC..A.......',
            '.............BAC.EE.AA..........',
            '.............AC..E..BBC.........',
            '.............BA.....ACAC........',
            '.............AC.....A.CAA.......',
            '............BBA.......AAC.......',
            '...........BBAC......BBA........',
            '................................'
        ],
        palette: {
            A: 0xC4B397, // Light orange/tan
            B: 0xE5D8C5, // Pale orange/tan
            C: 0x91755A, // orange/tan
            D: 0x5B4125, // brown
            E: 0x916734, // brown
            F: 0xE8B31F, // gold/yellow
            G: 0xAB7F16, // gold/yellow
            H: 0xF4C638, // Light gold/yellow
            I: 0x30281D, // Dark brown
            J: 0xFED34E, // Light gold/yellow
            K: 0xC49218, // gold/yellow
            L: 0x01FCFA // cyan
        }
    },

    spades10: { // Flesh Golem
        pixelSize: 0.054,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '...........EEEEEE...............',
            '..........EAEAEAEE..............',
            '...........HAAAABE..............',
            '..........AAHAAABEEDD...........',
            '...........GAGKBBABEDDD.........',
            '...........AGAAABABEDDAAA.......',
            '..........AAAAABBBBDDAAAHB......',
            '.........AAGGGAABLBDDAAHAB......',
            '.........AAAAAAGBBDDDAAAABB.....',
            '.........BADEGGBBADDDBBBAAAB....',
            '........AAADDABBADDDDEBAAAAB....',
            '...AAA.ABAADDAABAADDDEEAABAAB...',
            '..AABABAABBBDAABAADEBEEEBAAAB...',
            '..ABGAGBAABBDEBBBBDDEEE.AAAHB...',
            '..AAAGBBBBB.DEBABAADDEE.AAHAB...',
            '..ABBGBBBB..E.EAAAADECEBAAABB...',
            '...BBB........CCCCCDCCAAAAAB....',
            '.............FFFCFFFCCABAAAB....',
            '............FFFFCCCFFFCAAAAB....',
            '...........FAFFCC..FFFCBBBB.....',
            '...........FBFCC...FFFFC........',
            '...........FFFC.....FBCCC.......',
            '...........FJCC.....CCCCC.......',
            '............JJC......CCJCC......',
            '...........CCCC.......CCCC......',
            '..........IIICC.......IIIC......',
            '................................'
        ],
        palette: {
            A: 0x9EBDD1, // Light cyan
            B: 0x7196AB, // cyan
            C: 0x362E27, // Dark grey
            D: 0x313843, // blue
            E: 0x28303A, // Dark blue
            F: 0x443B31, // brown
            G: 0x54798C, // cyan
            H: 0x45515F, // blue
            I: 0x584F48, // grey
            J: 0x81786E, // orange/tan
            K: 0xF3EECF, // Pale ivory/sand
            L: 0x5C6670 // blue
        }
    },

    spadesJ: { // Vampire
        pixelSize: 0.05,
    pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '.............GGGFF..............',
            '............GGGFFFF.............',
            '...........GCGCCCGFF............',
            '...........CCCCCCFFF............',
            '...........GCCCFCFFC............',
            '...........CNCFNCFCC............',
            '...........CCICCCCCOHH..........',
            '..........HHCCCCICHHH...........',
            '....CC.....HCFFCCIHHK...........',
            '....CIC.....MCCCIHHKEEE.........',
            '...C.IICA..HHMMPLHKEEEEE........',
            '....I.CCAAAAFABLLABAAAAA........',
            '.......BBAABBBABLBGGBBAAA.......',
            '.........BBBDDAABGGGBDBAAE......',
            '............EDDABGGBBDDAAEEE....',
            '.............DDABGAABDDCCKEEE...',
            '.............EAABBAABDCCCDDEEE..',
            '.............AFBAABBBBDCCDDDEE..',
            '............AAAABBAAABDDDDDJJE..',
            '............AAABDDBAABDJDJ..JE..',
            '............AAB.DDDAABBDJ....E..',
            '............AAB.JJ.DBBB.........',
            '............AAB......BBB........',
            '............BBB.......BB........',
            '..........AAABB......AAB........',
            '................................'
        ],
        palette: {
            A: 0x242731, // Dark grey
            B: 0x181A20, // Black
            C: 0xA5C1D4, // Light cyan
            D: 0x651E3D, // mauve/pink
            E: 0x93325B, // mauve/pink
            F: 0x1C1F26, // Black
            G: 0x23282E, // Black
            H: 0xA23B66, // mauve/pink
            I: 0x7397AC, // cyan
            J: 0x671C40, // mauve/pink
            K: 0x6E2246, // mauve/pink
            L: 0xE9ECF1, // Off-white
            M: 0x822C51, // mauve/pink
            N: 0xFD1316, // red
            O: 0x77274C, // mauve/pink
            P: 0xCCD6DD // Pale grey
        }
    },

    spadesQ: { // Necromancer
        pixelSize: 0.05,
        pattern: [
            '................................',
            '................................',
            '................................',
            '................................',
            '................................',
            '..............AAAA..............',
            '............AAAAAAAA............',
            '...........AAAAAAACAA....FF.....',
            '......H....AKKKAAACB....FDBF....',
            '..........ABDDDKAACC....FBKG....',
            '....H.....ABBDDHBACLC....FG.....',
            '.....HH...ABDBDDDAACC....N......',
            '....HMMH..ABBDDKBBACC.....N.....',
            '....HMMH...ABBKBKBABC.....G.....',
            '.....HH....BADDKBABEEE...F......',
            '..........EECBBBBLEEBBB..G......',
            '....I.I...BBEEBBEEBBAACAAG......',
            '.....IIIAACCBBEEBBCCCAAAIII.....',
            '.......BAAACCABBCAACBCAABII.....',
            '.......BAALCBAAAAAACBCCABG......',
            '.......BAC.BBACAAACBBBCABF......',
            '........C..BBBBBBBBCBB.LBF......',
            '..........ABBABCBACCCB...F......',
            '.........ABBAABABAACCB...G......',
            '........ABBBAABALBAACC..F.......',
            '.......ABBBAAAAAABAACC..F.......',
            '......ABBBBAACACAAAACCC.G.......',
            '......A..BBAACACCACAJCC.G.......',
            '...........JJCAJCAACACC.G.......',
            '..........CCAALJJCCAAALLG.......',
            '..........BBBBAJJJJBBBB.G.......',
            '................................'
        ],
        palette: {
            A: 0x363C48, // blue
            B: 0x1C1F26, // Black
            C: 0x272A33, // Dark grey
            D: 0xDFD2C2, // Pale orange/tan
            E: 0x404652, // blue
            F: 0x443123, // brown
            G: 0x332115, // Dark brown
            H: 0x01FDFE, // cyan
            I: 0xE5D8C7, // Pale orange/tan
            J: 0x343C45, // grey
            K: 0xC3B298, // Light orange/tan
            L: 0x262B31, // Dark grey
            M: 0x69FEFD, // Light cyan
            N: 0x312017 // Dark brown
        }
    },

    spadesK: { // Lich King — floating undead monarch
        pixelSize: 0.054,
        pattern: [
            '................................',
            '................................',
            '..........I.....................',
            '..........M..I..................',
            '........I.ML.I.L................',
            '........IBICBICL................',
            '........IMIIIILL................',
            '........BBIBBCCC................',
            '........EBBBEBCC..J.............',
            '........ENBNEBCC.JE.............',
            '........BBEBBBCAEJEEE...........',
            '........EBBBECAAJEEEJJ..........',
            '......EEEBEBECADJEEJEE..........',
            '.......EEEBEEBADJJJAAA...FFF....',
            '..BB....EEBBBADDAAAADDAFFFFFF...',
            '.B.CB....CDFACFACACAAADDFAA..O..',
            '..CCBBBBCC.DBBBBACBAAAAAAAA.....',
            '.C..BCCCC..FFBABBABCAAAAA.......',
            '...B........DAAAABBC..AAAAA.....',
            '.............DDBBCCAA...........',
            '..........BBBBBCCAAAAA..........',
            '.........B.BBBCAAAADAAA..AA.....',
            '..........B.BCAAADADDDAAA.......',
            '............C.DAADDADDDDH.......',
            '..............DDADDDAHHHHHGGG...',
            '..............FDDADKKKHHHGG..GG.',
            '...............FKAHHFFKHGG......',
            '................FDK..HHGGGG.....',
            '...................O...GG..GG...',
            '................................',
            '................................',
            '................................'
        ],
        palette: {
            A: 0x5D1E3D, // mauve/pink
            B: 0xE1D6C4, // Pale orange/tan
            C: 0xC5B699, // Light orange/tan
            D: 0x842D53, // mauve/pink
            E: 0x242B35, // Dark grey
            F: 0x8A2E55, // mauve/pink
            G: 0xBBC8D4, // Pale blue
            H: 0x90A6B9, // Light blue
            I: 0xC3D0D9, // Pale cyan
            J: 0x404A56, // blue
            K: 0x872F52, // mauve/pink
            L: 0x97AAB9, // Light blue
            M: 0xECEEF3, // Off-white
            N: 0x00FCFC, // cyan
            O: 0x8B3359 // mauve/pink
        }
    },
    spadesA: {//Bone Dragon
        pixelSize: 0.06,
        pattern: [
            '................................',
            '................................',
            '...........A.....A..............',
            '..........AD.....A........CCDDD.',
            '.........AD.....AD......CCMMMM..',
            '.........AG...AADD....CCMMMOO...',
            '.........CAADAADD...AADMMOOO....',
            '........AAAAACDN.....AGDCOO.....',
            '.......DAANNAGDDEE...CDMMDDO....',
            '......AAANJNAADDN....CMDMMMD....',
            '.....ANAAAAAANDNEEE..CMDMOOMD...',
            '.....AAADAMMGDNEHN...CMMDOOOO...',
            '.....A.A.MMMCDNHEEE..DMODOO.....',
            '..L......MMACD.HHN..DMMODO......',
            '..LL.L..MMAC..NEENGDMMOOOD......',
            '.LKKKL.AMAC..CNNAAGIMOO.OD......',
            '.LKKL..CCC..GNADNNAAMO...D......',
            '..LL........GAAAADNAD...........',
            '...........EENADNNDNA.......CD..',
            '..........CEGADAADNADC.....CE...',
            '......CCCEEE.DNNNNANAD.....EG...',
            '.....CEGC.....NBDADAN......CE...',
            '.....DG.D....DANANANEG......EG..',
            '......D.....CGDANANEEE.E....AE..',
            '...........CCGGCNCGGAEGE.C.CFE..',
            '..........CCG..D.DGAANGEHCECG...',
            '...........HE......AAN.GHEGE....',
            '............EG......HE..........',
            '.........CECCGE......EG.........',
            '........CDAEE.......DAGE........',
            '...................C.C.C........',
            '................................'
        ],
        palette: {
            A: 0xEDE6D5, // Pale ivory/sand
            B: 0xF6F3EB, // Off-white
            C: 0xDFD3BE, // Pale orange/tan
            D: 0xC6B69B, // Light orange/tan
            E: 0xBDAD92, // Light orange/tan
            F: 0xBFB19D, // Light orange/tan
            G: 0x93826A, // orange/tan
            H: 0xA79881, // Light orange/tan
            I: 0x78736A, // grey
            J: 0x01FBF9, // cyan
            K: 0x67FBFB, // Light cyan
            L: 0x3DCAE6, // cyan
            M: 0x2C3441, // blue
            N: 0x404348, // grey
            O: 0x464C5E // blue
        }
    }
};
