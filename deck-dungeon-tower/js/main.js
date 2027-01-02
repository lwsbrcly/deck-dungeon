import { createTowerRun, getTowerCardDescription } from './data.js';
import {
  createCanonicalRun, syncTowerFromCanonical, equipTowerCard, discardTowerCard,
  consumeTowerCard, fightTowerMonster, fleeCanonicalRoom, advanceCanonicalRoom,
  undoCanonicalAction, canFleeCanonicalRoom, canUseCanonicalWeapon, getCanonicalScore,
  getRunLogText, getHpHistory
} from './rules.js';
import {
  FIVE_SLOTS, createTowerState, cloneTowerCard, getTowerKnightIdleX, getTowerSlotX
} from './state.js';
import { SFX } from './audio.js';
import { createTowerRenderer } from './renderer.js';
import { initTowerAvatarPicker } from './avatars.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const state = createTowerState();
let canonical = null;
let renderer = null;
let avatarPicker = null;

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
      return canUseCanonicalWeapon(canonical, monsterValue);
    }

    function cloneCard(card) {
      return cloneTowerCard(card);
    }


    function performUndo() {
      if (!canonical?.history?.length || state.screen === 'victory') return;
      const result = undoCanonicalAction(canonical);
      if (!result.ok) return;
      canonical = result.state;
      // Room orientation is presentation state, so it is not included in the
      // canonical rules snapshot. Reverse the flee's visual flip when undoing it.
      if (result.undoneActionType === 'flee') {
        state.flipped = !state.flipped;
        // Restore the idle facing direction for the room we returned to.
        state.knight.facing = state.flipped ? -1 : 1;
      }
      syncTowerFromCanonical(state, canonical);
      state.screen = 'playing';
      state.selectedSlot = -1;
      state.busy = false;
      state.pendingTransition = null;
      state.fleeAnim.active = false;
      if (state.stairsCardAnim) state.stairsCardAnim.active = false;
      state.camY = state.floor;
      state.targetCamY = state.floor;
      state.knight.x = knightIdleX();
      state.knight.targetX = knightIdleX();
      state.knight.anim = 'idle';
      state.knight.animTimer = 0;
      document.getElementById('endOverlay').classList.add('hidden');
      setStatus('Undid last action.');
      addLog('Undid last action.');
      updateSelectionPanel();
      updateHUD();
    }



function openTowerSplash() {
  const splash = document.getElementById('tower-splash');
  const cancel = document.getElementById('tower-splash-cancel');
  const error = document.getElementById('tower-splash-error');
  if (!splash) return;
  splash.classList.remove('hidden');
  if (cancel) cancel.classList.toggle('hidden', !canonical);
  if (error) {
    error.textContent = '';
    error.classList.add('hidden');
  }
}

    function startNewGame(deckId = '') {
      const run = createTowerRun(deckId);
      canonical = createCanonicalRun(run);
      if (avatarPicker) state.avatar = avatarPicker.getSelection();
      syncTowerFromCanonical(state, canonical);
      state.screen = 'playing';
      state.flipped = false;
      state.score = 0;
      state.log = [];
      state.undoStack = [];
      state.selectedSlot = -1;
      state.busy = false;
      state.pendingTransition = null;
      state.fleeAnim.active = false;
      if (state.stairsCardAnim) state.stairsCardAnim.active = false;
      state.camY = state.floor;
      state.targetCamY = state.floor;
      state.knight.x = knightIdleX();
      state.knight.targetX = knightIdleX();
      state.knight.y = 0;
      state.knight.facing = 1;
      state.knight.anim = 'idle';
      state.knight.animTimer = 0;
      state.particles = [];
      state.floatTexts = [];
      state.confetti = [];
      document.getElementById('endOverlay').classList.add('hidden');
      renderLog();
      addLog('New run started. Shared Deck Dungeon rules active.');
      setStatus('Select a card to inspect and resolve.');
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
      if (state.screen !== 'playing' || state.busy || !canonical) return;
      const card = state.room[slotIndex];
      if (!card) return;
      const slotX = slotNormalizedX(slotIndex);
      state.knight.facing = slotX >= state.knight.x ? 1 : -1;
      state.selectedSlot = -1;
      updateSelectionPanel();

      let result;
      if (card.type === 'weapon') {
        result = action === 'equip' ? equipTowerCard(canonical, slotIndex) : discardTowerCard(canonical, slotIndex);
      } else if (card.type === 'potion') {
        result = action === 'discard' ? discardTowerCard(canonical, slotIndex) : consumeTowerCard(canonical, slotIndex);
      } else if (card.type === 'monster') {
        result = fightTowerMonster(canonical, slotIndex, { useWeapon: action !== 'fist' });
      }
      if (!result?.ok) {
        setStatus('That action is not available under the shared rules.');
        return;
      }
      canonical = result.state;
      syncTowerFromCanonical(state, canonical);
      state.knight.anim = card.type === 'monster'
        ? (result.damageTaken > 0 ? 'melee-hurt' : (state.weapon.animation || 'melee'))
        : card.type === 'weapon' ? 'melee' : (card.animation || 'eat');
      state.knight.animTimer = 0.42;
      if (card.type === 'monster') {
        const damage = result.damageTaken || 0;
        state.shake = damage ? Math.min(12, 3 + damage * 0.8) : 4;
        SFX[damage ? 'hurt' : 'slash']();
        addFloatText(slotX, 0.40, damage ? '-' + damage + ' HP' : 'BLOCKED!', damage ? '#fca5a5' : '#fde68a');
        addLog('Defeated ' + card.name + (result.usedWeapon ? ' with ' + state.weapon.name : ' with fists') + '.');
      } else if (card.type === 'weapon') {
        SFX[action === 'equip' ? 'equip' : 'waste']();
        addLog(action === 'equip' ? 'Equipped ' + card.name + '.' : 'Discarded ' + card.name + '.');
      } else {
        SFX[action === 'discard' ? 'waste' : (card.animation === 'eat' ? 'eat' : 'potion')]();
        addLog(action === 'discard' ? 'Discarded ' + card.name + '.' : 'Resolved ' + card.name + '.');
      }
      updateHUD();
      if (canonical.gameOver) {
        triggerEnd(canonical.outcome);
        return;
      }
      if (canonical.resolvedThisRoom >= 3 && canonical.roomNumber < canonical.maxRooms) {
        // In rooms 1–13, carry the fourth card into the next room.
        // The final room is different: there is no next room to carry it into,
        // so leave the last card in place for the player to resolve and let
        // the canonical rules decide the actual ending.
        state.busy = true;
        window.setTimeout(() => {
          if (state.screen !== 'playing' || !canonical || canonical.gameOver) return;
          state.busy = false;
          beginAscend(false);
        }, 450);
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
        badge.className = state.potionUsedThisRoom
          ? 'w-9 h-9 bg-[#475569] border-2 border-[#000000] flex items-center justify-center text-sm shrink-0 text-[#000000]'
          : 'w-9 h-9 bg-[#fd2f20] border-2 border-[#000000] flex items-center justify-center text-sm shrink-0 text-[#000000]';
        title.textContent = card.name.toUpperCase() + ' (+' + card.value + '♥)';
        const healAmt = state.potionUsedThisRoom ? 0 : Math.min(state.maxHp - state.hp, card.value);
        desc.textContent = state.potionUsedThisRoom
          ? 'Already healed on this floor — ' + (isEat ? 'eating' : 'drinking') + ' heals 0 HP!'
          : 'Restores ' + healAmt + ' HP (' + state.hp + ' → ' + (state.hp + healAmt) + '/' + state.maxHp + ').';

        const bConsume = document.createElement('button');
        bConsume.className = state.potionUsedThisRoom
          ? 'pixel-btn px-3 py-2 text-[9px] sm:text-[10px]'
          : 'pixel-btn pixel-btn-emerald px-3 py-2 text-[9px] sm:text-[10px]';
        bConsume.textContent = state.potionUsedThisRoom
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
          ? 'Choose how to fight this monster.'
          : 'Weapon locked — you must fight with fists.';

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


    function beginAscend(toSurface) {
      // The one unresolved fourth card dashes to the staircase ahead of the hero.
      const carriedSlot = state.room.findIndex(card => card !== null);
      const carriedCard = carriedSlot >= 0 ? state.room[carriedSlot] : null;
      state.stairsCardAnim = carriedCard ? {
        active: true,
        card: cloneCard(carriedCard),
        fromSlot: carriedSlot,
        fromX: slotNormalizedX(carriedSlot),
        targetX: state.flipped ? 0.06 : 0.94,
        progress: 0,
        duration: 0.55
      } : { active: false, card: null, fromSlot: -1, fromX: 0, targetX: 0, progress: 0, duration: 0.55 };
      state.busy = true;
      state.pendingTransition = toSurface ? 'surface' : 'ascend';
      state.knight.facing = state.flipped ? -1 : 1;
      state.knight.anim = 'run';
      state.knight.targetX = state.flipped ? 0.10 : 0.90;
      setStatus(toSurface ? 'Escaping to the surface!' : 'Running to the spiral stairs...');
      updateHUD();
    }

    function triggerFlee() {
      if (!canFleeCanonicalRoom(canonical)) return;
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

    function triggerEnd(outcome) {
      const victory = outcome === true || outcome === 'victory';
      const pyrrhic = outcome === 'pyrrhic';
      state.score = getCanonicalScore(canonical);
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
        title.textContent = 'DUNGEON CONQUERED!';
        title.className = 'text-xl sm:text-3xl mb-2 text-emerald-300';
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
      } else if (pyrrhic) {
        SFX.defeat();
        title.textContent = 'PYRRHIC VICTORY';
        title.className = 'text-xl sm:text-3xl mb-2 text-amber-300';
        sub.textContent = 'The final monster fell, but so did the knight.';
      } else {
        SFX.defeat();
        title.textContent = 'YOU PERISHED';
        title.className = 'text-xl sm:text-3xl mb-2 text-rose-400';
        sub.textContent = 'The dungeon claimed another brave scoundrel...';
      }

      const remainingCards = canonical.deck.concat(canonical.room.filter(Boolean));
      const monsterPower = remainingCards.filter(card => card.type === 'monster').reduce((sum, card) => sum + card.value, 0);
      const foodValue = remainingCards.filter(card => card.type === 'potion').reduce((sum, card) => sum + card.value, 0);
      const scoreBreakdown = victory
        ? 'Remaining HP: ' + canonical.hp + ' + remaining food: ' + foodValue
        : pyrrhic
          ? 'Overkill damage: ' + canonical.lastOverkillDamage
          : 'Surviving monster power: ' + monsterPower + ' + overkill damage: ' + canonical.lastOverkillDamage;
      document.getElementById('statFloor').textContent = victory ? 'SURFACE' : 'F' + state.floor;
      document.getElementById('statScoreBreakdown').textContent = scoreBreakdown;
      document.getElementById('statScore').textContent = String(state.score);
      document.getElementById('goDeckId').textContent = state.deckId || '-----------';
      document.getElementById('goRunLog').textContent = getRunLogText(canonical);
      renderTowerHpChart();
      const btnUndoEnd = document.getElementById('btnUndoEnd');
      btnUndoEnd.classList.toggle('hidden', victory || !canonical?.history?.length);
      overlay.classList.remove('hidden');
    }

    function renderTowerHpChart() {
      const target = document.getElementById('goHpChart');
      const points = getHpHistory(canonical);
      const width = 620, height = 142, left = 32, right = 12, top = 10, bottom = 22;
      const plotW = width - left - right, plotH = height - top - bottom;
      const maxHp = canonical?.maxHp || 20;
      const x = i => points.length < 2 ? left + plotW / 2 : left + i * plotW / (points.length - 1);
      const y = hp => top + (1 - Math.max(0, Math.min(maxHp, hp)) / maxHp) * plotH;
      const line = points.map((point, i) => x(i) + ',' + y(point.hp)).join(' ');
      const dots = points.map((point, i) => {
        const fill = point.type === 'monster'
          ? (/\s--\s/.test(point.detail || '') ? '#3b82f6' : '#ef5350')
          : point.type === 'flee' ? '#7896a8'
          : point.type === 'weapon' && / E$/.test(point.detail || '') ? '#eab308'
          : point.type === 'food' ? '#4ade80' : '#a8a29e';
        return '<circle cx="' + x(i) + '" cy="' + y(point.hp) + '" r="3.5" fill="' + fill +
          '"><title>Action ' + point.action + ': ' + point.hp + ' HP — ' +
          String(point.detail || '').replace(/[&<>"]/g, '') + '</title></circle>';
      }).join('');
      target.innerHTML = points.length
        ? '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Hit points over run actions" style="display:block;width:100%;height:auto">' +
          '<line x1="' + left + '" y1="' + y(0) + '" x2="' + (width-right) + '" y2="' + y(0) + '" stroke="#8a7650"/>' +
          '<line x1="' + left + '" y1="' + y(maxHp) + '" x2="' + (width-right) + '" y2="' + y(maxHp) + '" stroke="#8a7650"/>' +
          '<polyline points="' + line + '" fill="none" stroke="#e5e5e5" stroke-width="2"/>' + dots +
          '<text x="4" y="' + (y(maxHp)+3) + '" fill="#b5a66e" font-size="10">' + maxHp + '</text>' +
          '<text x="15" y="' + (y(0)+3) + '" fill="#b5a66e" font-size="10">0</text></svg>'
        : '<p class="text-xs text-stone-400">No actions recorded.</p>';
    }

    async function copyFinalRunLog() {
      const text = canonical ? getRunLogText(canonical) : '';
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        setStatus('Run log copied to clipboard.');
      } catch (error) {
        const field = document.createElement('textarea');
        field.value = text;
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        try { document.execCommand('copy'); } catch (copyError) {}
        field.remove();
        setStatus('Run log ready to paste.');
      }
    }

    document.getElementById('goCopyLog')?.addEventListener('click', copyFinalRunLog);
    document.getElementById('goCopyDeckId')?.addEventListener('click', copyDeckId);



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
      document.getElementById('weaponSlain').textContent =
        '☠️ ' + ((state.weapon.slayStack || []).join(', ') || '—');

      const pips = document.getElementById('roomPips').children;
      for (let i = 0; i < 3; i++) {
        pips[i].className = i < state.resolvedThisRoom
          ? 'w-2.5 h-2.5 border border-amber-300 bg-amber-400 inline-block'
          : 'w-2.5 h-2.5 border border-amber-400/60 bg-stone-900 inline-block';
      }

      document.getElementById('deckCount').textContent = String(state.deck.length);
      const deckIdLabel = document.getElementById('deckIdText');
      if (deckIdLabel) deckIdLabel.textContent = state.deckId || '—';
      document.getElementById('scoreText').textContent = String(state.score);

      document.getElementById('btnFlee').disabled = !canFleeCanonicalRoom(canonical);
      document.getElementById('btnUndo').disabled =
        !canonical?.history?.length || state.screen === 'victory';
    }

    document.getElementById('btnTryAgain').addEventListener('click', openTowerSplash);
    document.getElementById('btnUndo').addEventListener('click', performUndo);
    document.getElementById('btnUndoEnd').addEventListener('click', performUndo);
    document.getElementById('btnRestart').addEventListener('click', openTowerSplash);
    document.getElementById('btnFlee').addEventListener('click', triggerFlee);
    document.getElementById('btnMute').addEventListener('click', (e) => {
      SFX.muted = !SFX.muted;
      e.currentTarget.textContent = SFX.muted ? 'OFF' : 'SFX';
      const splashSfx = document.getElementById('tower-splash-sfx');
      if (splashSfx) splashSfx.textContent = SFX.muted ? 'SFX: OFF' : 'SFX: ON';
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



async function completeRoomTransition() {
  if (!canonical) return;
  const result = advanceCanonicalRoom(canonical);
  if (!result.ok) {
    state.busy = false;
    state.pendingTransition = null;
    return;
  }
  canonical = result.state;
  syncTowerFromCanonical(state, canonical);
  if (state.stairsCardAnim) state.stairsCardAnim.active = false;
  state.floor = -14 + canonical.roomNumber - 1;
  state.targetCamY = state.floor;
  state.knight.x = knightIdleX();
  state.knight.targetX = knightIdleX();
  state.knight.facing = state.flipped ? -1 : 1;
  state.knight.anim = 'idle';
  state.busy = false;
  state.pendingTransition = null;
  SFX.stairs();
  setStatus('Entered Floor ' + state.floor + '.');
  addLog('Entered Floor ' + state.floor + '.');
  updateHUD();
}

async function completeFleeTransition() {
  if (state.pendingTransition !== 'flee-shuffle' || !canonical) return;
  const oldFlipped = state.flipped;
  const oldRoom = state.room.map(cloneCard);
  const result = await fleeCanonicalRoom(canonical);
  if (!result.ok) {
    state.busy = false;
    state.pendingTransition = null;
    setStatus('Flee is not permitted by the shared rules.');
    return;
  }
  canonical = result.state;
  state.flipped = !state.flipped;
  syncTowerFromCanonical(state, canonical);
  state.fleeAnim.active = true;
  state.fleeAnim.progress = 0;
  state.fleeAnim.dir = oldFlipped ? 1 : -1;
  state.fleeAnim.oldFlipped = oldFlipped;
  state.fleeAnim.oldRoom = oldRoom;
  state.fleeAnim.newFlipped = state.flipped;
  state.fleeAnim.newRoom = state.room.map(cloneCard);
  state.pendingTransition = null;
  state.busy = false;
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
document.getElementById('btnCopyDeckIdTop')?.addEventListener('click', copyDeckId);
document.getElementById('btnLoadDeckId')?.addEventListener('click', () => {
  const field = document.getElementById('deckIdInput');
  const requested = field?.value.trim() || '';
  if (!requested) return;
  try {
    startNewGame(requested);
    if (field) field.value = '';
    document.getElementById('rulesModal').classList.add('hidden');
    document.getElementById('tower-splash').classList.add('hidden');
    setStatus('Loaded deck ' + requested + '.');
  } catch (error) {
    setStatus(error.message || 'That Deck ID is not valid.');
  }
});

renderer = createTowerRenderer({
  state, canvas, ctx, SFX, FIVE_SLOTS,
  knightIdleX, slotNormalizedX, canUseWeaponOn, selectSlot,
  setStatus, updateHUD, triggerEnd, addLog,
  onFleeTransition: completeFleeTransition,
  onRoomTransition: completeRoomTransition,
  getCardDescription: getTowerCardDescription
});


avatarPicker = initTowerAvatarPicker({
  onChange: (avatar) => { state.avatar = avatar; }
});
state.avatar = avatarPicker.getSelection();

const splashDeckInput = document.getElementById('tower-deck-id');
const splashError = document.getElementById('tower-splash-error');
const splashEnter = document.getElementById('tower-enter-dungeon');
const splashSfx = document.getElementById('tower-splash-sfx');

function syncSplashDeckButton() {
  if (!splashEnter || !splashDeckInput) return;
  splashEnter.textContent = splashDeckInput.value.trim()
    ? '⚔ LOAD DECK & ENTER'
    : '⚔ ENTER WITH RANDOM DECK';
}

splashDeckInput?.addEventListener('input', syncSplashDeckButton);
splashEnter?.addEventListener('click', () => {
  const requested = splashDeckInput?.value.trim() || '';
  try {
    startNewGame(requested);
    document.getElementById('tower-splash').classList.add('hidden');
    splashError?.classList.add('hidden');
    if (splashError) splashError.textContent = '';
  } catch (error) {
    if (splashError) {
      splashError.textContent = error.message || 'That Deck ID is not valid. Check it and try again.';
      splashError.classList.remove('hidden');
    }
  }
});
document.getElementById('tower-splash-cancel')?.addEventListener('click', () => {
  if (canonical) document.getElementById('tower-splash').classList.add('hidden');
});
splashSfx?.addEventListener('click', () => {
  SFX.muted = !SFX.muted;
  splashSfx.textContent = SFX.muted ? 'SFX: OFF' : 'SFX: ON';
  document.getElementById('btnMute').textContent = SFX.muted ? 'OFF' : 'SFX';
});
document.getElementById('tower-splash-rules')?.addEventListener('click', () => {
  document.getElementById('rulesModal').classList.remove('hidden');
});


const initialDeckId = new URLSearchParams(window.location.search).get('deck') || '';

if (splashDeckInput && initialDeckId) splashDeckInput.value = initialDeckId;
syncSplashDeckButton();
renderer.resize();
state.screen = 'title';
requestAnimationFrame(renderer.gameLoop);

