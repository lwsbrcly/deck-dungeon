import { createTowerRun, createTowerStartingWeapon, getTowerCardDescription } from './data.js';
import {
  TOWER_RULES, canUseTowerWeapon, canFleeTower, getTowerHealingAmount,
  getTowerMonsterDamage, shouldAscendTowerFloor, shouldReachTowerSurface,
  shuffleFledCardsToBottom
} from './rules.js';
import {
  FIVE_SLOTS, createTowerState, cloneTowerCard, captureTowerSnapshot,
  dealTowerRoom, getTowerKnightIdleX, getTowerSlotX
} from './state.js';
import { SFX } from './audio.js';
import { createTowerRenderer } from './renderer.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const state = createTowerState();
let renderer = null;

    // =========================================================================
    // 4. CORE GAME LOGIC & UNDO
    // =========================================================================
    function renderLog() {
      const logList = document.getElementById('logList');
      if (!logList) return;
      logList.innerHTML = '';
      for (let i = 0; i < state.log.length; i++) {
        const div = document.createElement('div');
        div.textContent = state.log[i];
        logList.appendChild(div);
      }
    }

    function addLog(msg) {
      state.log.unshift('[F' + state.floor + '] ' + msg);
      if (state.log.length > 20) state.log.pop();
      renderLog();
    }

    function knightIdleX() {
      return getTowerKnightIdleX(state);
    }

    function slotNormalizedX(slotIndex) {
      return getTowerSlotX(state, slotIndex);
    }

    function canUseWeaponOn(monsterValue) {
      return canUseTowerWeapon(state.weapon, monsterValue);
    }

    function cloneCard(card) {
      return cloneTowerCard(card);
    }

    function pushUndoSnapshot() {
      state.undoStack.push(captureTowerSnapshot(state));
      if (state.undoStack.length > 60) state.undoStack.shift();
    }

    function performUndo() {
      if (state.undoStack.length === 0) return;
      if (state.screen === 'victory') return;

      const snap = state.undoStack.pop();
      state.screen = 'playing';
      state.floor = snap.floor;
      state.deckId = snap.deckId || state.deckId;
      state.hp = snap.hp;
      state.maxHp = snap.maxHp;
      state.weapon = {
        value: snap.weapon.value,
        name: snap.weapon.name,
        animation: snap.weapon.animation || 'melee',
        lastSlain: snap.weapon.lastSlain
      };
      state.deck = snap.deck.map(cloneCard);
      state.room = snap.room.map(cloneCard);
      state.actionsTaken = snap.actionsTaken;
      state.healedThisFloor = snap.healedThisFloor;
      state.fledLastRoom = snap.fledLastRoom;
      state.flipped = snap.flipped;
      state.monstersSlain = snap.monstersSlain;
      state.score = snap.score;
      state.log = snap.log.slice();

      state.selectedSlot = -1;
      state.busy = false;
      state.pendingTransition = null;
      state.fleeAnim.active = false;
      state.camY = snap.floor;
      state.targetCamY = snap.floor;
      state.knight.x = snap.knightX;
      state.knight.targetX = snap.knightX;
      state.knight.y = 0;
      state.knight.facing = snap.knightFacing;
      state.knight.anim = 'idle';
      state.knight.animTimer = 0;

      document.getElementById('endOverlay').classList.add('hidden');
      renderLog();
      SFX.step();
      setStatus('Undid last action.');
      addLog('Undid last action.');
      updateSelectionPanel();
      updateHUD();
    }

    function dealRoom(fresh) {
      dealTowerRoom(state, fresh);
    }

    function startNewGame(deckId = '') {
      // Validate/load the run before mutating the active game, so an invalid
      // Deck ID leaves the current floor and undo history intact.
      const run = createTowerRun(deckId);
      state.screen = 'playing';
      state.floor = TOWER_RULES.startingFloor;
      state.hp = TOWER_RULES.startingHp;
      state.maxHp = TOWER_RULES.startingHp;
      state.deckId = run.deckId;
      state.weapon = createTowerStartingWeapon();
      state.deck = run.cards.map(cloneCard);
      state.room = [];
      state.actionsTaken = 0;
      state.healedThisFloor = false;
      state.fledLastRoom = false;
      state.flipped = false;
      state.monstersSlain = 0;
      state.score = 0;
      state.log = [];
      state.undoStack = [];
      state.selectedSlot = -1;
      state.busy = false;
      state.pendingTransition = null;
      state.fleeAnim.active = false;
      state.camY = -14;
      state.targetCamY = -14;
      state.knight.x = knightIdleX();
      state.knight.targetX = knightIdleX();
      state.knight.y = 0;
      state.knight.facing = 1;
      state.knight.anim = 'idle';
      state.knight.animTimer = 0;
      state.particles = [];
      state.floatTexts = [];
      state.confetti = [];

      dealRoom(true);
      document.getElementById('endOverlay').classList.add('hidden');
      renderLog();
      addLog('Entered Floor -14 with 2♦ Dagger equipped.');
      setStatus('Select an item (1-4 or click) to inspect & act!');
      updateSelectionPanel();
      updateHUD();
    }

    function selectSlot(slotIndex) {
      if (state.screen !== 'playing' || state.busy) return;
      if (slotIndex < 0 || slotIndex > 3 || !state.room[slotIndex]) {
        state.selectedSlot = -1;
        updateSelectionPanel();
        return;
      }
      if (state.selectedSlot === slotIndex) {
        state.selectedSlot = -1;
        SFX.step();
      } else {
        state.selectedSlot = slotIndex;
        const slotX = slotNormalizedX(slotIndex);
        state.knight.facing = slotX >= state.knight.x ? 1 : -1;
        SFX.step();
      }
      updateSelectionPanel();
    }

    function executePrimaryAction() {
      if (state.screen !== 'playing' || state.busy || state.selectedSlot === -1) return;
      const card = state.room[state.selectedSlot];
      if (!card) return;
      if (card.type === 'weapon') resolveSlot(state.selectedSlot, 'equip');
      else if (card.type === 'potion') resolveSlot(state.selectedSlot, card.animation || 'drink');
      else if (card.type === 'monster' && canUseWeaponOn(card.value)) {
        resolveSlot(state.selectedSlot, 'weapon');
      }
    }

    function executeSecondaryAction() {
      if (state.screen !== 'playing' || state.busy || state.selectedSlot === -1) return;
      const card = state.room[state.selectedSlot];
      if (!card) return;
      if (card.type === 'weapon' || card.type === 'potion') {
        resolveSlot(state.selectedSlot, 'discard');
      } else if (card.type === 'monster') {
        resolveSlot(state.selectedSlot, 'fist');
      }
    }

    function resolveSlot(slotIndex, action) {
      if (state.screen !== 'playing' || state.busy) return;
      const card = state.room[slotIndex];
      if (!card) return;

      pushUndoSnapshot();

      const slotX = slotNormalizedX(slotIndex);
      state.knight.facing = slotX >= state.knight.x ? 1 : -1;
      state.selectedSlot = -1;
      updateSelectionPanel();

      if (card.type === 'weapon') {
        if (action === 'equip') {
          SFX.equip();
          state.weapon = {
            value: card.value,
            name: card.name,
            animation: card.animation || 'melee',
            lastSlain: null
          };
          state.knight.anim = 'melee';
          state.knight.animTimer = 0.38;
          spawnBurst(slotX, 0.55, '#7dd3fc', 14);
          addFloatText(slotX, 0.42, 'EQUIP ' + card.name.toUpperCase(), '#7dd3fc');
          const msg = 'Equipped ' + card.name + ' (ATK ' + card.value + '). Limit reset!';
          setStatus(msg);
          addLog(msg);
        } else {
          SFX.waste();
          spawnBurst(slotX, 0.55, '#9ca3af', 10);
          addFloatText(slotX, 0.42, 'DISCARDED', '#d6d3d1');
          const msg = 'Discarded ' + card.name + ' (' + card.value + ').';
          setStatus(msg);
          addLog(msg);
        }
        state.room[slotIndex] = null;
        completeAction();
      } else if (card.type === 'potion') {
        const isEat = card.animation === 'eat';
        const verbPast = isEat ? 'Ate' : 'Drank';
        if (action === 'discard') {
          SFX.waste();
          spawnBurst(slotX, 0.58, '#9ca3af', 10);
          addFloatText(slotX, 0.42, 'DISCARDED', '#d6d3d1');
          const msg = 'Discarded ' + card.name + ' (+' + card.value + ').';
          setStatus(msg);
          addLog(msg);
        } else if (state.healedThisFloor) {
          SFX.waste();
          state.knight.anim = isEat ? 'eat' : 'drink';
          state.knight.animTimer = 0.4;
          spawnBurst(slotX, 0.58, '#9ca3af', 10);
          addFloatText(slotX, 0.42, '0 HP', '#d6d3d1');
          const msg = 'Already healed on this floor! ' + card.name + ' wasted.';
          setStatus(msg);
          addLog(msg);
        } else {
          if (isEat) SFX.eat(); else SFX.potion();
          const healed = getTowerHealingAmount(state, card);
          state.hp += healed;
          state.healedThisFloor = true;
          state.knight.anim = isEat ? 'eat' : 'drink';
          state.knight.animTimer = 0.48;
          spawnBurst(slotX, 0.55, isEat ? '#fbbf24' : '#fb7185', 16);
          addFloatText(slotX, 0.42, '+' + healed + ' HP', isEat ? '#fde68a' : '#fda4af');
          const msg = verbPast + ' ' + card.name + '! Recovered ' + healed + ' HP.';
          setStatus(msg);
          addLog(msg);
        }
        state.room[slotIndex] = null;
        completeAction();
      } else if (card.type === 'monster') {
        const combat = getTowerMonsterDamage(state, card, action);
        const useWeapon = combat.useWeapon;
        const dmg = combat.damage;
        if (useWeapon) state.weapon.lastSlain = card.value;
        state.hp = Math.max(0, state.hp - dmg);
        state.monstersSlain++;
        state.score += card.value;
        state.knight.anim = dmg > 0 ? 'hurt' : (state.weapon.animation || 'melee');
        state.knight.animTimer = 0.38;
        state.shake = dmg > 0 ? Math.min(12, 3 + dmg * 0.8) : 4;

        if (dmg > 0) {
          SFX.hurt();
          spawnBurst(slotX, 0.55, '#ef4444', 18);
          addFloatText(slotX, 0.40, '-' + dmg + ' HP', '#fca5a5');
          const msg = 'Slain ' + card.name + ' (' + card.value + ') ' + (useWeapon ? 'w/ ' + state.weapon.name : 'w/ fist') + '! -' + dmg + ' HP.';
          setStatus(msg);
          addLog(msg);
        } else {
          SFX.slash();
          spawnBurst(slotX, 0.55, '#fde68a', 18);
          addFloatText(slotX, 0.40, 'BLOCKED!', '#fde68a');
          const msg = 'Slain ' + card.name + ' (' + card.value + ') w/ ' + state.weapon.name + '! 0 DMG.';
          setStatus(msg);
          addLog(msg);
        }

        state.room[slotIndex] = null;

        if (state.hp <= 0) {
          triggerEnd(false);
          return;
        }
        completeAction();
      }
    }

    function updateSelectionPanel() {
      const panel = document.getElementById('selectionPanel');
      if (state.screen !== 'playing' || state.busy || state.selectedSlot === -1) {
        panel.classList.add('hidden');
        return;
      }
      const card = state.room[state.selectedSlot];
      if (!card) {
        state.selectedSlot = -1;
        panel.classList.add('hidden');
        return;
      }

      const badge = document.getElementById('selBadge');
      const title = document.getElementById('selTitle');
      const desc = document.getElementById('selDesc');
      const btns = document.getElementById('selButtons');
      btns.innerHTML = '';

      if (card.type === 'weapon') {
        badge.textContent = '♦';
        badge.className = 'w-9 h-9 bg-[#3DCBFE] border-2 border-[#0234F7] flex items-center justify-center text-sm shrink-0 text-[#0234F7]';
        title.textContent = card.name.toUpperCase() + ' (' + card.value + '♦)';
        desc.textContent = 'Replaces ' + state.weapon.name + ' (ATK ' + state.weapon.value + ') & resets limit.';

        const bEquip = document.createElement('button');
        bEquip.className = 'pixel-btn pixel-btn-sky px-3 py-2 text-[9px] sm:text-[10px]';
        bEquip.textContent = 'EQUIP (' + card.value + ')';
        bEquip.addEventListener('click', () => resolveSlot(state.selectedSlot, 'equip'));

        const bDiscard = document.createElement('button');
        bDiscard.className = 'pixel-btn px-3 py-2 text-[9px] sm:text-[10px]';
        bDiscard.textContent = 'DISCARD';
        bDiscard.addEventListener('click', () => resolveSlot(state.selectedSlot, 'discard'));

        btns.appendChild(bEquip);
        btns.appendChild(bDiscard);
      } else if (card.type === 'potion') {
        const isEat = card.animation === 'eat';
        const verbUpper = isEat ? 'EAT' : 'DRINK';
        badge.textContent = '♥';
        badge.className = state.healedThisFloor
          ? 'w-9 h-9 bg-[#475569] border-2 border-[#000000] flex items-center justify-center text-sm shrink-0 text-[#000000]'
          : 'w-9 h-9 bg-[#fd2f20] border-2 border-[#000000] flex items-center justify-center text-sm shrink-0 text-[#000000]';
        title.textContent = card.name.toUpperCase() + ' (+' + card.value + '♥)';
        const healAmt = state.healedThisFloor ? 0 : Math.min(state.maxHp - state.hp, card.value);
        desc.textContent = state.healedThisFloor
          ? 'Already healed on this floor — ' + (isEat ? 'eating' : 'drinking') + ' heals 0 HP!'
          : 'Restores ' + healAmt + ' HP (' + state.hp + ' → ' + (state.hp + healAmt) + '/' + state.maxHp + ').';

        const bConsume = document.createElement('button');
        bConsume.className = state.healedThisFloor
          ? 'pixel-btn px-3 py-2 text-[9px] sm:text-[10px]'
          : 'pixel-btn pixel-btn-emerald px-3 py-2 text-[9px] sm:text-[10px]';
        bConsume.textContent = state.healedThisFloor
          ? verbUpper + ' (0 HP)'
          : verbUpper + ' (+' + healAmt + ')';
        bConsume.addEventListener('click', () => resolveSlot(state.selectedSlot, card.animation || 'drink'));

        const bDiscard = document.createElement('button');
        bDiscard.className = 'pixel-btn px-3 py-2 text-[9px] sm:text-[10px]';
        bDiscard.textContent = 'DISCARD';
        bDiscard.addEventListener('click', () => resolveSlot(state.selectedSlot, 'discard'));

        btns.appendChild(bConsume);
        btns.appendChild(bDiscard);
      } else {
        const suitSym = card.suit === 'spades' ? '♠' : '♣';
        badge.textContent = suitSym;
        badge.className = 'w-9 h-9 bg-[#000000] border-2 border-[#e5e7eb] flex items-center justify-center text-sm shrink-0 text-[#e5e7eb]';
        title.textContent = card.name.toUpperCase() + ' (' + card.rank + suitSym + ' / PWR ' + card.value + ')';
        const eligible = canUseWeaponOn(card.value);
        const wpnDmg = Math.max(0, card.value - state.weapon.value);
        desc.textContent = eligible
          ? state.weapon.name + ' (' + state.weapon.value + '): -' + wpnDmg + ' HP  |  Fist: -' + card.value + ' HP'
          : 'Weapon locked (need ≤ ' + state.weapon.lastSlain + '). Must fight w/ Fist!';

        const bWpn = document.createElement('button');
        bWpn.className = 'pixel-btn pixel-btn-sky px-3 py-2 text-[9px] sm:text-[10px]';
        bWpn.disabled = !eligible;
        bWpn.textContent = eligible
          ? state.weapon.name.toUpperCase() + ' (-' + wpnDmg + ')'
          : 'NEED ≤ ' + state.weapon.lastSlain;
        bWpn.addEventListener('click', () => resolveSlot(state.selectedSlot, 'weapon'));

        const bFist = document.createElement('button');
        bFist.className = 'pixel-btn pixel-btn-red px-3 py-2 text-[9px] sm:text-[10px]';
        bFist.textContent = 'FIST (-' + card.value + ')';
        bFist.addEventListener('click', () => resolveSlot(state.selectedSlot, 'fist'));

        btns.appendChild(bWpn);
        btns.appendChild(bFist);
      }

      panel.classList.remove('hidden');
    }

    function completeAction() {
      state.actionsTaken++;
      state.fledLastRoom = false;

      const shouldAscend = shouldAscendTowerFloor(state);
      updateHUD();

      if (shouldAscend) beginAscend(shouldReachTowerSurface(state));
    }

    function beginAscend(toSurface) {
      state.busy = true;
      state.pendingTransition = toSurface ? 'surface' : 'ascend';
      state.knight.facing = state.flipped ? -1 : 1;
      state.knight.anim = 'run';
      state.knight.targetX = state.flipped ? 0.10 : 0.90;
      setStatus(toSurface ? 'Escaping to the surface!' : 'Running to the spiral stairs...');
      updateHUD();
    }

    function triggerFlee() {
      if (!canFleeTower(state)) return;

      pushUndoSnapshot();
      state.selectedSlot = -1;
      updateSelectionPanel();
      SFX.flee();
      state.busy = true;
      state.pendingTransition = 'flee';
      state.knight.facing = state.flipped ? 1 : -1;
      state.knight.anim = 'flee';
      state.knight.targetX = state.flipped ? 0.96 : 0.04;
      setStatus(state.flipped ? 'Fleeing right to adjacent room...' : 'Fleeing left to adjacent room...');
      addLog(state.flipped ? 'Fled the room to the right.' : 'Fled the room to the left.');
      updateHUD();
    }

    function triggerEnd(victory) {
      state.screen = victory ? 'victory' : 'gameover';
      state.busy = false;
      state.selectedSlot = -1;
      updateSelectionPanel();
      updateHUD();

      const overlay = document.getElementById('endOverlay');
      const title = document.getElementById('endTitle');
      const sub = document.getElementById('endSubtitle');

      if (victory) {
        SFX.victory();
        state.score += state.hp * 2;
        title.textContent = 'VICTORY!';
        title.className = 'text-xl sm:text-3xl mb-3 text-emerald-300';
        sub.textContent = 'You escaped Scoundrel Tower into the warm sunlight!';
        for (let i = 0; i < 65; i++) {
          state.confetti.push({
            x: Math.random() * canvas.width,
            y: -20 - Math.random() * canvas.height * 0.5,
            vx: (Math.random() - 0.5) * 90,
            vy: 60 + Math.random() * 110,
            size: 5 + Math.random() * 5,
            color: ['#fde047', '#fb7185', '#38bdf8', '#4ade80', '#f97316'][i % 5]
          });
        }
      } else {
        SFX.defeat();
        title.textContent = 'DEFEATED';
        title.className = 'text-xl sm:text-3xl mb-3 text-rose-400';
        sub.textContent = 'The dungeon claimed another brave knight...';
      }

      document.getElementById('statFloor').textContent = victory ? 'SURFACE' : 'F' + state.floor;
      document.getElementById('statSlain').textContent = String(state.monstersSlain);
      document.getElementById('statScore').textContent = String(state.score);

      const btnUndoEnd = document.getElementById('btnUndoEnd');
      if (!victory && state.undoStack.length > 0) {
        btnUndoEnd.classList.remove('hidden');
      } else {
        btnUndoEnd.classList.add('hidden');
      }

      overlay.classList.remove('hidden');
    }


    // =========================================================================
    // 5. PARTICLES & FLOATING TEXT
    // =========================================================================
    function spawnBurst(normX, normY, color, count) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 35 + Math.random() * 95;
        state.particles.push({
          nx: normX,
          ny: normY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 35,
          life: 0.45 + Math.random() * 0.35,
          maxLife: 0.7,
          size: 3 + Math.floor(Math.random() * 4),
          color: color
        });
      }
    }

    function addFloatText(normX, normY, text, color) {
      state.floatTexts.push({
        nx: normX,
        ny: normY,
        text: text,
        color: color,
        life: 1.1
      });
    }

    // =========================================================================
    // 6. HUD & INPUT BINDINGS
    // =========================================================================
    function setStatus(msg) {
      document.getElementById('statusBar').textContent = msg;
    }

    function updateHUD() {
      const floorText = state.floor >= 0 ? 'SURFACE' : 'FLOOR ' + state.floor;
      document.getElementById('floorLabel').textContent = floorText;
      const pct = Math.max(0, Math.min(100, ((state.floor + 14) / 14) * 100));
      document.getElementById('depthMarker').style.bottom = pct + '%';

      document.getElementById('hpBar').style.width = ((state.hp / state.maxHp) * 100) + '%';
      document.getElementById('hpText').textContent = state.hp + '/' + state.maxHp;

      document.getElementById('weaponLabel').textContent = state.weapon.name.toUpperCase() + ' (' + state.weapon.value + ')';
      document.getElementById('weaponLimit').textContent =
        state.weapon.lastSlain === null ? 'ANY' : '≤ ' + state.weapon.lastSlain;

      const pips = document.getElementById('roomPips').children;
      for (let i = 0; i < 3; i++) {
        pips[i].className = i < state.actionsTaken
          ? 'w-2.5 h-2.5 border border-amber-300 bg-amber-400 inline-block'
          : 'w-2.5 h-2.5 border border-amber-400/60 bg-stone-900 inline-block';
      }

      document.getElementById('deckCount').textContent = String(state.deck.length);
      const deckIdLabel = document.getElementById('deckIdText');
      if (deckIdLabel) deckIdLabel.textContent = state.deckId || '—';
      document.getElementById('scoreText').textContent = String(state.score);

      document.getElementById('btnFlee').disabled = !canFleeTower(state);
      document.getElementById('btnUndo').disabled =
        state.undoStack.length === 0 || state.screen === 'victory';
    }

    document.getElementById('btnTryAgain').addEventListener('click', () => startNewGame());
    document.getElementById('btnUndo').addEventListener('click', performUndo);
    document.getElementById('btnUndoEnd').addEventListener('click', performUndo);
    document.getElementById('btnRestart').addEventListener('click', () => startNewGame());
    document.getElementById('btnFlee').addEventListener('click', triggerFlee);
    document.getElementById('btnMute').addEventListener('click', (e) => {
      SFX.muted = !SFX.muted;
      e.currentTarget.textContent = SFX.muted ? 'OFF' : 'SFX';
    });
    document.getElementById('btnRules').addEventListener('click', () => {
      document.getElementById('rulesModal').classList.remove('hidden');
    });
    document.getElementById('btnCloseRules').addEventListener('click', () => {
      document.getElementById('rulesModal').classList.add('hidden');
    });

    window.addEventListener('keydown', (e) => {
      const k = e.key.toLowerCase();
      if ((k === 'z' || e.key === 'Backspace') && (state.screen === 'playing' || state.screen === 'gameover')) {
        e.preventDefault();
        performUndo();
        return;
      }
      if (state.screen !== 'playing') return;
      if (k === 'f') {
        triggerFlee();
      } else if (k === 'escape') {
        selectSlot(-1);
      } else if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
        selectSlot(parseInt(e.key, 10) - 1);
      } else if (k === 'e' || e.key === 'Enter') {
        executePrimaryAction();
      } else if (k === 'x' || k === 'd') {
        executeSecondaryAction();
      }
    });



async function completeFleeTransition() {
  if (state.pendingTransition !== 'flee-shuffle') return;
  const floorAtFlee = state.floor;
  const oldFlipped = state.flipped;
  const oldRoom = state.room.map(cloneCard);
  const abandoned = state.room.filter(card => card !== null).map(cloneCard);

  // Deal the replacement floor first. This mirrors Deck Dungeon 3D's Flee
  // seed point, so the same Deck ID and remaining-deck order produce the
  // same deterministic shuffle seed.
  state.flipped = !state.flipped;
  dealRoom(true);

  let shuffled;
  try {
    shuffled = await shuffleFledCardsToBottom(state.deck.slice(), abandoned);
  } catch (error) {
    // Keep the flee action recoverable on older/insecure browsers where
    // SubtleCrypto is unavailable; the normal path uses the shared 3D seed.
    shuffled = abandoned.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setStatus('Flee shuffle used a local fallback.');
  }
  if (state.pendingTransition !== 'flee-shuffle' || state.floor !== floorAtFlee) return;

  // With pop() drawing from the top, unshift() places fled cards at the bottom.
  state.deck.unshift(...shuffled);
  if (state.room.some(card => card === null)) dealRoom(false);
  state.fledLastRoom = true;

  state.fleeAnim.active = true;
  state.fleeAnim.progress = 0;
  state.fleeAnim.dir = oldFlipped ? 1 : -1;
  state.fleeAnim.oldFlipped = oldFlipped;
  state.fleeAnim.oldRoom = oldRoom;
  state.fleeAnim.newFlipped = state.flipped;
  state.fleeAnim.newRoom = state.room.map(cloneCard);
  state.pendingTransition = null;
  state.knight.anim = 'flee';
  state.knight.facing = oldFlipped ? 1 : -1;
  updateHUD();
}

async function copyDeckId() {
  const value = state.deckId || '';
  if (!value) return;
  try {
    await navigator.clipboard.writeText(value);
    setStatus('Deck ID copied to clipboard.');
  } catch (error) {
    const field = document.createElement('textarea');
    field.value = value;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    try { document.execCommand('copy'); } catch (copyError) {}
    field.remove();
    setStatus('Deck ID ready to paste.');
  }
}

document.getElementById('btnCopyDeckId')?.addEventListener('click', copyDeckId);
document.getElementById('btnLoadDeckId')?.addEventListener('click', () => {
  const field = document.getElementById('deckIdInput');
  const requested = field?.value.trim() || '';
  if (!requested) return;
  try {
    startNewGame(requested);
    if (field) field.value = '';
    document.getElementById('rulesModal').classList.add('hidden');
    setStatus('Loaded deck ' + requested + '.');
  } catch (error) {
    setStatus(error.message || 'That Deck ID is not valid.');
  }
});

renderer = createTowerRenderer({
  state, canvas, ctx, SFX, FIVE_SLOTS,
  knightIdleX, slotNormalizedX, canUseWeaponOn, selectSlot,
  setStatus, updateHUD, dealRoom, triggerEnd, addLog,
  onFleeTransition: completeFleeTransition,
  getCardDescription: getTowerCardDescription
});

const initialDeckId = new URLSearchParams(window.location.search).get('deck') || '';
try {
  renderer.resize();
  startNewGame(initialDeckId);
} catch (error) {
  renderer.resize();
  startNewGame();
  setStatus('A fresh deck was started because the supplied Deck ID was invalid.');
}
requestAnimationFrame(renderer.gameLoop);
