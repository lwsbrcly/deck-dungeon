import { initCharacterCreator } from './character-creator.js';
import { DungeonMusic } from './audio.js';

const music = new DungeonMusic();
import { ROOM_L, createDungeonScene } from './scene.js';
import { createDeckFromId, generateDeckId, DECK_SIZE, ROOM_COUNT } from './deck.js';
import { createGameState, getGameSummary, canFleeRoom, fleeRoom, equipWeapon, discardCard, usePotion, fightMonster, advanceRoom, undoGameAction, getRunLogText, getHpHistory, canWeaponSlay } from './game.js';
import { getCardCatalogEntryForCard } from './card-catalog.js';
import { getSpriteForCard } from './sprites.js';
import { createFirstPersonArms, createVoxelFromImage } from './voxels.js';
import { renderRoomCards, removeRoomCards, updatePickupBeacons, setSelectedRoomCard } from './card-renderer.js';

class RetroAudio {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playTone(freqStart, freqEnd, duration, type = 'sawtooth', gainVal = 0.15, delay = 0) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freqStart, now);
        if (freqEnd !== freqStart) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
        }

        gain.gain.setValueAtTime(gainVal, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + duration);
    }

    playNoise(duration, filterFreq = 800, gainVal = 0.2) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;

        const bufferSize = this.ctx.sampleRate * duration;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = filterFreq;

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        noise.start();
    }

    sfxSlash() {
        this.playNoise(0.16, 2200, 0.22);
        this.playTone(520, 110, 0.16, 'sawtooth', 0.16);
    }

    sfxPunch() {
        this.playNoise(0.12, 600, 0.25);
        this.playTone(160, 45, 0.14, 'square', 0.2);
    }

    sfxHurt() {
        this.playTone(190, 55, 0.28, 'sawtooth', 0.24);
        this.playTone(130, 42, 0.30, 'square', 0.18, 0.04);
    }

    sfxEquip() {
        this.playTone(330, 440, 0.08, 'square', 0.12);
        this.playTone(440, 660, 0.14, 'square', 0.14, 0.07);
    }

    sfxEat() {
        this.playNoise(0.06, 1400, 0.15);
        this.playTone(280, 420, 0.1, 'triangle', 0.15, 0.05);
        this.playTone(360, 580, 0.14, 'triangle', 0.15, 0.12);
    }

    sfxDrink() {
        this.playTone(320, 520, 0.09, 'sine', 0.16, 0.0);
        this.playTone(400, 680, 0.11, 'sine', 0.16, 0.08);
        this.playTone(500, 840, 0.14, 'triangle', 0.14, 0.16);
    }

    sfxWasteFood() {
        this.playTone(220, 150, 0.18, 'triangle', 0.12);
    }

    sfxDiscard() {
        this.playTone(180, 110, 0.12, 'square', 0.12);
    }

    sfxFlee() {
        this.playTone(240, 180, 0.08, 'square', 0.1);
        this.playTone(200, 140, 0.08, 'square', 0.1, 0.09);
        this.playTone(160, 110, 0.12, 'square', 0.1, 0.18);
    }

    sfxAdvanceRoom() {
        this.playNoise(0.18, 420, 0.16);
        this.playTone(130, 95, 0.18, 'sawtooth', 0.11);
        this.playTone(110, 80, 0.08, 'square', 0.10, 0.16);
        this.playTone(115, 82, 0.08, 'square', 0.10, 0.34);
        this.playTone(220, 330, 0.18, 'triangle', 0.11, 0.52);
    }

    sfxVictory() {
        const notes = [261.63, 329.63, 392.00, 523.25];
        notes.forEach((n, idx) => {
            this.playTone(n, n, 0.22, 'square', 0.14, idx * 0.11);
        });
    }

    sfxGameOver() {
        const notes = [220, 196, 174.61, 130.81];
        notes.forEach((n, idx) => {
            this.playTone(n, n * 0.92, 0.32, 'sawtooth', 0.16, idx * 0.18);
        });
    }
}

const sfx = new RetroAudio();



let playerCharacter = null;
let playerRun = null;
let playerGame = null;
let roomCardGroup = null;
let fleeingOldRoomCardGroup = null;
let difficulty = 'normal';
let selectedSlot = -1;
let roomAdvanceTransition = null;
let gameOverSfxPlayed = false;
let gameOverPresentationPending = false;
initCharacterCreator({ onEnter: (character) => {
    const deckIdInput = document.getElementById('deck-id-input');
    const deckIdError = document.getElementById('deck-id-error');
    const deckId = deckIdInput.value.trim() || generateDeckId();

    try {
        playerRun = createDeckFromId(deckId);
        playerGame = createGameState(playerRun, { difficulty });
        // A completed run swaps its exit panel to the bright exterior. Restore
        // both doorway panels and gates before starting the next run.
        for (const gate of [northPortcullis, southPortcullis]) {
            gate.position.y = 0;
            const doorwayPanel = gate.userData.doorwayVoid;
            if (doorwayPanel && gate.userData.closedDoorwayMaterial) {
                doorwayPanel.material = gate.userData.closedDoorwayMaterial;
            }
        }
        setEscapeDoorwayGlow(-1, 0);
        setEscapeDoorwayGlow(1, 0);
        if (roomCardGroup) removeRoomCards(scene, roomCardGroup);
        if (fleeingOldRoomCardGroup) {
            removeRoomCards(scene, fleeingOldRoomCardGroup);
            fleeingOldRoomCardGroup = null;
        }
        roomCardGroup = renderRoomCards(scene, playerGame.room, { facingNorth: true });
    } catch (error) {
        deckIdError.textContent = error.message;
        deckIdError.classList.remove('hidden');
        return false;
    }

    music.setScene('ingame');
    deckIdInput.value = deckId;
    deckIdError.textContent = '';
    deckIdError.classList.add('hidden');
    playerCharacter = character;
    window.__deckDungeonCharacter = character;
    window.__deckDungeonRun = playerRun;
    window.__deckDungeonGame = playerGame;
    selectedSlot = -1;
    previousYaw = null;
    isTurning = false;
    isProgressing = false;
    roomAdvanceTransition = null;
    gameOverSfxPlayed = false;
    gameOverPresentationPending = false;
    damageFlash.style.opacity = '0';
    damageFeedback = null;
    camera.rotation.y = 0;
    camera.position.set(0, 1.7, 0);
    facingNorth = true;
    canvas.style.opacity = '1';
    const gameSummary = getGameSummary(playerGame);
    document.getElementById('hud-room-num').textContent = gameSummary.roomNumber + '/' + ROOM_COUNT;
    document.getElementById('hud-deck-count').textContent = gameSummary.deckRemaining + '/' + DECK_SIZE;
    document.getElementById('hud-hp-num').textContent = gameSummary.hp + '/' + gameSummary.maxHp;
    document.getElementById('hud-weapon-name').textContent = gameSummary.weapon.name + ' (' + gameSummary.weapon.value + ')';
    document.getElementById('hud-weapon-cap-badge').textContent = 'Max target - Any';
    document.getElementById('hud-weapon-history').textContent = '—';
    syncGameUI();
    fleeBtn.disabled = !canFleeRoom(playerGame);
    const source = document.getElementById('splash-portrait-canvas');
    const target = document.getElementById('portrait-canvas');
    if (source && target) { const ctx = target.getContext('2d'); ctx.imageSmoothingEnabled = false; ctx.drawImage(source, 0, 0, 64, 64); }
    const label = document.getElementById('portrait-label');
    if (label) label.textContent = character.name;
} });

const canvas = document.getElementById('dungeon-canvas');
const damageFlash = document.createElement('div');
damageFlash.setAttribute('aria-hidden', 'true');
Object.assign(damageFlash.style, {
    position: 'absolute',
    inset: '0',
    zIndex: '8',
    pointerEvents: 'none',
    background: 'rgba(220, 24, 24, 0.0)',
    opacity: '0'
});
canvas.parentElement.appendChild(damageFlash);
let damageFeedback = null;
let previousDamageShakeX = 0;
let previousDamageShakeY = 0;

function beginDamageFeedback(now) {
    damageFeedback = { startedAt: now, duration: 270 };
}

const dungeon = createDungeonScene(canvas);
const {
    scene,
    camera,
    renderer,
    northTorches,
    southTorches,
    northLantern,
    southLantern,
    northPortcullis,
    southPortcullis,
    escapeDoorwayMaterial,
    turnOffTorches,
    randomizeTorches,
    setLanternPresent,
    setCenterFillEnabled,
    setCenterFillIntensity,
    updateLightsAndEmbers
} = dungeon;

// A bright exterior glow is reserved for the final escape. Ordinary room
// transitions never enable these doorway lights, so their blackout remains intact.
const escapeDoorwayLights = [-1, 1].map(directionZ => {
    const glow = new THREE.Mesh(
        new THREE.PlaneGeometry(2.35, 2.85),
        new THREE.MeshBasicMaterial({
            color: 0xffedc2,
            transparent: true,
            opacity: 0,
            side: THREE.DoubleSide,
            depthWrite: false
        })
    );
    glow.position.set(0, 1.95, directionZ * (ROOM_L / 2 + 0.12));
    glow.rotation.y = directionZ < 0 ? 0 : Math.PI;
    glow.renderOrder = 2;
    scene.add(glow);

    const light = new THREE.SpotLight(0xffe2a0, 0, 18, Math.PI / 3.2, 0.7, 1.2);
    light.position.set(0, 2.4, directionZ * (ROOM_L / 2 + 1.8));
    light.target.position.set(0, 1.2, directionZ * (ROOM_L / 2 - 1.2));
    scene.add(light, light.target);
    return { directionZ, glow, light };
});

function setEscapeDoorwayGlow(directionZ, amount) {
    for (const doorway of escapeDoorwayLights) {
        const strength = doorway.directionZ === directionZ ? amount : 0;
        doorway.glow.material.opacity = 0.96 * strength;
        doorway.light.intensity = 5.5 * strength;
    }
}

// ---------------------------------------------------------
// 1. PLAYER VIEWMODEL
// ---------------------------------------------------------

// Attach first-person voxel arms to camera
const { armsGroup, leftArm, rightArm, weaponMount } = createFirstPersonArms();
camera.add(armsGroup);
scene.add(camera);

let heldWeaponModel = null;
const monsterDeathAnimations = [];
const cardFadeAnimations = [];
const cardDelayAnimations = [];

function beginCardDelay(slotIndex, startedAt, duration = WEAPON_EQUIP_DURATION_MS) {
    if (!roomCardGroup) return;
    const targets = roomCardGroup.children.filter(object =>
        object.userData.slotIndex === slotIndex &&
        (object.userData.entityVoxel || object.isSprite)
    );
    if (!targets.length) return;
    const entity = targets.find(object => object.userData.entityVoxel) || null;
    const animation = entity?.userData.idleAnimation ?? null;
    const startRotationY = entity?.rotation.y ?? 0;
    const startPositionY = entity?.position.y ?? 0;
    // The room's shared idle updater drives entities in room-local space.
    // Once detached, give this pickup its own continuous timeline instead.
    if (entity) entity.userData.idleAnimation = null;
    for (const object of targets) scene.attach(object);
    cardDelayAnimations.push({
        targets, entity, animation, startRotationY, startPositionY,
        startedAt, duration
    });
}

function beginCardFade(slotIndex, startedAt, duration = 360) {
    if (!roomCardGroup) return;
    const targets = roomCardGroup.children.filter(object =>
        object.userData.slotIndex === slotIndex &&
        (object.userData.entityVoxel || object.isSprite)
    );
    if (!targets.length) return;

    const materials = [];
    for (const object of targets) {
        scene.attach(object);
        object.traverse(child => {
            if (!child.isMesh && !child.isSprite) return;
            if (!child.material) return;
            const originals = Array.isArray(child.material) ? child.material : [child.material];
            const clones = originals.map(material => {
                const clone = material.clone();
                clone.transparent = true;
                clone.opacity = 1;
                materials.push(clone);
                return clone;
            });
            child.material = Array.isArray(child.material) ? clones : clones[0];
        });
    }
    cardFadeAnimations.push({ targets, materials, startedAt, duration });
}


function beginMonsterDeath(slotIndex, startedAt) {
    const entity = roomCardGroup?.children.find(object =>
        object.userData.entityVoxel &&
        object.userData.slotIndex === slotIndex &&
        object.userData.idleAnimation === 'monster'
    );
    if (!entity) return;

    // Move the monster into a floor-level pivot so its feet stay planted
    // while its head and body tip backwards.
    entity.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(entity);
    const pivot = new THREE.Group();
    pivot.position.set(entity.position.x, 0, entity.position.z);
    const footHeight = entity.position.y - bounds.min.y;
    // Preserve the monster's live left/right facing when moving it into the
    // death pivot. Reset only the tilt axes; a zeroed Y rotation made every
    // corpse fall using the sprite's default orientation.
    const currentFacingY = entity.rotation.y;
    entity.userData.idleAnimation = null;
    entity.position.set(0, footHeight, 0);
    entity.rotation.set(0, currentFacingY, 0);
    roomCardGroup.remove(entity);
    pivot.add(entity);
    scene.add(pivot);

    const materials = [];
    entity.traverse(object => {
        if (!object.isMesh || !object.material) return;
        const originals = Array.isArray(object.material) ? object.material : [object.material];
        const clones = originals.map(material => {
            const clone = material.clone();
            clone.transparent = true;
            clone.opacity = 1;
            materials.push({ material: clone, originalColor: clone.color?.clone() ?? null });
            return clone;
        });
        object.material = Array.isArray(object.material) ? clones : clones[0];
    });

    monsterDeathAnimations.push({
        pivot, materials, startedAt,
        // The room is placed at the opposite end after a flee. Reverse the
        // world-space pivot direction there so the monster still falls away
        // from the player's current viewpoint.
        fallDirection: facingNorth ? -1 : 1,
        flashDuration: 145,
        fallStart: 145,
        fallDuration: 560,
        fadeStart: 720,
        fadeDuration: 680
    });
}
let weaponEquipAnimation = null;

function updateHeldWeapon(weapon, force = false) {
    if (weaponEquipAnimation && !force) return;
    if (heldWeaponModel) {
        weaponMount.remove(heldWeaponModel);
        heldWeaponModel = null;
    }

    if (!weapon) return;
    const sprite = getSpriteForCard('diamonds' + weapon.value);
    if (!sprite?.image) return;

    const handPixelSize = sprite.handPixelSize ?? sprite.pixelSize ?? 0.045;
    heldWeaponModel = createVoxelFromImage(
        sprite.image,
        handPixelSize,
        sprite.depth || 1
    );
    weaponMount.add(heldWeaponModel);
}

function beginWeaponEquipAnimation(weapon, now) {
    const droppedWeapon = heldWeaponModel;
    if (droppedWeapon) {
        // Re-parent without changing its current world pose so it can fall
        // independently while the empty hand performs the equip flourish.
        armsGroup.attach(droppedWeapon);
        heldWeaponModel = null;
    }
    weaponEquipAnimation = {
        startedAt: now,
        weapon,
        droppedWeapon,
        dropStartY: droppedWeapon?.position.y ?? 0,
        dropStartX: droppedWeapon?.position.x ?? 0,
        dropStartZ: droppedWeapon?.position.z ?? 0,
        equippedWeaponShown: false
    };
}

// ---------------------------------------------------------
// 2. HUD & CAMERA TRANSITION LOGIC
// ---------------------------------------------------------

const fleeBtn = document.getElementById('flee-btn');
const undoBtn = document.getElementById('undo-btn');
const portraitCanvas = document.getElementById('portrait-canvas');
const portraitCtx = portraitCanvas.getContext('2d');
const splashPortraitCanvas = document.getElementById('splash-portrait-canvas');
const hpSegments = document.getElementById('hp-bar-segments');
for (let i = 0; i < 20; i++) { const segment = document.createElement('span'); hpSegments.appendChild(segment); }
const weaponCanvas = document.getElementById('hud-weapon-sprite');
const weaponCtx = weaponCanvas.getContext('2d');
weaponCtx.imageSmoothingEnabled = false;
let hudWeaponImage = null;
let hudWeaponImageUrl = '';

function updateHudWeaponIcon(weapon) {
    weaponCtx.clearRect(0, 0, weaponCanvas.width, weaponCanvas.height);
    if (!weapon) {
        hudWeaponImage = null;
        hudWeaponImageUrl = '';
        return;
    }

    // Weapon cards use their diamond rank as the sprite card ID. The
    // starting dagger is the same artwork as the 2♦ dagger.
    const spriteCardId = 'diamonds' + weapon.value;
    const sprite = getSpriteForCard(spriteCardId);
    if (!sprite?.image) {
        hudWeaponImage = null;
        hudWeaponImageUrl = '';
        return;
    }

    // Layered voxel weapons keep their original flat artwork in the
    // centre layer. The HUD remains a 2D icon and should load that PNG only.
    const imageUrl = Array.isArray(sprite.image)
        ? sprite.image[Math.floor(sprite.image.length / 2)]
        : sprite.image;
    if (hudWeaponImage && hudWeaponImageUrl === imageUrl && hudWeaponImage.complete) {
        drawHudWeaponImage(hudWeaponImage);
        return;
    }

    hudWeaponImageUrl = imageUrl;
    const image = new Image();
    hudWeaponImage = image;
    image.onload = () => {
        // Ignore late loads if the player has equipped another weapon since.
        if (hudWeaponImage !== image) return;
        drawHudWeaponImage(image);
    };
    image.onerror = () => {
        if (hudWeaponImage === image) {
            weaponCtx.clearRect(0, 0, weaponCanvas.width, weaponCanvas.height);
        }
    };
    image.src = imageUrl;
}

function drawHudWeaponImage(image) {
    weaponCtx.clearRect(0, 0, weaponCanvas.width, weaponCanvas.height);
    const scale = Math.min(38 / image.width, 38 / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    weaponCtx.drawImage(image,
        (weaponCanvas.width - width) / 2,
        (weaponCanvas.height - height) / 2,
        width, height);
}

let isTurning = false;
let isProgressing = false;
let progressStartTime = 0;
let progressResetDone = false;
let activePortcullis = null;
let startYaw = 0;
let targetYaw = 0;
let turnStartTime = 0;
let previousYaw = null;
const TURN_DURATION_MS = 1000;
let facingNorth = true;

function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Initial light roll (north lit, south off)
randomizeTorches(northTorches);
turnOffTorches(southTorches);
setLanternPresent(northLantern, Math.random() < 0.40);
setLanternPresent(southLantern, false);

fleeBtn.addEventListener('click', async function () {
    if (isTurning || isProgressing || !playerGame || !canFleeRoom(playerGame)) return;
    isProgressing = true;
    fleeBtn.disabled = true;
    undoBtn.disabled = true;
    let result;
    try {
        result = await fleeRoom(playerGame);
    } catch (error) {
        isProgressing = false;
        syncGameUI();
        console.error('Flee failed:', error);
        return;
    }
    isProgressing = false;
    if (!result.ok) { syncGameUI(); return; }
    sfx.sfxFlee();
    playerGame = result.state;
    window.__deckDungeonGame = playerGame;
    selectedSlot = -1;
    previousYaw = camera.rotation.y;
    // The camera turns to the opposite doorway, so place the replacement
    // room at that end before the turn animation completes.
    facingNorth = !facingNorth;
    // Keep the original room visible behind the player during the 180° turn.
    // The replacement room is dealt at the opposite end before the turn starts.
    fleeingOldRoomCardGroup = roomCardGroup;
    roomCardGroup = renderRoomCards(scene, playerGame.room, { facingNorth });
    syncGameUI();
    isTurning = true;
    fleeBtn.disabled = true;
    undoBtn.disabled = true;
    startYaw = camera.rotation.y;
    targetYaw = startYaw + Math.PI;
    turnStartTime = performance.now();
    const targetTorches = facingNorth ? northTorches : southTorches;
    randomizeTorches(targetTorches);
    setLanternPresent(facingNorth ? northLantern : southLantern, Math.random() < 0.40);
});

function performUndo() {
    if (!playerGame || isTurning || isProgressing || roomAdvanceTransition) return;
    const wasTerminalDeath = playerGame.gameOver && playerGame.outcome !== 'victory';
    const wasPyrrhic = playerGame.outcome === 'pyrrhic';
    const result = undoGameAction(playerGame);
    if (!result.ok) return;
    playerGame = result.state;
    window.__deckDungeonGame = playerGame;
    selectedSlot = -1;

    // Rewind the death presentation as well as the game action: the camera
    // carries the first-person arms, and the red overlay sits above the canvas.
    if (wasTerminalDeath) {
        music.setScene('ingame');
        gameOverSfxPlayed = false;
        // Remove any last hit-shake offset before restoring the standing view.
        camera.position.x -= previousDamageShakeX;
        camera.position.y -= previousDamageShakeY;
        previousDamageShakeX = 0;
        previousDamageShakeY = 0;
        camera.position.x = 0;
        camera.position.y = 1.7;
        damageFlash.style.opacity = '0';
        damageFlash.style.backgroundColor = 'rgb(220, 24, 24)';
        damageFeedback = null;
        fistPunchStartedAt = null;
        weaponSlashStartedAt = null;
        leftArm.position.set(LEFT_ARM_REST.positionX, LEFT_ARM_REST.positionY, LEFT_ARM_REST.positionZ);
        leftArm.rotation.set(LEFT_ARM_REST.x, LEFT_ARM_REST.y, LEFT_ARM_REST.z);
        rightArm.position.set(RIGHT_ARM_REST.positionX, RIGHT_ARM_REST.positionY, -0.62);
        rightArm.rotation.set(RIGHT_ARM_REST.x, RIGHT_ARM_REST.y, RIGHT_ARM_REST.z);
        canvas.style.opacity = '1';
        if (wasPyrrhic) {
            const portcullis = facingNorth ? northPortcullis : southPortcullis;
            portcullis.position.y = 0;
            const doorwayPanel = portcullis.userData.doorwayVoid;
            const closedMaterial = portcullis.userData.closedDoorwayMaterial;
            if (doorwayPanel && closedMaterial) doorwayPanel.material = closedMaterial;
            setEscapeDoorwayGlow(facingNorth ? -1 : 1, 0);
        }
    }
    if (result.undoneActionType === 'flee' && previousYaw !== null) {
        isTurning = true;
        startYaw = camera.rotation.y;
        targetYaw = previousYaw;
        turnStartTime = performance.now();
        facingNorth = !facingNorth;
        const targetTorches = facingNorth ? northTorches : southTorches;
        randomizeTorches(targetTorches);
        setLanternPresent(facingNorth ? northLantern : southLantern, Math.random() < 0.40);
    }
    if (result.undoneActionType === 'flee') previousYaw = null;
    if (roomCardGroup) removeRoomCards(scene, roomCardGroup);
    roomCardGroup = renderRoomCards(scene, playerGame.room, { facingNorth });
    document.getElementById('gameover-modal').classList.add('hidden');
    syncGameUI();
}
undoBtn.addEventListener('click', performUndo);
document.getElementById('go-undo-btn').addEventListener('click', performUndo);

function syncSplashModeButton() {
    const button = document.getElementById('splash-mode-btn');
    if (!button) return;
    button.textContent = difficulty === 'hard' ? 'HARD (<)' : 'NORMAL (≤)';
    button.className = difficulty === 'hard'
        ? 'doom-btn doom-btn-danger py-1.5 px-2 text-xs sm:text-sm font-bold rounded'
        : 'doom-btn py-1.5 px-2 text-xs sm:text-sm font-bold text-emerald-300 rounded';
}

// The shared audio button cycles through all four SFX/music combinations.
const AUDIO_MODES = [
    { label: 'SFX + MUSIC', sfx: true, music: true },
    { label: 'BOTH OFF', sfx: false, music: false },
    { label: 'SFX ONLY', sfx: true, music: false },
    { label: 'MUSIC ONLY', sfx: false, music: true }
];
let audioModeIndex = 0;

function syncSplashSfxButton() {
    const label = AUDIO_MODES[audioModeIndex].label;
    const splashButton = document.getElementById('splash-sfx-btn');
    const hudButton = document.getElementById('hud-sfx-btn');
    if (splashButton) splashButton.textContent = label;
    if (hudButton) hudButton.textContent = label;
}

function toggleSfx() {
    audioModeIndex = (audioModeIndex + 1) % AUDIO_MODES.length;
    const mode = AUDIO_MODES[audioModeIndex];
    sfx.enabled = mode.sfx;
    music.setEnabled(mode.music);
    if (mode.sfx) {
        sfx.init();
        sfx.sfxEquip();
    }
    syncSplashSfxButton();
}

syncSplashModeButton();
syncSplashSfxButton();

document.getElementById('splash-intro').addEventListener('click', () => {
    music.setScene('march');
    document.getElementById('splash-intro').classList.add('hidden');
    document.getElementById('splash-modal').classList.remove('hidden');
});


document.getElementById('splash-mode-btn').addEventListener('click', () => {
    sfx.init();
    difficulty = difficulty === 'normal' ? 'hard' : 'normal';
    sfx.sfxEquip();
    syncSplashModeButton();
});

document.getElementById('splash-sfx-btn').addEventListener('click', toggleSfx);
document.getElementById('hud-sfx-btn').addEventListener('click', toggleSfx);

const rulesModal = document.getElementById('rules-modal');
document.getElementById('splash-rules-btn').addEventListener('click', () => {
    rulesModal.classList.remove('hidden');
});
document.getElementById('hud-rules-btn').addEventListener('click', () => {
    rulesModal.classList.remove('hidden');
});
document.getElementById('close-rules-btn').addEventListener('click', () => {
    rulesModal.classList.add('hidden');
});
document.getElementById('close-rules-footer-btn').addEventListener('click', () => {
    rulesModal.classList.add('hidden');
});

document.getElementById('insp-btn-close').addEventListener('click', () => {
    selectedSlot = -1;
    updateInspector();
});
document.getElementById('insp-btn-weapon').addEventListener('click', () => performCardAction('weapon'));
document.getElementById('insp-btn-fists').addEventListener('click', () => performCardAction('fists'));
document.getElementById('insp-btn-equip').addEventListener('click', () => performCardAction('equip'));
document.getElementById('insp-btn-discard').addEventListener('click', () => performCardAction('discard'));
document.getElementById('insp-btn-eat').addEventListener('click', () => performCardAction('eat'));
document.getElementById('held-weapon-close').addEventListener('click', () => {
    document.getElementById('held-weapon-modal').classList.add('hidden');
});
function openHeldWeaponDescription() {
    if (!playerGame?.weapon) return;
    const descriptions = {
        2: 'Your trusty dagger, with a sharp blade and a well-worn grip.',
        3: 'A scarred wooden club, studded with iron spikes and darkened with age.',
        4: 'A compact steel sword with a blue-wrapped grip and a quick, easy draw.',
        5: 'A battered iron mace, its heavy head dented from hard use.',
        6: 'A bright yellow-steel blade marked by a vivid red stripe.',
        7: 'A broad-bladed battle axe, its handle worn smooth where you grip it.',
        8: 'A hefty warhammer with a chipped striking face and a solid haft.',
        9: 'A double-headed great axe, heavy in the hands and viciously sharp.',
        10: 'A broad, finely bevelled greatsword with a red-gem gold guard and a blue-striped grip.'
    };
    document.getElementById('held-weapon-name').textContent = playerGame.weapon.name;
    document.getElementById('held-weapon-description').textContent =
        descriptions[playerGame.weapon.value] || 'A well-used weapon, ready for the next fight.';
    document.getElementById('held-weapon-modal').classList.remove('hidden');
}
weaponCanvas.addEventListener('click', openHeldWeaponDescription);
document.getElementById('hud-weapon-name').addEventListener('click', openHeldWeaponDescription);


// Click handlers must not pass their PointerEvent into openNewRun as a Deck ID.
document.getElementById('play-again-btn').addEventListener('click', () => openNewRun());
document.getElementById('hud-new-run-btn').addEventListener('click', () => openNewRun());
document.getElementById('restart-top-btn')?.addEventListener('click', () => openNewRun());
document.getElementById('go-replay-deck-id-btn').addEventListener('click', () => {
    const deckId = playerRun?.deckId || '';
    openNewRun(deckId);
});

function openNewRun(deckId = '') {
    // Return to the character-creation screen with the opening march.
    // DungeonMusic preserves the user's current music on/off preference.
    music.setScene('march');
    // Only an actual string is a Deck ID; ignore accidental DOM event arguments.
    if (typeof deckId !== 'string') deckId = '';
    document.getElementById('gameover-modal').classList.add('hidden');
    document.getElementById('splash-modal').classList.remove('hidden');
    document.getElementById('deck-id-input').value = deckId;
}

function syncGameUI() {
    if (!playerGame) return;
    window.__deckDungeonGame = playerGame;
    const summary = getGameSummary(playerGame);
    document.getElementById('hud-room-num').textContent = summary.roomNumber + '/' + ROOM_COUNT;
    document.getElementById('hud-deck-count').textContent = summary.deckRemaining + '/' + DECK_SIZE;
    const hpHue = summary.maxHp > 1
        ? Math.max(0, Math.min(120, (summary.hp - 1) * 120 / (summary.maxHp - 1)))
        : (summary.hp > 0 ? 120 : 0);
    const hpColor = `hsl(${hpHue}, 85%, 45%)`;
    const hpNumber = document.getElementById('hud-hp-num');
    hpNumber.textContent = summary.hp + '/' + summary.maxHp;
    hpNumber.style.color = hpColor;
    const hpContainer = document.getElementById('hp-bar-segments');
    [...hpContainer.children].forEach((segment, index) => {
        segment.style.backgroundColor = index < summary.hp
            ? `hsl(${index * 120 / 19}, 85%, 45%)` : '#1c1917';
    });
    document.getElementById('hud-weapon-name').textContent = summary.weapon
        ? summary.weapon.name + ' (' + summary.weapon.value + ')' : 'Bare Fists';
    updateHudWeaponIcon(summary.weapon);
    if (!weaponEquipAnimation) updateHeldWeapon(summary.weapon);
    document.getElementById('hud-weapon-cap-badge').textContent = summary.weaponMaxTarget === null
        ? 'Max target - Any' : 'Max target - ' + summary.weaponMaxTarget;
    document.getElementById('hud-weapon-history').textContent = summary.slayStack.join(', ') || '—';
    fleeBtn.disabled = !summary.canFlee || isTurning || isProgressing || Boolean(roomAdvanceTransition);
    undoBtn.disabled = summary.historyCount === 0 || isTurning || isProgressing || Boolean(roomAdvanceTransition);
    updateInspector();
    if (summary.gameOver && !gameOverPresentationPending) showGameOver();
}

function updateInspector() {
    const box = document.getElementById('target-inspector');
    const monsterActions = document.getElementById('insp-monster-actions');
    const weaponActions = document.getElementById('insp-weapon-actions');
    const foodActions = document.getElementById('insp-food-actions');
    if (!playerGame || selectedSlot < 0 || !playerGame.room[selectedSlot] || playerGame.gameOver) {
        setSelectedRoomCard(roomCardGroup, -1);
        box.classList.add('hidden');
        monsterActions.classList.add('hidden');
        weaponActions.classList.add('hidden');
        foodActions.classList.add('hidden');
        return;
    }
    setSelectedRoomCard(roomCardGroup, selectedSlot);
    const card = playerGame.room[selectedSlot];
    const entry = getCardCatalogEntryForCard(card);
    box.classList.remove('hidden');
    document.getElementById('insp-card-badge').textContent = card.rank + card.suitSymbol;
    document.getElementById('insp-name').textContent = card.name.toUpperCase();
    const desc = entry?.description || 'A mysterious dungeon card.';
    const type = document.getElementById('insp-type');
    const weaponBtn = document.getElementById('insp-btn-weapon');
    const fistsBtn = document.getElementById('insp-btn-fists');
    monsterActions.classList.add('hidden');
    weaponActions.classList.add('hidden');
    foodActions.classList.add('hidden');
    if (card.type === 'monster') {
        type.textContent = 'MONSTER • ' + card.value + ' PWR';
        document.getElementById('insp-desc').textContent = desc +
            (canWeaponSlay(playerGame.weapon, card, playerGame.difficulty)
                ? ' Weapon damage: ' + Math.max(0, card.value - playerGame.weapon.value) +
                  ' HP; fists damage: ' + card.value + ' HP.'
                : ' Your weapon is dulled against this rank. Fists only: ' + card.value + ' HP.');
        monsterActions.classList.remove('hidden');
        const canUse = canWeaponSlay(playerGame.weapon, card, playerGame.difficulty);
        weaponBtn.classList.toggle('hidden', !canUse);
        if (canUse) weaponBtn.textContent = '⚔ WEAPON (−' + Math.max(0, card.value - playerGame.weapon.value) + ' HP)';
        fistsBtn.textContent = '👊 FISTS (−' + card.value + ' HP)';
    } else if (card.type === 'weapon') {
        type.textContent = 'WEAPON • ATK ' + card.value;
        document.getElementById('insp-desc').textContent = desc + ' Equip this weapon, or discard it.';
        weaponActions.classList.remove('hidden');
    } else {
        type.textContent = 'FOOD / POTION • +' + card.value + ' HP';
        const wasted = playerGame.potionUsedThisRoom;
        const actual = wasted ? 0 : Math.min(card.value, playerGame.maxHp - playerGame.hp);
        document.getElementById('insp-desc').textContent = desc + (wasted
            ? ' You have already used your healing allowance this room.'
            : ' Restores up to ' + actual + ' HP.');
        foodActions.classList.remove('hidden');
        const eatButton = document.getElementById('insp-btn-eat');
        eatButton.textContent = wasted ? 'DISCARD (NO HEAL)'
            : (card.animation === 'drink' ? 'DRINK +' : 'EAT +') + actual + ' HP';
        eatButton.classList.toggle('doom-btn-danger', wasted);
        eatButton.classList.toggle('doom-btn-emerald', !wasted);
    }
}

function performCardAction(action) {
    if (!playerGame || selectedSlot < 0 || isTurning || isProgressing || roomAdvanceTransition) return;
    let result;
    if (action === 'weapon') result = fightMonster(playerGame, selectedSlot, { useWeapon: true });
    else if (action === 'fists') result = fightMonster(playerGame, selectedSlot, { useWeapon: false });
    else if (action === 'equip') result = equipWeapon(playerGame, selectedSlot);
    else if (action === 'discard') result = discardCard(playerGame, selectedSlot);
    else if (action === 'eat') result = usePotion(playerGame, selectedSlot);
    if (!result?.ok) return;
    const actionStartedAt = performance.now();
    // Only show a hit reaction when this attack actually reduces player HP.
    if ((action === 'weapon' || action === 'fists') && result.state.hp < playerGame.hp) {
        beginDamageFeedback(actionStartedAt);
    }
    if ((action === 'weapon' || action === 'fists') && result.slain) {
        beginMonsterDeath(selectedSlot, actionStartedAt + (action === 'weapon' ? 135 : 75));
    } else if (action === 'equip') {
        // Keep the weapon and its label unchanged while the equip flourish
        // plays; remove them only when the hand animation has finished.
        beginCardDelay(selectedSlot, actionStartedAt, WEAPON_EQUIP_DURATION_MS * 0.48);
    } else if (action === 'eat') {
        // Keep the food sprite and label completely unchanged until the
        // reaching fist makes contact, then remove them cleanly.
        beginCardDelay(selectedSlot, actionStartedAt + 185, 0);
    } else if (action === 'discard') {
        // Discarded cards dissolve instead of being removed instantly.
        beginCardFade(selectedSlot, actionStartedAt, 380);
    }
    if (action === 'weapon') {
        sfx.sfxSlash();
        weaponSlashStartedAt = performance.now();
    }
    else if (action === 'fists') {
        sfx.sfxPunch();
        fistPunchStartedAt = performance.now();
    }
    else if (action === 'equip') {
        sfx.sfxEquip();
        beginWeaponEquipAnimation(result.state.weapon, performance.now());
    }
    else if (action === 'discard') sfx.sfxDiscard();
    else if (action === 'eat') {
        const usedCard = playerGame.room[selectedSlot];
        if (result.wasted) sfx.sfxWasteFood();
        else if (usedCard?.animation === 'drink') sfx.sfxDrink();
        else sfx.sfxEat();
        fistPunchStartedAt = performance.now();
    }
    playerGame = result.state;
    if (playerGame.gameOver) {
        // A living victory still waits for the final monster's death
        // animation. Lethal outcomes begin collapsing on the hit itself.
        const victoryStartsAt = actionStartedAt + 135 + 145 + 560 + 680 + 80;
        if (playerGame.outcome === 'victory') {
            beginTerminalExit(victoryStartsAt);
        } else {
            beginTerminalCollapse(actionStartedAt, playerGame.outcome === 'pyrrhic');
        }
    }
    selectedSlot = -1;
    if (roomCardGroup) removeRoomCards(scene, roomCardGroup);
    roomCardGroup = renderRoomCards(scene, playerGame.room, { facingNorth });
    syncGameUI();
    if (!playerGame.gameOver && playerGame.resolvedThisRoom >= 3 && playerGame.deck.length > 0) {
        beginRoomAdvance();
    }
}

function beginTerminalExit(startedAt) {
    gameOverPresentationPending = true;
    selectedSlot = -1;
    updateInspector();
    roomAdvanceTransition = {
        terminal: true,
        started: startedAt,
        portcullis: facingNorth ? northPortcullis : southPortcullis,
        directionZ: facingNorth ? -1 : 1
    };
    isProgressing = true;
    fleeBtn.disabled = true;
    undoBtn.disabled = true;
}

function beginTerminalCollapse(startedAt, pyrrhic) {
    // A lethal hit transitions straight into the collapse; don't wait for
    // the defeated monster's longer fall-and-fade animation to finish.
    camera.position.x -= previousDamageShakeX;
    camera.position.y -= previousDamageShakeY;
    previousDamageShakeX = 0;
    previousDamageShakeY = 0;
    damageFeedback = null;
    gameOverPresentationPending = true;
    selectedSlot = -1;
    updateInspector();
    roomAdvanceTransition = {
        terminalCollapse: true,
        pyrrhic,
        started: startedAt,
        portcullis: facingNorth ? northPortcullis : southPortcullis
    };
    isProgressing = true;
    fleeBtn.disabled = true;
    undoBtn.disabled = true;
}

function beginRoomAdvance() {
    sfx.sfxAdvanceRoom();
    selectedSlot = -1;
    updateInspector();

    // Carry the single surviving room card through the doorway alongside the
    // original standalone Three.js walk-through sequence.
    const survivorSlot = playerGame.room.findIndex(card => card !== null);
    const survivorObjects = roomCardGroup
        ? roomCardGroup.children
            .filter(object => object.userData.slotIndex === survivorSlot)
            .map(object => ({
                object,
                startPosition: object.position.clone(),
                startScale: object.scale.clone()
            }))
        : [];

    roomAdvanceTransition = {
        started: performance.now(),
        swapped: false,
        resetDone: false,
        portcullis: facingNorth ? northPortcullis : southPortcullis,
        directionZ: facingNorth ? -1 : 1,
        survivorObjects
    };
    isProgressing = true;
    fleeBtn.disabled = true;
    undoBtn.disabled = true;
}

function showGameOver() {
    const state = playerGame;
    music.setScene(state.outcome === 'victory' ? 'victory' : 'lament');
    if (!gameOverSfxPlayed) {
        if (state.outcome === 'victory') sfx.sfxVictory();
        else sfx.sfxGameOver();
        gameOverSfxPlayed = true;
    }
    const remaining = state.deck.concat(state.room.filter(Boolean));
    const monsterPower = remaining.filter(card => card.type === 'monster').reduce((sum, card) => sum + card.value, 0);
    const foodValue = remaining.filter(card => card.type === 'potion').reduce((sum, card) => sum + card.value, 0);
    const victory = state.outcome === 'victory';
    const pyrrhic = state.outcome === 'pyrrhic';
    const score = victory ? state.hp + foodValue : pyrrhic ? -state.lastOverkillDamage : -(monsterPower + state.lastOverkillDamage);
    document.getElementById('go-banner').textContent = victory ? 'DUNGEON CONQUERED!' : pyrrhic ? 'PYRRHIC VICTORY' : 'YOU PERISHED';
    document.getElementById('go-subtitle').textContent = victory
        ? (playerCharacter?.name || 'Your hero') + ' defeated every monster on ' + state.difficulty.toUpperCase() + ' mode!'
        : pyrrhic ? (playerCharacter?.name || 'Your hero') + ' defeated every monster, but fell in the final fight.'
        : (playerCharacter?.name || 'Your hero') + "'s bones join the dungeon floor.";
    document.getElementById('go-score').textContent = (score > 0 ? '+' : '') + score;
    document.getElementById('go-score-breakdown').textContent = victory
        ? 'Remaining HP: ' + state.hp + ' + remaining food: ' + foodValue
        : pyrrhic ? 'Overkill damage: ' + state.lastOverkillDamage
        : 'Surviving monster power: ' + monsterPower + ' + overkill damage: ' + state.lastOverkillDamage;
    document.getElementById('go-deck-id').textContent = state.deckId || '-----------';
    document.getElementById('go-run-log').textContent = getRunLogText(state);
    renderHpChart();
    document.getElementById('go-undo-btn').disabled = !state.history.length;
    document.getElementById('gameover-modal').classList.remove('hidden');
}

function renderHpChart() {
    const points = getHpHistory(playerGame);
    const width = 620, height = 150, left = 32, top = 10, bottom = 24;
    const plotW = width - left - 12, plotH = height - top - bottom;
    const x = i => points.length < 2 ? left + plotW / 2 : left + i * plotW / (points.length - 1);
    const y = hp => top + (1 - hp / playerGame.maxHp) * plotH;
    const line = points.map((point, i) => x(i) + ',' + y(point.hp)).join(' ');
    const dots = points.map((point, i) => '<circle cx="' + x(i) + '" cy="' + y(point.hp) + '" r="4" fill="' +
        (point.type === 'monster' ? (/\s--\s/.test(point.detail) ? '#3b82f6' : '#ef5350') :
        point.type === 'food' ? (/[\[,]\s*\d+\s*,\s*(\d+)\]/.test(point.detail) && Number(point.detail.match(/\[(\d+)\s*,\s*(\d+)\]/)?.[2]) > Number(point.detail.match(/\[(\d+)\s*,\s*(\d+)\]/)?.[1]) ? '#4ade80' : '#a8a29e') :
        point.type === 'flee' ? '#7896a8' : point.type === 'weapon' && / E$/.test(point.detail) ? '#eab308' : '#a8a29e') +
        '"><title>Action ' + point.action + ': ' + point.hp + ' HP — ' + point.detail + '</title></circle>').join('');
    document.getElementById('go-hp-chart').innerHTML = points.length
        ? '<svg viewBox="0 0 ' + width + ' ' + height + '" class="w-full" role="img"><line x1="' + left + '" y1="' + y(0) + '" x2="' + (width-12) + '" y2="' + y(0) + '" stroke="#8a7650"/><line x1="' + left + '" y1="' + y(20) + '" x2="' + (width-12) + '" y2="' + y(20) + '" stroke="#8a7650"/><polyline points="' + line + '" fill="none" stroke="#e5e5e5" stroke-width="2"/>' + dots + '<text x="4" y="' + (y(20)+3) + '" fill="#b5a66e" font-size="10">20</text><text x="15" y="' + (y(0)+3) + '" fill="#b5a66e" font-size="10">0</text></svg>'
        : '<p class="text-xs text-stone-400">No actions recorded.</p>';
}

window.addEventListener('keydown', event => {
    if (!document.getElementById('splash-modal').classList.contains('hidden') ||
        !document.getElementById('gameover-modal').classList.contains('hidden')) return;
    if (event.key === 'Escape') {
        selectedSlot = -1;
        updateInspector();
    } else if ((event.key === 'u' || event.key === 'U' ||
        ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z')) && playerGame?.history.length) {
        event.preventDefault();
        performUndo();
    } else if (event.key === 'f' || event.key === 'F') {
        fleeBtn.click();
    } else if (['1','2','3','4'].includes(event.key)) {
        const index = Number(event.key) - 1;
        if (playerGame?.room[index]) {
            selectedSlot = index;
            updateInspector();
        }
    }
});

async function copyCurrentDeckId() {
    const deckId = playerGame?.deckId || playerRun?.deckId;
    if (!deckId) return;
    try { await navigator.clipboard.writeText(deckId); } catch (_) {}
}
document.getElementById('go-copy-deck-id-btn')?.addEventListener('click', copyCurrentDeckId);
document.getElementById('hud-copy-deck-btn').addEventListener('click', copyCurrentDeckId);

document.getElementById('go-copy-log-btn')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(getRunLogText(playerGame)); } catch (_) {}
});

// ---------------------------------------------------------
// 3. RESPONSIVE CAMERA FRAMING
// ---------------------------------------------------------

const BASE_FOV = 68;
const MOBILE_FOV_BONUS = 8;
const MOBILE_FOV_START_WIDTH = 900;
const MOBILE_FOV_FULL_WIDTH = 600;

const gameViewport = document.getElementById('game-viewport');

function updateCameraFraming() {
    const w = gameViewport.clientWidth;
    const h = gameViewport.clientHeight;
    const aspect = w / h;

    // Gradually widen the view on smaller screens, without changing the
    // viewport's actual aspect ratio or introducing a threshold jump.
    const mobileBlend = THREE.MathUtils.clamp(
        (MOBILE_FOV_START_WIDTH - w) / (MOBILE_FOV_START_WIDTH - MOBILE_FOV_FULL_WIDTH),
        0,
        1
    );
    const smoothMobileBlend = mobileBlend * mobileBlend * (3 - 2 * mobileBlend);
    camera.fov = BASE_FOV + MOBILE_FOV_BONUS * smoothMobileBlend;

    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
}

updateCameraFraming();
window.addEventListener('resize', updateCameraFraming);
if ('ResizeObserver' in window) {
    new ResizeObserver(updateCameraFraming).observe(gameViewport);
}

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
canvas.addEventListener('click', event => {
    if (!playerGame || playerGame.gameOver || isTurning || isProgressing || roomAdvanceTransition ||
        !document.getElementById('splash-modal').classList.contains('hidden') ||
        !document.getElementById('gameover-modal').classList.contains('hidden')) return;
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(roomCardGroup?.children || [], true);
    const hit = hits.find(item => {
        let node = item.object;
        while (node && node !== roomCardGroup) {
            if (Number.isInteger(node.userData.slotIndex)) return true;
            node = node.parent;
        }
        return false;
    });
    if (!hit) {
        selectedSlot = -1;
        updateInspector();
        return;
    }
    let node = hit.object;
    while (node && node !== roomCardGroup && !Number.isInteger(node.userData.slotIndex)) node = node.parent;
    if (!node || node === roomCardGroup) return;
    const slot = node.userData.slotIndex;
    selectedSlot = selectedSlot === slot ? -1 : slot;
    updateInspector();
});


// ---------------------------------------------------------
// 4. MAIN ANIMATION LOOP
// ---------------------------------------------------------

let lastTime = 0;
let weaponSlashStartedAt = null;
let fistPunchStartedAt = null;
const WEAPON_EQUIP_DURATION_MS = 820;
const FIST_PUNCH_DURATION_MS = 320;
const LEFT_ARM_REST = {
    x: 0.15, y: 0.18, z: -0.1,
    positionX: -0.34, positionY: -0.52, positionZ: -0.62
};
const WEAPON_SLASH_DURATION_MS = 460;
const RIGHT_ARM_REST = {
    x: -1.08, y: -0.18, z: 0.22,
    positionX: 0.34, positionY: -0.58
};

function animate(now) {
    requestAnimationFrame(animate);

    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
    lastTime = now;

    if (isTurning) {
        const elapsed = now - turnStartTime;
        const progress = Math.min(elapsed / TURN_DURATION_MS, 1);
        const eased = easeInOutCubic(progress);

        camera.rotation.y = startYaw + (targetYaw - startYaw) * eased;

        if (progress >= 1) {
            camera.rotation.y = targetYaw;

            const behindTorches = facingNorth ? southTorches : northTorches;
            turnOffTorches(behindTorches);
            const behindLantern = facingNorth ? southLantern : northLantern;
            setLanternPresent(behindLantern, false);
            // Only tidy the fled room once the player has completed the turn.
            if (fleeingOldRoomCardGroup) {
                removeRoomCards(scene, fleeingOldRoomCardGroup);
                fleeingOldRoomCardGroup = null;
            }
            isTurning = false;
            syncGameUI();
        }
    }

    if (roomAdvanceTransition?.terminalCollapse) {
        // Defeat: sink the viewpoint (and attached arms) while a red wash
        // closes over the screen. A pyrrhic ending also reveals the exit,
        // but never starts the walk-through.
        const elapsed = now - roomAdvanceTransition.started;
        const COLLAPSE_DURATION = 2200;
        const GATE_DURATION = 1050;
        // Let the monster's red flash and full backward fall read clearly
        // before the screen wash begins. The player's camera still sinks
        // immediately; only the red overlay is held back.
        const RED_FADE_DELAY = 705;
        const RED_FADE_DURATION = COLLAPSE_DURATION - RED_FADE_DELAY;
        const progress = Math.min(1, Math.max(0, elapsed / COLLAPSE_DURATION));
        const eased = easeInOutCubic(progress);
        const redProgress = Math.min(1, Math.max(0, (elapsed - RED_FADE_DELAY) / RED_FADE_DURATION));
        const redEased = easeInOutCubic(redProgress);
        if (roomAdvanceTransition.pyrrhic) {
            const gateProgress = Math.min(1, Math.max(0, elapsed / GATE_DURATION));
            roomAdvanceTransition.portcullis.position.y = easeInOutCubic(gateProgress) * 2.7;
            if (elapsed >= GATE_DURATION) {
                const doorwayPanel = roomAdvanceTransition.portcullis.userData.doorwayVoid;
                if (doorwayPanel && doorwayPanel.material !== escapeDoorwayMaterial) {
                    doorwayPanel.material = escapeDoorwayMaterial;
                }
                setEscapeDoorwayGlow(roomAdvanceTransition.portcullis === northPortcullis ? -1 : 1, 1);
            }
        }
        camera.position.y = 1.7 - eased * 1.12;
        // A pyrrhic death pitches the viewpoint down toward the revealed
        // doorway, as though the player is falling forward toward the light.
        camera.rotation.x = roomAdvanceTransition.pyrrhic ? -0.28 * eased : 0;
        // The overlay is independent of the WebGL canvas, so the red fade
        // remains visible even as the camera and attached arms reach the floor.
        damageFlash.style.backgroundColor = 'rgb(150, 0, 0)';
        damageFlash.style.opacity = String(0.88 * redEased);
        canvas.style.opacity = '1';

        if (progress >= 1) {
            damageFlash.style.opacity = '0.88';
            roomAdvanceTransition = null;
            isProgressing = false;
            gameOverPresentationPending = false;
            showGameOver();
        }
    } else if (roomAdvanceTransition?.terminal) {
        // End-of-run exit: wait for the monster death animation, raise the
        // portcullis fully, then walk through in the still-lit room.
        const elapsed = now - roomAdvanceTransition.started;
        const RAISE_DURATION = 1050;
        // Stop at the bright threshold instead of moving beyond the doorway.
        const WALK_DURATION = 1250;
        const dirZ = roomAdvanceTransition.directionZ;
        const gateProgress = Math.min(1, Math.max(0, elapsed / RAISE_DURATION));
        roomAdvanceTransition.portcullis.position.y = easeInOutCubic(gateProgress) * 2.7;
        canvas.style.opacity = '1';

        if (elapsed >= RAISE_DURATION) {
            // Replace the black doorway panel itself with a white-to-golden
            // exterior sky gradient once the portcullis has cleared it.
            const doorwayPanel = roomAdvanceTransition.portcullis.userData.doorwayVoid;
            if (doorwayPanel.material !== escapeDoorwayMaterial) {
                doorwayPanel.material = escapeDoorwayMaterial;
            }
            const walkProgress = Math.min(1, Math.max(0, (elapsed - RAISE_DURATION) / WALK_DURATION));
            const walkEase = easeInOutCubic(walkProgress);
            // Let the outside light bloom in only after the gate is fully raised,
            // then build it as the scoundrel approaches the threshold.
            const lightProgress = easeInOutCubic(Math.min(1, walkProgress * 1.35));
            setEscapeDoorwayGlow(dirZ, lightProgress);
            camera.position.z = dirZ * walkEase * (ROOM_L / 2 - 0.2);
            camera.position.y = 1.7 + Math.sin(walkProgress * Math.PI * 5) * 0.035;
            if (walkProgress >= 1) {
                // Hold the camera just before the threshold so the bright
                // exterior remains in view when the score screen appears.
                camera.position.z = dirZ * (ROOM_L / 2 - 0.2);
                canvas.style.opacity = '1';
                setEscapeDoorwayGlow(dirZ, 1);
                roomAdvanceTransition = null;
                isProgressing = false;
                gameOverPresentationPending = false;
                showGameOver();
            }
        }
    } else if (roomAdvanceTransition) {
        // Lift and walk through the old doorway, then reset under a guaranteed
        // blackout hold. Arrival has its own clock so it cannot be skipped by
        // a delayed animation frame.
        const elapsed = now - roomAdvanceTransition.started;
        const RAISE_END = 1050;
        const WALK_START = 250;
        const WALK_END = 1950;
        const BLACK_HOLD_DURATION = 80;
        const ARRIVAL_FADE_DURATION = 750;
        const dirZ = roomAdvanceTransition.directionZ;

        // Animate the gate only during the outgoing-room phase. Once the
        // room has reset, leave it closed instead of reapplying the raised
        // position on every subsequent frame.
        if (!roomAdvanceTransition.resetDone) {
            if (elapsed <= RAISE_END) {
                const lift = easeInOutCubic(elapsed / RAISE_END);
                if (roomAdvanceTransition.portcullis) {
                    roomAdvanceTransition.portcullis.position.y = lift * 2.7;
                }
            } else if (roomAdvanceTransition.portcullis) {
                roomAdvanceTransition.portcullis.position.y = 2.7;
            }
        }

        // Drive the fade from elapsed time on every frame, including a frame
        // that lands exactly on or beyond WALK_END. This prevents a skipped
        // animation frame from bypassing the fade-out entirely.
        if (elapsed >= WALK_START && !roomAdvanceTransition.resetDone) {
            const walk = Math.min(1, Math.max(0, (elapsed - WALK_START) / (WALK_END - WALK_START)));
            const fadeToBlack = Math.min(1, Math.max(0, (walk - 0.55) / 0.45));
            canvas.style.opacity = String(1 - fadeToBlack);
        }

        if (elapsed >= WALK_START && elapsed < WALK_END) {
            const walk = (elapsed - WALK_START) / (WALK_END - WALK_START);
            const easedWalk = easeInOutCubic(walk);
            const walkBob = Math.sin(walk * Math.PI * 6) * 0.045;
            camera.position.z = dirZ * (easedWalk * (ROOM_L / 2 - 0.35));
            camera.position.y = 1.7 + walkBob;

            const doorZ = dirZ * (ROOM_L / 2 - 0.5);
            for (const item of roomAdvanceTransition.survivorObjects) {
                const { object, startPosition, startScale } = item;
                object.position.x = startPosition.x * (1 - easedWalk);
                object.position.z = startPosition.z + (doorZ - startPosition.z) * easedWalk;
                const cardBob = object.userData.entityVoxel
                    ? Math.abs(Math.sin(walk * Math.PI * 5)) * 0.10 * (1 - easedWalk * 0.35)
                    : 0;
                object.position.y = startPosition.y + cardBob;
                object.scale.copy(startScale).multiplyScalar(1 - easedWalk * 0.78);
            }

        }

        // This reset is guarded by a flag, not a narrow time window. Even if
        // requestAnimationFrame skips several frames, the next phase still
        // begins with the new room fully covered by black.
        if (elapsed >= WALK_END && !roomAdvanceTransition.resetDone) {
            roomAdvanceTransition.resetDone = true;
            roomAdvanceTransition.phase = 'black-hold';
            roomAdvanceTransition.phaseStarted = now;
            roomAdvanceTransition.swapped = true;

            if (roomAdvanceTransition.portcullis) {
                roomAdvanceTransition.portcullis.position.y = 0;
            }
            roomAdvanceTransition.arrivalStartZ = -dirZ * 4.0;
            camera.position.set(0, 1.7, roomAdvanceTransition.arrivalStartZ);
            setCenterFillEnabled(false);
            canvas.style.opacity = '0';

            const advanced = advanceRoom(playerGame);
            if (advanced.ok) {
                playerGame = advanced.state;
                window.__deckDungeonGame = playerGame;
                if (roomCardGroup) removeRoomCards(scene, roomCardGroup);
                roomCardGroup = renderRoomCards(scene, playerGame.room, { facingNorth });
                const activeTorches = facingNorth ? northTorches : southTorches;
                randomizeTorches(activeTorches);
                const activeLantern = facingNorth ? northLantern : southLantern;
                setLanternPresent(activeLantern, Math.random() < 0.40);
                syncGameUI();
            }
        }

        if (roomAdvanceTransition.resetDone) {
            const phaseElapsed = now - roomAdvanceTransition.phaseStarted;

            if (roomAdvanceTransition.phase === 'black-hold') {
                // Keep the screen completely black for the short room-swap hold.
                canvas.style.opacity = '0';

                if (phaseElapsed >= BLACK_HOLD_DURATION) {
                    roomAdvanceTransition.phase = 'arrival';
                    roomAdvanceTransition.phaseStarted = now;
                }
            } else if (roomAdvanceTransition.phase === 'arrival') {
                const fadeProgress = Math.min(1, Math.max(0, phaseElapsed / ARRIVAL_FADE_DURATION));
                const arrivalProgress = easeInOutCubic(fadeProgress);
                const stepPhase = fadeProgress * Math.PI * 4;
                // Bring the soft central fill up gradually as the player nears
                // the middle of the room, rather than switching it on abruptly.
                setCenterFillIntensity(0.45 * arrivalProgress);

                // Reveal the new room while moving from four units out to centre.
                camera.position.z = roomAdvanceTransition.arrivalStartZ * (1 - arrivalProgress);
                camera.position.y = 1.7 + Math.sin(stepPhase) * 0.035;
                camera.position.x = Math.sin(stepPhase * 0.5) * 0.025 * (1 - fadeProgress);
                canvas.style.opacity = String(fadeProgress);

                if (fadeProgress >= 1) {
                    canvas.style.opacity = '1';
                    camera.position.set(0, 1.7, 0);
                    setCenterFillIntensity(0.45);
                    roomAdvanceTransition = null;
                    isProgressing = false;
                    syncGameUI();
                }
            }
        }
    }

    updateLightsAndEmbers(now, dt);

    const entityT = now * 0.001;
    updatePickupBeacons(entityT);
    // Equipped weapons keep their original spin and proportions until
    // the equip flourish completes, then disappear in one clean removal.
    for (let i = cardDelayAnimations.length - 1; i >= 0; i--) {
        const delay = cardDelayAnimations[i];
        const elapsed = now - delay.startedAt;
        if (delay.entity) {
            const elapsedSeconds = Math.max(0, elapsed) * 0.001;
            if (delay.animation === 'weapon') {
                // Continue forward from the exact angle at detachment.
                delay.entity.rotation.y = delay.startRotationY + elapsedSeconds * 1.45;
                delay.entity.position.y = delay.startPositionY
                    + Math.sin(entityT * 2.8 + 1.0) * 0.07
                    - Math.sin(delay.startedAt * 0.001 * 2.8 + 1.0) * 0.07;
            } else if (delay.animation === 'food') {
                delay.entity.rotation.y = delay.startRotationY + elapsedSeconds * 0.9;
                delay.entity.position.y = delay.startPositionY
                    + Math.sin(entityT * 2.4) * 0.06
                    - Math.sin(delay.startedAt * 0.001 * 2.4) * 0.06;
            }
        }
        if (elapsed >= delay.duration) {
            for (const object of delay.targets) scene.remove(object);
            cardDelayAnimations.splice(i, 1);
        }
    }

    // Card pickups and discards detach from the dealt room and fade
    // independently while the replacement room is rendered.
    for (let i = cardFadeAnimations.length - 1; i >= 0; i--) {
        const fade = cardFadeAnimations[i];
        const progress = Math.max(0, Math.min(1, (now - fade.startedAt) / fade.duration));
        const eased = progress * progress * (3 - 2 * progress);
        for (const material of fade.materials) material.opacity = 1 - eased;
        for (const object of fade.targets) object.scale.setScalar(1 - 0.18 * eased);
        if (progress >= 1) {
            for (const object of fade.targets) scene.remove(object);
            for (const material of fade.materials) material.dispose();
            cardFadeAnimations.splice(i, 1);
        }
    }

    // Monster death: red hit flash, a backward fall around the feet,
    // then a gradual ghost-like fade.
    for (let i = monsterDeathAnimations.length - 1; i >= 0; i--) {
        const death = monsterDeathAnimations[i];
        const elapsed = now - death.startedAt;
        if (elapsed < 0) continue;

        if (elapsed <= death.flashDuration) {
            const flash = Math.sin((elapsed / death.flashDuration) * Math.PI);
            for (const item of death.materials) {
                if (item.material.color && item.originalColor) {
                    item.material.color.setRGB(
                        item.originalColor.r * (1 - flash) + flash,
                        item.originalColor.g * (1 - flash),
                        item.originalColor.b * (1 - flash)
                    );
                }
            }
        } else {
            for (const item of death.materials) {
                if (item.material.color && item.originalColor) item.material.color.copy(item.originalColor);
            }
        }

        const fallProgress = Math.max(0, Math.min(1, (elapsed - death.fallStart) / death.fallDuration));
        const fallEase = fallProgress * fallProgress * (3 - 2 * fallProgress);
        death.pivot.rotation.x = death.fallDirection * Math.PI / 2 * fallEase;

        const fadeProgress = Math.max(0, Math.min(1, (elapsed - death.fadeStart) / death.fadeDuration));
        if (fadeProgress > 0) {
            const opacity = 1 - fadeProgress;
            for (const item of death.materials) item.material.opacity = opacity;
        }
        if (fadeProgress >= 1) {
            scene.remove(death.pivot);
            death.pivot.traverse(object => {
                if (object.isMesh && object.material) {
                    const list = Array.isArray(object.material) ? object.material : [object.material];
                    list.forEach(material => material.dispose());
                    object.geometry?.dispose();
                }
            });
            monsterDeathAnimations.splice(i, 1);
        }
    }

    const armBob = Math.sin(entityT * 2.2) * 0.015;
    // Left-hand straight punch: recoil, drive the fist toward the target,
    // add a brief impact check, then snap back to the idle pose.
    let punchX = 0, punchY = 0, punchZ = 0;
    let punchRotX = 0, punchRotY = 0, punchRotZ = 0;
    if (fistPunchStartedAt !== null) {
        const p = (now - fistPunchStartedAt) / FIST_PUNCH_DURATION_MS;
        if (p >= 1) {
            fistPunchStartedAt = null;
        } else {
            const ease = value => {
                const t = Math.max(0, Math.min(1, value));
                return t * t * (3 - 2 * t);
            };
            const windup = { x: -0.07, y: -0.06, z: 0.07, rx: 0.08, ry: 0.12, rz: -0.12 };
            const strike = { x: 0.23, y: 0.025, z: -0.42, rx: -0.12, ry: -0.28, rz: 0.08 };
            const mix = (from, to, t) => from + (to - from) * ease(t);
            let pose;
            if (p < 0.2) {
                const t = p / 0.2;
                pose = {
                    x: mix(0, windup.x, t), y: mix(0, windup.y, t), z: mix(0, windup.z, t),
                    rx: mix(0, windup.rx, t), ry: mix(0, windup.ry, t), rz: mix(0, windup.rz, t)
                };
            } else if (p < 0.58) {
                const t = (p - 0.2) / 0.38;
                pose = {
                    x: mix(windup.x, strike.x, t), y: mix(windup.y, strike.y, t), z: mix(windup.z, strike.z, t),
                    rx: mix(windup.rx, strike.rx, t), ry: mix(windup.ry, strike.ry, t), rz: mix(windup.rz, strike.rz, t)
                };
            } else {
                const t = (p - 0.58) / 0.42;
                pose = {
                    x: mix(strike.x, 0, t), y: mix(strike.y, 0, t), z: mix(strike.z, 0, t),
                    rx: mix(strike.rx, 0, t), ry: mix(strike.ry, 0, t), rz: mix(strike.rz, 0, t)
                };
            }
            punchX = pose.x; punchY = pose.y; punchZ = pose.z;
            punchRotX = pose.rx; punchRotY = pose.ry; punchRotZ = pose.rz;
        }
    }
    leftArm.position.set(
        LEFT_ARM_REST.positionX + punchX,
        LEFT_ARM_REST.positionY + armBob + punchY,
        LEFT_ARM_REST.positionZ + punchZ
    );
    leftArm.rotation.set(
        LEFT_ARM_REST.x + punchRotX,
        LEFT_ARM_REST.y + punchRotY,
        LEFT_ARM_REST.z + punchRotZ
    );

    // In a pyrrhic ending, reach the empty left hand toward the doorway
    // as the player pitches forward. The right arm hangs back and down.
    if (roomAdvanceTransition?.terminalCollapse && roomAdvanceTransition.pyrrhic) {
        const fall = Math.max(0, Math.min(1,
            (now - roomAdvanceTransition.started) / 1250
        ));
        const reach = fall * fall * (3 - 2 * fall);
        leftArm.position.set(
            LEFT_ARM_REST.positionX - 0.06 * reach,
            LEFT_ARM_REST.positionY + 0.34 * reach,
            LEFT_ARM_REST.positionZ - 0.48 * reach
        );
        leftArm.rotation.set(
            LEFT_ARM_REST.x - 0.72 * reach,
            LEFT_ARM_REST.y + 0.08 * reach,
            LEFT_ARM_REST.z - 0.12 * reach
        );
        rightArm.position.y = RIGHT_ARM_REST.positionY - 0.24 * reach;
        rightArm.rotation.x = RIGHT_ARM_REST.x + 0.28 * reach;
    }

    // Weapon equip flourish: old weapon drops away, the empty right hand
    // punches forward, and the replacement appears as the arm recovers.
    if (weaponEquipAnimation) {
        const equip = weaponEquipAnimation;
        const p = Math.min(1, (now - equip.startedAt) / WEAPON_EQUIP_DURATION_MS);
        const ease = value => {
            const t = Math.max(0, Math.min(1, value));
            return t * t * (3 - 2 * t);
        };
        if (equip.droppedWeapon) {
            const dropProgress = ease(Math.min(1, p / 0.72));
            equip.droppedWeapon.position.set(
                equip.dropStartX + 0.12 * dropProgress,
                equip.dropStartY - 2.1 * dropProgress,
                equip.dropStartZ + 0.28 * dropProgress
            );
            equip.droppedWeapon.rotation.x += dt * 2.8;
            equip.droppedWeapon.rotation.z += dt * 1.7;
        }

        // Make the empty-hand strike travel clearly toward the camera's
        // forward direction, then reveal the new weapon at full extension.
        // The recovery pulls the weapon back into its normal ready position.
        const punchIn = p < 0.12 ? 0
            : p < 0.48 ? ease((p - 0.12) / 0.36)
            : 1 - ease((p - 0.48) / 0.52);
        rightArm.position.set(
            RIGHT_ARM_REST.positionX + 0.24 * punchIn,
            RIGHT_ARM_REST.positionY - armBob + 0.045 * punchIn,
            -0.62 - 0.72 * punchIn
        );
        rightArm.rotation.set(
            RIGHT_ARM_REST.x - 0.18 * punchIn,
            RIGHT_ARM_REST.y - 0.34 * punchIn,
            RIGHT_ARM_REST.z + 0.20 * punchIn
        );

        if (p >= 0.48 && !equip.equippedWeaponShown) {
            equip.equippedWeaponShown = true;
            updateHeldWeapon(equip.weapon, true);
        }
        if (p >= 1) {
            if (equip.droppedWeapon) armsGroup.remove(equip.droppedWeapon);
            weaponEquipAnimation = null;
            rightArm.position.set(RIGHT_ARM_REST.positionX, RIGHT_ARM_REST.positionY - armBob, -0.62);
            rightArm.rotation.set(RIGHT_ARM_REST.x, RIGHT_ARM_REST.y, RIGHT_ARM_REST.z);
        }
    }

    // Three-part diagonal slash: lift the weapon back to the right,
    // drive it sharply down and left, then recover to the idle pose.
    let slashX = 0, slashY = 0;
    let slashRotX = 0, slashRotY = 0, slashRotZ = 0;
    if (weaponSlashStartedAt !== null) {
        const p = (now - weaponSlashStartedAt) / WEAPON_SLASH_DURATION_MS;
        if (p >= 1) {
            weaponSlashStartedAt = null;
        } else {
            const smooth = value => {
                const t = Math.max(0, Math.min(1, value));
                return t * t * (3 - 2 * t);
            };
            const windup = {
                x: 0.22, y: 0.43,
                rx: 0.58, ry: -0.22, rz: -0.58
            };
            const impact = {
                x: -0.24, y: -0.25,
                rx: 0.16, ry: 0.42, rz: 0.92
            };
            const interpolate = (a, b, t) => a + (b - a) * smooth(t);

            let pose;
            if (p < 0.3) {
                const t = p / 0.3;
                pose = {
                    x: interpolate(0, windup.x, t),
                    y: interpolate(0, windup.y, t),
                    rx: interpolate(0, windup.rx, t),
                    ry: interpolate(0, windup.ry, t),
                    rz: interpolate(0, windup.rz, t)
                };
            } else if (p < 0.62) {
                const t = (p - 0.3) / 0.32;
                pose = {
                    x: interpolate(windup.x, impact.x, t),
                    y: interpolate(windup.y, impact.y, t),
                    rx: interpolate(windup.rx, impact.rx, t),
                    ry: interpolate(windup.ry, impact.ry, t),
                    rz: interpolate(windup.rz, impact.rz, t)
                };
            } else {
                const t = (p - 0.62) / 0.38;
                pose = {
                    x: interpolate(impact.x, 0, t),
                    y: interpolate(impact.y, 0, t),
                    rx: interpolate(impact.rx, 0, t),
                    ry: interpolate(impact.ry, 0, t),
                    rz: interpolate(impact.rz, 0, t)
                };
            }
            slashX = pose.x;
            slashY = pose.y;
            slashRotX = pose.rx;
            slashRotY = pose.ry;
            slashRotZ = pose.rz;
        }
    }
    if (!weaponEquipAnimation) {
        rightArm.position.x = RIGHT_ARM_REST.positionX + slashX;
        rightArm.position.y = RIGHT_ARM_REST.positionY - armBob + slashY;
        rightArm.rotation.set(
            RIGHT_ARM_REST.x + slashRotX,
            RIGHT_ARM_REST.y + slashRotY,
            RIGHT_ARM_REST.z + slashRotZ
        );
    }

    // Apply a short red hit flash and a decaying camera jolt. Use offset
    // deltas so the shake never accumulates or interferes with room movement.
    camera.position.x -= previousDamageShakeX;
    camera.position.y -= previousDamageShakeY;
    previousDamageShakeX = 0;
    previousDamageShakeY = 0;
    if (damageFeedback) {
        const progress = Math.max(0, Math.min(1,
            (now - damageFeedback.startedAt) / damageFeedback.duration));
        const envelope = Math.sin(progress * Math.PI);
        damageFlash.style.opacity = String(envelope * 0.34);
        damageFlash.style.backgroundColor = 'rgb(220, 24, 24)';
        if (progress < 1) {
            const decay = 1 - progress;
            const shake = Math.sin((now - damageFeedback.startedAt) * 0.075)
                * 0.075 * decay;
            previousDamageShakeX = shake;
            previousDamageShakeY = Math.cos((now - damageFeedback.startedAt) * 0.095)
                * 0.035 * decay;
            camera.position.x += previousDamageShakeX;
            camera.position.y += previousDamageShakeY;
        } else {
            damageFlash.style.opacity = '0';
            damageFeedback = null;
        }
    }

    renderer.render(scene, camera);
}

window.addEventListener('load', function () {

    if (splashPortraitCanvas) { portraitCtx.imageSmoothingEnabled = false; portraitCtx.drawImage(splashPortraitCanvas, 0, 0, 64, 64); }
    const selectedCharacter = window.__deckDungeonCharacter;
    if (selectedCharacter && selectedCharacter.name) document.getElementById('portrait-label').textContent = selectedCharacter.name;
    requestAnimationFrame(animate);
});
