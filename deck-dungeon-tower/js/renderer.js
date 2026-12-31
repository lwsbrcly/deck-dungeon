/**
 * Canvas renderer and pointer interaction for Scoundrel Tower.
 * Drawing, hit-testing, camera movement, and floor-transition animation live here.
 */
export function createTowerRenderer(options) {
  const {
    state, canvas, ctx, SFX, FIVE_SLOTS,
    knightIdleX, slotNormalizedX, canUseWeaponOn, selectSlot,
    setStatus, updateHUD, dealRoom, triggerEnd, addLog,
    onFleeTransition, getCardDescription
  } = options;

    const earthCache = new Map();
    function getFloorEarthProps(floorIdx) {
      if (earthCache.has(floorIdx)) return earthCache.get(floorIdx);
      let seed = Math.abs(floorIdx * 7919 + 1337);
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      const rocks = [];
      for (let i = 0; i < 18; i++) {
        rocks.push({
          side: i % 2 === 0 ? -1 : 1,
          ox: rand() * 0.9,
          oy: rand() * 0.85 + 0.08,
          w: 6 + Math.floor(rand() * 10),
          h: 5 + Math.floor(rand() * 7),
          color: rand() > 0.5 ? '#5c524a' : '#4a4039',
          fossil: rand() > 0.86
        });
      }
      const worms = [];
      for (let i = 0; i < 3; i++) {
        worms.push({
          side: rand() > 0.5 ? 1 : -1,
          ox: 0.15 + rand() * 0.65,
          oy: 0.2 + rand() * 0.65,
          phase: rand() * Math.PI * 2
        });
      }
      const data = { rocks, worms };
      earthCache.set(floorIdx, data);
      return data;
    }


    // =========================================================================
    // 7. CANVAS GEOMETRY & POINTER INTERACTION
    // =========================================================================
    function getLayout() {
      const w = canvas.width;
      const h = canvas.height;
      const roomW = Math.min(w * 0.78, 860);
      const roomH = Math.min(h * 0.44, 290);
      const roomX = (w - roomW) / 2;
      const roomY = (h - roomH) / 2 + 12;
      const floorStep = roomH + 22;
      return { w, h, roomW, roomH, roomX, roomY, floorStep };
    }

    function updateHover(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      state.pointerX = clientX - rect.left;
      state.pointerY = clientY - rect.top;

      if (state.screen !== 'playing' || state.busy) {
        state.hoveredSlot = -1;
        document.getElementById('tooltip').classList.add('hidden');
        return;
      }

      const layout = getLayout();
      let found = -1;
      for (let i = 0; i < 4; i++) {
        if (!state.room[i]) continue;
        const ex = layout.roomX + slotNormalizedX(i) * layout.roomW;
        const ey = layout.roomY + layout.roomH - 42;
        if (Math.abs(state.pointerX - ex) < layout.roomW * 0.075 && Math.abs(state.pointerY - ey) < layout.roomH * 0.34) {
          found = i;
          break;
        }
      }

      state.hoveredSlot = found;
      const tt = document.getElementById('tooltip');
      if (found !== -1) {
        const card = state.room[found];
        const suitSym = card.suit === 'spades' ? '♠' : card.suit === 'clubs' ? '♣' : card.suit === 'diamonds' ? '♦' : '♥';
        document.getElementById('ttTitle').textContent = card.name.toUpperCase() + ' (' + card.rank + suitSym + ')';
      const descriptionEl = document.getElementById('ttDescription');
      if (descriptionEl) descriptionEl.textContent = getCardDescription(card) || '';
        if (card.type === 'monster') {
          const eligible = canUseWeaponOn(card.value);
          const dmg = eligible ? Math.max(0, card.value - state.weapon.value) : card.value;
          document.getElementById('ttSub').textContent = 'Monster • PWR ' + card.value;
          document.getElementById('ttAction').textContent = eligible
            ? 'Click to select (Wpn: -' + dmg + ' / Fist: -' + card.value + ')'
            : 'Locked (need ≤ ' + state.weapon.lastSlain + ') • Fist: -' + card.value;
          document.getElementById('ttAction').className = 'vt-font text-base text-amber-300 leading-tight';
        } else if (card.type === 'weapon') {
          document.getElementById('ttSub').textContent = 'Weapon • ATK ' + card.value;
          document.getElementById('ttAction').textContent = 'Click to select (Equip / Discard)';
          document.getElementById('ttAction').className = 'vt-font text-base text-sky-300 leading-tight';
        } else {
          const verb = card.animation === 'eat' ? 'Eat' : 'Drink';
          const kind = card.animation === 'eat' ? 'Food' : 'Potion';
          document.getElementById('ttSub').textContent = kind + ' • +' + card.value + ' HP';
          document.getElementById('ttAction').textContent = state.healedThisFloor
            ? 'Already healed! (' + verb + ' 0 HP / Discard)'
            : 'Click to select (' + verb + ' / Discard)';
          document.getElementById('ttAction').className = state.healedThisFloor
            ? 'vt-font text-base text-stone-400 leading-tight'
            : 'vt-font text-base text-emerald-300 leading-tight';
        }
        tt.classList.remove('hidden');
        const tx = Math.min(window.innerWidth - 270, Math.max(12, state.pointerX + 18));
        const ty = Math.max(68, state.pointerY - 76);
        tt.style.left = tx + 'px';
        tt.style.top = ty + 'px';
      } else {
        tt.classList.add('hidden');
      }
    }

    canvas.addEventListener('mousemove', (e) => updateHover(e.clientX, e.clientY));
    canvas.addEventListener('mouseleave', () => {
      state.hoveredSlot = -1;
      document.getElementById('tooltip').classList.add('hidden');
    });
    canvas.addEventListener('click', (e) => {
      updateHover(e.clientX, e.clientY);
      if (state.hoveredSlot !== -1) {
        selectSlot(state.hoveredSlot);
      } else {
        selectSlot(-1);
      }
    });

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.imageSmoothingEnabled = false;
    }
    window.addEventListener('resize', resize);

    // =========================================================================
    // 8. PIXEL ART DRAWING HELPERS & ALL 43 CARD SPRITES
    // =========================================================================
    function drawBrickWall(x, y, w, h, floorIdx) {
      const darkFactor = Math.max(0, Math.min(1, (-floorIdx) / 14));
      ctx.fillStyle = darkFactor > 0.6 ? '#2b2321' : darkFactor > 0.3 ? '#3a302b' : '#4a3d35';
      ctx.fillRect(x, y, w, h);

      const bw = 28;
      const bh = 16;
      for (let row = 0; row * bh < h; row++) {
        const offset = (row % 2) * (bw / 2);
        for (let col = -1; col * bw < w + bw; col++) {
          const bx = x + col * bw + offset;
          const by = y + row * bh;
          const shade = (row * 7 + col * 13 + floorIdx * 3) & 3;
          ctx.fillStyle = shade === 0 ? '#3f342d' : shade === 1 ? '#4d4037' : shade === 2 ? '#342b25' : '#57483d';
          const cx = Math.max(x, bx + 1);
          const cw = Math.min(x + w, bx + bw - 1) - cx;
          const cy = Math.max(y, by + 1);
          const ch = Math.min(y + h, by + bh - 1) - cy;
          if (cw > 0 && ch > 0) ctx.fillRect(cx, cy, cw, ch);
        }
      }
    }

    function drawTorch(x, y, t) {
      const flicker = Math.sin(t * 14 + x) * 2 + Math.cos(t * 23 + y) * 1.5;
      const grad = ctx.createRadialGradient(x, y - 6, 4, x, y - 6, 86 + flicker * 3);
      grad.addColorStop(0, 'rgba(255, 196, 88, 0.34)');
      grad.addColorStop(0.5, 'rgba(245, 130, 32, 0.12)');
      grad.addColorStop(1, 'rgba(245, 130, 32, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y - 6, 86 + flicker * 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#5a3921';
      ctx.fillRect(x - 3, y - 2, 6, 16);
      ctx.fillStyle = '#2d2420';
      ctx.fillRect(x - 5, y - 4, 10, 4);

      ctx.fillStyle = '#f97316';
      ctx.fillRect(x - 5, y - 14 - flicker * 0.4, 10, 10);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(x - 3, y - 12 - flicker * 0.3, 6, 7);
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(x - 1.5, y - 9, 3, 3);
    }

    function drawSpiralStaircase(x, y, h) {
      ctx.fillStyle = '#1b1411';
      ctx.fillRect(x - 18, y + 6, 36, h - 6);
      ctx.fillStyle = '#5e5045';
      ctx.fillRect(x - 4, y, 8, h);
      const steps = 10;
      const sh = h / steps;
      for (let i = 0; i < steps; i++) {
        const sy = y + h - (i + 1) * sh;
        const side = Math.sin(i * 0.9);
        ctx.fillStyle = i % 2 === 0 ? '#918071' : '#736457';
        if (side >= 0) {
          ctx.fillRect(x + 2, sy, 18, 5);
        } else {
          ctx.fillRect(x - 20, sy, 18, 5);
        }
      }
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(x - 2, y + 14, 4, 10);
      ctx.fillRect(x - 6, y + 14, 12, 3);
      ctx.fillRect(x - 4, y + 11, 8, 3);
      ctx.fillRect(x - 2, y + 8, 4, 3);
    }

    function drawEquippedWeaponSprite(val) {
      // Drawn in local knight-hand coordinates pointing right/up
      if (val === 2) {
        // Dagger
        ctx.fillStyle = '#78350f'; ctx.fillRect(0, -2, 5, 4);
        ctx.fillStyle = '#d97706'; ctx.fillRect(4, -5, 2, 10);
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(6, -2, 9, 4);
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(15, -1, 3, 2);
      } else if (val === 3) {
        // Club
        ctx.fillStyle = '#78350f'; ctx.fillRect(0, -2, 10, 4);
        ctx.fillStyle = '#92400e'; ctx.fillRect(8, -4, 9, 8);
        ctx.fillStyle = '#d6d3d1'; ctx.fillRect(12, -5, 2, 2); ctx.fillRect(15, 3, 2, 2);
      } else if (val === 4) {
        // Short Sword
        ctx.fillStyle = '#78350f'; ctx.fillRect(0, -2, 5, 4);
        ctx.fillStyle = '#fbbf24'; ctx.fillRect(5, -6, 3, 12);
        ctx.fillStyle = '#cbd5e1'; ctx.fillRect(8, -2, 13, 4);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(10, -1, 10, 1);
      } else if (val === 5) {
        // Mace
        ctx.fillStyle = '#78350f'; ctx.fillRect(0, -2, 13, 3);
        ctx.fillStyle = '#64748b'; ctx.fillRect(12, -5, 7, 9);
        ctx.fillStyle = '#cbd5e1'; ctx.fillRect(14, -7, 3, 2); ctx.fillRect(14, 4, 3, 2); ctx.fillRect(19, -2, 2, 3);
      } else if (val === 6) {
        // Longsword
        ctx.fillStyle = '#78350f'; ctx.fillRect(0, -2, 6, 4);
        ctx.fillStyle = '#fbbf24'; ctx.fillRect(6, -7, 3, 14);
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(9, -2, 18, 4);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(10, -1, 16, 1);
      } else if (val === 7) {
        // Battle Axe
        ctx.fillStyle = '#78350f'; ctx.fillRect(0, -2, 18, 3);
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(11, -9, 7, 8); ctx.fillRect(12, -10, 5, 2);
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(17, -9, 2, 7);
      } else if (val === 8) {
        // Warhammer
        ctx.fillStyle = '#78350f'; ctx.fillRect(0, -2, 17, 3);
        ctx.fillStyle = '#64748b'; ctx.fillRect(12, -8, 9, 14);
        ctx.fillStyle = '#fbbf24'; ctx.fillRect(15, -8, 3, 14);
      } else if (val === 9) {
        // Great Axe
        ctx.fillStyle = '#78350f'; ctx.fillRect(0, -2, 20, 3);
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(11, -11, 9, 9); ctx.fillRect(11, 1, 9, 9);
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(19, -10, 2, 7); ctx.fillRect(19, 2, 2, 7);
      } else {
        // 10 Greatsword
        ctx.fillStyle = '#78350f'; ctx.fillRect(0, -2, 7, 4);
        ctx.fillStyle = '#fbbf24'; ctx.fillRect(7, -8, 3, 16);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(10, -3, 22, 6);
        ctx.fillStyle = '#e0f2fe'; ctx.fillRect(11, -1, 20, 2);
      }
    }

    function drawKnight(x, baseY, t) {
      const k = state.knight;
      const bob = k.anim === 'idle' ? Math.sin(t * 5) * 2 : 0;
      const eatBounce = k.anim === 'eat' ? Math.abs(Math.sin(t * 22)) * -4 : 0;
      const runBounce = (k.anim === 'run' || k.anim === 'flee' || k.anim === 'climb')
        ? Math.abs(Math.sin(t * 18)) * -6
        : 0;
      const py = baseY + bob + runBounce + eatBounce - k.y;

      ctx.save();
      ctx.translate(x, py);
      ctx.scale(k.facing, 1);

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.fillRect(-12, baseY - py - 2, 24, 5);

      const hurtFlash = k.anim === 'hurt' && Math.floor(t * 25) % 2 === 0;

      // Legs
      const legSwing = (k.anim === 'run' || k.anim === 'flee' || k.anim === 'climb') ? Math.sin(t * 20) * 5 : 0;
      ctx.fillStyle = hurtFlash ? '#fecaca' : '#4b5563';
      ctx.fillRect(-8 + legSwing, -12, 6, 12);
      ctx.fillRect(2 - legSwing, -12, 6, 12);

      // Torso armor
      ctx.fillStyle = hurtFlash ? '#fca5a5' : '#94a3b8';
      ctx.fillRect(-10, -28, 20, 17);
      // Red tunic tabard
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(-5, -24, 10, 13);
      // Belt
      ctx.fillStyle = '#d97706';
      ctx.fillRect(-10, -16, 20, 3);

      // Helmet
      ctx.fillStyle = hurtFlash ? '#fef2f2' : '#cbd5e1';
      ctx.fillRect(-9, -42, 18, 15);
      // Visor slit
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-1, -36, 9, 4);
      // Red plume
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-4, -48, 9, 6);
      ctx.fillRect(-9, -46, 6, 5);

      // Shield
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(-14, -27, 8, 13);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-12, -25, 4, 9);

      // Equipped Weapon with melee/eat/drink animation offsets
      const swing = (k.anim === 'melee' || k.anim === 'attack') ? 0.95 : k.anim === 'drink' ? -1.1 : k.anim === 'eat' ? -0.6 : 0;
      ctx.save();
      ctx.translate(10, -22);
      ctx.rotate(-0.4 + swing);
      drawEquippedWeaponSprite(state.weapon.value);
      ctx.restore();

      // Tiny visual cue during eat / drink animations
      if (k.anim === 'eat') {
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(9, -32 + Math.sin(t * 30) * 2, 7, 5);
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(10, -34, 2, 2);
      } else if (k.anim === 'drink') {
        ctx.fillStyle = '#fb7185';
        ctx.fillRect(8, -36 + Math.sin(t * 16) * 2, 6, 7);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(10, -38, 2, 2);
      }

      ctx.restore();
    }

    function drawWeaponSprite(v, x, y, baseY) {
      // Wooden display stand
      ctx.fillStyle = '#57534e';
      ctx.fillRect(x - 14, baseY - 10, 28, 10);
      ctx.fillStyle = '#44403c';
      ctx.fillRect(x - 12, baseY - 12, 24, 2);

      ctx.save();
      ctx.translate(x - 4, y - 22);
      ctx.rotate(-0.78);
      drawEquippedWeaponSprite(v);
      ctx.restore();
    }

    function drawPotionSprite(v, x, y, t) {
      const dim = state.healedThisFloor;
      if (v === 2) {
        // Stale Bread
        ctx.fillStyle = dim ? '#78716c' : '#92400e';
        ctx.fillRect(x - 12, y - 16, 24, 12);
        ctx.fillStyle = dim ? '#a8a29e' : '#b45309';
        ctx.fillRect(x - 10, y - 20, 20, 6);
        ctx.fillStyle = '#4d7c0f'; // mold spots
        ctx.fillRect(x - 6, y - 18, 4, 3);
        ctx.fillRect(x + 3, y - 13, 4, 3);
      } else if (v === 3) {
        // Sus Mushrooms
        ctx.fillStyle = dim ? '#a8a29e' : '#e7e5e4';
        ctx.fillRect(x - 9, y - 14, 5, 11);
        ctx.fillRect(x + 3, y - 11, 4, 8);
        ctx.fillStyle = dim ? '#64748b' : '#9333ea';
        ctx.fillRect(x - 14, y - 22, 15, 9);
        ctx.fillRect(x - 11, y - 25, 9, 3);
        ctx.fillStyle = dim ? '#78716c' : '#c084fc';
        ctx.fillRect(x, y - 17, 11, 7);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(x - 10, y - 21, 3, 3);
        ctx.fillRect(x - 3, y - 18, 2, 2);
      } else if (v === 4) {
        // Apple
        ctx.fillStyle = dim ? '#64748b' : '#dc2626';
        ctx.fillRect(x - 9, y - 20, 18, 15);
        ctx.fillRect(x - 7, y - 22, 14, 19);
        ctx.fillStyle = dim ? '#94a3b8' : '#fca5a5';
        ctx.fillRect(x - 6, y - 19, 4, 6);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x - 1, y - 28, 3, 7);
        ctx.fillStyle = dim ? '#6b7280' : '#22c55e';
        ctx.fillRect(x + 2, y - 27, 6, 4);
      } else if (v === 5) {
        // Fresh Bread
        ctx.fillStyle = dim ? '#78716c' : '#b45309';
        ctx.fillRect(x - 13, y - 16, 26, 13);
        ctx.fillStyle = dim ? '#a8a29e' : '#f59e0b';
        ctx.fillRect(x - 11, y - 21, 22, 7);
        ctx.fillStyle = dim ? '#d6d3d1' : '#fde68a';
        ctx.fillRect(x - 7, y - 20, 3, 5);
        ctx.fillRect(x - 1, y - 20, 3, 5);
        ctx.fillRect(x + 5, y - 20, 3, 5);
      } else if (v === 6) {
        // Cooked Meats
        ctx.fillStyle = '#f5f5f4';
        ctx.fillRect(x - 15, y - 14, 30, 5);
        ctx.fillRect(x - 17, y - 16, 3, 3);
        ctx.fillRect(x - 17, y - 10, 3, 3);
        ctx.fillRect(x + 14, y - 16, 3, 3);
        ctx.fillRect(x + 14, y - 10, 3, 3);
        ctx.fillStyle = dim ? '#78716c' : '#991b1b';
        ctx.fillRect(x - 9, y - 21, 18, 17);
        ctx.fillStyle = dim ? '#a8a29e' : '#f87171';
        ctx.fillRect(x - 5, y - 17, 10, 9);
      } else if (v === 7) {
        // Roast Chicken
        ctx.fillStyle = '#d6d3d1';
        ctx.fillRect(x - 15, y - 7, 30, 4);
        ctx.fillStyle = dim ? '#78716c' : '#b45309';
        ctx.fillRect(x - 11, y - 21, 20, 15);
        ctx.fillRect(x - 8, y - 24, 14, 4);
        ctx.fillStyle = dim ? '#a8a29e' : '#f59e0b';
        ctx.fillRect(x - 6, y - 20, 8, 5);
        ctx.fillStyle = '#f5f5f4';
        ctx.fillRect(x + 8, y - 15, 7, 4);
        ctx.fillRect(x + 13, y - 17, 3, 7);
      } else if (v === 8) {
        // Hearty Stew
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x - 14, y - 15, 28, 11);
        ctx.fillRect(x - 11, y - 6, 22, 4);
        ctx.fillStyle = dim ? '#64748b' : '#ea580c';
        ctx.fillRect(x - 12, y - 18, 24, 5);
        ctx.fillStyle = '#fb923c'; ctx.fillRect(x - 7, y - 18, 4, 3);
        ctx.fillStyle = '#a3e635'; ctx.fillRect(x + 2, y - 18, 4, 3);
        const st = Math.sin(t * 6) * 2;
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.fillRect(x - 6, y - 25 + st, 3, 5);
        ctx.fillRect(x + 3, y - 28 - st, 3, 5);
      } else if (v === 9) {
        // Healing Elixir
        ctx.fillStyle = '#d6d3d1';
        ctx.fillRect(x - 4, y - 34, 8, 6);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x - 4, y - 38, 8, 4);
        ctx.fillStyle = dim ? '#64748b' : '#e11d48';
        ctx.fillRect(x - 10, y - 24, 20, 16);
        ctx.fillRect(x - 7, y - 28, 14, 20);
        ctx.fillStyle = dim ? '#94a3b8' : '#fda4af';
        ctx.fillRect(x - 6, y - 21, 5, 8);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 1, y - 20, 2, 6);
        ctx.fillRect(x - 1, y - 18, 6, 2);
      } else {
        // 10 Magic Potion
        ctx.fillStyle = '#d6d3d1';
        ctx.fillRect(x - 4, y - 35, 8, 6);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(x - 5, y - 39, 10, 4);
        ctx.fillStyle = dim ? '#64748b' : '#2563eb';
        ctx.fillRect(x - 11, y - 23, 22, 16);
        ctx.fillRect(x - 8, y - 29, 16, 22);
        ctx.fillStyle = dim ? '#94a3b8' : '#67e8f9';
        ctx.fillRect(x - 7, y - 22, 5, 9);
        ctx.fillStyle = '#fef08a';
        const sp = Math.floor(t * 6) % 2;
        ctx.fillRect(x + 3, y - 20 - sp * 2, 3, 3);
        ctx.fillRect(x - 1, y - 34 + sp * 2, 2, 2);
      }
    }

    function drawClubMonster(v, x, y, t) {
      if (v === 2) {
        // Rat
        ctx.fillStyle = '#78716c';
        ctx.fillRect(x - 10, y - 13, 19, 11);
        ctx.fillRect(x + 7, y - 11, 6, 6);
        ctx.fillStyle = '#57534e';
        ctx.fillRect(x - 8, y - 17, 5, 4);
        ctx.fillRect(x + 2, y - 17, 5, 4);
        ctx.fillStyle = '#f472b6'; // tail & nose
        ctx.fillRect(x - 18, y - 9, 8, 2);
        ctx.fillRect(x + 12, y - 9, 3, 3);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(x + 8, y - 10, 2, 2);
      } else if (v === 3) {
        // Cave Spider
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(x - 9, y - 22, 18, 12);
        ctx.fillRect(x - 15, y - 26, 4, 14);
        ctx.fillRect(x + 11, y - 26, 4, 14);
        ctx.fillRect(x - 16, y - 12, 6, 10);
        ctx.fillRect(x + 10, y - 12, 6, 10);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(x - 5, y - 17, 3, 3);
        ctx.fillRect(x + 2, y - 17, 3, 3);
      } else if (v === 4) {
        // Wolf
        ctx.fillStyle = '#64748b';
        ctx.fillRect(x - 14, y - 21, 24, 13);
        ctx.fillRect(x + 6, y - 28, 11, 10);
        ctx.fillRect(x + 7, y - 33, 3, 5);
        ctx.fillRect(x + 13, y - 33, 3, 5);
        ctx.fillRect(x - 12, y - 8, 4, 8);
        ctx.fillRect(x + 5, y - 8, 4, 8);
        ctx.fillRect(x - 20, y - 24, 6, 4);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(x + 11, y - 24, 3, 2);
      } else if (v === 5) {
        // Goblin
        ctx.fillStyle = '#4d7c0f';
        ctx.fillRect(x - 8, y - 24, 16, 15);
        ctx.fillRect(x - 8, y - 35, 16, 11);
        ctx.fillRect(x - 14, y - 33, 6, 4);
        ctx.fillRect(x + 8, y - 33, 6, 4);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x - 8, y - 14, 16, 6);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(x - 5, y - 31, 3, 3);
        ctx.fillRect(x + 2, y - 31, 3, 3);
        ctx.fillStyle = '#365314';
        ctx.fillRect(x - 6, y - 9, 4, 9);
        ctx.fillRect(x + 2, y - 9, 4, 9);
      } else if (v === 6) {
        // Orc (green-skinned muscular warrior with tusks, armor/loincloth, and a weapon)
        ctx.fillStyle = '#3f6212'; // broad green muscular torso
        ctx.fillRect(x - 12, y - 32, 24, 18);
        ctx.fillStyle = '#4d7c0f'; // chest & shoulders
        ctx.fillRect(x - 14, y - 31, 6, 13);
        ctx.fillRect(x + 8, y - 31, 6, 13);
        ctx.fillRect(x - 8, y - 30, 16, 10);
        // Leather shoulder strap & belt/loincloth
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x - 10, y - 31, 5, 16);
        ctx.fillRect(x - 12, y - 16, 24, 6);
        ctx.fillStyle = '#92400e';
        ctx.fillRect(x - 5, y - 14, 10, 7);
        ctx.fillStyle = '#fbbf24'; // belt buckle
        ctx.fillRect(x - 2, y - 16, 4, 4);
        // Orc head
        ctx.fillStyle = '#4d7c0f';
        ctx.fillRect(x - 9, y - 44, 18, 13);
        // Dark brow / hair
        ctx.fillStyle = '#1c1917';
        ctx.fillRect(x - 9, y - 46, 18, 4);
        // Glowing fierce eyes
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(x - 6, y - 40, 4, 3);
        ctx.fillRect(x + 2, y - 40, 4, 3);
        // Tusks
        ctx.fillStyle = '#f5f5f4';
        ctx.fillRect(x - 6, y - 35, 3, 4);
        ctx.fillRect(x + 3, y - 35, 3, 4);
        // Weapon (heavy cleaver / axe)
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x + 13, y - 38, 3, 24);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(x + 15, y - 38, 7, 9);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(x + 21, y - 37, 2, 7);
        // Legs
        ctx.fillStyle = '#365314';
        ctx.fillRect(x - 9, y - 10, 6, 10);
        ctx.fillRect(x + 3, y - 10, 6, 10);
      } else if (v === 7) {
        // Shaman
        ctx.fillStyle = '#166534';
        ctx.fillRect(x - 10, y - 30, 20, 24);
        ctx.fillStyle = '#e7e5e4'; // bone mask
        ctx.fillRect(x - 8, y - 42, 16, 12);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(x - 12, y - 47, 4, 8);
        ctx.fillRect(x + 8, y - 47, 4, 8);
        ctx.fillStyle = '#78350f'; // staff
        ctx.fillRect(x + 12, y - 40, 3, 36);
        ctx.fillStyle = '#22d3ee';
        ctx.fillRect(x + 10, y - 45, 7, 6);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x - 5, y - 37, 3, 3);
        ctx.fillRect(x + 2, y - 37, 3, 3);
      } else if (v === 8) {
        // Bandit
        ctx.fillStyle = '#334155';
        ctx.fillRect(x - 10, y - 29, 20, 19);
        ctx.fillStyle = '#fcd34d'; // face
        ctx.fillRect(x - 7, y - 41, 14, 12);
        ctx.fillStyle = '#991b1b'; // bandana mask
        ctx.fillRect(x - 8, y - 35, 16, 6);
        ctx.fillStyle = '#0f172a'; // hood
        ctx.fillRect(x - 9, y - 44, 18, 6);
        ctx.fillRect(x - 5, y - 39, 3, 2);
        ctx.fillRect(x + 2, y - 39, 3, 2);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x - 8, y - 10, 6, 10);
        ctx.fillRect(x + 2, y - 10, 6, 10);
      } else if (v === 9) {
        // Gladiator
        ctx.fillStyle = '#a16207';
        ctx.fillRect(x - 11, y - 31, 22, 21);
        ctx.fillStyle = '#d4d4d8';
        ctx.fillRect(x - 9, y - 44, 18, 13);
        ctx.fillStyle = '#dc2626'; // crest
        ctx.fillRect(x - 4, y - 50, 8, 6);
        ctx.fillStyle = '#18181b';
        ctx.fillRect(x - 6, y - 39, 12, 4);
        ctx.fillStyle = '#78350f'; // shield
        ctx.fillRect(x - 16, y - 28, 7, 15);
        ctx.fillStyle = '#57534e';
        ctx.fillRect(x - 9, y - 10, 6, 10);
        ctx.fillRect(x + 3, y - 10, 6, 10);
      } else if (v === 10) {
        // Dark Wizard
        ctx.fillStyle = '#312e81';
        ctx.fillRect(x - 11, y - 32, 22, 28);
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(x - 9, y - 45, 18, 13);
        ctx.fillRect(x - 13, y - 45, 26, 4);
        ctx.fillRect(x - 6, y - 54, 12, 9);
        ctx.fillStyle = '#c084fc';
        ctx.fillRect(x - 5, y - 39, 3, 3);
        ctx.fillRect(x + 2, y - 39, 3, 3);
        ctx.fillStyle = '#a855f7';
        ctx.fillRect(x + 12, y - 38, 3, 34);
        ctx.fillRect(x + 10, y - 44, 7, 7);
      } else if (v === 11) {
        // Minotaur
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x - 14, y - 35, 28, 25);
        ctx.fillRect(x - 11, y - 47, 22, 13);
        ctx.fillStyle = '#f5f5f4'; // horns
        ctx.fillRect(x - 17, y - 50, 6, 5);
        ctx.fillRect(x - 17, y - 54, 3, 4);
        ctx.fillRect(x + 11, y - 50, 6, 5);
        ctx.fillRect(x + 14, y - 54, 3, 4);
        ctx.fillStyle = '#fbbf24'; // nose ring
        ctx.fillRect(x - 3, y - 37, 6, 3);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(x - 6, y - 43, 3, 3);
        ctx.fillRect(x + 3, y - 43, 3, 3);
        ctx.fillStyle = '#451a03';
        ctx.fillRect(x - 11, y - 10, 8, 10);
        ctx.fillRect(x + 3, y - 10, 8, 10);
      } else if (v === 12) {
        // Ogre
        ctx.fillStyle = '#65a30d';
        ctx.fillRect(x - 15, y - 36, 30, 26);
        ctx.fillRect(x - 11, y - 48, 22, 13);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x - 15, y - 20, 30, 10);
        ctx.fillRect(x + 14, y - 32, 6, 20); // club
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(x - 6, y - 43, 4, 3);
        ctx.fillRect(x + 2, y - 43, 4, 3);
        ctx.fillStyle = '#3f6212';
        ctx.fillRect(x - 12, y - 10, 9, 10);
        ctx.fillRect(x + 3, y - 10, 9, 10);
      } else if (v === 13) {
        // Giant
        ctx.fillStyle = '#9a3412';
        ctx.fillRect(x - 16, y - 40, 32, 28);
        ctx.fillStyle = '#d6d3d1';
        ctx.fillRect(x - 10, y - 52, 20, 13);
        ctx.fillStyle = '#57534e'; // beard
        ctx.fillRect(x - 9, y - 43, 18, 6);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(x - 5, y - 48, 3, 3);
        ctx.fillRect(x + 2, y - 48, 3, 3);
        ctx.fillStyle = '#44403c';
        ctx.fillRect(x - 13, y - 12, 10, 12);
        ctx.fillRect(x + 3, y - 12, 10, 12);
      } else {
        // 14 Dragon
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(x - 14, y - 36, 28, 26);
        ctx.fillRect(x - 10, y - 49, 20, 14);
        ctx.fillStyle = '#7f1d1d'; // wings
        ctx.fillRect(x - 24, y - 44, 10, 18);
        ctx.fillRect(x + 14, y - 44, 10, 18);
        ctx.fillStyle = '#f97316'; // belly & crest
        ctx.fillRect(x - 7, y - 30, 14, 18);
        ctx.fillStyle = '#fde047'; // horns & eyes
        ctx.fillRect(x - 10, y - 55, 4, 7);
        ctx.fillRect(x + 6, y - 55, 4, 7);
        ctx.fillRect(x - 6, y - 44, 4, 3);
        ctx.fillRect(x + 2, y - 44, 4, 3);
        ctx.fillStyle = '#450a0a';
        ctx.fillRect(x - 11, y - 10, 8, 10);
        ctx.fillRect(x + 3, y - 10, 8, 10);
      }
    }

    function drawSpadeMonster(v, x, y, t) {
      const bob = Math.sin(t * 4.5 + v) * 3;
      if (v === 2) {
        // Spooky Fog
        ctx.fillStyle = 'rgba(148, 163, 184, 0.72)';
        ctx.fillRect(x - 16, y - 22 + bob, 32, 16);
        ctx.fillRect(x - 12, y - 30 + bob, 24, 10);
        ctx.fillStyle = 'rgba(226, 232, 240, 0.75)';
        ctx.fillRect(x - 10, y - 18 + bob, 20, 8);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x - 7, y - 25 + bob, 4, 4);
        ctx.fillRect(x + 3, y - 25 + bob, 4, 4);
      } else if (v === 3) {
        // Slime
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(x - 14, y - 16 + bob * 0.5, 28, 15);
        ctx.fillRect(x - 10, y - 22 + bob * 0.5, 20, 8);
        ctx.fillStyle = '#86efac';
        ctx.fillRect(x - 8, y - 19 + bob * 0.5, 6, 4);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x - 6, y - 13 + bob * 0.5, 4, 4);
        ctx.fillRect(x + 2, y - 13 + bob * 0.5, 4, 4);
      } else if (v === 4) {
        // Ghost
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(x - 10, y - 38 + bob, 20, 26);
        ctx.fillRect(x - 7, y - 42 + bob, 14, 6);
        ctx.fillRect(x - 10, y - 12 + bob, 5, 6);
        ctx.fillRect(x - 2, y - 12 + bob, 4, 6);
        ctx.fillRect(x + 5, y - 12 + bob, 5, 6);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x - 6, y - 33 + bob, 4, 5);
        ctx.fillRect(x + 2, y - 33 + bob, 4, 5);
      } else if (v === 5) {
        // Skeleton
        ctx.fillStyle = '#e7e5e4';
        ctx.fillRect(x - 7, y - 40, 14, 12);
        ctx.fillRect(x - 8, y - 26, 16, 14);
        ctx.fillStyle = '#1c1917';
        ctx.fillRect(x - 5, y - 36, 4, 4);
        ctx.fillRect(x + 1, y - 36, 4, 4);
        ctx.fillRect(x - 6, y - 22, 12, 2);
        ctx.fillRect(x - 6, y - 17, 12, 2);
        ctx.fillStyle = '#d6d3d1';
        ctx.fillRect(x - 6, y - 12, 4, 12);
        ctx.fillRect(x + 2, y - 12, 4, 12);
      } else if (v === 6) {
        // Zombie
        ctx.fillStyle = '#4d7c0f';
        ctx.fillRect(x - 8, y - 41, 16, 12);
        ctx.fillStyle = '#52525b';
        ctx.fillRect(x - 10, y - 29, 20, 19);
        ctx.fillStyle = '#65a30d'; // outstretched arms
        ctx.fillRect(x - 16, y - 26, 6, 4);
        ctx.fillRect(x + 10, y - 26, 6, 4);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(x - 5, y - 37, 3, 3);
        ctx.fillRect(x + 2, y - 37, 3, 3);
        ctx.fillStyle = '#27272a';
        ctx.fillRect(x - 8, y - 10, 6, 10);
        ctx.fillRect(x + 2, y - 10, 6, 10);
      } else if (v === 7) {
        // Ghoul
        ctx.fillStyle = '#6b7280';
        ctx.fillRect(x - 10, y - 28, 20, 18);
        ctx.fillRect(x - 8, y - 38, 16, 11);
        ctx.fillStyle = '#ef4444'; // blood claws & eyes
        ctx.fillRect(x - 15, y - 22, 5, 4);
        ctx.fillRect(x + 10, y - 22, 5, 4);
        ctx.fillRect(x - 5, y - 34, 3, 3);
        ctx.fillRect(x + 2, y - 34, 3, 3);
        ctx.fillStyle = '#374151';
        ctx.fillRect(x - 8, y - 10, 5, 10);
        ctx.fillRect(x + 3, y - 10, 5, 10);
      } else if (v === 8) {
        // Wraith
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(x - 11, y - 42 + bob, 22, 32);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x - 7, y - 38 + bob, 14, 10);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(x - 5, y - 34 + bob, 3, 3);
        ctx.fillRect(x + 2, y - 34 + bob, 3, 3);
        ctx.fillStyle = '#6366f1';
        ctx.fillRect(x + 12, y - 36 + bob, 3, 28);
      } else if (v === 9) {
        // Mummy
        ctx.fillStyle = '#d6d3d1';
        ctx.fillRect(x - 10, y - 30, 20, 22);
        ctx.fillRect(x - 8, y - 42, 16, 12);
        ctx.fillStyle = '#a8a29e'; // bandage lines
        ctx.fillRect(x - 10, y - 26, 20, 2);
        ctx.fillRect(x - 10, y - 20, 20, 2);
        ctx.fillRect(x - 10, y - 14, 20, 2);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x - 6, y - 38, 12, 4);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(x - 5, y - 37, 3, 2);
        ctx.fillRect(x + 2, y - 37, 3, 2);
        ctx.fillStyle = '#d6d3d1';
        ctx.fillRect(x - 7, y - 8, 5, 8);
        ctx.fillRect(x + 2, y - 8, 5, 8);
      } else if (v === 10) {
        // Flesh Golem (stitched hulking golem)
        ctx.fillStyle = '#9ca3af'; // heavy shoulders
        ctx.fillRect(x - 15, y - 34, 30, 24);
        ctx.fillStyle = '#a87c6f'; // stitched flesh patches
        ctx.fillRect(x - 13, y - 32, 13, 12);
        ctx.fillRect(x, y - 22, 13, 12);
        ctx.fillStyle = '#65a30d'; // mismatched arm/torso patch
        ctx.fillRect(x + 1, y - 32, 12, 10);
        ctx.fillRect(x - 18, y - 28, 5, 16);
        ctx.fillRect(x + 13, y - 28, 5, 16);
        ctx.fillStyle = '#a87c6f'; // head
        ctx.fillRect(x - 9, y - 46, 18, 13);
        ctx.fillStyle = '#d4d4d8'; // neck bolts
        ctx.fillRect(x - 12, y - 39, 3, 3);
        ctx.fillRect(x + 9, y - 39, 3, 3);
        ctx.fillStyle = '#1c1917'; // stitches
        ctx.fillRect(x - 1, y - 32, 2, 22);
        ctx.fillRect(x - 4, y - 26, 8, 2);
        ctx.fillRect(x - 4, y - 18, 8, 2);
        ctx.fillStyle = '#fef08a'; // eyes
        ctx.fillRect(x - 5, y - 41, 3, 3);
        ctx.fillRect(x + 2, y - 41, 3, 3);
        ctx.fillStyle = '#3f3f46'; // legs
        ctx.fillRect(x - 11, y - 10, 8, 10);
        ctx.fillRect(x + 3, y - 10, 8, 10);
      } else if (v === 11) {
        // Vampire
        ctx.fillStyle = '#18181b';
        ctx.fillRect(x - 13, y - 34, 26, 28);
        ctx.fillStyle = '#991b1b'; // cape lining
        ctx.fillRect(x - 8, y - 30, 16, 18);
        ctx.fillStyle = '#e5e7eb'; // pale head
        ctx.fillRect(x - 7, y - 44, 14, 12);
        ctx.fillStyle = '#18181b'; // hair
        ctx.fillRect(x - 8, y - 47, 16, 5);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(x - 4, y - 40, 3, 2);
        ctx.fillRect(x + 2, y - 40, 3, 2);
      } else if (v === 12) {
        // Necromancer
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x - 11, y - 34, 22, 30);
        ctx.fillStyle = '#4c1d95';
        ctx.fillRect(x - 8, y - 46, 16, 13);
        ctx.fillStyle = '#4ade80'; // glowing eyes & orb
        ctx.fillRect(x - 5, y - 41, 3, 3);
        ctx.fillRect(x + 2, y - 41, 3, 3);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x + 12, y - 40, 3, 36);
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(x + 10, y - 46, 7, 7);
      } else if (v === 13) {
        // Lich King
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(x - 13, y - 38, 26, 32);
        ctx.fillStyle = '#e7e5e4'; // skull
        ctx.fillRect(x - 8, y - 49, 16, 12);
        ctx.fillStyle = '#fbbf24'; // crown
        ctx.fillRect(x - 9, y - 55, 18, 6);
        ctx.fillRect(x - 9, y - 58, 4, 3);
        ctx.fillRect(x - 2, y - 59, 4, 4);
        ctx.fillRect(x + 5, y - 58, 4, 3);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(x - 5, y - 44, 3, 3);
        ctx.fillRect(x + 2, y - 44, 3, 3);
      } else {
        // 14 Bone Dragon
        ctx.fillStyle = '#e7e5e4';
        ctx.fillRect(x - 13, y - 35, 26, 25);
        ctx.fillRect(x - 9, y - 49, 18, 14);
        ctx.fillStyle = '#d6d3d1'; // skeletal wings
        ctx.fillRect(x - 24, y - 44, 11, 5);
        ctx.fillRect(x - 22, y - 39, 4, 12);
        ctx.fillRect(x + 13, y - 44, 11, 5);
        ctx.fillRect(x + 18, y - 39, 4, 12);
        ctx.fillStyle = '#1c1917'; // ribs
        ctx.fillRect(x - 8, y - 28, 16, 3);
        ctx.fillRect(x - 8, y - 22, 16, 3);
        ctx.fillStyle = '#38bdf8'; // spectral eyes
        ctx.fillRect(x - 5, y - 44, 4, 3);
        ctx.fillRect(x + 2, y - 44, 4, 3);
        ctx.fillStyle = '#a8a29e';
        ctx.fillRect(x - 10, y - 10, 7, 10);
        ctx.fillRect(x + 3, y - 10, 7, 10);
      }
    }

    // Return the highest point of each sprite relative to its floor baseline.
    // These values follow the pixel-art bounds in the sprite drawing functions.
    function getEntitySpriteTop(card, baseY, floatY) {
      let height = 20;
      if (card.type === 'potion') {
        const potionHeights = { 2: 20, 3: 25, 4: 28, 5: 21, 6: 21, 7: 24, 8: 28, 9: 38, 10: 39 };
        height = potionHeights[card.value] || 24;
      } else if (card.type === 'weapon') {
        // Weapon is rotated on its display stand; allow for the longest blade.
        height = 53;
      } else if (card.suit === 'clubs') {
        const clubHeights = { 2: 17, 3: 26, 4: 33, 5: 35, 6: 46, 7: 47, 8: 44, 9: 50, 10: 54, 11: 54, 12: 54, 13: 52, 14: 55 };
        height = clubHeights[card.value] || 24;
      } else {
        const spadeHeights = { 2: 30, 3: 22, 4: 42, 5: 40, 6: 41, 7: 38, 8: 42, 9: 42, 10: 46, 11: 47, 12: 46, 13: 59, 14: 49 };
        height = spadeHeights[card.value] || 24;
      }
      // Floating sprites can move three pixels upward; keep the badge clear.
      return baseY + floatY - height - 3;
    }

    function drawEntity(card, x, baseY, t, isHovered, isSelected) {
      const floatY = Math.sin(t * 3.5 + x * 0.05) * 3;
      const y = baseY + floatY;
      const spriteTop = getEntitySpriteTop(card, baseY, floatY);
      const badgeTop = spriteTop - 8 - 16;
      const frameTop = badgeTop - 7;
      const frameHeight = baseY - frameTop + 4;

      if (isSelected) {
        const pulse = 0.24 + Math.sin(t * 8) * 0.1;
        ctx.fillStyle = 'rgba(253, 224, 71, ' + pulse + ')';
        ctx.fillRect(x - 31, frameTop, 62, frameHeight);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 3;
        ctx.strokeRect(x - 31, frameTop, 62, frameHeight);
        const ay = frameTop - 18 + Math.abs(Math.sin(t * 7)) * 6;
        ctx.fillStyle = '#fde047';
        ctx.fillRect(x - 7, ay, 14, 3);
        ctx.fillRect(x - 5, ay + 3, 10, 3);
        ctx.fillRect(x - 3, ay + 6, 6, 3);
        ctx.fillRect(x - 1, ay + 9, 2, 3);
      } else if (isHovered) {
        ctx.fillStyle = 'rgba(253, 224, 71, 0.18)';
        ctx.fillRect(x - 28, frameTop, 56, frameHeight);
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.7)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 28, frameTop, 56, frameHeight);
      }

      // Ground shadow
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(x - 14, baseY - 2, 28, 5);

      if (card.type === 'potion') {
        drawPotionSprite(card.value, x, y, t);
      } else if (card.type === 'weapon') {
        drawWeaponSprite(card.value, x, y, baseY);
      } else if (card.suit === 'clubs') {
        drawClubMonster(card.value, x, baseY, t);
      } else {
        drawSpadeMonster(card.value, x, baseY, t);
      }

      const badgeColor =
        card.type === 'monster' ? '#000000' :
        card.type === 'weapon' ? '#3DCBFE' :
        state.healedThisFloor ? '#475569' : '#fd2f20';

      const badgeBorderColor =
        card.type === 'monster' ? '#e5e7eb' :
        card.type === 'weapon' ? '#0234F7' :
        '#000000';

      const badgeTextColor =
        card.type === 'monster' ? '#e5e7eb' :
        card.type === 'weapon' ? '#0234F7' :
        '#000000';

      ctx.fillStyle = badgeColor;
      ctx.fillRect(x - 14, badgeTop, 28, 16);
      ctx.strokeStyle = isSelected || isHovered ? '#fde047' : badgeBorderColor;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - 14, badgeTop, 28, 16);
      ctx.fillStyle = badgeTextColor;
      ctx.font = '10px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(card.value), x, badgeTop + 12);
    }

    function drawRoomCutaway(f, rx, fy, roomW, roomH, isRoomFlipped, roomCards, drawEntities, drawKnightHere) {
      ctx.fillStyle = '#181210';
      ctx.fillRect(rx - 8, fy - 8, roomW + 16, roomH + 16);

      drawBrickWall(rx, fy, roomW, roomH, f);

      ctx.fillStyle = '#6c5d51';
      ctx.fillRect(rx, fy + roomH - 18, roomW, 18);
      ctx.fillStyle = '#473c33';
      ctx.fillRect(rx, fy + roomH - 4, roomW, 4);

      ctx.fillStyle = '#140e0b';
      if (isRoomFlipped) {
        ctx.fillRect(rx + roomW - 34, fy + roomH - 76, 34, 58);
        drawTorch(rx + roomW * 0.28, fy + roomH * 0.42, state.time + 1.7);
        drawTorch(rx + roomW * 0.77, fy + roomH * 0.42, state.time);
        drawSpiralStaircase(rx + 30, fy, roomH - 18);
      } else {
        ctx.fillRect(rx, fy + roomH - 76, 34, 58);
        drawTorch(rx + roomW * 0.23, fy + roomH * 0.42, state.time);
        drawTorch(rx + roomW * 0.72, fy + roomH * 0.42, state.time + 1.7);
        drawSpiralStaircase(rx + roomW - 30, fy, roomH - 18);
      }

      if (drawEntities && roomCards) {
        for (let i = 0; i < 4; i++) {
          const card = roomCards[i];
          if (!card) continue;
          const slotNorm = isRoomFlipped ? FIVE_SLOTS[i] : FIVE_SLOTS[i + 1];
          const ex = rx + slotNorm * roomW;
          const isHov = !state.fleeAnim.active && state.hoveredSlot === i;
          const isSel = !state.fleeAnim.active && state.selectedSlot === i;
          drawEntity(card, ex, fy + roomH - 18, state.time, isHov, isSel);
        }
      }

      if (drawKnightHere) {
        drawKnight(rx + state.knight.x * roomW, fy + roomH - 18, state.time);
      }

      // Dim adjacent rooms above and below so the active floor stands out
      if (f !== state.floor) {
        ctx.fillStyle = 'rgba(8, 5, 10, 0.56)';
        ctx.fillRect(rx - 8, fy - 8, roomW + 16, roomH + 16);
      }
    }

    // =========================================================================
    // 9. MAIN UPDATE & RENDER LOOP
    // =========================================================================
    let lastTime = 0;

    function easeInOutQuint(t) {
      return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
    }

    function update(dt) {
      state.time += dt;
      if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 28);

      state.camY += (state.targetCamY - state.camY) * Math.min(1, dt * 5);

      const k = state.knight;
      if (k.animTimer > 0) {
        k.animTimer -= dt;
        if (k.animTimer <= 0 && !state.busy) k.anim = 'idle';
      }

      if (state.fleeAnim.active) {
        state.fleeAnim.progress += dt / state.fleeAnim.duration;
        k.stepAccum += dt;
        if (k.stepAccum > 0.12) {
          k.stepAccum = 0;
          SFX.step();
        }
        if (state.fleeAnim.progress >= 1) {
          state.fleeAnim.progress = 1;
          state.fleeAnim.active = false;
          state.knight.x = knightIdleX();
          state.knight.targetX = knightIdleX();
          state.knight.facing = state.flipped ? -1 : 1;
          state.knight.anim = 'idle';
          state.busy = false;
          state.pendingTransition = null;
          setStatus('Fled to adjacent room on Floor ' + state.floor + '! (Shaft flipped)');
          updateHUD();
        }
      } else if (state.busy && state.pendingTransition) {
        const speed = 0.55;
        if (Math.abs(k.targetX - k.x) > 0.01) {
          k.x += Math.sign(k.targetX - k.x) * speed * dt;
          k.stepAccum += dt;
          if (k.stepAccum > 0.14) {
            k.stepAccum = 0;
            SFX.step();
          }
        } else {
          if (state.pendingTransition === 'flee') {
            // The Tower rules module applies the shared deterministic shuffle.
            state.pendingTransition = 'flee-shuffle';
            onFleeTransition();
          } else if (state.pendingTransition === 'ascend') {
            SFX.stairs();
            state.floor++;
            state.targetCamY = state.floor;
            dealRoom(false);
            state.knight.x = knightIdleX();
            state.knight.targetX = knightIdleX();
            state.knight.facing = state.flipped ? -1 : 1;
            state.knight.anim = 'idle';
            state.busy = false;
            state.pendingTransition = null;
            setStatus('Ascended to Floor ' + state.floor + '!');
            addLog('Ascended to Floor ' + state.floor + '.');
            updateHUD();
          } else if (state.pendingTransition === 'surface') {
            SFX.stairs();
            state.floor = 0;
            state.targetCamY = 0;
            state.busy = false;
            state.pendingTransition = null;
            triggerEnd(true);
          }
        }
      }

      for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i];
        p.life -= dt;
        p.nx += (p.vx * dt) / Math.max(300, canvas.width);
        p.ny += (p.vy * dt) / Math.max(200, canvas.height);
        p.vy += 180 * dt;
        if (p.life <= 0) state.particles.splice(i, 1);
      }

      for (let i = state.floatTexts.length - 1; i >= 0; i--) {
        const ft = state.floatTexts[i];
        ft.life -= dt;
        ft.ny -= 0.08 * dt;
        if (ft.life <= 0) state.floatTexts.splice(i, 1);
      }

      for (let i = 0; i < state.confetti.length; i++) {
        const c = state.confetti[i];
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        if (c.y > canvas.height + 20) {
          c.y = -20;
          c.x = Math.random() * canvas.width;
        }
      }
    }

    function render() {
      const layout = getLayout();
      const w = layout.w;
      const h = layout.h;
      const roomW = layout.roomW;
      const roomH = layout.roomH;
      const roomX = layout.roomX;
      const roomY = layout.roomY;
      const floorStep = layout.floorStep;

      const surfaceFactor = Math.max(0, Math.min(1, (state.camY + 2) / 2));
      ctx.fillStyle = surfaceFactor > 0.5 ? '#5cb3e8' : '#2a1d15';
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      if (state.shake > 0) {
        ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
      }

      const fa = state.fleeAnim;
      const slideDist = Math.max(w * 0.96, roomW + 96);
      const eased = fa.active ? easeInOutQuint(Math.min(1, fa.progress)) : 0;
      const oldOffsetX = fa.active ? -fa.dir * eased * slideDist : 0;
      const newOffsetX = fa.active ? fa.dir * (1 - eased) * slideDist : 0;

      for (let f = Math.floor(state.camY) - 1; f <= Math.ceil(state.camY) + 1; f++) {
        if (f < -14 || f > 0) continue;
        const fy = roomY - (f - state.camY) * floorStep;

        if (f === 0) {
          ctx.fillStyle = '#6ec4f7';
          ctx.fillRect(0, fy - h, w, h + roomH);
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(w * 0.72, fy + 24, 54, 54);
          ctx.fillStyle = '#4ade80';
          ctx.fillRect(0, fy + roomH - 22, w, 26);
          ctx.fillStyle = '#15803d';
          ctx.fillRect(0, fy + roomH + 2, w, 16);
          ctx.fillStyle = '#facc15';
          ctx.fillRect(roomX + roomW * 0.5 - 2, fy + roomH - 94, 4, 72);
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(roomX + roomW * 0.5 + 2, fy + roomH - 92, 34, 20);
          continue;
        }

        const depthRatio = Math.max(0, Math.min(1, (-f) / 14));
        const soilColor = depthRatio > 0.7 ? '#261a14' : depthRatio > 0.4 ? '#3b281c' : '#573b27';
        ctx.fillStyle = soilColor;
        ctx.fillRect(0, fy - 12, w, floorStep + 2);

        const props = getFloorEarthProps(f);
        const sideW = (w - roomW) / 2;
        for (let i = 0; i < props.rocks.length; i++) {
          const r = props.rocks[i];
          const baseRx = r.side < 0 ? r.ox * sideW : roomX + roomW + r.ox * sideW;
          const rx = ((baseRx + oldOffsetX) % w + w) % w;
          const ry = fy + r.oy * roomH;
          ctx.fillStyle = r.fossil ? '#d6d3d1' : r.color;
          ctx.fillRect(rx, ry, r.w, r.h);
        }
        for (let i = 0; i < props.worms.length; i++) {
          const wm = props.worms[i];
          const baseWx = wm.side < 0 ? wm.ox * sideW : roomX + roomW + wm.ox * sideW;
          const wx = ((baseWx + oldOffsetX) % w + w) % w;
          const wy = fy + wm.oy * roomH;
          const wig = Math.sin(state.time * 4 + wm.phase) * 3;
          ctx.fillStyle = '#f9a8d4';
          ctx.fillRect(wx, wy, 6, 3);
          ctx.fillRect(wx + 6, wy + wig, 6, 3);
        }

        if (fa.active) {
          drawRoomCutaway(f, roomX + oldOffsetX, fy, roomW, roomH, fa.oldFlipped, fa.oldRoom, f === state.floor, false);
          drawRoomCutaway(f, roomX + newOffsetX, fy, roomW, roomH, fa.newFlipped, fa.newRoom, f === state.floor, false);

          if (f === state.floor) {
            const startX = roomX + oldOffsetX + (fa.oldFlipped ? roomW * 0.96 : roomW * 0.04);
            const endX = roomX + newOffsetX + (fa.newFlipped ? FIVE_SLOTS[4] : FIVE_SLOTS[0]) * roomW;
            const kx = startX + (endX - startX) * eased;
            drawKnight(kx, fy + roomH - 18, state.time);
          }
        } else {
          drawRoomCutaway(f, roomX, fy, roomW, roomH, state.flipped, state.room, f === state.floor, f === state.floor);
        }
      }

      if (state.floor === 0) {
        const fy = roomY - (0 - state.camY) * floorStep;
        drawKnight(roomX + roomW * 0.45, fy + roomH - 20, state.time);
      }

      for (let i = 0; i < state.particles.length; i++) {
        const p = state.particles[i];
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.fillRect(roomX + p.nx * roomW, roomY + p.ny * roomH, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      ctx.font = '12px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      for (let i = 0; i < state.floatTexts.length; i++) {
        const ft = state.floatTexts[i];
        ctx.globalAlpha = Math.max(0, Math.min(1, ft.life));
        ctx.fillStyle = '#000000';
        ctx.fillText(ft.text, roomX + ft.nx * roomW + 2, roomY + ft.ny * roomH + 2);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, roomX + ft.nx * roomW, roomY + ft.ny * roomH);
      }
      ctx.globalAlpha = 1;

      ctx.restore();

      for (let i = 0; i < state.confetti.length; i++) {
        const c = state.confetti[i];
        ctx.fillStyle = c.color;
        ctx.fillRect(c.x, c.y, c.size, c.size);
      }
    }

    function gameLoop(ts) {
      const dt = Math.min(0.05, (ts - lastTime) / 1000 || 0.016);
      lastTime = ts;
      update(dt);
      render();
      requestAnimationFrame(gameLoop);
    }

  return { getLayout, updateHover, resize, update, render, gameLoop };
}
