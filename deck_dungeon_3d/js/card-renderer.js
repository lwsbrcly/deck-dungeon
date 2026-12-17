/**
 * Renders the four dealt room cards as camera-facing sprites with floating
 * name/rank labels. Artwork comes from the original Deck Dungeon theme.
 */
import { getCardCatalogEntryForCard } from './card-catalog.js';

const SLOT_X = [-2.4, -0.8, 0.8, 2.4];
const CARD_Z = -5.4;

function makeFallbackTexture(card, entry) {
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  const colour = card.type === 'monster' ? '#7f1d1d'
    : card.type === 'weapon' ? '#78350f' : '#065f46';

  ctx.fillStyle = '#111318';
  ctx.fillRect(0, 0, 192, 192);
  ctx.fillStyle = colour;
  ctx.fillRect(12, 12, 168, 168);
  ctx.strokeStyle = '#d6b36a';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 168, 168);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff1c2';
  ctx.font = 'bold 48px monospace';
  ctx.fillText(entry.suitSymbol + entry.rank, 96, 76);
  ctx.font = 'bold 17px monospace';
  ctx.fillText(entry.name.toUpperCase().slice(0, 16), 96, 132);
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  return texture;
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

    const material = new THREE.SpriteMaterial({
      map: makeFallbackTexture(card, entry),
      transparent: true,
      depthWrite: false
    });
    const artwork = new THREE.Sprite(material);
    artwork.position.set(SLOT_X[index], 1.12, CARD_Z);
    artwork.scale.set(1.12, 1.12, 1);
    artwork.userData.cardId = card.id;
    artwork.userData.cardName = entry.name;
    group.add(artwork);

    const label = makeNameLabel(entry);
    label.position.set(SLOT_X[index], 2.05, CARD_Z);
    label.userData.cardId = card.id;
    group.add(label);

    const loader = new THREE.TextureLoader();
    loader.load(
      entry.artwork2D,
      texture => {
        texture.magFilter = THREE.NearestFilter;
        texture.minFilter = THREE.NearestFilter;
        material.map.dispose();
        material.map = texture;
        material.needsUpdate = true;
      },
      undefined,
      () => {
        // The readable rank/name fallback remains visible if a legacy image
        // path is absent, so a card never disappears from the room display.
      }
    );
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
