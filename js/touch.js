/* =============================================================================
   KAFA KAFAYA - EKRAN / CİHAZ ALGILAMA VE MOBİL DOKUNMATİK KONTROLLER
   Masaüstü, Tablet ve Telefon (Dikey/Yatay) algılama + Çoklu dokunmatik (Multi-Touch)
   ============================================================================= */

var TOUCH = {
  STORAGE_KEY: 'kafa_touch_mode',
  mode: 'auto', // 'auto' | 'on' | 'off'

  device: {
    type: 'desktop',       // 'mobile' | 'tablet' | 'desktop'
    orientation: 'landscape', // 'portrait' | 'landscape'
    isTouch: false,
    width: 1280,
    height: 720,
    label: '💻 Masaüstü'
  },

  down: {},
  justPressed: {},
  justReleased: {},
  pendingCelebration: null,

  _btnMap: {},

  init: function() {
    var saved = UTILS.storageGet(this.STORAGE_KEY, 'auto');
    if (saved === 'auto' || saved === 'on' || saved === 'off') {
      this.mode = saved;
    }
    this.detectDevice();
    this.createDom();
    this.updateLayout();
  },

  setMode: function(newMode) {
    if (newMode !== 'auto' && newMode !== 'on' && newMode !== 'off') return;
    this.mode = newMode;
    UTILS.storageSet(this.STORAGE_KEY, newMode);
    this.resetAll();
    this.updateVisibility();
    if (typeof MAIN !== 'undefined' && MAIN.resizeCanvas) {
      MAIN.resizeCanvas();
    }
  },

  detectDevice: function() {
    var w = Math.max(1, window.innerWidth || 1280);
    var h = Math.max(1, window.innerHeight || 720);
    var minDim = Math.min(w, h);
    var maxDim = Math.max(w, h);

    var coarse = false;
    try {
      coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    } catch (e) {}

    var hasTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || coarse;
    var ua = (navigator.userAgent || '').toLowerCase();
    var isMobileUA = /android|iphone|ipod|windows phone|mobile/.test(ua);
    var isTabletUA = /ipad|tablet/.test(ua) || (/android/.test(ua) && !/mobile/.test(ua));

    var type = 'desktop';
    if (isMobileUA || (hasTouch && minDim < 600)) {
      type = 'mobile';
    } else if (isTabletUA || (hasTouch && minDim >= 600 && maxDim <= 1400)) {
      type = 'tablet';
    } else if (hasTouch) {
      type = 'tablet';
    }

    var orientation = (w >= h) ? 'landscape' : 'portrait';
    var label = '💻 Masaüstü';
    if (type === 'mobile') {
      label = orientation === 'portrait' ? '📱 Telefon (Dikey)' : '📱 Telefon (Yatay)';
    } else if (type === 'tablet') {
      label = orientation === 'portrait' ? '📲 Tablet (Dikey)' : '📲 Tablet (Yatay)';
    }

    this.device = {
      type: type,
      orientation: orientation,
      isTouch: hasTouch,
      width: w,
      height: h,
      label: label
    };
    return this.device;
  },

  shouldShowControls: function() {
    if (this.mode === 'on') return true;
    if (this.mode === 'off') return false;
    return this.device.type === 'mobile' || this.device.type === 'tablet';
  },

  isPortraitMobileDeck: function() {
    return this.shouldShowControls() && this.device.orientation === 'portrait' && this.device.height > this.device.width * 1.15;
  },

  createDom: function() {
    var self = this;
    var existing = document.getElementById('touch-controls');
    if (existing) existing.remove();

    var root = document.createElement('div');
    root.id = 'touch-controls';
    root.style.display = 'none';

    root.innerHTML = [
      // Üst köşe duraklat butonu
      '<button id="touch-btn-pause" class="touch-pause-btn" aria-label="Duraklat">⏸</button>',

      // Gol sevinci çubuğu (sadece gol anında görünür)
      '<div id="touch-celebration-bar" class="touch-cel-bar" style="display:none;">',
      '  <button class="touch-cel-btn" data-cel="flip">🤸 Takla</button>',
      '  <button class="touch-cel-btn" data-cel="dance">🕺 Dans</button>',
      '  <button class="touch-cel-btn" data-cel="slide">⚡ Kayma</button>',
      '</div>',

      // Sol yön tuşları (Sola / Sağa)
      '<div class="touch-cluster touch-left">',
      '  <button id="touch-btn-left" class="touch-btn touch-dir" data-action="left" aria-label="Sola">◀</button>',
      '  <button id="touch-btn-right" class="touch-btn touch-dir" data-action="right" aria-label="Sağa">▶</button>',
      '</div>',

      // Sağ aksiyon tuşları (Süper / Zıpla / Şut)
      '<div class="touch-cluster touch-right">',
      '  <button id="touch-btn-super" class="touch-btn touch-super" data-action="super" aria-label="Süper Güç">⚡</button>',
      '  <button id="touch-btn-kick" class="touch-btn touch-kick" data-action="kick" aria-label="Şut">⚽</button>',
      '  <button id="touch-btn-jump" class="touch-btn touch-jump" data-action="jump" aria-label="Zıpla">⬆</button>',
      '</div>'
    ].join('');

    document.body.appendChild(root);

    // Duraklat butonu
    var pauseBtn = document.getElementById('touch-btn-pause');
    pauseBtn.addEventListener('pointerdown', function(e) {
      e.preventDefault();
      if (typeof GAME !== 'undefined') GAME.togglePause();
    });

    // Gol sevinci butonları
    var celBtns = root.querySelectorAll('.touch-cel-btn');
    for (var c = 0; c < celBtns.length; c++) {
      (function(btn) {
        btn.addEventListener('pointerdown', function(e) {
          e.preventDefault();
          self.pendingCelebration = btn.getAttribute('data-cel');
        });
      })(celBtns[c]);
    }

    // Ana oyun kontrol butonları (multi-touch + fare/pointer uyumlu)
    var actionBtns = root.querySelectorAll('.touch-btn');
    this._btnMap = {};
    for (var i = 0; i < actionBtns.length; i++) {
      (function(btn) {
        var action = btn.getAttribute('data-action');
        self._btnMap[action] = btn;
        self._bindButton(btn, action);
      })(actionBtns[i]);
    }

    // Sol yön kümesinde parmak kaydırarak sol<->sağ geçişi
    var leftCluster = root.querySelector('.touch-left');
    leftCluster.addEventListener('touchmove', function(e) {
      e.preventDefault();
      var leftBtn = self._btnMap.left;
      var rightBtn = self._btnMap.right;
      var leftHeld = false;
      var rightHeld = false;
      for (var t = 0; t < e.touches.length; t++) {
        var el = document.elementFromPoint(e.touches[t].clientX, e.touches[t].clientY);
        if (el === leftBtn) leftHeld = true;
        if (el === rightBtn) rightHeld = true;
      }
      self._setAction('left', leftHeld);
      self._setAction('right', rightHeld);
    }, { passive: false });
  },

  _bindButton: function(btn, action) {
    var self = this;

    var onDown = function(e) {
      e.preventDefault();
      e.stopPropagation();
      self._setAction(action, true);
    };
    var onUp = function(e) {
      e.preventDefault();
      e.stopPropagation();
      self._setAction(action, false);
    };

    btn.addEventListener('touchstart', onDown, { passive: false });
    btn.addEventListener('touchend', onUp, { passive: false });
    btn.addEventListener('touchcancel', onUp, { passive: false });

    // Masaüstünde test veya dokunmatik dizüstü için pointer desteği (sadece touch olmayan pointer)
    btn.addEventListener('pointerdown', function(e) {
      if (e.pointerType === 'touch') return;
      onDown(e);
    });
    btn.addEventListener('pointerup', function(e) {
      if (e.pointerType === 'touch') return;
      onUp(e);
    });
    btn.addEventListener('pointerleave', function(e) {
      if (e.pointerType === 'touch') return;
      if (self.down[action]) onUp(e);
    });
    btn.addEventListener('pointercancel', function(e) {
      if (e.pointerType === 'touch') return;
      onUp(e);
    });
  },

  _setAction: function(action, isPressed) {
    var wasDown = !!this.down[action];
    if (isPressed && !wasDown) {
      this.justPressed[action] = true;
    } else if (!isPressed && wasDown) {
      this.justReleased[action] = true;
    }
    this.down[action] = isPressed;

    var btn = this._btnMap[action];
    if (btn) {
      if (isPressed) btn.classList.add('active');
      else btn.classList.remove('active');
    }
  },

  isDown: function(action) {
    return !!this.down[action];
  },

  wasPressed: function(action) {
    return !!this.justPressed[action];
  },

  wasReleased: function(action) {
    return !!this.justReleased[action];
  },

  consumeCelebration: function() {
    var c = this.pendingCelebration;
    this.pendingCelebration = null;
    return c;
  },

  endFrame: function() {
    this.justPressed = {};
    this.justReleased = {};
  },

  resetAll: function() {
    this.down = {};
    this.justPressed = {};
    this.justReleased = {};
    this.pendingCelebration = null;
    for (var k in this._btnMap) {
      if (this._btnMap[k]) this._btnMap[k].classList.remove('active');
    }
  },

  updateLayout: function() {
    var root = document.getElementById('touch-controls');
    if (!root) return;

    if (this.isPortraitMobileDeck()) {
      root.classList.add('portrait-deck');
      root.classList.remove('landscape-overlay');
    } else {
      root.classList.add('landscape-overlay');
      root.classList.remove('portrait-deck');
    }
    this.updateVisibility();
  },

  updateVisibility: function() {
    var root = document.getElementById('touch-controls');
    if (!root) return;

    var inGameScreen = (typeof UI !== 'undefined' && UI.currentScreen === 'game');
    var show = this.shouldShowControls() && inGameScreen;
    root.style.display = show ? 'block' : 'none';
    if (!show) {
      this.resetAll();
    }
  },

  updateGameState: function(gameState, p1) {
    this.updateVisibility();
    var root = document.getElementById('touch-controls');
    if (!root || root.style.display === 'none') return;

    var celBar = document.getElementById('touch-celebration-bar');
    if (celBar) {
      celBar.style.display = (gameState === 'goal_celebration') ? 'flex' : 'none';
    }

    var superBtn = this._btnMap.super;
    if (superBtn && p1) {
      if (p1.superCharge >= 100 || p1.superActive) {
        superBtn.classList.add('ready');
      } else {
        superBtn.classList.remove('ready');
      }
    }
  }
};
