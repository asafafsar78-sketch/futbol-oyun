/* =============================================================================
   KAFA KAFAYA - GÜÇLENDİRMELER (POWER-UPS)
   Süzülen ikonlar, top temasıyla kazanma, kale kalkanı ve etki süreleri
   ============================================================================= */

var POWERUPS = {
  enabled: true,
  current: null, // Sahanın üst yarısında süzülen aktif güçlendirme nesnesi
  spawnTimer: 0,
  floatingPhase: 0,

  // Güçlendirme türleri
  types: [
    { id: 'giant_head', name: 'Dev Kafa', icon: '👑', color: '#f39c12' },
    { id: 'mini_rival', name: 'Mini Rakip', icon: '🤏', color: '#9b59b6' },
    { id: 'freeze', name: 'Buz', icon: '❄️', color: '#74b9ff' },
    { id: 'speed_boost', name: 'Hızlı Ayak', icon: '⚡', color: '#2ecc71' },
    { id: 'shield', name: 'Kale Kalkanı', icon: '🛡️', color: '#e74c3c' },
    { id: 'heavy_ball', name: 'Ağır Top', icon: '💣', color: '#34495e' }
  ],

  // Kalkan nesneleri (Sol ve Sağ kale için)
  shields: {
    p1: { active: false, timer: 0, x: 100, y1: 400, y2: 630 },
    p2: { active: false, timer: 0, x: 1180, y1: 400, y2: 630 }
  },

  init: function() {
    this.reset();
  },

  reset: function() {
    this.current = null;
    this.spawnTimer = 10 + Math.random() * 6; // İlk güçlendirme 10-16 sn sonra
    this.shields.p1.active = false;
    this.shields.p2.active = false;
  },

  update: function(dt, ball, p1, p2) {
    if (!this.enabled) {
      this.current = null;
      return;
    }

    this.floatingPhase += dt * 3;

    // 1. Yeni güçlendirme çıkarma sayacı
    if (!this.current) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.spawnPowerup();
      }
    } else {
      // Süzülme hareketi (yukarı-aşağı tatlı dalgalanma)
      this.current.y = this.current.baseY + Math.sin(this.floatingPhase) * 12;

      // 2. Top ile Güçlendirme Çarpışması
      if (ball) {
        var d = UTILS.dist(ball.x, ball.y, this.current.x, this.current.y);
        if (d < ball.radius + this.current.radius) {
          this.collectPowerup(ball, p1, p2);
        }
      }
    }

    // 3. Kale Kalkanları güncellemesi ve top çarpışması
    this.updateShields(dt, ball);
  },

  spawnPowerup: function() {
    var type = this.types[Math.floor(Math.random() * this.types.length)];
    // Sahanın üst yarısında (x: 350 - 930, y: 180 - 320)
    var spawnX = 350 + Math.random() * 580;
    var spawnY = 180 + Math.random() * 140;

    this.current = {
      type: type.id,
      name: type.name,
      icon: type.icon,
      color: type.color,
      x: spawnX,
      baseY: spawnY,
      y: spawnY,
      radius: 24,
      lifeTimer: 12.0 // 12 sn alınmazsa kaybolur
    };
  },

  collectPowerup: function(ball, p1, p2) {
    if (!this.current) return;

    // Topa EN SON dokunan oyuncu kazanır (Dokunulmamışsa rastgele ver)
    var winnerPlayer = null;
    var rivalPlayer = null;

    if (ball.lastTouchedPlayer === 1) {
      winnerPlayer = p1;
      rivalPlayer = p2;
    } else if (ball.lastTouchedPlayer === 2) {
      winnerPlayer = p2;
      rivalPlayer = p1;
    } else {
      winnerPlayer = Math.random() < 0.5 ? p1 : p2;
      rivalPlayer = (winnerPlayer === p1) ? p2 : p1;
    }

    var powerId = this.current.type;

    // Güçlendirme etkisini uygula
    if (powerId === 'giant_head') {
      winnerPlayer.powerup = 'giant_head';
      winnerPlayer.powerupTimer = CONFIG.POWERUP_DURATION;
    } else if (powerId === 'mini_rival') {
      rivalPlayer.powerup = 'mini_rival';
      rivalPlayer.powerupTimer = CONFIG.POWERUP_DURATION;
    } else if (powerId === 'freeze') {
      rivalPlayer.powerup = 'freeze';
      rivalPlayer.powerupTimer = CONFIG.POWERUP_FREEZE_TIME;
    } else if (powerId === 'speed_boost') {
      winnerPlayer.powerup = 'speed_boost';
      winnerPlayer.powerupTimer = CONFIG.POWERUP_DURATION;
    } else if (powerId === 'shield') {
      var shieldKey = winnerPlayer.isLeft ? 'p1' : 'p2';
      this.shields[shieldKey].active = true;
      this.shields[shieldKey].timer = CONFIG.POWERUP_SHIELD_TIME;
    } else if (powerId === 'heavy_ball') {
      ball.isHeavy = true;
      setTimeout(function() {
        if (ball) ball.isHeavy = false;
      }, CONFIG.POWERUP_DURATION * 1000);
    }

    if (typeof AUDIO !== 'undefined') AUDIO.playPowerup();
    if (typeof PARTICLES !== 'undefined') {
      PARTICLES.createSparks(this.current.x, this.current.y, 14);
      PARTICLES.createFloatingText(this.current.name, this.current.x, this.current.y, this.current.color);
    }

    this.current = null;
    this.spawnTimer = CONFIG.POWERUP_INTERVAL_MIN + Math.random() * (CONFIG.POWERUP_INTERVAL_MAX - CONFIG.POWERUP_INTERVAL_MIN);
  },

  updateShields: function(dt, ball) {
    for (var k in this.shields) {
      var s = this.shields[k];
      if (s.active) {
        s.timer -= dt;
        if (s.timer <= 0) {
          s.active = false;
        } else if (ball) {
          // Topun kalkan kapsülü ile çarpışması (dikey bariyer)
          var hit = UTILS.checkCircleCapsule(ball.x, ball.y, ball.radius, s.x, s.y1, s.x, s.y2, 12);
          if (hit.collided) {
            ball.x += hit.nx * (hit.depth + 0.1);
            var dot = ball.vx * hit.nx + ball.vy * hit.ny;
            if (dot < 0) {
              ball.vx -= 1.8 * dot * hit.nx;
              ball.vy -= 1.8 * dot * hit.ny;
              if (typeof AUDIO !== 'undefined') AUDIO.playPostHit();
              if (typeof PARTICLES !== 'undefined') PARTICLES.createSparks(ball.x, ball.y, 8);
            }
          }
        }
      }
    }
  },

  draw: function(ctx) {
    // 1. Süzülen Güçlendirme Balonu
    if (this.current) {
      var p = this.current;
      ctx.save();
      ctx.translate(p.x, p.y);

      // Dış ışıma halkası
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 3;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 15;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';

      ctx.beginPath();
      ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // İkon Çizimi
      ctx.fillStyle = '#2c3e50';
      ctx.font = '22px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.icon, 0, 2);

      ctx.restore();
    }

    // 2. Kale Kalkanı Bariyerleri
    for (var k in this.shields) {
      var s = this.shields[k];
      if (s.active) {
        ctx.save();
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.shadowColor = '#00d2d3';
        ctx.shadowBlur = 18;

        // Nabız gibi hafif şeffaflık dalgalanması
        var alpha = 0.7 + Math.sin(Date.now() * 0.01) * 0.2;
        ctx.strokeStyle = 'rgba(52, 152, 219, ' + alpha + ')';

        ctx.beginPath();
        ctx.moveTo(s.x, s.y1);
        ctx.lineTo(s.x, s.y2);
        ctx.stroke();

        ctx.restore();
      }
    }
  }
};
