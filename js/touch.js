/* =============================================================================
   KAFA KAFAYA - EKRAN / CİHAZ ALGILAMA VE 1P / 2P MOBİL DOKUNMATİK KONTROLLER
   Masaüstü, Tablet ve Telefon (Dikey/Yatay) algılama + Tek/Çift oyunculu dokunmatik
   ============================================================================= */

var TOUCH = {
  STORAGE_KEY: 'kafa_touch_mode',
  mode: 'auto', // 'auto' | 'on' | 'off'

  device: {
    type: 'desktop',          // 'mobile' | 'tablet' | 'desktop'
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

  _btnMap: {}, // action -> [DOM elements]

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
    var vp = window.visualViewport;
    var w = Math.max(1, Math.floor((vp ? vp.width : window.innerWidth) || 1280));
    var h = Math.max(1, Math.floor((vp ? vp.height : window.innerHeight) || 720));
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

  isTwoPlayerTouch: function() {
    return typeof GAME !== 'undefined' && GAME.p1Control === 'human' && GAME.p2Control === 'human';
  },

  getSingleTargetPrefix: function() {
    if (typeof GAME !== 'undefined' && GAME.p1Control !== 'human' && GAME.p2Control === 'human') {
      return 'p2_';
    }
    return 'p1_';
  },

  createDom: function() {
    var self = this;
    var existing = document.getElementById('touch-controls');
    if (existing) existing.remove();

    var root = document.createElement('div');
    root.id = 'touch-controls';
    root.style.display = 'none';

    root.innerHTML = [
      '<button id="touch-btn-pause" class="touch-pause-btn" aria-label="Duraklat">⏸</button>',

      '<div id="touch-celebration-bar" class="touch-cel-bar" style="display:none;">',
      '  <button class="touch-cel-btn" data-cel="flip">🤸 Takla</button>',
      '  <button class="touch-cel-btn" data-cel="dance">🕺 Dans</button>',
      '  <button class="touch-cel-btn" data-cel="slide">⚡ Kayma</button>',
      '</div>',

      // --- 1 OYUNCULU DÜZEN (Tek taraf veya YZ'ye karşı) ---
      '<div id="touch-layout-1p">',
      '  <div class="touch-cluster touch-left" data-dpad="1p">',
      '    <button class="touch-btn touch-dir" data-1p-action="left" aria-label="Sola">◀</button>',
      '    <button class="touch-btn touch-dir" data-1p-action="right" aria-label="Sağa">▶</button>',
      '  </div>',
      '  <div class="touch-cluster touch-right">',
      '    <button id="touch-1p-super" class="touch-btn touch-super" data-1p-action="super" aria-label="Süper Güç">⚡</button>',
      '    <button class="touch-btn touch-kick" data-1p-action="kick" aria-label="Şut">⚽</button>',
      '    <button class="touch-btn touch-jump" data-1p-action="jump" aria-label="Zıpla">⬆</button>',
      '  </div>',
      '</div>',

      // --- 2 OYUNCULU DÜZEN (Her iki takımın da okları ve aksiyon tuşları) ---
      '<div id="touch-layout-2p" style="display:none;">',
      '  <div class="touch-2p-side touch-2p-left">',
      '    <div class="touch-2p-row" data-dpad="p1">',
      '      <button class="touch-btn touch-btn-2p touch-p1-tint" data-action="p1_left" aria-label="P1 Sola">◀</button>',
      '      <button class="touch-btn touch-btn-2p touch-p1-tint" data-action="p1_right" aria-label="P1 Sağa">▶</button>',
      '    </div>',
      '    <div class="touch-2p-row">',
      '      <button class="touch-btn touch-btn-2p touch-jump" data-action="p1_jump" aria-label="P1 Zıpla">⬆</button>',
      '      <button class="touch-btn touch-btn-2p touch-kick" data-action="p1_kick" aria-label="P1 Şut">⚽</button>',
      '      <button id="touch-2p-p1-super" class="touch-btn touch-btn-2p touch-super" data-action="p1_super" aria-label="P1 Süper">⚡</button>',
      '    </div>',
      '  </div>',
      '  <div class="touch-2p-side touch-2p-right">',
      '    <div class="touch-2p-row" data-dpad="p2">',
      '      <button class="touch-btn touch-btn-2p touch-p2-tint" data-action="p2_left" aria-label="P2 Sola">◀</button>',
      '      <button class="touch-btn touch-btn-2p touch-p2-tint" data-action="p2_right" aria-label="P2 Sağa">▶</button>',
      '    </div>',
      '    <div class="touch-2p-row">',
      '      <button id="touch-2p-p2-super" class="touch-btn touch-btn-2p touch-super" data-action="p2_super" aria-label="P2 Süper">⚡</button>',
      '      <button class="touch-btn touch-btn-2p touch-kick" data-action="p2_kick" aria-label="P2 Şut">⚽</button>',
      '      <button class="touch-btn touch-btn-2p touch-jump" data-action="p2_jump" aria-label="P2 Zıpla">⬆</button>',
      '    </div>',
      '  </div>',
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

    // 1P ve 2P butonlarını bağla
    this._btnMap = {};
    var allBtns = root.querySelectorAll('.touch-btn');
    for (var i = 0; i < allBtns.length; i++) {
      (function(btn) {
        var fixedAction = btn.getAttribute('data-action');
        var singleAction = btn.getAttribute('data-1p-action');
        if (fixedAction) {
          self._registerBtn(fixedAction, btn);
          self._bindButton(btn, function() { return fixedAction; });
        } else if (singleAction) {
          self._registerBtn('p1_' + singleAction, btn);
          self._registerBtn('p2_' + singleAction, btn);
          self._bindButton(btn, function() { return self.getSingleTargetPrefix() + singleAction; });
        }
      })(allBtns[i]);
    }

    // Yön kümelerinde parmak kaydırarak sol<->sağ geçişi (1P ve 2P için)
    var dpads = root.querySelectorAll('[data-dpad]');
    for (var d = 0; d < dpads.length; d++) {
      (function(pad) {
        var mode = pad.getAttribute('data-dpad');
        var btns = pad.querySelectorAll('.touch-btn');
        var leftBtn = btns[0];
        var rightBtn = btns[1];
        pad.addEventListener('touchmove', function(e) {
          e.preventDefault();
          var prefix = (mode === '1p') ? self.getSingleTargetPrefix() : (mode + '_');
          var leftHeld = false;
          var rightHeld = false;
          for (var t = 0; t < e.touches.length; t++) {
            var el = document.elementFromPoint(e.touches[t].clientX, e.touches[t].clientY);
            if (el === leftBtn) leftHeld = true;
            if (el === rightBtn) rightHeld = true;
          }
          self._setAction(prefix + 'left', leftHeld, leftBtn);
          self._setAction(prefix + 'right', rightHeld, rightBtn);
        }, { passive: false });
      })(dpads[d]);
    }
  },

  _registerBtn: function(action, btn) {
    if (!this._btnMap[action]) this._btnMap[action] = [];
    this._btnMap[action].push(btn);
  },

  _bindButton: function(btn, getActionFn) {
    var self = this;

    var onDown = function(e) {
      e.preventDefault();
      e.stopPropagation();
      self._setAction(getActionFn(), true, btn);
    };
    var onUp = function(e) {
      e.preventDefault();
      e.stopPropagation();
      self._setAction(getActionFn(), false, btn);
    };

    btn.addEventListener('touchstart', onDown, { passive: false });
    btn.addEventListener('touchend', onUp, { passive: false });
    btn.addEventListener('touchcancel', onUp, { passive: false });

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
      var act = getActionFn();
      if (self.down[act]) onUp(e);
    });
    btn.addEventListener('pointercancel', function(e) {
      if (e.pointerType === 'touch') return;
      onUp(e);
    });
  },

  _setAction: function(action, isPressed, btnEl) {
    var wasDown = !!this.down[action];
    if (isPressed && !wasDown) {
      this.justPressed[action] = true;
    } else if (!isPressed && wasDown) {
      this.justReleased[action] = true;
    }
    this.down[action] = isPressed;

    if (btnEl) {
      if (isPressed) btnEl.classList.add('active');
      else btnEl.classList.remove('active');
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
      var list = this._btnMap[k];
      for (var i = 0; i < list.length; i++) {
        list[i].classList.remove('active');
      }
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
      return;
    }

    var is2P = this.isTwoPlayerTouch();
    var l1p = document.getElementById('touch-layout-1p');
    var l2p = document.getElementById('touch-layout-2p');
    if (l1p) l1p.style.display = is2P ? 'none' : 'block';
    if (l2p) l2p.style.display = is2P ? 'block' : 'none';
  },

  updateGameState: function(gameState, p1, p2) {
    this.updateVisibility();
    var root = document.getElementById('touch-controls');
    if (!root || root.style.display === 'none') return;

    var celBar = document.getElementById('touch-celebration-bar');
    if (celBar) {
      celBar.style.display = (gameState === 'goal_celebration') ? 'flex' : 'none';
    }

    var singlePlayerObj = (this.getSingleTargetPrefix() === 'p2_') ? p2 : p1;
    var s1p = document.getElementById('touch-1p-super');
    if (s1p && singlePlayerObj) {
      s1p.classList.toggle('ready', singlePlayerObj.superCharge >= 100 || singlePlayerObj.superActive);
    }

    var s2p1 = document.getElementById('touch-2p-p1-super');
    if (s2p1 && p1) {
      s2p1.classList.toggle('ready', p1.superCharge >= 100 || p1.superActive);
    }

    var s2p2 = document.getElementById('touch-2p-p2-super');
    if (s2p2 && p2) {
      s2p2.classList.toggle('ready', p2.superCharge >= 100 || p2.superActive);
    }
  }
};
