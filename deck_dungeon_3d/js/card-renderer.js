/**
 * Renders dealt room cards as placeholder voxel entities with compact
 * rank/suit labels and suit-coloured floor halos for food and weapons.
 */
import { getCardCatalogEntryForCard } from './card-catalog.js';
import { getSpriteForCard } from './sprites.js';
import { createVoxelSprite, createVoxelFromImage } from './voxels.js';

const SLOT_X = [-2.4, -0.8, 0.8, 2.4];
const CARD_Z = -5.4;

function makeCardEntity(entry) {
   const sprite = getSpriteForCard(entry.id);
   if (sprite) {
     if (sprite.image) {
       return createVoxelFromImage(sprite.image, sprite.pixelSize, sprite.depth || 1);
     }
     return createVoxelSprite(sprite.pattern, sprite.palette, sprite.pixelSize);
   }
   return makePlaceholderVoxel();
 }

 function makePlaceholderVoxel() {
  // A flat 2D pixel map extruded by createVoxelSprite into exactly one
  // voxel of depth, matching the construction of the authored sprites.
  const pattern = [
    '..WWW..',
    '.WWWWW.',
    'WWWWWWW',
    'WW.W.WW',
    'WWWWWWW',
    '.WWWWW.',
    '.WW.WW.',
    'WW...WW'
  ];
  const palette = {
    W: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.82,
      metalness: 0
    })
  };
  return createVoxelSprite(pattern, palette, 0.11);
}

// Original pickup-beacon gradient and halo implementation from
// "3D Retro Dungeon Room (3).html".
function createBeamGradientTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 4;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, 64);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 0.0)');
  gradient.addColorStop(0.55, 'rgba(255, 255, 255, 0.18)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0.65)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 4, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;
  return texture;
}

const beamGradientTex = createBeamGradientTexture();
const pickupBeacons = [];
const animatedEntities = [];
const entityLabels = [];

/**
 * Creates a glowing halo ring on the floor with a soft vertical light column.
 * Geometry and material settings are retained from the standalone prototype.
 */
function createPickupBeacon(parent, x, z, colorHex, radius = 0.48, height = 2.4) {
  const group = new THREE.Group();
  group.position.set(x, 0.015, z);

  const ringMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.78,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(radius * 0.88, radius, 24),
    ringMat
  );
  ring.rotation.x = -Math.PI / 2;
  group.add(ring);

  const beamMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    map: beamGradientTex,
    transparent: true,
    opacity: 0.5,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.88, radius * 0.96, height, 20, 1, true),
    beamMat
  );
  beam.position.y = height / 2;
  group.add(beam);

  parent.add(group);
  pickupBeacons.push({ ring, beam, phase: Math.random() * Math.PI * 2, parent });
  return group;
}

export function updatePickupBeacons(entityT) {
  for (const { entity } of animatedEntities) {
    const animation = entity.userData.idleAnimation;

    if (animation === 'food') {
      // All food and healing pickups use the original 10♥ potion motion.
      entity.rotation.y = entity.userData.facingRotationY + entityT * 0.9;
      entity.position.y = entity.userData.baseY + Math.sin(entityT * 2.4) * 0.06;
    } else if (animation === 'weapon') {
      // Every weapon uses the original mace's slow spin and gentle bob.
      entity.rotation.y = entity.userData.facingRotationY + entityT * 1.45;
      entity.position.y = entity.userData.baseY + Math.sin(entityT * 2.8 + 1.0) * 0.07;
    } else if (animation === 'monster') {
      // Give each monster a slightly different, fixed bob rhythm so the
      // room feels alive without their movement changing unpredictably.
      const speed = entity.userData.bobSpeed;
      const phase = entity.userData.bobPhase;
      const amplitude = entity.userData.bobAmplitude;
      entity.position.y = entity.userData.baseY
        + Math.sin(entityT * speed + phase) * amplitude;
    }
  }

  // Keep each nameplate just above the actual voxel silhouette. Measuring
  // the entity each frame also handles asynchronously loaded image sprites,
  // idle bobbing, and selection scaling without fixed per-card offsets.
  for (const { entity, label } of entityLabels) {
    entity.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(entity);
    if (!bounds.isEmpty()) label.position.y = bounds.max.y + 0.25;
  }

  for (const beacon of pickupBeacons) {
    const pulse = 0.85 + Math.sin(entityT * 2.6 + beacon.phase) * 0.15;
    beacon.ring.material.opacity = 0.72 * pulse;
    beacon.beam.material.opacity = 0.46 * pulse;
  }
}

function makeRankSuitLabel(entry) {
  const canvas = document.createElement('canvas');
  // Match the old game's compact 46:14 bordered nameplate proportions.
  canvas.width = 256;
  canvas.height = 80;
  const ctx = canvas.getContext('2d');

  const colours = entry.type === 'monster'
    ? { border: '#dc2626', text: '#fca5a5' }
    : entry.type === 'weapon'
      ? { border: '#f59e0b', text: '#fde047' }
      : { border: '#10b981', text: '#6ee7b7' };

  // The original /3d/ labels used a near-black panel with a one-pixel
  // category-coloured outline: red monsters, amber weapons, green food.
  ctx.fillStyle = 'rgba(15, 15, 20, 0.88)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = colours.border;
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

  ctx.font = 'bold 43px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = colours.text;
  const labelText = entry.value >= 11
    ? `${entry.rank}${entry.suitSymbol} ${entry.value}`
    : `${entry.rank}${entry.suitSymbol}`;
  ctx.fillText(labelText, canvas.width / 2, canvas.height / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false
  }));
  sprite.scale.set(1.04, 0.325, 1);
  return sprite;
}

export function renderRoomCards(scene, cards, { facingNorth = true } = {}) {
  const cardZ = facingNorth ? CARD_Z : -CARD_Z;
  const group = new THREE.Group();
  group.name = 'dealt-room-cards';

  cards.forEach((card, index) => {
    if (!card) return;
    const entry = getCardCatalogEntryForCard(card);
    if (!entry) return;

    // Hearts represent health/food; diamonds represent weapons.
    const haloColour = entry.suit === 'hearts' ? 0xef3038
      : entry.suit === 'diamonds' ? 0xfacc15
        : null;

    if (haloColour !== null) {
      const radius = entry.suit === 'hearts' ? 0.46 : 0.48;
      const halo = createPickupBeacon(
        group, SLOT_X[index], cardZ,
        haloColour, radius, 1.0
      );
      halo.userData.cardId = card.id;
      halo.userData.slotIndex = index;
    }

    const entity = makeCardEntity(entry);
    const idleAnimation = entry.type === 'monster'
      ? 'monster'
      : entry.type === 'weapon'
        ? 'weapon'
        : entry.type === 'potion' ? 'food' : null;
    // Keep the same world-facing orientation for each slot at both ends.
    // The camera's 180-degree turn supplies the opposite-end reversal; do not
    // apply a second view-dependent flip here.
    const facesRight = index < 2;
    const flipForView = facesRight;
    const baseFacingRotationY = flipForView ? Math.PI : 0;
    // Turn monsters slightly toward the room's centre. With the existing
    // left/right facing convention, subtracting the same small yaw angles
    // their outward-facing normals inward on both sides.
    const inwardMonsterYaw = entry.type === 'monster' ? -Math.PI / 18 : 0;
    entity.userData.facingRotationY = baseFacingRotationY + inwardMonsterYaw;
    entity.rotation.y = entity.userData.facingRotationY;

    // Keep monster positioning tied to the full authored sprite canvas,
    // not its lowest visible voxel. Transparent rows at the bottom are
    // intentional artwork spacing (for example, the ghost's float gap).
    // Pickups retain their authored vertical offsets.
    let baseY = 1.05;
    if (entry.type === 'monster') {
      const sprite = getSpriteForCard(entry.id);
      const canvasRows = sprite?.pattern?.length || 32;
      const pixelSize = sprite?.pixelSize || 0.04;
      // Sprite rows are centered around the entity origin; half the canvas
      // height places the canvas bottom at floor level. Keep bob clearance.
      baseY = (canvasRows * pixelSize) / 2 + 0.05;
    }
    entity.position.set(SLOT_X[index], baseY, cardZ);
    entity.userData.cardId = card.id;
    entity.userData.slotIndex = index;
    entity.userData.entityVoxel = true;
    entity.userData.cardName = entry.name;
    entity.userData.idleAnimation = idleAnimation;
    entity.userData.baseY = baseY;
    if (idleAnimation === 'monster') {
      // Randomize once at spawn, then keep the motion smooth and stable.
      entity.userData.bobSpeed = 1.6 + Math.random() * 0.9;
      entity.userData.bobPhase = Math.random() * Math.PI * 2;
      entity.userData.bobAmplitude = 0.025 + Math.random() * 0.025;
    }
    if (idleAnimation) animatedEntities.push({ entity, parent: group });
    group.add(entity);

    const label = makeRankSuitLabel(entry);
    label.position.set(SLOT_X[index], baseY + 0.5, cardZ);
    label.userData.cardId = card.id;
    label.userData.slotIndex = index;
    group.add(label);
    entityLabels.push({ entity, label, parent: group });
  });

  scene.add(group);
  return group;
}

export function removeRoomCards(scene, group) {
  if (!group) return;
  scene.remove(group);
  for (let i = entityLabels.length - 1; i >= 0; i--) {
    if (entityLabels[i].parent === group) entityLabels.splice(i, 1);
  }
  for (let i = animatedEntities.length - 1; i >= 0; i--) {
    if (animatedEntities[i].parent === group) animatedEntities.splice(i, 1);
  }
  for (let i = pickupBeacons.length - 1; i >= 0; i--) {
    if (pickupBeacons[i].parent === group) pickupBeacons.splice(i, 1);
  }
  group.traverse(object => {
    if (object.material) {
      if (object.material.map) object.material.map.dispose();
      object.material.dispose();
    }
  });
}

export function setSelectedRoomCard(group, selectedSlot) {
  if (!group) return;
  group.children.forEach(object => {
    if (!object.userData.entityVoxel) return;
    object.scale.setScalar(object.userData.slotIndex === selectedSlot ? 1.14 : 1);
  });
}
