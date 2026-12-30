/* =============================================================================
   KAFA KAFAYA - KLAVYE GİRDİ YÖNETİCİSİ (İKİ OYUNCU)
   event.code ile dil bağımsız okuma, basılı tutma / yeni basılma tespiti
   ============================================================================= */

var INPUT = {
  // Tuş durumları: kod -> boolean
  down: {},
  justPressed: {},
  justReleased: {},

  // Oyuncu 1 eşlemeleri (WASD + E ile şut)
  P1_KEYS: {
    left: 'KeyA',
    right: 'KeyD',
    jump: 'KeyW',
    kick: 'KeyE',
    kickAlt: 'KeyS',
    super: 'ShiftLeft'
  },

  // Oyuncu 2 eşlemeleri (Yön okları + I ile şut)
  P2_KEYS: {
    left: 'ArrowLeft',
    right: 'ArrowRight',
    jump: 'ArrowUp',
    kick: 'KeyI',
    kickAlt: 'ArrowDown',
    super: 'ShiftRight',
    superAlt: 'Enter'
  },

  // Sayfayı kaydırmasını önleyeceğimiz tuşlar
  PREVENT_KEYS: ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'],

  init: function () {
    var self = this;

    window.addEventListener('keydown', function (e) {
      if (self.PREVENT_KEYS.indexOf(e.code) !== -1) {
        e.preventDefault();
      }

      // F1 panel tuşu varsayılan tarayıcı yardımını engeller
      if (e.code === 'F1') {
        e.preventDefault();
      }

      if (!self.down[e.code]) {
        self.justPressed[e.code] = true;
      }
      self.down[e.code] = true;
    });

    window.addEventListener('keyup', function (e) {
      if (self.PREVENT_KEYS.indexOf(e.code) !== -1) {
        e.preventDefault();
      }
      self.down[e.code] = false;
      self.justReleased[e.code] = true;
    });

    // Pencere odağı kaybolunca tuşların takılı kalmasını önle
    window.addEventListener('blur', function () {
      self.resetAll();
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        self.resetAll();
      }
    });
  },

  // Her kare sonunda tek seferlik basılma/bırakılma bayraklarını temizle
  endFrame: function () {
    this.justPressed = {};
    this.justReleased = {};
    if (typeof TOUCH !== 'undefined') TOUCH.endFrame();
  },

  resetAll: function () {
    this.down = {};
    this.justPressed = {};
    this.justReleased = {};
    if (typeof TOUCH !== 'undefined') TOUCH.resetAll();
  },

  isDown: function (code) {
    return !!this.down[code];
  },

  wasPressed: function (code) {
    return !!this.justPressed[code];
  },

  wasReleased: function (code) {
    return !!this.justReleased[code];
  },

  // Oyuncu 1 girdi durumu (Klavye + Mobil Dokunmatik birleşik)
  getP1: function () {
    var kickDown = this.isDown(this.P1_KEYS.kick) || this.isDown(this.P1_KEYS.kickAlt);
    var kickJust = this.wasPressed(this.P1_KEYS.kick) || this.wasPressed(this.P1_KEYS.kickAlt);
    var t = (typeof TOUCH !== 'undefined') ? TOUCH : null;
    return {
      left: this.isDown(this.P1_KEYS.left) || (t ? t.isDown('p1_left') : false),
      right: this.isDown(this.P1_KEYS.right) || (t ? t.isDown('p1_right') : false),
      jump: this.isDown(this.P1_KEYS.jump) || (t ? t.isDown('p1_jump') : false),
      jumpPressed: this.wasPressed(this.P1_KEYS.jump) || (t ? t.wasPressed('p1_jump') : false),
      jumpReleased: this.wasReleased(this.P1_KEYS.jump) || (t ? t.wasReleased('p1_jump') : false),
      kick: kickDown || (t ? t.isDown('p1_kick') : false),
      kickPressed: kickJust || (t ? t.wasPressed('p1_kick') : false),
      superPressed: this.wasPressed(this.P1_KEYS.super) || (t ? t.wasPressed('p1_super') : false)
    };
  },

  // Oyuncu 2 girdi durumu (Klavye + 2P Mobil Dokunmatik birleşik)
  getP2: function () {
    var kickDown = this.isDown(this.P2_KEYS.kick) || this.isDown(this.P2_KEYS.kickAlt);
    var kickJust = this.wasPressed(this.P2_KEYS.kick) || this.wasPressed(this.P2_KEYS.kickAlt);
    var superIsPressed = this.wasPressed(this.P2_KEYS.super) || this.wasPressed(this.P2_KEYS.superAlt);
    var t = (typeof TOUCH !== 'undefined') ? TOUCH : null;
    return {
      left: this.isDown(this.P2_KEYS.left) || (t ? t.isDown('p2_left') : false),
      right: this.isDown(this.P2_KEYS.right) || (t ? t.isDown('p2_right') : false),
      jump: this.isDown(this.P2_KEYS.jump) || (t ? t.isDown('p2_jump') : false),
      jumpPressed: this.wasPressed(this.P2_KEYS.jump) || (t ? t.wasPressed('p2_jump') : false),
      jumpReleased: this.wasReleased(this.P2_KEYS.jump) || (t ? t.wasReleased('p2_jump') : false),
      kick: kickDown || (t ? t.isDown('p2_kick') : false),
      kickPressed: kickJust || (t ? t.wasPressed('p2_kick') : false),
      superPressed: superIsPressed || (t ? t.wasPressed('p2_super') : false)
    };
  },

  // Gol sevinci tuşları (P1: 1, 2, 3 veya dokunmatik | P2: 8/Num1, 9/Num2, 0/Num3)
  getCelebrationP1: function() {
    if (this.wasPressed('Digit1')) return 'flip';
    if (this.wasPressed('Digit2')) return 'dance';
    if (this.wasPressed('Digit3')) return 'slide';
    if (typeof TOUCH !== 'undefined') {
      var tCel = TOUCH.consumeCelebration();
      if (tCel) return tCel;
    }
    return null;
  },

  getCelebrationP2: function() {
    if (this.wasPressed('Digit8') || this.wasPressed('Numpad1')) return 'flip';
    if (this.wasPressed('Digit9') || this.wasPressed('Numpad2')) return 'dance';
    if (this.wasPressed('Digit0') || this.wasPressed('Numpad3')) return 'slide';
    return null;
  }
};
