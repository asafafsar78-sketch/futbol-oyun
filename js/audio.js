/* =============================================================================
   KAFA KAFAYA - WEB AUDIO API SES SENTEZLEYİCİ
   Harici ses dosyası yok; tüm sesler kodla gerçek zamanlı üretilir.
   ============================================================================= */

var AUDIO = {
  ctx: null,
  masterGain: null,
  volume: 0.7,
  muted: false,

  init: function() {
    var self = this;
    var savedVol = UTILS.storageGet('kafa_volume', 0.7);
    var savedMute = UTILS.storageGet('kafa_muted', false);
    this.volume = savedVol;
    this.muted = savedMute;

    // Kullanıcı ilk etkileşiminde AudioContext'i başlat (tarayıcı autoplay politikası)
    var unlockAudio = function() {
      if (!self.ctx) {
        var AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          self.ctx = new AudioContextClass();
          self.masterGain = self.ctx.createGain();
          self.updateVolume();
          self.masterGain.connect(self.ctx.destination);
        }
      } else if (self.ctx.state === 'suspended') {
        self.ctx.resume();
      }
      window.removeEventListener('keydown', unlockAudio);
      window.removeEventListener('mousedown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
    };

    window.addEventListener('keydown', unlockAudio);
    window.addEventListener('mousedown', unlockAudio);
    window.addEventListener('touchstart', unlockAudio);
  },

  updateVolume: function() {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime);
    }
    UTILS.storageSet('kafa_volume', this.volume);
    UTILS.storageSet('kafa_muted', this.muted);
  },

  setVolume: function(v) {
    this.volume = UTILS.clamp(v, 0, 1);
    this.updateVolume();
  },

  toggleMute: function() {
    this.muted = !this.muted;
    this.updateVolume();
    return this.muted;
  },

  // Yardımcı: gürültü tamponu oluştur (patlama, çim, ağ sesleri için)
  _createNoiseBuffer: function(duration) {
    if (!this.ctx) return null;
    var bufferSize = this.ctx.sampleRate * duration;
    var buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  },

  // 1. Kafa Vuruşu: Tok, alçak frekanslı darbe
  playHeadHit: function(speed) {
    if (!this.ctx || this.muted) return;
    var t = this.ctx.currentTime;
    var osc = this.ctx.createOscillator();
    var gain = this.ctx.createGain();

    var baseFreq = 160 + UTILS.clamp((speed || 500) * 0.08, 0, 80);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.12);

    gain.gain.setValueAtTime(0.8, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.12);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.13);
  },

  // 2. Tekme / Şut: Sert vuruş hissi (punchy kick)
  playKick: function(speed) {
    if (!this.ctx || this.muted) return;
    var t = this.ctx.currentTime;
    var normSpeed = UTILS.clamp(speed || 800, 400, 1600);
    var intensity = (normSpeed - 400) / 1200; // 0..1

    // Sub-bass vurucu
    var osc = this.ctx.createOscillator();
    var gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240 + intensity * 60, t);
    osc.frequency.exponentialRampToValueAtTime(35, t + 0.15);

    gain.gain.setValueAtTime(0.9, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.15);

    // Kısa klik/çarpma hissi
    var noise = this.ctx.createBufferSource();
    noise.buffer = this._createNoiseBuffer(0.04);
    var nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.4 + intensity * 0.3, t);
    nGain.gain.exponentialRampToValueAtTime(0.01, t + 0.04);

    osc.connect(gain);
    gain.connect(this.masterGain);

    if (noise.buffer) {
      noise.connect(nGain);
      nGain.connect(this.masterGain);
      noise.start(t);
      noise.stop(t + 0.04);
    }

    osc.start(t);
    osc.stop(t + 0.16);
  },

  // 3. Direğe Çarpma: Metalik "Tınnng" çınlama
  playPostHit: function() {
    if (!this.ctx || this.muted) return;
    var t = this.ctx.currentTime;
    var freqs = [740, 1480, 2220]; // Harmonikler
    for (var i = 0; i < freqs.length; i++) {
      var osc = this.ctx.createOscillator();
      var gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freqs[i], t);

      var initialAmp = 0.4 / (i + 1);
      gain.gain.setValueAtTime(initialAmp, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.65);
    }
  },

  // 4. Zıplama: Hafif yukarı fırlama sesi ("whoosh")
  playJump: function() {
    if (!this.ctx || this.muted) return;
    var t = this.ctx.currentTime;
    var osc = this.ctx.createOscillator();
    var gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(380, t + 0.1);

    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.12);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.13);
  },

  // 5. Hakem Düdüğü: İki tonlu gerçekçi düdük
  playWhistle: function(isLong) {
    if (!this.ctx || this.muted) return;
    var t = this.ctx.currentTime;
    var dur = isLong ? 0.7 : 0.25;

    var osc1 = this.ctx.createOscillator();
    var osc2 = this.ctx.createOscillator();
    var gain = this.ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(2600, t);
    osc2.frequency.setValueAtTime(2850, t);

    // Düdük titreşimi (LFO)
    var lfo = this.ctx.createOscillator();
    var lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(25, t);
    lfoGain.gain.setValueAtTime(60, t);
    lfo.connect(osc1.frequency);
    lfo.connect(osc2.frequency);

    gain.gain.setValueAtTime(0.4, t);
    gain.gain.setValueAtTime(0.4, t + dur - 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, t + dur);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.masterGain);

    lfo.start(t);
    osc1.start(t);
    osc2.start(t);
    lfo.stop(t + dur);
    osc1.stop(t + dur);
    osc2.stop(t + dur);
  },

  // 6. Gol Kutlaması / Seyirci Uğultusu & Tezahüratı
  playGoalCrowd: function() {
    if (!this.ctx || this.muted) return;
    var t = this.ctx.currentTime;
    var dur = 2.2;

    var noise = this.ctx.createBufferSource();
    noise.buffer = this._createNoiseBuffer(dur);

    var filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(650, t);
    filter.frequency.exponentialRampToValueAtTime(1400, t + 0.5);
    filter.frequency.exponentialRampToValueAtTime(700, t + dur);
    filter.Q.setValueAtTime(1.8, t);

    var gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.01, t);
    gain.gain.linearRampToValueAtTime(0.65, t + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.01, t + dur);

    if (noise.buffer) {
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      noise.start(t);
      noise.stop(t + dur);
    }
  },

  // 7. Ağ Sesi: Yumuşak hışırtı (ağ esnemesi)
  playNet: function() {
    if (!this.ctx || this.muted) return;
    var t = this.ctx.currentTime;
    var dur = 0.22;

    var noise = this.ctx.createBufferSource();
    noise.buffer = this._createNoiseBuffer(dur);

    var filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, t);

    var gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + dur);

    if (noise.buffer) {
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      noise.start(t);
      noise.stop(t + dur);
    }
  },

  // 8. Güçlendirme Alma Sesi: Yükselen arpej
  playPowerup: function() {
    if (!this.ctx || this.muted) return;
    var t = this.ctx.currentTime;
    var notes = [440, 554, 659, 880];
    for (var i = 0; i < notes.length; i++) {
      var osc = this.ctx.createOscillator();
      var gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[i], t + i * 0.05);

      gain.gain.setValueAtTime(0.3, t + i * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, t + i * 0.05 + 0.12);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t + i * 0.05);
      osc.stop(t + i * 0.05 + 0.14);
    }
  },

  // 9. Süper Güç Ateş Topu: Patlamalı alev sesi
  playSuperShot: function() {
    if (!this.ctx || this.muted) return;
    var t = this.ctx.currentTime;
    var dur = 0.55;

    var osc = this.ctx.createOscillator();
    var gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(60, t + dur);

    var filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, t);
    filter.frequency.exponentialRampToValueAtTime(200, t + dur);

    gain.gain.setValueAtTime(0.8, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + dur);
  },

  // 10. Menü Tıklaması: Temiz, tatlı "tık"
  playClick: function() {
    if (!this.ctx || this.muted) return;
    var t = this.ctx.currentTime;
    var osc = this.ctx.createOscillator();
    var gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, t);
    osc.frequency.exponentialRampToValueAtTime(400, t + 0.04);

    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.04);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.05);
  }
};
