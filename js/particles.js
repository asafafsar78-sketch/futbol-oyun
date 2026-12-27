/* =============================================================================
   KAFA KAFAYA - PARÇACIKLAR, EKRAN SARSINTISI VE GÖRSEL EFEKTLER
   Çim, toz, konfeti, alev izi, hız çizgileri ve km/s hız göstergesi
   ============================================================================= */

var PARTICLES = {
  list: [],
  floatingTexts: [],

  // Ekran sarsıntısı
  shakeIntensity: 0,
  shakeDuration: 0,
  shakeTimer: 0,
  offsetX: 0,
  offsetY: 0,

  // Sert şut hız çizgileri ve km/s bildirimi
  lastShotSpeedKmh: 0,
  shotKmhTimer: 0,
  shotKmhX: 0,
  shotKmhY: 0,

  init: function() {
    this.list = [];
    this.floatingTexts = [];
  },

  reset: function() {
    this.list = [];
    this.floatingTexts = [];
    this.shakeIntensity = 0;
    this.shakeTimer = 0;
    this.offsetX = 0;
    this.offsetY = 0;
  },

  triggerShake: function(intensity, duration) {
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    this.shakeDuration = duration || 0.2;
    this.shakeTimer = this.shakeDuration;
  },

  update: function(dt) {
    // 1. Ekran sarsıntısı sönümlenmesi
    if (this.shakeTimer > 0) {
      this.shakeTimer -= dt;
      var decay = this.shakeTimer / this.shakeDuration;
      var curInt = this.shakeIntensity * decay;
      this.offsetX = (Math.random() - 0.5) * 2 * curInt;
      this.offsetY = (Math.random() - 0.5) * 2 * curInt;
    } else {
      this.offsetX = 0;
      this.offsetY = 0;
      this.shakeIntensity = 0;
    }

    // 2. Parçacıklar güncellemesi
    for (var i = this.list.length - 1; i >= 0; i--) {
      var p = this.list[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.list.splice(i, 1);
        continue;
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.gravity) {
        p.vy += p.gravity * dt;
      }
      if (p.rotSpeed) {
        p.rotation += p.rotSpeed * dt;
      }
    }

    // 3. Kayan metinler güncellemesi
    for (var t = this.floatingTexts.length - 1; t >= 0; t--) {
      var ft = this.floatingTexts[t];
      ft.life -= dt;
      if (ft.life <= 0) {
        this.floatingTexts.splice(t, 1);
        continue;
      }
      ft.y += ft.vy * dt;
    }

    // 4. Şut hızı bildirimi
    if (this.shotKmhTimer > 0) {
      this.shotKmhTimer -= dt;
    }
  },

  // Çim parçacıkları
  createGrass: function(x, y, count) {
    var colors = ['#2ecc71', '#27ae60', '#1abc9c', '#a8e6cf'];
    for (var i = 0; i < count; i++) {
      this.list.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 220,
        vy: -80 - Math.random() * 160,
        gravity: 900,
        size: 3 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
        type: 'rect',
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 10
      });
    }
  },

  // İniş Tozu
  createDust: function(x, y, count) {
    for (var i = 0; i < count; i++) {
      this.list.push({
        x: x + (Math.random() - 0.5) * 24,
        y: y,
        vx: (Math.random() - 0.5) * 140,
        vy: -20 - Math.random() * 60,
        gravity: 100,
        size: 4 + Math.random() * 6,
        color: 'rgba(236, 240, 241, 0.65)',
        life: 0.3 + Math.random() * 0.2,
        maxLife: 0.5,
        type: 'circle'
      });
    }
  },

  // Kıvılcımlar
  createSparks: function(x, y, count) {
    for (var i = 0; i < count; i++) {
      this.list.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 350,
        vy: (Math.random() - 0.5) * 350,
        gravity: 500,
        size: 2.5 + Math.random() * 2,
        color: '#f1c40f',
        life: 0.25 + Math.random() * 0.2,
        maxLife: 0.45,
        type: 'circle'
      });
    }
  },

  // Gol Konfetisi
  createConfetti: function() {
    var colors = ['#e74c3c', '#3498db', '#f1c40f', '#2ecc71', '#9b59b6', '#e67e22', '#ffffff'];
    for (var i = 0; i < 140; i++) {
      this.list.push({
        x: Math.random() * CONFIG.CANVAS_WIDTH,
        y: -10 - Math.random() * 100,
        vx: (Math.random() - 0.5) * 180,
        vy: 120 + Math.random() * 240,
        gravity: 250,
        size: 6 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 2.5 + Math.random() * 1.5,
        maxLife: 4.0,
        type: 'confetti',
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 8
      });
    }
  },

  // Alev Patlaması
  createFireExplosion: function(x, y) {
    var colors = ['#e74c3c', '#e67e22', '#f1c40f', '#ff7675'];
    for (var i = 0; i < 40; i++) {
      this.list.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 600,
        vy: (Math.random() - 0.5) * 600,
        gravity: 200,
        size: 5 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0.4 + Math.random() * 0.3,
        maxLife: 0.7,
        type: 'circle'
      });
    }
  },

  // Süper Şut Aurası
  triggerAura: function(x, y, facing) {
    for (var i = 0; i < 20; i++) {
      this.list.push({
        x: x + (Math.random() - 0.5) * 40,
        y: y + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 100,
        vy: -150 - Math.random() * 150,
        gravity: -50,
        size: 4 + Math.random() * 5,
        color: '#f39c12',
        life: 0.35,
        maxLife: 0.35,
        type: 'circle'
      });
    }
  },

  // Sert Şutta Hız Çizgileri
  createKickLines: function(x, y, facing) {
    for (var i = 0; i < 6; i++) {
      this.list.push({
        x: x,
        y: y + (i - 3) * 8,
        vx: facing * (500 + Math.random() * 300),
        vy: (Math.random() - 0.5) * 100,
        gravity: 0,
        size: 16 + Math.random() * 20,
        color: 'rgba(255, 255, 255, 0.85)',
        life: 0.18,
        maxLife: 0.18,
        type: 'line'
      });
    }
  },

  // Kayan Metin (Güçlendirme adı veya GOL)
  createFloatingText: function(text, x, y, color) {
    this.floatingTexts.push({
      text: text,
      x: x,
      y: y,
      vy: -60,
      color: color || '#ffffff',
      life: 1.2,
      maxLife: 1.2
    });
  },

  // Şut hızını km/s olarak göster
  showShotSpeed: function(speedPx, x, y) {
    this.lastShotSpeedKmh = UTILS.speedToKmh(speedPx);
    this.shotKmhTimer = 1.0;
    this.shotKmhX = x;
    this.shotKmhY = y - 30;
  },

  draw: function(ctx) {
    // 1. Parçacıklar
    for (var i = 0; i < this.list.length; i++) {
      var p = this.list[i];
      var alpha = p.life / p.maxLife;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.strokeStyle = p.color;

      if (p.type === 'circle') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'rect') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else if (p.type === 'confetti') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.5);
      } else if (p.type === 'line') {
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.04, p.y);
        ctx.stroke();
      }

      ctx.restore();
    }

    // 2. Kayan Metinler
    for (var t = 0; t < this.floatingTexts.length; t++) {
      var ft = this.floatingTexts[t];
      var tAlpha = ft.life / ft.maxLife;

      ctx.save();
      ctx.globalAlpha = tAlpha;
      ctx.font = 'bold 22px "Fredoka", sans-serif';
      ctx.fillStyle = ft.color;
      ctx.strokeStyle = '#1e272c';
      ctx.lineWidth = 4;
      ctx.textAlign = 'center';
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }

    // 3. Şut Hızı Gösterimi (Topun yanında "112 km/s")
    if (this.shotKmhTimer > 0) {
      ctx.save();
      var kAlpha = this.shotKmhTimer / 1.0;
      ctx.globalAlpha = kAlpha;
      ctx.font = 'bold 18px "Fredoka", sans-serif';
      ctx.fillStyle = '#f1c40f';
      ctx.strokeStyle = '#1e272c';
      ctx.lineWidth = 3;
      ctx.textAlign = 'center';
      var text = this.lastShotSpeedKmh + ' km/s';
      ctx.strokeText(text, this.shotKmhX, this.shotKmhY);
      ctx.fillText(text, this.shotKmhX, this.shotKmhY);
      ctx.restore();
    }
  }
};
