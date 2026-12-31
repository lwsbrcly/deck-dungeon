/**
 * Scoundrel Tower's compact 30-variant hero set.
 * The picker is cosmetic: it never changes deck, HP, weapons, or combat rules.
 */

export const AVATAR_CLASSES = Object.freeze([
  { id: 'knight', name: 'Knight', body: '#94a3b8', trim: '#cbd5e1', accent: '#b91c1c', gear: 'helm', shield: true },
  { id: 'berserker', name: 'Berserker', body: '#8b3d2e', trim: '#c58b53', accent: '#f59e0b', gear: 'horns', broad: true },
  { id: 'peasant', name: 'Peasant', body: '#8b6b43', trim: '#c8a66b', accent: '#5b7d3b', gear: 'cap' },
  { id: 'ranger', name: 'Ranger', body: '#355b3e', trim: '#71965c', accent: '#d6b46b', gear: 'hood', cloak: true },
  { id: 'mage', name: 'Mage', body: '#493b78', trim: '#9d8ad1', accent: '#38bdf8', gear: 'pointed', robe: true },
  { id: 'rogue', name: 'Rogue', body: '#30343b', trim: '#69717c', accent: '#a3a3a3', gear: 'hood', cloak: true },
  { id: 'paladin', name: 'Paladin', body: '#d4d0bd', trim: '#fff1bd', accent: '#d6a52d', gear: 'helm', shield: true },
  { id: 'cleric', name: 'Cleric', body: '#ddd4bd', trim: '#fff2d1', accent: '#c49a3a', gear: 'hood', robe: true },
  { id: 'monk', name: 'Monk', body: '#7d4930', trim: '#bf8d55', accent: '#e2bd78', gear: 'bald', robe: true },
  { id: 'bard', name: 'Bard', body: '#7c2948', trim: '#d37a9d', accent: '#e6b84f', gear: 'feather' },
  { id: 'alchemist', name: 'Alchemist', body: '#28666a', trim: '#71b9aa', accent: '#e2ba55', gear: 'goggles', coat: true },
  { id: 'necromancer', name: 'Necromancer', body: '#30283f', trim: '#706186', accent: '#57b7c9', gear: 'skull', robe: true, cloak: true },
  { id: 'jester', name: 'Jester', body: '#8b2858', trim: '#e7c65c', accent: '#3e9c82', gear: 'jester' },
  { id: 'delver', name: 'Delver', body: '#765235', trim: '#b88c58', accent: '#e6b34b', gear: 'hardhat' },
  { id: 'witchhunter', name: 'Witchhunter', body: '#33323a', trim: '#77727b', accent: '#9f463d', gear: 'brim', cloak: true }
]);

export const AVATAR_GENDERS = Object.freeze(['male', 'female']);

const CLASS_LOOKUP = new Map(AVATAR_CLASSES.map(item => [item.id, item]));

function rect(ctx, color, x, y, w, h) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawWeapon(ctx, value, anim, t) {
  const lift = (anim === 'attack' || anim === 'melee') ? Math.sin(t * 18) * 0.35 - 0.45 : 0;
  ctx.save();
  ctx.translate(8, -22);
  ctx.rotate(-0.42 + lift);
  rect(ctx, '#6b3f25', 0, -2, 5, 4);
  rect(ctx, '#d6a64a', 4, -5, 3, 10);
  if (value === 3) {
    rect(ctx, '#925b32', 6, -3, 14, 6);
    rect(ctx, '#b17a48', 15, -6, 7, 12);
  } else if (value === 5 || value === 8) {
    rect(ctx, '#94a3b8', 7, -7, 7, 14);
    rect(ctx, '#d7e0ea', 9, -9, 3, 18);
  } else if (value === 7 || value === 9) {
    rect(ctx, '#9ca3af', 8, -11, 10, 20);
    rect(ctx, '#e2e8f0', 16, -9, 4, 7);
  } else {
    const length = value >= 9 ? 25 : value >= 6 ? 20 : value >= 4 ? 14 : 10;
    rect(ctx, value === 10 ? '#38bdf8' : '#cbd5e1', 7, -2, length, 4);
    rect(ctx, '#f8fafc', 9, -1, Math.max(4, length - 5), 1);
    rect(ctx, '#f8fafc', 7 + length, -1, 3, 2);
  }
  ctx.restore();
}

function drawHeadgear(ctx, gear, trim, accent, skin, hair) {
  if (gear === 'helm') {
    rect(ctx, '#66717e', -10, -48, 20, 17);
    rect(ctx, trim, -8, -47, 16, 3);
    rect(ctx, '#25303c', -2, -39, 12, 4);
    rect(ctx, accent, -3, -53, 7, 5);
    rect(ctx, '#cbd5e1', -11, -35, 3, 7);
  } else if (gear === 'hood') {
    rect(ctx, '#263c32', -12, -48, 24, 22);
    rect(ctx, trim, -11, -48, 4, 16);
    rect(ctx, skin, -7, -44, 14, 13);
    rect(ctx, hair, -7, -47, 14, 4);
  } else if (gear === 'pointed') {
    rect(ctx, '#31264f', -13, -48, 26, 5);
    rect(ctx, '#493b78', -9, -55, 18, 9);
    rect(ctx, accent, -4, -62, 8, 9);
    rect(ctx, trim, -2, -64, 4, 4);
  } else if (gear === 'horns') {
    rect(ctx, '#6b352a', -10, -48, 20, 8);
    rect(ctx, '#d6b28a', -14, -56, 5, 11);
    rect(ctx, '#d6b28a', 9, -56, 5, 11);
    rect(ctx, '#44271f', -7, -45, 14, 4);
  } else if (gear === 'cap') {
    rect(ctx, '#78613e', -11, -48, 22, 5);
    rect(ctx, '#a9854e', -8, -53, 16, 7);
    rect(ctx, '#4f3b2a', -4, -48, 8, 2);
  } else if (gear === 'feather') {
    rect(ctx, '#553047', -11, -48, 22, 6);
    rect(ctx, '#d9a843', -8, -53, 16, 6);
    rect(ctx, '#3b946f', 4, -65, 4, 15);
    rect(ctx, '#7bd6aa', 7, -62, 5, 7);
  } else if (gear === 'goggles') {
    rect(ctx, '#365c5b', -11, -49, 22, 7);
    rect(ctx, '#dba94f', -9, -45, 7, 6);
    rect(ctx, '#9bd5d0', -8, -44, 5, 4);
    rect(ctx, '#dba94f', 2, -45, 7, 6);
    rect(ctx, '#9bd5d0', 3, -44, 5, 4);
  } else if (gear === 'skull') {
    rect(ctx, '#2c2638', -12, -49, 24, 9);
    rect(ctx, '#d3d0c9', -7, -46, 14, 10);
    rect(ctx, '#22202a', -5, -43, 3, 3);
    rect(ctx, '#22202a', 2, -43, 3, 3);
    rect(ctx, '#57b7c9', -2, -38, 4, 2);
  } else if (gear === 'jester') {
    rect(ctx, '#762449', -11, -48, 22, 7);
    rect(ctx, '#e7c65c', -10, -55, 7, 10);
    rect(ctx, '#3e9c82', 3, -55, 7, 10);
    rect(ctx, '#e7c65c', -13, -58, 4, 5);
    rect(ctx, '#e7c65c', 9, -58, 4, 5);
  } else if (gear === 'hardhat') {
    rect(ctx, '#d49b27', -12, -49, 24, 6);
    rect(ctx, '#f2c44a', -8, -55, 16, 8);
    rect(ctx, '#fff0a6', -2, -56, 4, 3);
  } else if (gear === 'brim') {
    rect(ctx, '#302d32', -15, -48, 30, 4);
    rect(ctx, '#4a454d', -8, -57, 16, 10);
    rect(ctx, accent, -9, -49, 18, 2);
  } else if (gear === 'bald') {
    rect(ctx, skin, -8, -51, 16, 9);
    rect(ctx, '#8d6443', -11, -44, 3, 5);
  }
}

export function drawHero(ctx, classId, gender, x, baseY, t, options = {}) {
  const look = CLASS_LOOKUP.get(classId) || CLASS_LOOKUP.get('knight');
  const isFemale = gender === 'female';
  const anim = options.anim || 'idle';
  const scale = options.scale || 1;
  const facing = options.facing === -1 ? -1 : 1;
  const weaponVal = options.weaponVal || 2;
  const bob = anim === 'idle' ? Math.sin(t * 5) * 1.5 : 0;
  const running = anim === 'run' || anim === 'flee' || anim === 'climb';
  const runBounce = running ? Math.abs(Math.sin(t * 18)) * -3.5 : 0;
  const eatBounce = anim === 'eat' ? Math.abs(Math.sin(t * 22)) * -3 : 0;
  const flash = anim === 'hurt' && Math.floor(t * 25) % 2 === 0;
  const legSwing = running ? Math.sin(t * 20) * 4.5 : 0;
  const skin = flash ? '#fff1eb' : (isFemale ? '#d5a17e' : '#c58f6d');
  const hair = '#39271f';
  const bodyColor = flash ? '#fecaca' : look.body;
  const torsoW = look.broad ? 24 : isFemale ? 16 : 20;
  const py = baseY + bob + runBounce + eatBounce - (options.y || 0);

  ctx.save();
  ctx.translate(x, py);
  ctx.scale(facing * scale, scale);

  // Ground shadow, detached from the animated body.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(-14, baseY - py + 1, 28, 5);

  if (look.cloak) {
    rect(ctx, '#27262d', -14, -35, 28, 25);
    rect(ctx, look.trim, -13, -34, 3, 18);
    rect(ctx, '#17171c', -11, -25, 22, 13);
  }

  // Boots and legs.
  rect(ctx, '#292a30', -9 + legSwing, -13, 7, 13);
  rect(ctx, '#292a30', 2 - legSwing, -13, 7, 13);
  rect(ctx, '#66503e', -10 + legSwing, -4, 9, 4);
  rect(ctx, '#66503e', 1 - legSwing, -4, 10, 4);

  // Class silhouette and clothing.
  if (look.robe) {
    rect(ctx, bodyColor, -13, -35, 26, 25);
    rect(ctx, look.trim, -12, -31, 4, 17);
    rect(ctx, look.accent, -2, -30, 4, 17);
    rect(ctx, '#2a2630', -14, -12, 28, 3);
  } else if (look.coat) {
    rect(ctx, bodyColor, -12, -36, 24, 25);
    rect(ctx, look.trim, -12, -34, 5, 22);
    rect(ctx, '#202c31', -2, -34, 4, 22);
    rect(ctx, look.accent, 4, -30, 4, 10);
  } else {
    rect(ctx, bodyColor, -torsoW / 2, -35, torsoW, 23);
    rect(ctx, look.trim, -torsoW / 2, -34, 4, 18);
    rect(ctx, look.accent, -3, -31, 6, 14);
    rect(ctx, '#4b3626', -torsoW / 2, -15, torsoW, 3);
  }

  // Arms, pauldrons, and a class detail.
  const armColor = look.broad ? '#b97855' : bodyColor;
  rect(ctx, armColor, -torsoW / 2 - 5, -32, 6, 16);
  rect(ctx, armColor, torsoW / 2 - 1, -32, 6, 16);
  rect(ctx, skin, torsoW / 2 - 1, -19, 6, 5);
  rect(ctx, look.trim, -torsoW / 2 - 6, -33, 8, 5);
  rect(ctx, look.trim, torsoW / 2 - 2, -33, 8, 5);
  rect(ctx, look.accent, -3, -24, 6, 5);

  if (look.shield) {
    rect(ctx, '#315e93', -17, -29, 8, 16);
    rect(ctx, '#e3bf55', -15, -26, 4, 10);
    rect(ctx, look.trim, -14, -31, 2, 3);
  }
  if (classId === 'cleric' || classId === 'paladin') {
    rect(ctx, '#f5d67c', -2, -29, 4, 12);
    rect(ctx, '#f5d67c', -6, -25, 12, 4);
  } else if (classId === 'monk') {
    rect(ctx, '#e7bd75', -12, -23, 24, 3);
    rect(ctx, '#7b432b', 2, -23, 4, 8);
  } else if (classId === 'bard') {
    rect(ctx, '#e7c65c', -13, -31, 4, 15);
    rect(ctx, '#3e9c82', 9, -29, 4, 12);
  } else if (classId === 'alchemist') {
    rect(ctx, '#70d0c0', -12, -20, 5, 8);
    rect(ctx, '#b4e3d8', -11, -17, 3, 3);
  } else if (classId === 'necromancer') {
    rect(ctx, '#d6d3d1', -6, -28, 12, 3);
    rect(ctx, '#d6d3d1', -5, -24, 10, 2);
  } else if (classId === 'jester') {
    rect(ctx, '#e7c65c', -7, -33, 6, 8);
    rect(ctx, '#3e9c82', 1, -33, 6, 8);
  } else if (classId === 'witchhunter') {
    rect(ctx, '#a3483e', -10, -32, 3, 14);
    rect(ctx, '#d5c7a6', 5, -31, 2, 13);
  } else if (classId === 'delver') {
    rect(ctx, '#b48b58', -12, -30, 5, 10);
    rect(ctx, '#3c3329', -13, -18, 6, 3);
  } else if (classId === 'rogue') {
    rect(ctx, '#a3a3a3', -12, -32, 3, 11);
    rect(ctx, '#a3a3a3', 9, -32, 3, 11);
  }

  // Neck and face.
  rect(ctx, skin, -4, -43, 8, 10);
  rect(ctx, skin, isFemale ? -7 : -8, -53, isFemale ? 14 : 16, 15);
  rect(ctx, '#6b4637', -8, -43, 16, 3);
  rect(ctx, '#24242a', -5, -48, 3, 2);
  rect(ctx, '#24242a', 3, -48, 3, 2);
  rect(ctx, '#f2c4a3', -2, -43, 4, 2);

  if (gender === 'female' && ['helm','hardhat','brim'].indexOf(look.gear) === -1) {
    rect(ctx, hair, -10, -52, 4, 13);
    rect(ctx, hair, 6, -52, 4, 13);
    rect(ctx, hair, -8, -56, 16, 4);
  } else if (look.gear === 'bald') {
    rect(ctx, '#d4a373', -8, -55, 16, 4);
  } else {
    rect(ctx, hair, -9, -55, 18, 5);
  }

  drawHeadgear(ctx, look.gear, look.trim, look.accent, skin, hair);

  // Character-specific finishing touches.
  if (classId === 'berserker') {
    rect(ctx, '#d5b18a', -15, -31, 4, 9);
    rect(ctx, '#d5b18a', 11, -31, 4, 9);
  } else if (classId === 'ranger') {
    rect(ctx, '#d6b46b', -8, -30, 16, 3);
    rect(ctx, '#263c32', -7, -25, 3, 10);
  } else if (classId === 'mage') {
    rect(ctx, '#38bdf8', 8, -31, 3, 3);
    rect(ctx, '#bae6fd', 9, -35, 2, 4);
  } else if (classId === 'peasant') {
    rect(ctx, '#8e6a42', -12, -18, 5, 4);
    rect(ctx, '#8e6a42', 7, -18, 5, 4);
  }

  // Held weapon follows the existing Tower weapon strength.
  const swing = anim === 'attack' || anim === 'melee' ? Math.sin(t * 18) * 0.25 : 0;
  ctx.save();
  ctx.translate(9, -22);
  ctx.rotate(swing);
  drawWeapon(ctx, weaponVal, anim, t);
  ctx.restore();

  if (anim === 'eat') {
    rect(ctx, '#fbbf24', 9, -33 + Math.sin(t * 25) * 2, 6, 5);
    rect(ctx, '#fde68a', 11, -36, 2, 2);
  } else if (anim === 'drink') {
    rect(ctx, '#fb7185', 8, -37 + Math.sin(t * 16) * 2, 6, 7);
    rect(ctx, '#fef08a', 10, -39, 2, 2);
  }

  ctx.restore();
}

export function initTowerAvatarPicker({ onChange } = {}) {
  const preview = document.getElementById('tower-avatar-preview');
  const previewCtx = preview ? preview.getContext('2d') : null;
  const classButtons = Array.from(document.querySelectorAll('[data-avatar-class]'));
  const genderButtons = Array.from(document.querySelectorAll('[data-avatar-gender]'));
  const classLabel = document.getElementById('tower-avatar-name');
  const genderLabel = document.getElementById('tower-avatar-variant');

  const selection = { classId: 'knight', gender: 'male' };

  function syncSelection() {
    const item = CLASS_LOOKUP.get(selection.classId) || CLASS_LOOKUP.get('knight');
    if (classLabel) classLabel.textContent = item.name.toUpperCase();
    if (genderLabel) genderLabel.textContent = selection.gender.toUpperCase();
    classButtons.forEach(button => {
      const selected = button.dataset.avatarClass === selection.classId;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    genderButtons.forEach(button => {
      const selected = button.dataset.avatarGender === selection.gender;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    if (typeof onChange === 'function') onChange({ ...selection });
  }

  classButtons.forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.avatarClass;
      if (CLASS_LOOKUP.has(id)) {
        selection.classId = id;
        syncSelection();
      }
    });
  });

  genderButtons.forEach(button => {
    button.addEventListener('click', () => {
      const gender = button.dataset.avatarGender;
      if (AVATAR_GENDERS.includes(gender)) {
        selection.gender = gender;
        syncSelection();
      }
    });
  });

  document.getElementById('tower-avatar-random')?.addEventListener('click', () => {
    selection.classId = AVATAR_CLASSES[Math.floor(Math.random() * AVATAR_CLASSES.length)].id;
    selection.gender = AVATAR_GENDERS[Math.floor(Math.random() * AVATAR_GENDERS.length)];
    syncSelection();
  });

  function renderPreview(ts) {
    if (previewCtx && preview) {
      const w = preview.width;
      const h = preview.height;
      previewCtx.imageSmoothingEnabled = false;
      previewCtx.clearRect(0, 0, w, h);
      previewCtx.fillStyle = '#171411';
      previewCtx.fillRect(0, 0, w, h);
      previewCtx.fillStyle = '#30251c';
      previewCtx.fillRect(0, h - 15, w, 15);
      drawHero(previewCtx, selection.classId, selection.gender, w / 2, h - 10, ts / 1000, {
        scale: 1.55, anim: 'idle', weaponVal: 2, facing: 1
      });
    }
    requestAnimationFrame(renderPreview);
  }

  syncSelection();
  requestAnimationFrame(renderPreview);

  return {
    getSelection: () => ({ ...selection }),
    setSelection: (value = {}) => {
      if (CLASS_LOOKUP.has(value.classId)) selection.classId = value.classId;
      if (AVATAR_GENDERS.includes(value.gender)) selection.gender = value.gender;
      syncSelection();
    }
  };
}
