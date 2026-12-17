/**
 * Renders the four dealt room cards as simple voxel entities with floating
 * name/rank labels. White blocks are the generic placeholder until each
 * card type has its own dedicated voxel model.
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

  // A chunky, unmistakably 3D voxel block rather than a flat card image.
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.92, 0.92),
    material
  );
  group.add(body);

  // Small raised top block gives the placeholder a deliberately voxel-like silhouette.
  const crown = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.18, 0.34),
    material
  );
  crown.position.set(0, 0.55, 0);
  group.add(crown);

  return group;
}

function makeNameLabel(entry) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 112;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = 'bold 42px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#090a0d';
  ctx.fillStyle = '#fff0c2';
  ctx.strokeText(entry.name.toUpperCase(), 256, 38);
  ctx.fillText(entry.name.toUpperCase(), 256, 38);
  ctx.font = 'bold 27px monospace';
  ctx.fillStyle = entry.type === 'monster' ? '#fca5a5'
    : entry.type === 'weapon' ? '#fde68a' : '#86efac';
  const typeLabel = entry.type === 'potion' ? 'FOOD' : entry.type.toUpperCase();
  const rankLabel = entry.rank + entry.suitSymbol;
  ctx.strokeText(`${rankLabel}  •  ${typeLabel}`, 256, 83);
  ctx.fillText(`${rankLabel}  •  ${typeLabel}`, 256, 83);

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false
  }));
  sprite.scale.set(2.5, 0.55, 1);
  return sprite;
}

export function renderRoomCards(scene, cards) {
  const group = new THREE.Group();
  group.name = 'dealt-room-cards';

  cards.forEach((card, index) => {
    if (!card) return;
    const entry = getCardCatalogEntryForCard(card);
    if (!entry) return;

    const entity = makePlaceholderVoxel();
    entity.position.set(SLOT_X[index], 1.05, CARD_Z);
    entity.userData.cardId = card.id;
    entity.userData.cardName = entry.name;
    group.add(entity);

    const label = makeNameLabel(entry);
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
