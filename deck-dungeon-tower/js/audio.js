/** Tower chiptune sound effects. */
// =========================================================================
    // 1. WEB AUDIO API CHIPTUNE SOUND ENGINE
    // =========================================================================
    export const SFX = {
      ctx: null,
      muted: false,
      init() {
        try {
          if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
          }
          if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
          }
        } catch (err) {
          // Ignore audio initialization errors
        }
      },
      tone(freq, dur, type, vol, slideTo, delay) {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;
        try {
          const now = this.ctx.currentTime + (delay || 0);
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = type || 'square';
          osc.frequency.setValueAtTime(freq, now);
          if (slideTo) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + dur);
          }
          gain.gain.setValueAtTime(vol || 0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + dur + 0.02);
        } catch (err) {
          // Ignore playback errors
        }
      },
      slash() {
        this.tone(520, 0.09, 'sawtooth', 0.07, 140, 0);
        this.tone(240, 0.06, 'square', 0.05, 80, 0.03);
      },
      hurt() {
        this.tone(170, 0.18, 'square', 0.1, 65, 0);
        this.tone(110, 0.2, 'sawtooth', 0.08, 45, 0.04);
      },
      equip() {
        this.tone(440, 0.07, 'triangle', 0.09, 660, 0);
        this.tone(660, 0.12, 'square', 0.06, 880, 0.06);
      },
      eat() {
        this.tone(260, 0.06, 'square', 0.06, 180, 0);
        this.tone(310, 0.06, 'triangle', 0.07, 220, 0.08);
        this.tone(440, 0.12, 'sine', 0.08, 560, 0.16);
      },
      potion() {
        this.tone(330, 0.08, 'sine', 0.09, 440, 0);
        this.tone(440, 0.08, 'sine', 0.09, 554, 0.07);
        this.tone(554, 0.15, 'sine', 0.09, 659, 0.14);
      },
      waste() {
        this.tone(220, 0.12, 'triangle', 0.07, 150, 0);
      },
      step() {
        this.tone(120 + Math.random() * 40, 0.04, 'triangle', 0.035, 60, 0);
      },
      stairs() {
        const notes = [330, 392, 494, 587, 659];
        for (let i = 0; i < notes.length; i++) {
          this.tone(notes[i], 0.09, 'square', 0.055, null, i * 0.055);
        }
      },
      flee() {
        this.tone(380, 0.18, 'sawtooth', 0.06, 120, 0);
        this.tone(280, 0.16, 'triangle', 0.06, 90, 0.07);
      },
      victory() {
        const melody = [523, 659, 784, 1047, 784, 1047];
        const times = [0, 0.1, 0.2, 0.3, 0.45, 0.56];
        for (let i = 0; i < melody.length; i++) {
          this.tone(melody[i], i === melody.length - 1 ? 0.35 : 0.1, 'square', 0.07, null, times[i]);
        }
      },
      defeat() {
        const melody = [330, 294, 262, 196];
        for (let i = 0; i < melody.length; i++) {
          this.tone(melody[i], 0.22, 'sawtooth', 0.065, melody[i] * 0.85, i * 0.18);
        }
      }
    };
