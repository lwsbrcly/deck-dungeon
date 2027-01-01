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
  // Faithful port of the supplied FULL HERO SHOWCASE drawHero(), with its
  // showcase globals exposed as options so Tower can supply its live state.
  const anim = options.anim || 'idle';
  const weaponVal = options.weaponVal ?? 6;
  const facing = options.facing === -1 ? -1 : 1;
  const scale = options.scale || 1;
  const isFem = gender === 'f' || gender === 'female';
  const bob = anim === 'idle' ? Math.sin(t * 5) * 2 : 0;
  const runBounce = anim === 'run' ? Math.abs(Math.sin(t * 18)) * -6 : 0;
  const legSwing = anim === 'run' ? Math.sin(t * 20) * 5 : 0;
  const hurtFlash = anim === 'hurt' && Math.floor(t * 22) % 2 === 0;
  const swing = anim === 'attack' ? 0.95 : 0;
  const flash = hurtFlash;
  const skin = flash ? '#fef2f2' : '#e7c6a5';
  const legs = {
    knight:'#4b5563', berserker:'#78350f', peasant:'#57534e', ranger:'#3f2e21',
    mage:'#1e1b4b', rogue:'#18181b', paladin:'#cbd5e1', cleric:'#52525b',
    monk:'#7c2d12', bard:'#3f2e21', alchemist:'#3f2e21', necromancer:'#18181b',
    jester:'#991b1b', delver:'#292524', witchhunter:'#0f172a'
  };
  ctx.save();
  ctx.translate(x, baseY - (options.y || 0));
  ctx.scale(facing * scale, scale);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(-12, -2, 24, 5);
  ctx.translate(0, bob + runBounce);

  // Back accessories.
  if (classId === 'ranger') {
    ctx.fillStyle='#5c3a21'; ctx.fillRect(-14,-31,6,14);
    ctx.fillStyle='#f5f5f4'; ctx.fillRect(-13,-35,2,4); ctx.fillRect(-10,-34,2,3);
  } else if (classId === 'mage') {
    ctx.fillStyle=flash?'#fecaca':'#312e81'; ctx.fillRect(-13,-27,6,isFem?22:19);
  } else if (classId === 'rogue') {
    ctx.fillStyle=flash?'#fecaca':'#18181b'; ctx.fillRect(-13,-28,6,isFem?19:16);
  } else if (classId === 'bard') {
    ctx.fillStyle='#92400e'; ctx.fillRect(-14,-38,3,18);
    ctx.fillStyle='#d97706'; ctx.fillRect(-16,-24,7,10);
  } else if (classId === 'necromancer') {
    ctx.fillStyle=flash?'#fecaca':'#27272a'; ctx.fillRect(-13,-28,6,22);
    ctx.fillStyle='#52525b'; ctx.fillRect(-14,-8,4,4);
  } else if (classId === 'witchhunter') {
    ctx.fillStyle=flash?'#fecaca':'#1e293b'; ctx.fillRect(-13,-27,6,isFem?21:19);
  }

  // Legs and boots.
  ctx.fillStyle = flash ? '#fecaca' : (legs[classId] || '#4b5563');
  if (classId === 'jester') {
    ctx.fillRect(-8+legSwing,-12,6,12);
    ctx.fillStyle=flash?'#fecaca':'#eab308'; ctx.fillRect(2-legSwing,-12,6,12);
  } else {
    ctx.fillRect(-8+legSwing,-12,6,12); ctx.fillRect(2-legSwing,-12,6,12);
  }

  const torsoX = isFem ? -8 : -10;
  const torsoW = isFem ? 16 : 20;
  const torso = (color, y=-28, h=17) => { ctx.fillStyle=flash?'#fca5a5':color; ctx.fillRect(torsoX,y,torsoW,h); };

  // Exact class-specific tunics, armour, robes and trim from the showcase.
  if (classId==='knight') {
    torso('#94a3b8'); ctx.fillStyle='#b91c1c'; ctx.fillRect(-5,-24,10,isFem?15:13);
    ctx.fillStyle='#d97706'; ctx.fillRect(torsoX,-16,torsoW,3);
  } else if (classId==='berserker') {
    torso('#d6a47d'); ctx.fillStyle='#451a03'; ctx.fillRect(torsoX,-25,4,15);
    ctx.fillRect(isFem?4:6,-25,4,15); ctx.fillRect(torsoX,-15,torsoW,5);
    ctx.fillStyle='#78350f'; ctx.fillRect(torsoX-2,-29,torsoW+4,6);
    ctx.fillStyle='#b45309'; ctx.fillRect(torsoX-1,-28,4,3); ctx.fillRect(4,-28,4,3);
  } else if (classId==='peasant') {
    torso(isFem?'#a3b18a':'#b89f7d'); ctx.fillStyle='#7f5539'; ctx.fillRect(-4,-22,6,5);
    ctx.fillStyle='#d6d3d1'; ctx.fillRect(torsoX,-16,torsoW,2);
    if(isFem){ctx.fillStyle='#8d7b68';ctx.fillRect(-10,-14,20,6);}
  } else if (classId==='ranger') {
    torso('#166534'); ctx.fillStyle='#5c3a21'; ctx.fillRect(-5,-26,10,14);
    ctx.fillStyle='#92400e'; ctx.fillRect(torsoX,-16,torsoW,3);
    ctx.fillStyle='#d97706'; ctx.fillRect(torsoX,-28,torsoW,4);
  } else if (classId==='mage') {
    torso('#4338ca',-28,18); ctx.fillStyle='#fbbf24'; ctx.fillRect(-2,-26,4,16);
    ctx.fillRect(torsoX,-12,torsoW,2);
    if(isFem){ctx.fillStyle='#4f46e5';ctx.fillRect(-10,-14,20,5);}
  } else if (classId==='rogue') {
    torso('#27272a'); ctx.fillStyle='#b91c1c';ctx.fillRect(torsoX,-28,torsoW,4);
    ctx.fillStyle='#52525b';ctx.fillRect(torsoX,-16,torsoW,3);
    ctx.fillStyle='#e4e4e7';ctx.fillRect(2,-16,4,3);
  } else if (classId==='paladin') {
    torso('#f8fafc');ctx.fillStyle='#eab308';ctx.fillRect(-2,-26,4,15);ctx.fillRect(-6,-21,12,3);
    ctx.fillStyle='#38bdf8';ctx.fillRect(torsoX,-16,torsoW,2);
    if(isFem){ctx.fillStyle='#e2e8f0';ctx.fillRect(-9,-14,18,5);}
  } else if (classId==='cleric') {
    torso('#e7e5e4',-28,18);ctx.fillStyle='#7e22ce';ctx.fillRect(-4,-28,8,17);
    ctx.fillStyle='#eab308';ctx.fillRect(-2,-28,4,17);ctx.fillRect(torsoX,-13,torsoW,2);
  } else if (classId==='monk') {
    torso('#ea580c');ctx.fillStyle='#9a3412';ctx.fillRect(torsoX,-26,torsoW,3);ctx.fillRect(torsoX,-16,torsoW,4);
    ctx.fillStyle='#fde68a';ctx.fillRect(-5,-24,3,3);ctx.fillRect(-1,-21,3,3);ctx.fillRect(3,-24,3,3);
  } else if (classId==='bard') {
    torso('#7e22ce');ctx.fillStyle='#fbbf24';ctx.fillRect(-4,-28,8,14);
    ctx.fillStyle='#f8fafc';ctx.fillRect(-2,-28,4,6);
    if(isFem){ctx.fillStyle='#6b21a8';ctx.fillRect(-10,-14,20,6);}
  } else if (classId==='alchemist') {
    torso('#047857',-28,18);ctx.fillStyle='#78350f';ctx.fillRect(-8,-28,4,18);
    ctx.fillRect(torsoX,-15,torsoW,3);ctx.fillStyle='#fbbf24';ctx.fillRect(1,-15,4,3);
  } else if (classId==='necromancer') {
    torso('#18181b',-28,18);ctx.fillStyle='#e5e7eb';
    ctx.fillRect(-5,-25,10,2);ctx.fillRect(-4,-21,8,2);ctx.fillRect(-3,-17,6,2);
  } else if (classId==='jester') {
    ctx.fillStyle=flash?'#fca5a5':'#dc2626';ctx.fillRect(torsoX,-28,torsoW/2,17);
    ctx.fillStyle=flash?'#fca5a5':'#eab308';ctx.fillRect(0,-28,torsoW/2,17);
    ctx.fillStyle='#dc2626';ctx.fillRect(0,-19,torsoW/2,8);
    ctx.fillStyle='#eab308';ctx.fillRect(torsoX,-19,torsoW/2,8);
    ctx.fillStyle='#f8fafc';ctx.fillRect(torsoX-1,-29,torsoW+2,3);
  } else if (classId==='delver') {
    torso('#ca8a04');ctx.fillStyle='#292524';ctx.fillRect(-6,-24,12,15);
    ctx.fillStyle='#57534e';ctx.fillRect(-4,-22,8,11);
  } else if (classId==='witchhunter') {
    torso('#334155',-28,18);ctx.fillStyle='#0f172a';ctx.fillRect(torsoX,-16,torsoW,3);
    ctx.fillRect(-2,-28,4,18);ctx.fillStyle='#e2e8f0';ctx.fillRect(-1,-16,4,3);
  }

  // Head and class-specific headgear.
  if(classId==='knight'){
    ctx.fillStyle=flash?'#fef2f2':'#cbd5e1';ctx.fillRect(-9,-42,18,15);
    ctx.fillStyle='#1e293b';ctx.fillRect(-1,-36,9,4);ctx.fillStyle='#ef4444';
    ctx.fillRect(-4,-48,9,6);ctx.fillRect(-9,-46,6,5);
    if(isFem){ctx.fillStyle='#fbbf24';ctx.fillRect(-12,-37,4,9);ctx.fillRect(-14,-33,3,7);}
  } else if(classId==='berserker'){
    ctx.fillStyle=flash?'#fef2f2':'#e0b088';ctx.fillRect(-8,-42,16,14);
    ctx.fillStyle='#1e293b';ctx.fillRect(2,-37,3,3);ctx.fillStyle='#dc2626';ctx.fillRect(0,-33,8,2);
    ctx.fillStyle='#9a3412';ctx.fillRect(-9,-45,18,5);
    if(isFem){ctx.fillRect(-12,-40,4,15);ctx.fillRect(-14,-34,3,8);}
    else{ctx.fillRect(-2,-31,10,4);ctx.fillStyle='#e5e7eb';ctx.fillRect(-9,-49,4,5);ctx.fillRect(5,-49,4,5);}
  } else if(classId==='peasant'){
    ctx.fillStyle=flash?'#fef2f2':'#e7c6a5';ctx.fillRect(-8,-41,16,13);
    ctx.fillStyle='#1e293b';ctx.fillRect(2,-36,3,3);ctx.fillStyle=isFem?'#78350f':'#57534e';
    if(isFem)ctx.fillRect(-11,-37,4,11);else ctx.fillRect(-9,-38,3,5);
    ctx.fillStyle='#eab308';ctx.fillRect(-13,-43,26,3);ctx.fillRect(-8,-47,16,5);
    ctx.fillStyle='#b91c1c';ctx.fillRect(-8,-43,16,2);
  } else if(classId==='ranger'){
    ctx.fillStyle=flash?'#fef2f2':'#e0b088';ctx.fillRect(-8,-41,16,13);
    ctx.fillStyle='#1e293b';ctx.fillRect(2,-36,3,3);ctx.fillStyle='#14532d';
    ctx.fillRect(-10,-45,20,6);ctx.fillRect(-10,-40,6,12);
    ctx.fillStyle=isFem?'#fde047':'#ef4444';ctx.fillRect(-8,-50,3,6);
    if(isFem){ctx.fillStyle='#b45309';ctx.fillRect(-12,-33,4,8);}
  } else if(classId==='mage'){
    ctx.fillStyle=flash?'#fef2f2':'#e7c6a5';ctx.fillRect(-8,-41,16,13);
    ctx.fillStyle='#38bdf8';ctx.fillRect(2,-36,3,3);ctx.fillStyle='#312e81';
    ctx.fillRect(-13,-43,26,3);ctx.fillRect(-8,-48,16,5);ctx.fillRect(-5,-53,9,5);ctx.fillRect(-2,-57,5,4);
    ctx.fillStyle='#fbbf24';ctx.fillRect(-8,-44,16,2);
    if(isFem){ctx.fillStyle='#1e293b';ctx.fillRect(-11,-38,4,11);}
  } else if(classId==='rogue'){
    ctx.fillStyle=flash?'#fef2f2':'#d6a47d';ctx.fillRect(-8,-41,16,13);
    ctx.fillStyle='#18181b';ctx.fillRect(-10,-45,20,7);ctx.fillRect(-10,-40,6,13);
    ctx.fillStyle='#b91c1c';ctx.fillRect(-3,-34,11,6);ctx.fillStyle='#f8fafc';ctx.fillRect(2,-37,3,2);
    if(isFem){ctx.fillStyle='#27272a';ctx.fillRect(-12,-35,3,10);}
  } else if(classId==='paladin'){
    ctx.fillStyle=flash?'#fef2f2':'#f1f5f9';ctx.fillRect(-9,-42,18,15);
    ctx.fillStyle='#1e293b';ctx.fillRect(-1,-36,9,4);ctx.fillStyle='#fde047';
    ctx.fillRect(-5,-47,10,5);ctx.fillRect(-2,-50,4,3);
    if(isFem){ctx.fillStyle='#fef08a';ctx.fillRect(-12,-36,4,10);}
  } else if(classId==='cleric'){
    ctx.fillStyle=flash?'#fef2f2':'#e7c6a5';ctx.fillRect(-8,-41,16,13);
    ctx.fillStyle='#1e293b';ctx.fillRect(2,-36,3,3);ctx.fillStyle='#f5f5f4';
    ctx.fillRect(-10,-46,20,6);ctx.fillRect(-10,-40,6,13);
    ctx.fillStyle='#eab308';ctx.fillRect(-6,-48,12,3);
    if(isFem){ctx.fillStyle='#f5f5f4';ctx.fillRect(-11,-34,4,8);}
  } else if(classId==='monk'){
    ctx.fillStyle=flash?'#fef2f2':'#e0b088';ctx.fillRect(-8,-41,16,13);
    ctx.fillStyle='#1e293b';ctx.fillRect(2,-36,3,3);ctx.fillStyle='#dc2626';ctx.fillRect(-9,-41,18,3);
    if(isFem){ctx.fillStyle='#292524';ctx.fillRect(-11,-43,6,6);}
    else{ctx.fillStyle='#dc2626';ctx.fillRect(-12,-40,4,7);}
  } else if(classId==='bard'){
    ctx.fillStyle=flash?'#fef2f2':'#e7c6a5';ctx.fillRect(-8,-41,16,13);
    ctx.fillStyle='#1e293b';ctx.fillRect(2,-36,3,3);ctx.fillStyle='#6b21a8';ctx.fillRect(-10,-46,20,6);
    ctx.fillStyle='#fbbf24';ctx.fillRect(-8,-51,4,6);ctx.fillStyle='#f8fafc';ctx.fillRect(-10,-53,4,4);
    if(isFem){ctx.fillStyle='#b45309';ctx.fillRect(-11,-36,4,10);}
  } else if(classId==='alchemist'){
    ctx.fillStyle=flash?'#fef2f2':'#e7c6a5';ctx.fillRect(-8,-41,16,13);
    ctx.fillStyle='#1e293b';ctx.fillRect(2,-36,3,3);ctx.fillStyle=isFem?'#78350f':'#57534e';
    ctx.fillRect(-9,-45,18,6);if(isFem)ctx.fillRect(-11,-39,4,11);
    ctx.fillStyle='#b45309';ctx.fillRect(-9,-43,18,4);ctx.fillStyle='#4ade80';
    ctx.fillRect(1,-42,4,3);ctx.fillRect(-5,-42,4,3);
  } else if(classId==='necromancer'){
    ctx.fillStyle='#e5e7eb';ctx.fillRect(-7,-40,14,12);ctx.fillStyle='#09090b';
    ctx.fillRect(1,-36,4,3);ctx.fillRect(-4,-36,3,3);ctx.fillStyle='#27272a';
    ctx.fillRect(-10,-45,20,7);ctx.fillRect(-10,-40,6,13);
    if(isFem){ctx.fillStyle='#38bdf8';ctx.fillRect(2,-35,2,2);}
  } else if(classId==='jester'){
    ctx.fillStyle=flash?'#fef2f2':'#e7c6a5';ctx.fillRect(-8,-41,16,13);
    ctx.fillStyle='#1e293b';ctx.fillRect(2,-36,3,3);ctx.fillStyle='#dc2626';
    ctx.fillRect(-9,-46,9,6);ctx.fillRect(-13,-50,5,5);ctx.fillStyle='#eab308';
    ctx.fillRect(0,-46,9,6);ctx.fillRect(7,-50,5,5);ctx.fillStyle='#fef08a';
    ctx.fillRect(-14,-46,3,3);ctx.fillRect(11,-46,3,3);
  } else if(classId==='delver'){
    ctx.fillStyle=flash?'#fef2f2':'#e0b088';ctx.fillRect(-8,-41,16,13);
    ctx.fillStyle='#1e293b';ctx.fillRect(2,-36,3,3);ctx.fillStyle='#57534e';ctx.fillRect(-10,-46,20,7);
    ctx.fillStyle='#f8fafc';ctx.fillRect(4,-52,4,6);const flick=Math.sin(t*16)*1.5;
    ctx.fillStyle='#f97316';ctx.fillRect(3,-57-flick*0.5,6,5);
    ctx.fillStyle='#fde047';ctx.fillRect(4,-56-flick*0.5,4,3);
    if(isFem){ctx.fillStyle='#78350f';ctx.fillRect(-11,-37,4,11);}
  } else if(classId==='witchhunter'){
    ctx.fillStyle=flash?'#fef2f2':'#e7c6a5';ctx.fillRect(-8,-41,16,13);
    ctx.fillStyle='#1e293b';ctx.fillRect(2,-36,3,3);ctx.fillStyle='#0f172a';
    ctx.fillRect(-14,-43,28,3);ctx.fillRect(-8,-49,16,6);ctx.fillStyle='#e2e8f0';
    ctx.fillRect(-8,-45,16,2);ctx.fillRect(0,-46,4,4);
    if(isFem){ctx.fillStyle='#1e293b';ctx.fillRect(-11,-38,4,11);}
  }

  // Class off-hand items.
  if(classId==='knight'){
    ctx.fillStyle='#3b82f6';ctx.fillRect(-14,-27,8,13);ctx.fillStyle='#fde047';ctx.fillRect(-12,-25,4,9);
  } else if(classId==='berserker'){
    ctx.fillStyle='#78350f';ctx.fillRect(-14,-25,8,9);ctx.fillStyle='#d6d3d1';ctx.fillRect(-11,-22,2,3);
  } else if(classId==='peasant'){
    ctx.fillStyle='#92400e';ctx.fillRect(-13,-24,6,8);
  } else if(classId==='mage'){
    ctx.fillStyle='#1e1b4b';ctx.fillRect(-14,-26,7,11);ctx.fillStyle='#38bdf8';ctx.fillRect(-12,-23,3,5);
  } else if(classId==='paladin'){
    ctx.fillStyle='#f8fafc';ctx.fillRect(-15,-28,9,15);ctx.fillStyle='#eab308';ctx.fillRect(-12,-26,3,11);
  } else if(classId==='alchemist'){
    ctx.fillStyle='#d6d3d1';ctx.fillRect(-14,-26,4,3);ctx.fillStyle='#22c55e';ctx.fillRect(-15,-23,6,7);
  } else if(classId==='necromancer'){
    ctx.fillStyle='#7dd3fc';ctx.fillRect(-15,-25,6,6);ctx.fillStyle='#e0f2fe';ctx.fillRect(-14,-24,4,4);
  } else if(classId==='cleric'){
    ctx.fillStyle='#eab308';ctx.fillRect(-14,-25,6,7);ctx.fillStyle='#fef08a';ctx.fillRect(-12,-23,2,3);
  }

  // Showcase weapon drawing; Tower feeds the currently equipped weapon value.
  ctx.save();ctx.translate(10,-22);ctx.rotate(-0.4+swing);
  ctx.fillStyle='#78350f';ctx.fillRect(0,-2,6,4);ctx.fillStyle='#fbbf24';ctx.fillRect(5,-5,3,10);
  ctx.fillStyle=weaponVal>=8?'#38bdf8':'#e2e8f0';
  ctx.fillRect(8,-2,12+weaponVal*1.1,4);
  ctx.restore();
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
