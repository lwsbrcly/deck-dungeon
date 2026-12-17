/**
 * Renders dealt room cards as placeholder voxel entities with compact
 * rank/suit labels and suit-coloured floor halos for food and weapons.
 */
import { getCardCatalogEntryForCard } from './card-catalog.js';

const SLOT_X = [-2.4, -0.8, 0.8, 2.4];
const CARD_Z = -5.4;

function makePlaceholderVoxel() {
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.82,
    metalness: 0
  });

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.92, 0.92),
    material
  );
  group.add(body);

  const crown = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.18, 0.34),
    material
  );
  crown.position.set(0, 0.55, 0);
  group.add(crown);

  return group;
}

function makeHalo(colour) {
  const halo = new THREE.Group();
  halo.name = 'entity-halo';

  // Flat luminous ring at floor level.
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.055, 6, 32),
    new THREE.MeshBasicMaterial({
      color: colour,
      transparent: true,
      opacity: 0.95
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.035;
  halo.add(ring);

  // Soft upward flare rising from the ring around the entity.
  const glow = new THREE.Mesh(
    new THREE.ConeGeometry(0.78, 1.12, 32, 1, true),
    new THREE.MeshBasicMaterial({
      color: colour,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  glow.position.y = 0.56;
  halo.add(glow);

  return halo;
}

function makeRankSuitLabel(entry) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 80;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = 'bold 58px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 9;
  ctx.strokeStyle = '#090a0d';
  ctx.fillStyle = '#fff0c2';
  const labelText = `${entry.rank}${entry.suitSymbol}`;
  ctx.strokeText(labelText, 128, 40);
  ctx.fillText(labelText, 128, 40);

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false
  }));
  sprite.scale.set(1.15, 0.36, 1);
  return sprite;
}

export function renderRoomCards(scene, cards) {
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
      const halo = makeHalo(haloColour);
      halo.position.set(SLOT_X[index], 0, CARD_Z);
      halo.userData.cardId = card.id;
      group.add(halo);
    }

    const entity = makePlaceholderVoxel();
    entity.position.set(SLOT_X[index], 1.05, CARD_Z);
    entity.userData.cardId = card.id;
    entity.userData.cardName = entry.name;
    group.add(entity);

    const label = makeRankSuitLabel(entry);
    label.position.set(SLOT_X[index], 2.05, CARD_Z);
    label.userData.cardId = card.id;
    group.add(label);
  });

  scene.add(group);
  return group;
}

export function removeRoomCards(scene, group) {
  if (!group) return;
  scene.remove(group);
  group.traverse(object => {
    if (object.material) {
      if (object.material.map) object.material.map.dispose();
      object.material.dispose();
    }
  });
}
