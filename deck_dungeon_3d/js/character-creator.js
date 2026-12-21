// Character creator ported directly from the original /3d/index.html implementation.
// The original option data, weighted name generator and 64x64 portrait renderer are preserved.

    const VOWELS = 'AAAAEEEEIIIIIOOOOUU';
    const CONSONANTS = 'BBCCDDFFGGHHJKLLLMMNNNPPPRRRSSSSTTTTVVWYYZQX';
    const VOWEL_PAIRS = ['AE', 'AI', 'EA', 'EI', 'IA', 'IO', 'OA', 'OU', 'UI'];
    const CONSONANT_PAIRS = ['ST', 'CH', 'TH', 'SH', 'GR', 'KR', 'BR', 'DR', 'SK', 'WR'];
    const ALPHABET_AZ = VOWELS + CONSONANTS;

    function pickFrom(pool) {
        return pool[Math.floor(Math.random() * pool.length)];
    }

    // Box-Muller normal sample clamped to [3, 9] with mean = 6
    function sampleNormalNameLength() {
        let u1 = 0;
        let u2 = 0;
        while (u1 === 0) u1 = Math.random();
        while (u2 === 0) u2 = Math.random();
        const z = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
        const raw = Math.round(6 + z * 1.35);
        return Math.max(3, Math.min(9, raw));
    }

    // Generate 3-9 character names with occasional paired sounds and weighted letters.
    // Q is always followed by a silent-for-patterning U and then a real vowel (QUA/QUE/QUI/QUO).
    function generateAlternatingName() {
        const len = sampleNormalNameLength();
        let result = pickFrom(VOWELS + CONSONANTS.replace('Q', ''));
        let expectVowel = !VOWELS.includes(result);
        let pairCount = 0;

        while (result.length < len) {
            const remaining = len - result.length;

            if (!expectVowel && remaining >= 3 && Math.random() < (CONSONANTS.includes('Q') ? 1 / CONSONANTS.length : 0)) {
                result += 'QU' + pickFrom('AEIO');
                expectVowel = false;
                continue;
            }

            const pairPool = expectVowel ? VOWEL_PAIRS : CONSONANT_PAIRS;
            const usePair = remaining >= 2 && pairCount < 2 && Math.random() < 0.14;

            if (usePair) {
                result += pickFrom(pairPool);
                pairCount++;
            } else {
                result += pickFrom(expectVowel ? VOWELS : CONSONANTS.replace('Q', ''));
            }
            expectVowel = !expectVowel;
        }

        return result;
    }


const PORTRAIT_OPTIONS = {
        archetype: [{ id: 'adventurer', name: 'Adventurer', defaultArmor: 0, skin: { face: '#f3d2c1', shade: '#d4a38c', neck: '#deb39e', eye: '#0284c7' } }],
        gender: [{ name: 'Male' }, { name: 'Female' }, { name: 'NB' }],
        skinColor: [
            { name: 'Fair', face: '#f3d2c1', shade: '#d4a38c', neck: '#deb39e', eye: '#0284c7' },
            { name: 'Peach', face: '#e0a378', shade: '#b97a52', neck: '#c68b63', eye: '#1e293b' },
            { name: 'Olive', face: '#c99b70', shade: '#9b704d', neck: '#b5835c', eye: '#1e293b' },
            { name: 'Brown', face: '#986342', shade: '#68412f', neck: '#805239', eye: '#1e293b' },
            { name: 'Deep Brown', face: '#593a32', shade: '#39251f', neck: '#4a3028', eye: '#d6b58c' },
            { name: 'Orc Green', face: '#6b8e3b', shade: '#3f5d27', neck: '#55732f', eye: '#ef4444' },
            { name: 'Drow Violet', face: '#625477', shade: '#40364f', neck: '#514464', eye: '#f43f5e' },
            { name: 'Ice Blue', face: '#8fc9df', shade: '#548da8', neck: '#72abc2', eye: '#164e63' },
            { name: 'Demon Red', face: '#b9473e', shade: '#7f2928', neck: '#9b3732', eye: '#fef08a' }
        ],
        hairStyle: ['Bald','Short','Medium','Long','Shaggy','Curly','Side Shave','Mohawk','Mullet','Braids'].map(name => ({ name })),
        hairColor: [
            { name: 'Chestnut', main: '#5c3a21', dark: '#3d2412' }, { name: 'Blonde', main: '#eab308', dark: '#a16207' },
            { name: 'Raven', main: '#1e293b', dark: '#09090b' }, { name: 'Crimson', main: '#b91c1c', dark: '#7f1d1d' },
            { name: 'Silver', main: '#e2e8f0', dark: '#64748b' }, { name: 'Emerald', main: '#15803d', dark: '#052e16' },
            { name: 'White', main: '#f5f5f4', dark: '#a8a29e' }, { name: 'Violet', main: '#9333ea', dark: '#581c87' }
        ],
        faceAccessory: ['None','Moustache','Full Beard','Stubble','War Paint','Makeup','Eye Patch'].map(name => ({ name })),
        clothing: ['Tunic','Leather Armour','Plate Armour','Spiked Pauldrons','Cloak','Furs','Robes','Chainmail'].map(name => ({ name })),
        clothingColor: [
            { name: 'UAC Olive', main: '#3f4e3c', trim: '#657a61' }, { name: 'Blood Red', main: '#7f1d1d', trim: '#b91c1c' },
            { name: 'Royal Blue', main: '#1e3a8a', trim: '#3b82f6' }, { name: 'Shadow Black', main: '#27272a', trim: '#52525b' },
            { name: 'Gold', main: '#a16207', trim: '#eab308' }, { name: 'Arcane Purple', main: '#581c87', trim: '#9333ea' },
            { name: 'Forest Green', main: '#166534', trim: '#4ade80' }, { name: 'Ivory', main: '#d6d3d1', trim: '#f5f5f4' }
        ],
        headwear: ['None','Full Helmet','Half Helmet','Open Helm','Horned Helm','Hood','Mage Hat','Ranger Cap','Feathered Cap','Circlet','Barbarian Helm','Skull Cap','Bandana','Crown','Witch Hat','Turban','Pelt Hood'].map(name => ({ name }))
    }

const APPEARANCE_PARTS = ['gender','skinColor','hairStyle','hairColor','faceAccessory','clothing','clothingColor','headwear'];
const CHARACTER_ID_RADIX = 36;
const CHARACTER_ID_LENGTH = 5;
const CHARACTER_APPEARANCE_COUNT = APPEARANCE_PARTS.reduce(
  (total, part) => total * PORTRAIT_OPTIONS[part].length, 1
);

// Pack the eight option indexes into one mixed-radix integer, then encode it
// as five base-36 characters. This is lossless and requires no lookup table.
function encodeCharacterId(appearance) {
  let value = 0;
  for (const part of APPEARANCE_PARTS) {
    value = value * PORTRAIT_OPTIONS[part].length + appearance[part];
  }
  return value.toString(CHARACTER_ID_RADIX).toUpperCase().padStart(CHARACTER_ID_LENGTH, '0');
}

function decodeCharacterId(rawId) {
  const id = String(rawId || '').trim().toUpperCase();
  if (!/^[0-9A-Z]{5}$/.test(id)) return null;
  let value = parseInt(id, CHARACTER_ID_RADIX);
  if (!Number.isSafeInteger(value) || value >= CHARACTER_APPEARANCE_COUNT) return null;

  const appearance = {};
  for (let i = APPEARANCE_PARTS.length - 1; i >= 0; i--) {
    const part = APPEARANCE_PARTS[i];
    const count = PORTRAIT_OPTIONS[part].length;
    appearance[part] = value % count;
    value = Math.floor(value / count);
  }
  return appearance;
}

const state = {
  hp: 20,
  portraitMood: 'normal',
  lookDir: 0,
  selectedSlot: -1,
  hoveredSlot: -1,
  heroName: 'HERO',
  appearance: {
    gender: 0, skinColor: 0, hairStyle: 0, hairColor: 0,
    faceAccessory: 0, clothing: 0, clothingColor: 0, headwear: 0
  }
};

function renderDoomPortraitTo(targetCtx, previewMode = false) {
        targetCtx.imageSmoothingEnabled = false;
        targetCtx.clearRect(0, 0, 64, 64);

        targetCtx.fillStyle = '#141418';
        targetCtx.fillRect(0, 0, 64, 64);

        const isFemale = state.appearance.gender === 1;
        const isNB = state.appearance.gender === 2;
        const arch = PORTRAIT_OPTIONS.archetype[0];
        const archId = arch.id;
        const skin = PORTRAIT_OPTIONS.skinColor[state.appearance.skinColor];
        const hair = PORTRAIT_OPTIONS.hairColor[state.appearance.hairColor];
        const armor = PORTRAIT_OPTIONS.clothingColor[state.appearance.clothingColor];

        if (!previewMode && (state.hp <= 0 || state.portraitMood === 'dead')) {
            targetCtx.fillStyle = '#d4d4d8';
            targetCtx.fillRect(18, 12, 28, 24);
            targetCtx.fillRect(22, 36, 20, 12);
            targetCtx.fillStyle = '#09090b';
            targetCtx.fillRect(22, 20, 7, 7);
            targetCtx.fillRect(35, 20, 7, 7);
            targetCtx.fillRect(30, 28, 4, 5);
            targetCtx.fillRect(24, 41, 2, 6);
            targetCtx.fillRect(29, 41, 2, 6);
            targetCtx.fillRect(34, 41, 2, 6);
            targetCtx.fillRect(39, 41, 2, 6);
            return;
        }

        const isStocky = (archId === 'dwarf' || archId === 'orc' || archId === 'berserker');

        // 1. Clothing silhouette: each outfit gets one bold, readable shoulder shape.
        const clothingStyle = state.appearance.clothing;
        const shoulderLeft = isFemale ? 13 : (isNB ? 11 : 9);
        const shoulderRight = isFemale ? 51 : (isNB ? 53 : 55);
        const shoulderWidth = shoulderRight - shoulderLeft;

        // Most outfits use a simple cloth/armour torso base. Berserker leaves the
        // chest bare so the skin and crossed leather harness remain visible.
        if (clothingStyle !== 3) {
            targetCtx.fillStyle = armor.main;
            targetCtx.fillRect(shoulderLeft + 4, 51, shoulderWidth - 8, 13);
            targetCtx.fillStyle = armor.trim;
            targetCtx.fillRect(shoulderLeft + 7, 51, shoulderWidth - 14, 2);
        }

        if (clothingStyle === 0) {
            // Tunic: plain cloth shoulders and a simple contrasting neckline.
            targetCtx.fillStyle = armor.main;
            targetCtx.fillRect(shoulderLeft, 49, shoulderWidth, 15);
            targetCtx.fillStyle = armor.trim;
            targetCtx.fillRect(shoulderLeft + 4, 49, shoulderWidth - 8, 3);
            targetCtx.fillStyle = '#292524';
            targetCtx.fillRect(28, 50, 8, 7);
            targetCtx.fillStyle = armor.trim;
            targetCtx.fillRect(30, 50, 4, 5);
        } else if (clothingStyle === 1) {
            // Leather Armour: dark reinforced shoulder panels and a bold diagonal chest strap.
            targetCtx.fillStyle = '#292018';
            targetCtx.fillRect(shoulderLeft, 48, 15, 10);
            targetCtx.fillRect(shoulderRight - 15, 48, 15, 10);
            targetCtx.fillStyle = armor.main;
            targetCtx.fillRect(shoulderLeft + 2, 49, 11, 6);
            targetCtx.fillRect(shoulderRight - 13, 49, 11, 6);
            targetCtx.fillStyle = armor.trim;
            targetCtx.fillRect(shoulderLeft + 3, 49, 9, 2);
            targetCtx.fillRect(shoulderRight - 12, 49, 9, 2);
            targetCtx.fillStyle = '#78350f';
            targetCtx.fillRect(27, 52, 5, 12);
            targetCtx.fillRect(32, 56, 5, 3);
            targetCtx.fillStyle = '#d6a84b';
            targetCtx.fillRect(30, 55, 4, 3);
        } else if (clothingStyle === 2) {
            // Plate Armour: broad steel pauldrons and a central breastplate.
            targetCtx.fillStyle = '#475569';
            targetCtx.fillRect(shoulderLeft, 47, 17, 12);
            targetCtx.fillRect(shoulderRight - 17, 47, 17, 12);
            targetCtx.fillStyle = '#cbd5e1';
            targetCtx.fillRect(shoulderLeft + 2, 48, 13, 3);
            targetCtx.fillRect(shoulderRight - 15, 48, 13, 3);
            targetCtx.fillStyle = armor.main;
            targetCtx.fillRect(21, 51, 22, 13);
            targetCtx.fillStyle = armor.trim;
            targetCtx.fillRect(23, 52, 18, 2);
            targetCtx.fillRect(30, 54, 4, 7);
        } else if (clothingStyle === 3) {
            // Spiked Pauldrons / Berserker: bare chest, crossed leather harness,
            // and oversized colour-customisable shoulder plates.
            targetCtx.fillStyle = skin.neck;
            targetCtx.fillRect(shoulderLeft + 5, 50, shoulderWidth - 10, 14);

            // Two broad, stepped leather straps form a clear X across the bare chest.
            targetCtx.fillStyle = '#292018';
            targetCtx.fillRect(21, 51, 5, 3);
            targetCtx.fillRect(25, 54, 5, 3);
            targetCtx.fillRect(29, 57, 6, 3);
            targetCtx.fillRect(35, 54, 5, 3);
            targetCtx.fillRect(39, 51, 5, 3);
            targetCtx.fillRect(39, 57, 5, 3);
            targetCtx.fillRect(35, 60, 5, 3);
            targetCtx.fillRect(25, 60, 5, 3);
            targetCtx.fillStyle = '#78350f';
            targetCtx.fillRect(22, 51, 2, 2);
            targetCtx.fillRect(26, 54, 2, 2);
            targetCtx.fillRect(30, 57, 4, 2);
            targetCtx.fillRect(36, 54, 2, 2);
            targetCtx.fillRect(40, 51, 2, 2);
            targetCtx.fillRect(40, 57, 2, 2);
            targetCtx.fillRect(36, 60, 2, 2);
            targetCtx.fillRect(26, 60, 2, 2);
            targetCtx.fillStyle = '#d6a84b';
            targetCtx.fillRect(30, 56, 4, 4);

            // Heavy dark leather backing beneath each pauldron.
            targetCtx.fillStyle = '#292524';
            targetCtx.fillRect(shoulderLeft + 2, 49, 13, 12);
            targetCtx.fillRect(shoulderRight - 15, 49, 13, 12);
            targetCtx.fillStyle = armor.main;
            targetCtx.fillRect(shoulderLeft, 47, 17, 10);
            targetCtx.fillRect(shoulderRight - 17, 47, 17, 10);
            targetCtx.fillStyle = armor.trim;
            targetCtx.fillRect(shoulderLeft + 2, 48, 12, 3);
            targetCtx.fillRect(shoulderRight - 14, 48, 12, 3);
            targetCtx.fillStyle = '#cbd5e1';
            targetCtx.fillRect(shoulderLeft - 2, 45, 4, 5);
            targetCtx.fillRect(shoulderLeft + 5, 43, 4, 6);
            targetCtx.fillRect(shoulderRight - 2, 45, 4, 5);
            targetCtx.fillRect(shoulderRight - 9, 43, 4, 6);
            targetCtx.fillStyle = '#64748b';
            targetCtx.fillRect(shoulderLeft + 4, 52, 7, 2);
            targetCtx.fillRect(shoulderRight - 11, 52, 7, 2);
        } else if (clothingStyle === 4) {
            // Cloak: broad draped mantle with a high, framing collar.
            targetCtx.fillStyle = armor.main;
            targetCtx.beginPath();
            targetCtx.moveTo(17, 44); targetCtx.lineTo(9, 50);
            targetCtx.lineTo(12, 64); targetCtx.lineTo(52, 64);
            targetCtx.lineTo(55, 50); targetCtx.lineTo(47, 44);
            targetCtx.closePath(); targetCtx.fill();
            targetCtx.fillStyle = armor.trim;
            targetCtx.fillRect(13, 51, 5, 11);
            targetCtx.fillRect(46, 51, 5, 11);
            targetCtx.fillRect(25, 49, 14, 3);
            targetCtx.fillStyle = '#292524';
            targetCtx.fillRect(29, 51, 6, 6);
        } else if (clothingStyle === 5) {
            // Furs: bulky uneven fur mantle, using large tufts rather than tiny texture.
            targetCtx.fillStyle = '#78350f';
            targetCtx.fillRect(shoulderLeft, 49, 18, 12);
            targetCtx.fillRect(shoulderRight - 18, 49, 18, 12);
            targetCtx.fillRect(shoulderLeft + 5, 46, 8, 6);
            targetCtx.fillRect(shoulderRight - 13, 46, 8, 6);
            targetCtx.fillStyle = '#a16207';
            targetCtx.fillRect(shoulderLeft + 2, 49, 11, 3);
            targetCtx.fillRect(shoulderRight - 13, 49, 11, 3);
            targetCtx.fillStyle = '#d6b58c';
            targetCtx.fillRect(shoulderLeft + 1, 55, 5, 3);
            targetCtx.fillRect(shoulderRight - 6, 55, 5, 3);
        } else if (clothingStyle === 6) {
            // Robes: wide flowing shoulders and a prominent split collar.
            targetCtx.fillStyle = armor.main;
            targetCtx.beginPath();
            targetCtx.moveTo(19, 46); targetCtx.lineTo(shoulderLeft, 51);
            targetCtx.lineTo(shoulderLeft + 3, 64); targetCtx.lineTo(shoulderRight - 3, 64);
            targetCtx.lineTo(shoulderRight, 51); targetCtx.lineTo(45, 46);
            targetCtx.closePath(); targetCtx.fill();
            targetCtx.fillStyle = armor.trim;
            targetCtx.fillRect(19, 49, 8, 4);
            targetCtx.fillRect(37, 49, 8, 4);
            targetCtx.fillRect(29, 52, 6, 12);
        } else {
            // Chainmail: dark mail shirt with large, sparse silver links for a readable texture.
            targetCtx.fillStyle = '#334155';
            targetCtx.fillRect(shoulderLeft, 49, shoulderWidth, 15);
            targetCtx.fillStyle = '#cbd5e1';
            for (let row = 0; row < 3; row++) {
                for (let col = 0; col < 6; col++) {
                    targetCtx.fillRect(15 + col * 6, 52 + row * 4, 2, 2);
                }
            }
            targetCtx.fillStyle = armor.main;
            targetCtx.fillRect(28, 50, 8, 14);
            targetCtx.fillStyle = armor.trim;
            targetCtx.fillRect(30, 51, 4, 2);
        }

        // 2. Back Hair Layer (Long flowing hair, braids, or wild mane behind head)
        if (archId === 'elf' || archId === 'dark_elf' || (archId === 'wizard' && isFemale)) {
            targetCtx.fillStyle = hair.dark;
            targetCtx.fillRect(14, 15, 36, 33);
        } else if (archId === 'berserker' && isFemale) {
            // Swept-to-the-side mane back layer (right side only, leaving left side shaved)
            targetCtx.fillStyle = hair.dark;
            targetCtx.fillRect(36, 15, 15, 33);
        } else if (archId === 'dwarf' && isFemale) {
            // Twin Dwarf braids behind shoulders
            targetCtx.fillStyle = hair.dark;
            targetCtx.fillRect(13, 18, 5, 32);
            targetCtx.fillRect(46, 18, 5, 32);
        } else if (archId === 'fighter' && isFemale) {
            // Fighter shoulder-length bob back layer
            targetCtx.fillStyle = hair.dark;
            targetCtx.fillRect(15, 15, 34, 23);
        }

        // 2a. Hairstyle back layer (independent of gender and headwear).
        const hairStyle = state.appearance.hairStyle;
        targetCtx.fillStyle = hair.dark;
        if (hairStyle === 3 || hairStyle === 4 || hairStyle === 8) {
            // Long, shaggy and mullet styles extend behind the neck/shoulders.
            targetCtx.fillRect(15, 17, 5, 30);
            targetCtx.fillRect(44, 17, 5, 30);
            if (hairStyle === 3) targetCtx.fillRect(20, 38, 24, 10);
            if (hairStyle === 4) {
                targetCtx.fillRect(12, 25, 5, 18);
                targetCtx.fillRect(47, 25, 5, 18);
            }
            if (hairStyle === 8) {
                targetCtx.fillRect(17, 40, 7, 12);
                targetCtx.fillRect(40, 40, 7, 12);
            }
        } else if (hairStyle === 9) {
            // Long twin braids hang down over the shoulders.
            targetCtx.fillRect(14, 20, 5, 29);
            targetCtx.fillRect(45, 20, 5, 29);
            targetCtx.fillRect(13, 44, 7, 4);
            targetCtx.fillRect(44, 44, 7, 4);
        }

        // 3. Neck & Head Base (Subtly tailored per archetype & gender)
        targetCtx.fillStyle = skin.neck;
        targetCtx.fillRect(isNB ? 26 : (isFemale ? 27 : 25), 42, isNB ? 12 : (isFemale ? 10 : 14), 8);

        targetCtx.fillStyle = skin.face;
        if (isNB) {
            // Androgynous face: a softly squared jaw between the male and female silhouettes.
            const headX = isStocky ? 18 : 19;
            const headW = isStocky ? 28 : 26;
            targetCtx.fillRect(headX, 14, headW, 25);
            targetCtx.fillRect(headX + 2, 39, headW - 4, 3);
            targetCtx.fillRect(25, 42, 14, 1);
            // Keep the lower face in the base skin tone: no beard shadow or stubble.
            targetCtx.fillStyle = (archId === 'orc' || archId === 'dark_elf')
                ? 'rgba(15, 23, 42, 0.18)'
                : 'rgba(220, 38, 38, 0.16)';
            targetCtx.fillRect(headX + 1, 30, 4, 3);
            targetCtx.fillRect(headX + headW - 5, 30, 4, 3);
        } else if (isFemale) {
            const headX = isStocky ? 18 : 19;
            const headW = isStocky ? 28 : 26;
            targetCtx.fillRect(headX, 14, headW, 24);
            targetCtx.fillRect(headX + 2, 38, headW - 4, 4);
            targetCtx.fillRect(24, 42, 16, 2);
            // Subtle cheek tint
            targetCtx.fillStyle = (archId === 'orc' || archId === 'dark_elf')
                ? 'rgba(15, 23, 42, 0.22)'
                : 'rgba(220, 38, 38, 0.22)';
            targetCtx.fillRect(headX + 1, 30, 4, 3);
            targetCtx.fillRect(headX + headW - 5, 30, 4, 3);
        } else {
            const headX = isStocky ? 17 : 18;
            const headW = isStocky ? 30 : 28;
            targetCtx.fillRect(headX, 14, headW, 30);
            targetCtx.fillStyle = skin.shade;
            targetCtx.fillRect(headX, 36, headW, 8);
        }

        // Pointed Ears for Elf & Dark Elf (with hair locks framing them)
        if (archId === 'elf' || archId === 'dark_elf') {
            targetCtx.fillStyle = skin.face;
            targetCtx.fillRect(13, 23, 5, 4);
            targetCtx.fillRect(11, 21, 3, 3);
            targetCtx.fillRect(46, 23, 5, 4);
            targetCtx.fillRect(50, 21, 3, 3);
            targetCtx.fillStyle = skin.shade;
            targetCtx.fillRect(14, 25, 4, 2);
            targetCtx.fillRect(46, 25, 4, 2);
        }

        // 4. Archetype & Gender Hair + Headgear (Always shows hair color!)
        targetCtx.fillStyle = hair.main;
        if (archId === 'wizard') {
            // Flowing hair locks peeking out from underneath the pointed wizard hat
            if (isFemale) {
                targetCtx.fillRect(15, 14, 5, 29);
                targetCtx.fillRect(44, 14, 5, 29);
                targetCtx.fillRect(19, 14, 26, 3); // bangs under hat brim
            } else {
                targetCtx.fillRect(16, 14, 4, 20);
                targetCtx.fillRect(44, 14, 4, 20);
                // Long wizard beard
                targetCtx.fillRect(20, 35, 24, 12);
                targetCtx.fillRect(24, 47, 16, 6);
                targetCtx.fillStyle = hair.dark;
                targetCtx.fillRect(28, 38, 8, 13);
            }
            // Pointed Wizard Hat in Clothes/Armor color
            targetCtx.fillStyle = armor.main;
            targetCtx.fillRect(11, 11, 42, 4);
            targetCtx.beginPath();
            targetCtx.moveTo(32, 1);
            targetCtx.lineTo(17, 12);
            targetCtx.lineTo(47, 12);
            targetCtx.closePath();
            targetCtx.fill();
            targetCtx.fillStyle = armor.trim;
            targetCtx.fillRect(17, 9, 30, 2);
        } else if (archId === 'fighter') {
            if (isFemale) {
                // Fighter side locks & bangs peeking out below steel circlet/helm
                targetCtx.fillRect(15, 13, 5, 23);
                targetCtx.fillRect(44, 13, 5, 23);
                targetCtx.fillRect(19, 13, 26, 4);
            } else {
                // Fighter rugged hair fringe & sideburns under open-face steel helm
                targetCtx.fillRect(17, 13, 4, 11);
                targetCtx.fillRect(43, 13, 4, 11);
                targetCtx.fillRect(20, 13, 24, 4);
            }
            // Open-faced iron/steel fighter helm (hair stays clearly visible below)
            targetCtx.fillStyle = '#94a3b8';
            targetCtx.fillRect(17, 7, 30, 7);
            targetCtx.fillStyle = '#cbd5e1';
            targetCtx.fillRect(19, 9, 26, 2);
            targetCtx.fillStyle = armor.trim;
            targetCtx.fillRect(29, 3, 6, 4);
        } else if (archId === 'elf') {
            // Sleek elven hair with center part + golden circlet
            targetCtx.fillRect(16, 9, 32, 7);
            targetCtx.fillRect(16, 14, 3, 26);
            targetCtx.fillRect(45, 14, 3, 26);
            if (!isFemale) {
                targetCtx.fillStyle = hair.dark;
                targetCtx.fillRect(30, 9, 4, 6);
            }
            targetCtx.fillStyle = '#facc15';
            targetCtx.fillRect(18, 13, 28, 2);
            targetCtx.fillStyle = '#38bdf8';
            targetCtx.fillRect(31, 12, 2, 3);
        } else if (archId === 'dark_elf') {
            // Swept high-collar dark elven hair + silver/obsidian circlet
            targetCtx.fillRect(16, 8, 32, 8);
            targetCtx.fillRect(15, 14, 4, 27);
            targetCtx.fillRect(45, 14, 4, 27);
            // Swept asymmetrical bang
            targetCtx.fillRect(20, 15, 11, 3);
            targetCtx.fillStyle = '#cbd5e1';
            targetCtx.fillRect(18, 13, 28, 2);
            targetCtx.fillStyle = '#f43f5e';
            targetCtx.fillRect(31, 12, 2, 3);
        } else if (archId === 'dwarf') {
            // Thick Dwarven hair + horned iron cap + braided beard (Male) or twin plaits (Female)
            targetCtx.fillRect(16, 11, 32, 6);
            targetCtx.fillRect(15, 15, 4, 15);
            targetCtx.fillRect(45, 15, 4, 15);
            if (isFemale) {
                // Twin front braided plaits with gold clasps
                targetCtx.fillRect(14, 18, 4, 30);
                targetCtx.fillRect(46, 18, 4, 30);
                targetCtx.fillStyle = '#facc15';
                targetCtx.fillRect(14, 44, 4, 2);
                targetCtx.fillRect(46, 44, 4, 2);
            } else {
                // Thick braided Dwarven beard
                targetCtx.fillRect(17, 33, 30, 13);
                targetCtx.fillRect(21, 46, 22, 6);
                targetCtx.fillStyle = hair.dark;
                targetCtx.fillRect(25, 36, 14, 15);
                targetCtx.fillStyle = '#facc15';
                targetCtx.fillRect(26, 49, 3, 2);
                targetCtx.fillRect(35, 49, 3, 2);
            }
            // Iron Dwarf cap with small side horns
            targetCtx.fillStyle = '#64748b';
            targetCtx.fillRect(17, 7, 30, 5);
            targetCtx.fillStyle = '#e2e8f0';
            targetCtx.fillRect(13, 5, 4, 4);
            targetCtx.fillRect(47, 5, 4, 4);
        } else if (archId === 'orc') {
            if (isFemale) {
                // Orc warrior side-swept topknot & side braids
                targetCtx.fillRect(17, 10, 30, 6);
                targetCtx.fillRect(15, 14, 4, 22);
                targetCtx.fillRect(45, 14, 4, 22);
                targetCtx.fillRect(28, 4, 8, 6);
            } else {
                // Orc fierce topknot & shaved sides with hair tufts
                targetCtx.fillRect(27, 3, 10, 9);
                targetCtx.fillRect(20, 11, 24, 4);
                targetCtx.fillStyle = hair.dark;
                targetCtx.fillRect(29, 2, 6, 6);
            }
            // Iron war-band across forehead
            targetCtx.fillStyle = '#3f3f46';
            targetCtx.fillRect(17, 14, 30, 2);
        } else if (archId === 'berserker') {
            if (isFemale) {
                // Shaved left side (subtle buzzed undercut) with thick mane swept over to the right side
                targetCtx.fillStyle = skin.shade;
                targetCtx.fillRect(17, 13, 3, 12);
                targetCtx.fillStyle = hair.main;
                targetCtx.fillRect(20, 7, 29, 8);
                targetCtx.fillRect(26, 14, 23, 3);
                targetCtx.fillRect(43, 14, 7, 32);
                targetCtx.fillStyle = hair.dark;
                targetCtx.fillRect(45, 21, 4, 3);
                targetCtx.fillRect(45, 30, 4, 3);
            } else {
                // Towering Berserker mohawk & rugged sideburns
                targetCtx.fillRect(26, 3, 12, 12);
                targetCtx.fillRect(17, 14, 3, 13);
                targetCtx.fillRect(44, 14, 3, 13);
                targetCtx.fillStyle = hair.dark;
                targetCtx.fillRect(29, 3, 6, 10);
            }
            // Crimson tribal war-paint across cheeks
            targetCtx.fillStyle = '#dc2626';
            targetCtx.fillRect(19, 29, 5, 2);
            targetCtx.fillRect(40, 29, 5, 2);
        }

        // 4a. Player-selected hairstyle. These layers override legacy archetype hair.
        targetCtx.fillStyle = hair.main;
        if (hairStyle === 1) {
            // Short: close-cropped cap with neat side edges.
            targetCtx.fillRect(18, 10, 28, 7);
            targetCtx.fillRect(16, 14, 5, 10);
            targetCtx.fillRect(43, 14, 5, 10);
            targetCtx.fillRect(21, 16, 22, 2);
        } else if (hairStyle === 2) {
            // Medium: rounded top with locks ending around the jaw.
            targetCtx.fillRect(17, 9, 30, 8);
            targetCtx.fillRect(15, 14, 5, 22);
            targetCtx.fillRect(44, 14, 5, 22);
            targetCtx.fillRect(19, 14, 26, 4);
        } else if (hairStyle === 3) {
            // Long: full crown, face-framing locks and flowing back layer.
            targetCtx.fillRect(16, 8, 32, 9);
            targetCtx.fillRect(14, 14, 6, 32);            targetCtx.fillRect(44, 14, 6, 32);
            targetCtx.fillRect(20, 14, 24, 3);
        } else if (hairStyle === 4) {
            // Shaggy: uneven fringe and irregular side tufts.
            targetCtx.fillRect(16, 8, 32, 9);
            targetCtx.fillRect(13, 14, 7, 17);
            targetCtx.fillRect(44, 14, 7, 17);
            targetCtx.fillRect(18, 15, 7, 5);
            targetCtx.fillRect(25, 13, 6, 7);
            targetCtx.fillRect(32, 15, 7, 5);
            targetCtx.fillRect(39, 13, 5, 7);
            targetCtx.fillRect(12, 27, 4, 7);
            targetCtx.fillRect(48, 25, 4, 9);
        } else if (hairStyle === 5) {
            // Curly: clustered pixel curls around the crown and temples.
            targetCtx.fillRect(20, 9, 24, 8);
            [[17,12],[22,7],[29,6],[36,7],[43,11],[15,18],[45,18],[18,22],[44,23]].forEach(([x,y]) => targetCtx.fillRect(x,y,6,6));
            targetCtx.fillRect(23, 15, 18, 4);
        } else if (hairStyle === 6) {
            // Side shave: close-shaved left side with a swept top over the right.
            targetCtx.fillStyle = hair.dark;
            targetCtx.fillRect(16, 15, 3, 13);
            targetCtx.fillStyle = hair.main;
            targetCtx.fillRect(19, 8, 29, 8);
            targetCtx.fillRect(25, 14, 23, 5);
            targetCtx.fillRect(42, 17, 7, 20);
            targetCtx.fillRect(20, 16, 12, 3);
        } else if (hairStyle === 7) {
            // Mohawk: narrow raised strip with close-shaved sides.
            targetCtx.fillRect(27, 4, 10, 14);
            targetCtx.fillRect(29, 2, 6, 4);
            targetCtx.fillRect(18, 14, 4, 9);
            targetCtx.fillRect(42, 14, 4, 9);
            targetCtx.fillStyle = hair.dark;
            targetCtx.fillRect(30, 4, 4, 9);
        } else if (hairStyle === 8) {
            // Mullet: short business at the front, longer back.
            targetCtx.fillRect(18, 9, 28, 8);
            targetCtx.fillRect(16, 14, 5, 16);
            targetCtx.fillRect(43, 14, 5, 16);
            targetCtx.fillRect(21, 15, 22, 3);
        } else if (hairStyle === 9) {
            // Braids: tidy crown, two distinct plaits at the temples.
            targetCtx.fillRect(17, 9, 30, 8);
            targetCtx.fillRect(15, 14, 5, 13);
            targetCtx.fillRect(44, 14, 5, 13);
            targetCtx.fillRect(14, 26, 6, 19);
            targetCtx.fillRect(44, 26, 6, 19);
            targetCtx.fillStyle = hair.dark;
            targetCtx.fillRect(15, 31, 4, 3);
            targetCtx.fillRect(45, 36, 4, 3);
            targetCtx.fillRect(15, 40, 4, 3);
            targetCtx.fillRect(45, 31, 4, 3);
            targetCtx.fillStyle = '#facc15';
            targetCtx.fillRect(14, 43, 6, 2);
            targetCtx.fillRect(44, 43, 6, 2);
        }

        // 4b. Player-selected headwear. Drawn over the hairstyle so hats can be
        // changed independently without destroying the chosen hair underneath.
        const headwear = state.appearance.headwear;
        const helmMain = armor.main;
        const helmTrim = armor.trim;
        // Opaque crown panels stop bright hairstyle pixels showing through covered headwear.
        if ([1,2,3,4,5,6,7,8,10,11,13,14,15,16].includes(headwear)) {
            targetCtx.fillStyle = headwear === 5 || headwear === 16 ? '#1c1917'
                : headwear === 6 || headwear === 14 ? helmMain
                : headwear === 7 ? '#78350f'
                : headwear === 8 ? helmMain
                : headwear === 13 ? '#a16207'
                : headwear === 15 ? '#1e3a8a'
                : headwear === 10 ? '#78350f'
                : '#475569';
            if (headwear === 5 || headwear === 16) {
                targetCtx.fillRect(17, 5, 30, 13);
            } else if (headwear !== 2 && headwear !== 3) {
                targetCtx.fillRect(18, 5, 28, 12);
            }
        }
        if (headwear === 1) {
            // Full helmet: enclosed steel shell with a narrow eye slit.
            targetCtx.fillStyle = '#475569';
            targetCtx.fillRect(16, 8, 32, 31);
            targetCtx.fillRect(19, 5, 26, 5);
            targetCtx.fillStyle = '#cbd5e1';
            targetCtx.fillRect(20, 8, 24, 3);
            targetCtx.fillStyle = '#1e293b';
            targetCtx.fillRect(19, 25, 26, 5);
            targetCtx.fillRect(23, 30, 18, 8);
            targetCtx.fillStyle = '#94a3b8';
            targetCtx.fillRect(30, 11, 4, 20);
        } else if (headwear === 2) {
            // Half helmet: crown and brow protection, face left open.
            targetCtx.fillStyle = '#64748b';
            targetCtx.fillRect(17, 7, 30, 10);
            targetCtx.fillRect(15, 13, 6, 8);
            targetCtx.fillRect(43, 13, 6, 8);
            targetCtx.fillStyle = '#cbd5e1';
            targetCtx.fillRect(19, 8, 26, 3);
            targetCtx.fillRect(18, 17, 28, 3);
        } else if (headwear === 3) {
            // Open helm: nasal guard and broad cheek-side plates.
            targetCtx.fillStyle = '#94a3b8';
            targetCtx.fillRect(17, 7, 30, 9);
            targetCtx.fillRect(16, 13, 5, 17);
            targetCtx.fillRect(43, 13, 5, 17);
            targetCtx.fillRect(30, 15, 4, 14);
            targetCtx.fillStyle = '#e2e8f0';
            targetCtx.fillRect(20, 8, 24, 2);
        } else if (headwear === 4 || headwear === 10) {
            // Horned / barbarian helm: strong brow, oversized horns and cheek guards.
            targetCtx.fillStyle = headwear === 10 ? '#78350f' : '#64748b';
            targetCtx.fillRect(17, 8, 30, 12);
            targetCtx.fillRect(16, 17, 6, 13);
            targetCtx.fillRect(42, 17, 6, 13);
            targetCtx.fillStyle = '#e2e8f0';
            targetCtx.fillRect(11, 3, 7, 5);
            targetCtx.fillRect(46, 3, 7, 5);
            targetCtx.fillRect(9, 1, 4, 4);
            targetCtx.fillRect(51, 1, 4, 4);
            targetCtx.fillStyle = headwear === 10 ? '#d6b58c' : '#cbd5e1';
            targetCtx.fillRect(20, 9, 24, 3);
            targetCtx.fillRect(29, 13, 6, 5);
        } else if (headwear === 5) {
            // Deep hood: a continuous cloth surround frames the whole face.
            targetCtx.fillStyle = '#1c1917';
            targetCtx.fillRect(13, 9, 7, 34);
            targetCtx.fillRect(44, 9, 7, 34);
            targetCtx.fillRect(17, 5, 30, 9);
            targetCtx.fillRect(18, 37, 28, 7);
            targetCtx.fillStyle = '#44403c';
            targetCtx.fillRect(17, 8, 30, 3);
            targetCtx.fillRect(15, 14, 4, 25);
            targetCtx.fillRect(45, 14, 4, 25);
            // Deep overhang casts a visible shadow across the upper forehead.
            targetCtx.fillStyle = '#292524';
            targetCtx.fillRect(19, 15, 26, 5);
            targetCtx.fillStyle = '#57534e';
            targetCtx.fillRect(20, 15, 24, 1);
        } else if (headwear === 6 || headwear === 14) {
            // Mage / witch hat: broad brim and tall pointed crown; witch hat is crooked.
            targetCtx.fillStyle = helmMain;
            targetCtx.fillRect(10, 12, 44, 4);
            targetCtx.fillRect(18, 8, 28, 5);
            if (headwear === 6) {
                targetCtx.beginPath();
                targetCtx.moveTo(32, 0); targetCtx.lineTo(18, 12); targetCtx.lineTo(46, 12);
                targetCtx.closePath(); targetCtx.fill();
            } else {
                // Taller, exaggerated crooked crown so the witch hat reads at 64px.
                targetCtx.beginPath();
                targetCtx.moveTo(46, 0); targetCtx.lineTo(13, 15); targetCtx.lineTo(50, 15);
                targetCtx.closePath(); targetCtx.fill();
                targetCtx.fillRect(43, 1, 9, 3);
                targetCtx.fillRect(20, 8, 25, 5);
            }
            targetCtx.fillStyle = helmTrim;
            targetCtx.fillRect(18, 13, 28, 2);
            targetCtx.fillRect(29, 9, 6, 3);
        } else if (headwear === 7 || headwear === 11) {
            // Ranger cap / skull cap: compact practical leather or metal crown.
            targetCtx.fillStyle = headwear === 11 ? '#64748b' : '#78350f';
            targetCtx.fillRect(17, 9, 30, 8);
            targetCtx.fillRect(14, 14, 36, 4);
            targetCtx.fillStyle = headwear === 11 ? '#cbd5e1' : '#a16207';
            targetCtx.fillRect(20, 10, 24, 2);
            targetCtx.fillRect(25, 17, 14, 2);
        } else if (headwear === 8) {
            // Feathered cap: jaunty brim and a bright sweeping feather.
            targetCtx.fillStyle = helmMain;
            targetCtx.fillRect(15, 12, 34, 5);
            targetCtx.fillRect(19, 8, 25, 6);
            targetCtx.fillStyle = helmTrim;
            targetCtx.fillRect(19, 15, 25, 2);
            targetCtx.fillStyle = '#dc2626';
            targetCtx.fillRect(35, 4, 5, 8);
            targetCtx.fillRect(39, 1, 5, 7);
            targetCtx.fillRect(44, 0, 4, 5);
        } else if (headwear === 9) {
            // Circlet: slim gold band and central jewel.
            targetCtx.fillStyle = '#facc15';
            targetCtx.fillRect(17, 13, 30, 2);
            targetCtx.fillRect(19, 11, 3, 3);
            targetCtx.fillRect(42, 11, 3, 3);
            targetCtx.fillStyle = '#38bdf8';
            targetCtx.fillRect(30, 10, 4, 4);
        } else if (headwear === 12) {
            // Bandana: tied cloth across the brow with a small trailing knot.
            targetCtx.fillStyle = '#991b1b';
            targetCtx.fillRect(16, 12, 32, 6);
            targetCtx.fillRect(43, 15, 7, 7);
            targetCtx.fillStyle = '#ef4444';
            targetCtx.fillRect(19, 13, 25, 2);
            targetCtx.fillStyle = '#fca5a5';
            targetCtx.fillRect(22, 15, 5, 1);
        } else if (headwear === 13) {
            // Crown: gold stepped coronet with three unmistakable points.
            targetCtx.fillStyle = '#a16207';
            targetCtx.fillRect(17, 9, 30, 8);
            targetCtx.fillStyle = '#facc15';
            targetCtx.fillRect(17, 12, 30, 4);
            targetCtx.fillRect(17, 5, 5, 8);
            targetCtx.fillRect(29, 2, 6, 11);
            targetCtx.fillRect(42, 5, 5, 8);
            targetCtx.fillStyle = '#dc2626';
            targetCtx.fillRect(30, 7, 4, 4);
            targetCtx.fillStyle = '#38bdf8';
            targetCtx.fillRect(20, 10, 3, 3);
            targetCtx.fillRect(41, 10, 3, 3);
        } else if (headwear === 15) {
            // Turban: layered wrapped cloth with a central jewel.
            targetCtx.fillStyle = '#1e3a8a';
            targetCtx.fillRect(16, 8, 32, 10);
            targetCtx.fillRect(19, 5, 26, 5);
            targetCtx.fillRect(13, 14, 38, 4);
            targetCtx.fillStyle = '#60a5fa';
            targetCtx.fillRect(19, 9, 26, 2);
            targetCtx.fillRect(17, 14, 30, 2);
            targetCtx.fillStyle = '#facc15';
            targetCtx.fillRect(30, 8, 5, 5);
        } else if (headwear === 16) {
            // Animal-pelt hood: broad fur crown with ear tufts.
            targetCtx.fillStyle = '#78350f';
            targetCtx.fillRect(16, 8, 32, 10);
            targetCtx.fillRect(13, 12, 7, 9);
            targetCtx.fillRect(44, 12, 7, 9);
            targetCtx.fillStyle = '#d6b58c';
            targetCtx.fillRect(12, 7, 7, 7);
            targetCtx.fillRect(45, 7, 7, 7);
            targetCtx.fillRect(20, 9, 24, 3);
        }

        // 5. Eyebrows (Always tinted with hair color)
        targetCtx.fillStyle = hair.dark;
        if (isFemale) {
            if (state.portraitMood === 'grin') {
                targetCtx.fillRect(21, 20, 7, 1);
                targetCtx.fillRect(36, 20, 7, 1);
            } else {
                targetCtx.fillRect(21, 21, 7, 1);
                targetCtx.fillRect(36, 21, 7, 1);
            }
        } else {
            if (state.portraitMood === 'grin') {
                targetCtx.fillRect(21, 20, 8, 2);
                targetCtx.fillRect(35, 20, 8, 2);
            } else {
                targetCtx.fillRect(21, 21, 8, 2);
                targetCtx.fillRect(35, 21, 8, 2);
            }
        }

        const focusIdx = !previewMode && (state.selectedSlot !== -1 ? state.selectedSlot : state.hoveredSlot);
        const eyeShift = (focusIdx !== false && focusIdx !== -1)
            ? (focusIdx < 2 ? -2 : 2)
            : state.lookDir;

        // 6. Eyes & Eyelashes
        targetCtx.fillStyle = '#ffffff';
        targetCtx.fillRect(22, 24, 7, 4);
        targetCtx.fillRect(35, 24, 7, 4);

        if (isFemale) {
            targetCtx.fillStyle = '#09090b';
            targetCtx.fillRect(21, 23, 8, 1);
            targetCtx.fillRect(35, 23, 8, 1);
        }

        targetCtx.fillStyle = (!previewMode && state.hp <= 5) ? '#dc2626' : skin.eye;
        targetCtx.fillRect(24 + eyeShift, 24, 3, 4);
        targetCtx.fillRect(37 + eyeShift, 24, 3, 4);

        // 7. Nose
        targetCtx.fillStyle = skin.shade;
        targetCtx.fillRect(isFemale ? 31 : 30, 27, isFemale ? 2 : 4, 7);

        // 8. Mouth & Orc Tusks (unless covered by Male Wizard/Dwarf beard)
        const hasFullBeard = !isFemale && (archId === 'wizard' || archId === 'dwarf');
        if (!hasFullBeard) {
            if (state.portraitMood === 'grin') {
                targetCtx.fillStyle = '#451a03';
                targetCtx.fillRect(23, 37, 18, 5);
                targetCtx.fillStyle = '#ffffff';
                targetCtx.fillRect(24, 38, 16, 3);
            } else if (!previewMode && state.portraitMood === 'ouch') {
                targetCtx.fillStyle = '#7f1d1d';
                targetCtx.fillRect(25, 36, 14, 6);
                targetCtx.fillStyle = '#ffffff';
                targetCtx.fillRect(26, 36, 12, 2);
            } else {
                targetCtx.fillStyle = isFemale ? '#9f3a3a' : skin.shade;
                targetCtx.fillRect(isFemale ? 26 : 25, 38, isFemale ? 12 : 14, 2);
                if (!previewMode && state.hp <= 10) {
                    targetCtx.fillStyle = '#ffffff';
                    targetCtx.fillRect(26, 37, 12, 2);
                }
            }
        }

        // Orc lower tusks
        if (archId === 'orc') {
            targetCtx.fillStyle = '#fef08a';
            targetCtx.fillRect(23, 35, 2, 4);
            targetCtx.fillRect(39, 35, 2, 4);
        }

        // 8a. Player-selected face accessory. Drawn over the face so each
        // option remains independent of gender, hairstyle, and headwear.
        const faceAccessory = state.appearance.faceAccessory;
        if (faceAccessory === 1) {
            // Moustache: a joined, arched n-shape with a dark outline for depth.
            targetCtx.fillStyle = hair.dark;
            targetCtx.fillRect(22, 34, 7, 3);
            targetCtx.fillRect(25, 32, 7, 5);
            targetCtx.fillRect(29, 33, 6, 4);
            targetCtx.fillRect(32, 32, 7, 5);
            targetCtx.fillRect(35, 34, 7, 3);
            targetCtx.fillRect(27, 35, 10, 2);
            targetCtx.fillStyle = hair.main;
            targetCtx.fillRect(24, 34, 5, 2);
            targetCtx.fillRect(27, 33, 4, 3);
            targetCtx.fillRect(30, 34, 4, 2);
            targetCtx.fillRect(33, 33, 4, 3);
            targetCtx.fillRect(36, 34, 4, 2);
        } else if (faceAccessory === 2) {
            // Full beard: solid dark base with a scooped upper edge and a
            // chestnut, outlined moustache layered over the beard.
            targetCtx.beginPath();
            targetCtx.moveTo(18, 35);
            targetCtx.quadraticCurveTo(32, 43, 46, 35);
            targetCtx.lineTo(46, 43);
            targetCtx.lineTo(44, 46);
            targetCtx.lineTo(40, 49);
            targetCtx.lineTo(24, 49);
            targetCtx.lineTo(20, 46);
            targetCtx.lineTo(18, 43);
            targetCtx.closePath();
            targetCtx.fillStyle = hair.dark;
            targetCtx.fill();

            // One continuous inverted arch, with short sides descending
            // on either side of the mouth.
            const drawBeardMoustache = () => {
                targetCtx.beginPath();
                targetCtx.moveTo(25, 45);
                targetCtx.lineTo(25, 41);
                targetCtx.bezierCurveTo(25, 33, 39, 33, 39, 41);
                targetCtx.lineTo(39, 45);
            };
            targetCtx.lineCap = 'butt';
            targetCtx.lineJoin = 'round';
            drawBeardMoustache();
            targetCtx.strokeStyle = hair.dark;
            targetCtx.lineWidth = 4;
            targetCtx.stroke();
            drawBeardMoustache();
            targetCtx.strokeStyle = hair.main;
            targetCtx.lineWidth = 2;
            targetCtx.stroke();
        } else if (faceAccessory === 3) {
            // Stubble: tiny, irregular beard-shadow pixels along jaw and chin.
            targetCtx.fillStyle = hair.dark;
            [[22,36],[26,39],[30,37],[35,39],[40,36],[24,42],[29,43],[35,43],[39,41]].forEach(([x,y]) => {
                targetCtx.fillRect(x, y, 2, 1);
            });
        } else if (faceAccessory === 4) {
            // War paint: bold, asymmetrical red warrior markings.
            targetCtx.fillStyle = '#991b1b';
            // Two parallel war-paint stripes on each cheek: = =
            targetCtx.fillRect(18, 29, 9, 2);
            targetCtx.fillRect(18, 33, 9, 2);
            targetCtx.fillRect(37, 29, 9, 2);
            targetCtx.fillRect(37, 33, 9, 2);
            targetCtx.fillStyle = '#ef4444';
            targetCtx.fillRect(19, 29, 7, 1);
            targetCtx.fillRect(19, 33, 7, 1);
            targetCtx.fillRect(38, 29, 7, 1);
            targetCtx.fillRect(38, 33, 7, 1);
        } else if (faceAccessory === 5) {
            // Makeup: subtle coloured eyelids and a richer lip.
            targetCtx.fillStyle = '#a21caf';
            targetCtx.fillRect(21, 22, 9, 2);
            targetCtx.fillRect(34, 22, 9, 2);
            targetCtx.fillStyle = '#be123c';
            targetCtx.fillRect(27, 38, 10, 2);
            targetCtx.fillStyle = '#f9a8d4';
            targetCtx.fillRect(28, 38, 3, 1);
        } else if (faceAccessory === 6) {
            // Eye patch with a leather strap across the brow and temple.
            targetCtx.fillStyle = '#292524';
            targetCtx.fillRect(17, 21, 31, 2);
            targetCtx.fillRect(20, 22, 12, 9);
            targetCtx.fillStyle = '#57534e';
            targetCtx.fillRect(21, 23, 10, 2);
            targetCtx.fillStyle = '#1c1917';
            targetCtx.fillRect(22, 25, 7, 5);
            targetCtx.fillStyle = '#a8a29e';
            targetCtx.fillRect(24, 26, 3, 1);
        }

        // 9. Battle Damage Blood (only in active dungeon run)
        if (!previewMode) {
            if (state.hp <= 15) {
                targetCtx.fillStyle = '#b91c1c';
                targetCtx.fillRect(20, 32, 3, 4);
            }
            if (state.hp <= 10) {
                targetCtx.fillStyle = '#dc2626';
                targetCtx.fillRect(40, 17, 3, 9);
                targetCtx.fillRect(29, 40, 3, 5);
            }
            if (state.hp <= 5) {
                targetCtx.fillStyle = '#991b1b';
                targetCtx.fillRect(19, 25, 4, 14);
                targetCtx.fillRect(37, 33, 6, 10);
            }
        }
    }

function renderSplashPortrait() {
  const canvas = document.getElementById('splash-portrait-canvas');
  if (canvas) renderDoomPortraitTo(canvas.getContext('2d'), true);
}

function fitPortraitName() {
  const label = document.getElementById('portrait-label');
  if (!label) return;
  let size = window.matchMedia('(min-width: 640px)').matches ? 9 : 8;
  const minSize = 5;
  label.style.fontSize = `${size}px`;
  while (label.scrollWidth > label.clientWidth && size > minSize) {
    size = Math.max(minSize, size - 0.25);
    label.style.fontSize = `${size}px`;
  }
}

function syncSplashUI() {
  const characterIdInput = document.getElementById('character-id-input');
  if (characterIdInput) characterIdInput.value = encodeCharacterId(state.appearance);
  const characterIdStatus = document.getElementById('character-id-status');
  if (characterIdStatus) {
    characterIdStatus.textContent = 'EDIT TO LOAD A PORTRAIT';
    characterIdStatus.className = 'text-[9px] text-stone-500 text-center min-h-[1em]';
  }
  APPEARANCE_PARTS.forEach(part => {
    const label = document.getElementById('opt-' + part);
    if (label) label.textContent = PORTRAIT_OPTIONS[part][state.appearance[part]].name;
  });
  const cleanName = (document.getElementById('hero-name-input').value || '').trim().toUpperCase() || 'HERO';
  state.heroName = cleanName;
  const portraitLabel = document.getElementById('portrait-label');
  if (portraitLabel) portraitLabel.textContent = cleanName;
  fitPortraitName();
  renderSplashPortrait();
}

export function initCharacterCreator({ onEnter } = {}) {
  document.querySelectorAll('[data-part]').forEach(btn => {
    btn.addEventListener('click', () => {
      const part = btn.getAttribute('data-part');
      const dir = parseInt(btn.getAttribute('data-dir'), 10);
      const len = PORTRAIT_OPTIONS[part].length;
      state.appearance[part] = (state.appearance[part] + dir + len) % len;
      state.portraitMood = 'grin';
      state.portraitMoodTimer = 0.6;
      syncSplashUI();
    });
  });

  document.getElementById('splash-random-btn').addEventListener('click', () => {
    for (const key of ['gender','skinColor','hairStyle','hairColor','faceAccessory','clothing','clothingColor','headwear']) {
      state.appearance[key] = Math.floor(Math.random() * PORTRAIT_OPTIONS[key].length);
    }
    state.portraitMood = 'grin';
    state.portraitMoodTimer = 0.8;
    syncSplashUI();
  });

  const characterIdInput = document.getElementById('character-id-input');
  characterIdInput.addEventListener('input', () => {
    const id = characterIdInput.value.toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, CHARACTER_ID_LENGTH);
    characterIdInput.value = id;
    const status = document.getElementById('character-id-status');

    if (id.length < CHARACTER_ID_LENGTH) {
      status.textContent = id.length ? `${CHARACTER_ID_LENGTH - id.length} MORE CHARACTERS` : 'ENTER A 5-CHARACTER ID';
      status.className = 'text-[9px] text-stone-500 text-center min-h-[1em]';
      return;
    }

    const decoded = decodeCharacterId(id);
    if (!decoded) {
      status.textContent = 'INVALID CHARACTER ID';
      status.className = 'text-[9px] text-red-400 text-center min-h-[1em]';
      return;
    }

    Object.assign(state.appearance, decoded);
    state.portraitMood = 'normal';
    state.portraitMoodTimer = 0;
    syncSplashUI();
    status.textContent = 'PORTRAIT RESTORED';
    status.className = 'text-[9px] text-emerald-400 text-center min-h-[1em]';
  });

  document.getElementById('random-name-btn').addEventListener('click', () => {
    const generated = generateAlternatingName();
    const nameInput = document.getElementById('hero-name-input');
    nameInput.value = generated;
    state.heroName = generated;
    const portraitLabel = document.getElementById('portrait-label');
    if (portraitLabel) portraitLabel.textContent = generated;
    fitPortraitName();
    state.portraitMood = 'grin';
    state.portraitMoodTimer = 0.6;
    renderSplashPortrait();
  });

  document.getElementById('hero-name-input').addEventListener('input', () => {
    const nameInput = document.getElementById('hero-name-input');
    nameInput.value = nameInput.value.slice(0, 9);
    const val = nameInput.value.trim().toUpperCase() || 'HERO';
    state.heroName = val;
    const portraitLabel = document.getElementById('portrait-label');
    if (portraitLabel) portraitLabel.textContent = val;
    fitPortraitName();
  });

  document.getElementById('enter-dungeon-btn').addEventListener('click', () => {
    const accepted = onEnter ? onEnter({ name: state.heroName, appearance: { ...state.appearance } }) : undefined;
    if (accepted === false) return;
    document.getElementById('splash-modal').classList.add('hidden');
  });

  syncSplashUI();
  return {
    getCharacter: () => ({ name: state.heroName, appearance: { ...state.appearance } }),
    randomiseAppearance: () => {
      for (const key of Object.keys(state.appearance)) state.appearance[key] = Math.floor(Math.random() * PORTRAIT_OPTIONS[key].length);
      syncSplashUI();
    },
    randomiseName: () => {
      const value = generateAlternatingName();
      document.getElementById('hero-name-input').value = value;
      state.heroName = value;
      syncSplashUI();
    }
  };
}
