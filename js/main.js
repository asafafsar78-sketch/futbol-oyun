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
  view: { winW: 1280, winH: 720, fitScale: 1, offsetX: 0, offsetY: 0, dpr: 1 },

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
      this.renderFrame(1);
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

    var vp = window.visualViewport;
    var winW = Math.max(320, Math.floor((vp ? vp.width : window.innerWidth) || logicalW));
    var winH = Math.max(180, Math.floor((vp ? vp.height : window.innerHeight) || logicalH));

    // Ekran / cihaz algılama ve dikey telefon için alt kontrol alanı rezervasyonu
    var deckReserve = 0;
    if (typeof TOUCH !== 'undefined') {
      TOUCH.detectDevice();
      if (TOUCH.isPortraitMobileDeck()) {
        deckReserve = 160;
      }
      TOUCH.updateLayout();
    }

    var availH = Math.max(180, winH - deckReserve);

    // 16:9 oyun alanını ekrana sığdır ve tam ortala (tuvalin kendisi ekranı full kaplar)
    var fitScale = Math.min(winW / logicalW, availH / logicalH);
    this.scale = fitScale;

    var offsetX = (winW - logicalW * fitScale) * 0.5;
    var offsetY = (availH - logicalH * fitScale) * 0.5;

    // Kapsayıcı ve canvas tüm ekranı kaplar
    var container = document.getElementById('game-container');
    if (container) {
      container.style.width = winW + 'px';
      container.style.height = winH + 'px';
      container.style.marginBottom = '0px';
    }

    // devicePixelRatio desteği ile kristal netliğinde çizim
    var dpr = window.devicePixelRatio || 1;
    this.canvas.width = Math.floor(winW * dpr);
    this.canvas.height = Math.floor(winH * dpr);
    this.canvas.style.width = winW + 'px';
    this.canvas.style.height = winH + 'px';

    this.view = {
      winW: winW,
      winH: winH,
      fitScale: fitScale,
      offsetX: offsetX,
      offsetY: offsetY,
      dpr: dpr
    };

    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  },

  drawFullScreenBackdrop: function(ctx, v) {
    var theme = (typeof FIELD !== 'undefined' && FIELD.theme) ? FIELD.theme : 'day';
    var splitY = v.offsetY + 540 * v.fitScale;

    var skyTop = '#1e88e5';
    var skyBot = '#263238';
    var turfCol = '#183a16';
    if (theme === 'night') {
      skyTop = '#050816';
      skyBot = '#111827';
      turfCol = '#091f0b';
    } else if (theme === 'snow') {
      skyTop = '#607d8b';
      skyBot = '#37474f';
      turfCol = '#546e7a';
    }

    var grad = ctx.createLinearGradient(0, 0, 0, Math.max(10, splitY));
    grad.addColorStop(0, skyTop);
    grad.addColorStop(1, skyBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, v.winW, v.winH);

    if (splitY < v.winH) {
      ctx.fillStyle = turfCol;
      ctx.fillRect(0, splitY, v.winW, v.winH - splitY);
    }
  },

  renderFrame: function(alpha) {
    var ctx = this.ctx;
    var v = this.view;
    ctx.setTransform(v.dpr, 0, 0, v.dpr, 0, 0);
    this.drawFullScreenBackdrop(ctx, v);

    ctx.save();
    ctx.translate(v.offsetX, v.offsetY);
    ctx.scale(v.fitScale, v.fitScale);
    GAME.draw(ctx, alpha);
    ctx.restore();
  },

  // Mantıksal fare koordinatı dönüşümü
  getLogicalMousePos: function(clientX, clientY) {
    var rect = this.canvas.getBoundingClientRect();
    var v = this.view;
    var localX = clientX - rect.left;
    var localY = clientY - rect.top;
    return {
      x: (localX - v.offsetX) / v.fitScale,
      y: (localY - v.offsetY) / v.fitScale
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
      this.renderFrame(alpha);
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
