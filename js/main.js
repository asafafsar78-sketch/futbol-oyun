/* =============================================================================
   KAFA KAFAYA - BAŞLATMA, DÖNGÜ VE EN-BOY ORANI ÖLÇEKLEME
   Fixed time-step (120 Hz) accumulator, alpha interpolasyon, devicePixelRatio
   ============================================================================= */

var MAIN = {
  canvas: null,
  ctx: null,
  lastTime: 0,
  accumulator: 0,
  scale: 1,

  init: function() {
    var self = this;
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');

    // 1. Modüllerin Başlatılması
    INPUT.init();
    if (typeof TOUCH !== 'undefined') TOUCH.init();
    AUDIO.init();
    if (typeof SHOP !== 'undefined') SHOP.init();
    FIELD.init();
    TUNER.init();
    UI.init();
    GAME.init();

    // 2. Tuval Boyutlandırma ve Ekran Uyumu (Masaüstü / Tablet / Telefon)
    this.resizeCanvas();
    window.addEventListener('resize', function() {
      self.resizeCanvas();
    });
    window.addEventListener('orientationchange', function() {
      setTimeout(function() { self.resizeCanvas(); }, 120);
    });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', function() {
        self.resizeCanvas();
      });
    }

    // İlk kareyi hemen çiz (açılışta siyah ekranı önler)
    try {
      GAME.draw(this.ctx, 1);
    } catch (err) {
      console.error('İlk çizim hatası:', err);
    }

    // 3. Sekme Arka Plana Geçtiğinde Birikmiş Zamanı Sıfırla
    document.addEventListener('visibilitychange', function() {
      if (document.hidden) {
        self.accumulator = 0;
      }
    });

    // 4. Fare ile Topu Fırlatarak Test Etme (Fizik testi)
    this.setupMouseBallInteraction();

    // 5. Oyun Döngüsünü Başlat
    this.lastTime = performance.now();
    requestAnimationFrame(function(time) {
      self.loop(time);
    });
  },

  resizeCanvas: function() {
    var logicalW = CONFIG.CANVAS_WIDTH;
    var logicalH = CONFIG.CANVAS_HEIGHT;

    var winW = Math.max(320, window.innerWidth || logicalW);
    var winH = Math.max(180, window.innerHeight || logicalH);

    // Ekran / cihaz algılama ve dikey telefon için alt kontrol alanı rezervasyonu
    var deckReserve = 0;
    if (typeof TOUCH !== 'undefined') {
      TOUCH.detectDevice();
      if (TOUCH.isPortraitMobileDeck()) {
        deckReserve = 170;
      }
      TOUCH.updateLayout();
    }

    var availH = Math.max(180, winH - deckReserve);

    // En-boy oranını (16:9) koruyarak ölçekleme faktörü
    var scaleX = winW / logicalW;
    var scaleY = availH / logicalH;
    this.scale = Math.min(scaleX, scaleY);

    var displayW = Math.max(1, Math.floor(logicalW * this.scale));
    var displayH = Math.max(1, Math.floor(logicalH * this.scale));

    // Kapsayıcı ve canvas CSS boyutları
    var container = document.getElementById('game-container');
    if (container) {
      container.style.width = displayW + 'px';
      container.style.height = displayH + 'px';
      container.style.marginBottom = deckReserve ? (deckReserve + 'px') : '0px';
    }

    // devicePixelRatio desteği ile kristal netliğinde çizim
    var dpr = window.devicePixelRatio || 1;
    this.canvas.width = Math.floor(logicalW * dpr);
    this.canvas.height = Math.floor(logicalH * dpr);
    this.canvas.style.width = displayW + 'px';
    this.canvas.style.height = displayH + 'px';

    // Mantıksal koordinat sistemini 1280x720'ye sabitle
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  },

  // Mantıksal fare koordinatı dönüşümü
  getLogicalMousePos: function(clientX, clientY) {
    var rect = this.canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * CONFIG.CANVAS_WIDTH,
      y: ((clientY - rect.top) / rect.height) * CONFIG.CANVAS_HEIGHT
    };
  },

  setupMouseBallInteraction: function() {
    var self = this;
    var ball = GAME.ball;
    var isDragging = false;
    var lastMouseX = 0;
    var lastMouseY = 0;
    var mouseVx = 0;
    var mouseVy = 0;
    var lastMouseTime = 0;

    this.canvas.addEventListener('mousedown', function(e) {
      var pos = self.getLogicalMousePos(e.clientX, e.clientY);
      var d = UTILS.dist(pos.x, pos.y, ball.x, ball.y);
      if (d <= ball.radius * 2) {
        isDragging = true;
        ball.isDragged = true;
        ball.vx = 0;
        ball.vy = 0;
        lastMouseX = pos.x;
        lastMouseY = pos.y;
        lastMouseTime = performance.now();
      }
    });

    window.addEventListener('mousemove', function(e) {
      if (!isDragging) return;
      var pos = self.getLogicalMousePos(e.clientX, e.clientY);
      var now = performance.now();
      var dt = Math.max((now - lastMouseTime) / 1000, 0.001);

      mouseVx = (pos.x - lastMouseX) / dt;
      mouseVy = (pos.y - lastMouseY) / dt;

      ball.x = pos.x;
      ball.y = pos.y;

      lastMouseX = pos.x;
      lastMouseY = pos.y;
      lastMouseTime = now;
    });

    window.addEventListener('mouseup', function() {
      if (isDragging) {
        isDragging = false;
        ball.isDragged = false;
        // Fareyi bırakınca hızı topa aktar (fırlatma testi)
        ball.vx = UTILS.clamp(mouseVx, -CONFIG.BALL_MAX_SPEED, CONFIG.BALL_MAX_SPEED);
        ball.vy = UTILS.clamp(mouseVy, -CONFIG.BALL_MAX_SPEED, CONFIG.BALL_MAX_SPEED);
      }
    });
  },

  // Sabit Zaman Adımlı Ana Döngü (Accumulator & Interpolasyon)
  loop: function(currentTime) {
    var self = this;
    var delta = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;

    // Ani sekme değişimlerinde takılmayı önleme (en fazla 100 ms)
    if (delta > 0.1) delta = 0.1;

    // Ağır çekim seçeneği (F1 Tuner)
    if (TUNER.slowMotion) {
      delta *= 0.25;
    }

    this.accumulator += delta;
    var fixedDt = CONFIG.FIXED_DT; // 1/120 saniye
    var subSteps = 0;

    // Sabit adımlarla fizik güncellemesi
    while (this.accumulator >= fixedDt && subSteps < CONFIG.MAX_SUB_STEPS) {
      if (TUNER.stepByStep) {
        if (TUNER.stepRequested) {
          GAME.update(fixedDt);
          TUNER.stepRequested = false;
        }
      } else {
        GAME.update(fixedDt);
      }
      this.accumulator -= fixedDt;
      subSteps++;
    }

    // Interpolasyon faktörü (alpha: 0..1)
    var alpha = this.accumulator / fixedDt;
    alpha = UTILS.clamp(alpha, 0, 1);

    // Çizim
    try {
      GAME.draw(this.ctx, alpha);
    } catch (err) {
      console.error('Çizim hatası:', err);
    }

    // Tek seferlik tuş basılma bayraklarını temizle
    INPUT.endFrame();

    requestAnimationFrame(function(time) {
      self.loop(time);
    });
  }
};

// Sayfa Yüklendiğinde Başlat
window.addEventListener('DOMContentLoaded', function() {
  MAIN.init();
});
