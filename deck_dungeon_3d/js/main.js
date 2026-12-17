import { initCharacterCreator } from './character-creator.js';
import { ROOM_L, createDungeonScene } from './scene.js';
import { SPRITES } from './sprites.js';
import { createDeckFromId, generateDeckId, DECK_SIZE, ROOM_COUNT } from './deck.js';
import { createGameState, getGameSummary, canFleeRoom, fleeRoom } from './game.js';
import { createFirstPersonArms } from './voxels.js';
import { renderRoomCards, removeRoomCards, updatePickupBeacons } from './card-renderer.js';

let playerCharacter = null;
let playerRun = null;
let playerGame = null;
let roomCardGroup = null;
initCharacterCreator({ onEnter: (character) => {
    const deckIdInput = document.getElementById('deck-id-input');
    const deckIdError = document.getElementById('deck-id-error');
    const deckId = deckIdInput.value.trim() || generateDeckId();

    try {
        playerRun = createDeckFromId(deckId);
        playerGame = createGameState(playerRun);
        if (roomCardGroup) removeRoomCards(scene, roomCardGroup);
        roomCardGroup = renderRoomCards(scene, playerGame.room);
    } catch (error) {
        deckIdError.textContent = error.message;
        deckIdError.classList.remove('hidden');
        return false;
    }

    deckIdInput.value = deckId;
    deckIdError.textContent = '';
    deckIdError.classList.add('hidden');
    playerCharacter = character;
    window.__deckDungeonCharacter = character;
    window.__deckDungeonRun = playerRun;
    window.__deckDungeonGame = playerGame;
    const gameSummary = getGameSummary(playerGame);
    document.getElementById('hud-room-num').textContent = gameSummary.roomNumber + '/' + ROOM_COUNT;
    document.getElementById('hud-deck-count').textContent = gameSummary.deckRemaining + '/' + DECK_SIZE;
    document.getElementById('hud-hp-num').textContent = gameSummary.hp + '/' + gameSummary.maxHp;
    document.getElementById('hud-weapon-name').textContent = gameSummary.weapon.name + ' (' + gameSummary.weapon.value + ')';
    document.getElementById('hud-weapon-cap-badge').textContent = 'Max target - Any';
    document.getElementById('hud-weapon-history').textContent = '—';
    fleeBtn.disabled = !canFleeRoom(playerGame);
    const source = document.getElementById('splash-portrait-canvas');
    const target = document.getElementById('portrait-canvas');
    if (source && target) { const ctx = target.getContext('2d'); ctx.imageSmoothingEnabled = false; ctx.drawImage(source, 0, 0, 64, 64); }
    const label = document.getElementById('portrait-label');
    if (label) label.textContent = character.name;
} });

const canvas = document.getElementById('dungeon-canvas');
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
    turnOffTorches,
    randomizeTorches,
    setLanternPresent,
    updateLightsAndEmbers
} = dungeon;

// ---------------------------------------------------------
// 1. PLAYER VIEWMODEL
// ---------------------------------------------------------

// Attach first-person voxel arms to camera
const { armsGroup, leftArm, rightArm } = createFirstPersonArms();
camera.add(armsGroup);
scene.add(camera);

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
const maceSprite = SPRITES.mace;
maceSprite.pattern.forEach((row, y) => [...row].forEach((cell, x) => { if (cell !== '.') { weaponCtx.fillStyle = '#' + maceSprite.palette[cell].toString(16).padStart(6, '0'); weaponCtx.fillRect(10 + x * 3, 4 + y * 3, 3, 3); } }));

const fadeOverlay = document.getElementById('fade-overlay');
const facingLabel = document.getElementById('facing-label');
const angleLabel = document.getElementById('angle-label');
const torchLabel = document.getElementById('torch-label');

let isTurning = false;
let isProgressing = false;
let progressStartTime = 0;
let progressResetDone = false;
let activePortcullis = null;
let startYaw = 0;
let targetYaw = 0;
let turnStartTime = 0;
let previousYaw = null;
let previousGameState = null;
const TURN_DURATION_MS = 650;
let facingNorth = true;

function updateTorchHUD(count) {
    torchLabel.textContent = 'TORCHES: ' + count + ' / 4';
}

function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function updateHUD(yawRad) {
    const rawDeg = Math.round(((-yawRad * 180) / Math.PI) % 360);
    const normDeg = (rawDeg + 360) % 360;
    angleLabel.textContent = normDeg + '°';

    if (normDeg < 45 || normDeg > 315) {
        facingLabel.textContent = 'FACING: NORTH DOOR';
    } else if (normDeg > 135 && normDeg < 225) {
        facingLabel.textContent = 'FACING: SOUTH DOOR';
    } else {
        facingLabel.textContent = 'TURNING...';
    }
}

// Initial light roll (north lit, south off)
const initialNorthCount = randomizeTorches(northTorches);
turnOffTorches(southTorches);
setLanternPresent(northLantern, Math.random() < 0.33);
setLanternPresent(southLantern, false);
updateTorchHUD(initialNorthCount);

fleeBtn.addEventListener('click', function () {
    if (isTurning || isProgressing || !playerGame || !canFleeRoom(playerGame)) return;
    previousGameState = playerGame;
    const fleeResult = fleeRoom(playerGame);
    if (!fleeResult.ok) return;
    playerGame = fleeResult.state;
    window.__deckDungeonGame = playerGame;
    if (roomCardGroup) removeRoomCards(scene, roomCardGroup);
    roomCardGroup = renderRoomCards(scene, playerGame.room);
    const summary = getGameSummary(playerGame);
    document.getElementById('hud-room-num').textContent = summary.roomNumber + '/' + ROOM_COUNT;
    document.getElementById('hud-deck-count').textContent = summary.deckRemaining + '/' + DECK_SIZE;
    fleeBtn.disabled = !summary.canFlee;
    isTurning = true;
    fleeBtn.disabled = true;
    undoBtn.disabled = true;
    startYaw = camera.rotation.y;
    previousYaw = startYaw;
    targetYaw = startYaw + Math.PI;
    turnStartTime = performance.now();
    facingNorth = !facingNorth;

    const targetTorches = facingNorth ? northTorches : southTorches;
    const newCount = randomizeTorches(targetTorches);
    const targetLantern = facingNorth ? northLantern : southLantern;
    setLanternPresent(targetLantern, Math.random() < 0.33);
    updateTorchHUD(newCount);
});

undoBtn.addEventListener('click', function () {
    if (isTurning || isProgressing || previousYaw === null) return;

    // Until the full action-history undo system exists, undo the last flee
    // by restoring the exact pre-flee game state alongside the camera.
    if (previousGameState) {
        playerGame = previousGameState;
        previousGameState = null;
        window.__deckDungeonGame = playerGame;
        if (roomCardGroup) removeRoomCards(scene, roomCardGroup);
        roomCardGroup = renderRoomCards(scene, playerGame.room);
        const summary = getGameSummary(playerGame);
        document.getElementById('hud-room-num').textContent = summary.roomNumber + '/' + ROOM_COUNT;
        document.getElementById('hud-deck-count').textContent = summary.deckRemaining + '/' + DECK_SIZE;
        document.getElementById('hud-hp-num').textContent = summary.hp + '/' + summary.maxHp;
        fleeBtn.disabled = !summary.canFlee;
    }
    isTurning = true;
    fleeBtn.disabled = true;
    undoBtn.disabled = true;
    startYaw = camera.rotation.y;
    targetYaw = previousYaw;
    previousYaw = null;
    turnStartTime = performance.now();
    facingNorth = !facingNorth;
    const targetTorches = facingNorth ? northTorches : southTorches;
    const newCount = randomizeTorches(targetTorches);
    setLanternPresent(facingNorth ? northLantern : southLantern, Math.random() < 0.33);
    updateTorchHUD(newCount);
});

// ---------------------------------------------------------
// 3. RESPONSIVE CAMERA FRAMING
// ---------------------------------------------------------

const BASE_FOV = 68;
const MIN_ASPECT = 0.78;
const MAX_ASPECT = 4 / 3;

function updateCameraFraming() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = w / h;

    const baseTan = Math.tan(THREE.MathUtils.degToRad(BASE_FOV) / 2);
    const clampedAspect = Math.min(Math.max(aspect, MIN_ASPECT), MAX_ASPECT);

    if (aspect < MIN_ASPECT) {
        const targetHFovTan = baseTan * MIN_ASPECT;
        camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(targetHFovTan / aspect));
    } else {
        const refTan = baseTan * (MAX_ASPECT / clampedAspect);
        camera.fov = aspect > MAX_ASPECT
            ? BASE_FOV
            : THREE.MathUtils.radToDeg(2 * Math.atan(refTan * 0.75 + baseTan * 0.25));
    }

    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
}

updateCameraFraming();
window.addEventListener('resize', updateCameraFraming);

// ---------------------------------------------------------
// 4. MAIN ANIMATION LOOP
// ---------------------------------------------------------

let lastTime = 0;

function animate(now) {
    requestAnimationFrame(animate);

    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
    lastTime = now;

    if (isTurning) {
        const elapsed = now - turnStartTime;
        const progress = Math.min(elapsed / TURN_DURATION_MS, 1);
        const eased = easeInOutCubic(progress);

        camera.rotation.y = startYaw + (targetYaw - startYaw) * eased;
        updateHUD(camera.rotation.y);

        if (progress >= 1) {
            camera.rotation.y = targetYaw;
            updateHUD(camera.rotation.y);
            const behindTorches = facingNorth ? southTorches : northTorches;
            turnOffTorches(behindTorches);
            const behindLantern = facingNorth ? southLantern : northLantern;
            setLanternPresent(behindLantern, false);
            isTurning = false;
            fleeBtn.disabled = !playerGame || !canFleeRoom(playerGame);
            undoBtn.disabled = previousYaw === null;
        }
    }

    if (isProgressing) {
        const elapsed = now - progressStartTime;
        const RAISE_END = 1050;
        const WALK_START = 250;
        const WALK_END = 1950;
        const BLACK_HOLD = 2150;
        const FADE_IN_END = 2850;
        const dirZ = facingNorth ? -1 : 1;

        if (elapsed <= RAISE_END) {
            activePortcullis.position.y = easeInOutCubic(elapsed / RAISE_END) * 2.7;
        } else if (elapsed <= WALK_END) {
            activePortcullis.position.y = 2.7;
        }

        if (elapsed >= WALK_START && elapsed <= WALK_END) {
            const w = (elapsed - WALK_START) / (WALK_END - WALK_START);
            const easedW = easeInOutCubic(w);
            camera.position.z = dirZ * (easedW * (ROOM_L / 2 - 0.35));
            camera.position.y = 1.7 + Math.sin(w * Math.PI * 6) * 0.045;
            const fadeInBlack = Math.max(0, (w - 0.55) / 0.45);
            fadeOverlay.style.opacity = Math.min(1, fadeInBlack);
        } else if (elapsed > WALK_END && elapsed <= BLACK_HOLD) {
            fadeOverlay.style.opacity = 1;
            if (!progressResetDone) {
                progressResetDone = true;
                activePortcullis.position.y = 0;
                camera.position.set(0, 1.7, 0);

                const activeTorches = facingNorth ? northTorches : southTorches;
                const newCount = randomizeTorches(activeTorches);
                const activeLantern = facingNorth ? northLantern : southLantern;
                setLanternPresent(activeLantern, Math.random() < 0.33);
                updateTorchHUD(newCount);
            }
        } else if (elapsed > BLACK_HOLD && elapsed <= FADE_IN_END) {
            const f = (elapsed - BLACK_HOLD) / (FADE_IN_END - BLACK_HOLD);
            fadeOverlay.style.opacity = 1 - easeInOutCubic(f);
        } else if (elapsed > FADE_IN_END) {
            fadeOverlay.style.opacity = 0;
            isProgressing = false;
            fleeBtn.disabled = false;
            undoBtn.disabled = previousYaw === null;
        }
    }

    updateLightsAndEmbers(now, dt);

    const entityT = now * 0.001;
    updatePickupBeacons(entityT);
    const armBob = Math.sin(entityT * 2.2) * 0.015;
    leftArm.position.y = -0.52 + armBob;
    rightArm.position.y = -0.58 - armBob;

    renderer.render(scene, camera);
}

window.addEventListener('load', function () {
    updateHUD(camera.rotation.y);
    if (splashPortraitCanvas) { portraitCtx.imageSmoothingEnabled = false; portraitCtx.drawImage(splashPortraitCanvas, 0, 0, 64, 64); }
    const selectedCharacter = window.__deckDungeonCharacter;
    if (selectedCharacter && selectedCharacter.name) document.getElementById('portrait-label').textContent = selectedCharacter.name;
    requestAnimationFrame(animate);
});