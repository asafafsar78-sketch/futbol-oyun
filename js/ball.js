/* =============================================================================
   KAFA KAFAYA - TOP FİZİĞİ, SUB-STEPPING, CCD VE DÖNÜŞ (SPIN)
   Çarpışma tespiti, direk kapsülü, ağ sönümü, falso ve gol algılama
   ============================================================================= */

function Ball() {
  this.radius = CONFIG.BALL_RADIUS;
  this.x = CONFIG.CANVAS_WIDTH / 2;
  this.y = 200;
  this.vx = 0;
  this.vy = 0;
  this.prevX = this.x;
  this.prevY = this.y;

  // Açısal dönüş (spin) radyan/saniye ve görsel açı
  this.spin = 0;
  this.angle = 0;
  this.prevAngle = 0;

  // Topa en son dokunan oyuncu (1 veya 2) - güçlendirme ve gol istatistiği için
  this.lastTouchedPlayer = 0;

  // Özel durumlar
  this.isSuperBall = false;
  this.superTimer = 0;
  this.isHeavy = false;

  // Sıkışma önleme sayaçları
  this.crossbarRestTimer = 0;
  this.inactiveTimer = 0;
  this.stuckTimer = 0;

  // Fare ile sürükleyip fırlatma (fizik testi için)
  this.isDragged = false;
  this.dragStartX = 0;
  this.dragStartY = 0;

  // Gol durumu
  this.inGoal = null; // 'left' | 'right' | null
}

Ball.prototype.reset = function(x, y, vx, vy) {
  this.x = x !== undefined ? x : CONFIG.CANVAS_WIDTH / 2;
  this.y = y !== undefined ? y : 220;
  this.vx = vx || 0;
  this.vy = vy || 0;
  this.prevX = this.x;
  this.prevY = this.y;
  this.spin = 0;
  this.angle = 0;
  this.prevAngle = 0;
  this.lastTouchedPlayer = 0;
  this.isSuperBall = false;
  this.superTimer = 0;
  this.isHeavy = false;
  this.crossbarRestTimer = 0;
  this.inactiveTimer = 0;
  this.stuckTimer = 0;
  this.inGoal = null;
};

Ball.prototype.syncPrev = function() {
  this.prevX = this.x;
  this.prevY = this.y;
  this.prevAngle = this.angle;
};

// Fizik adımı (dt saniye) - Sub-stepping ile tünelleme engellenir
Ball.prototype.update = function(dt) {
  this.prevX = this.x;
  this.prevY = this.y;
  this.prevAngle = this.angle;

  if (this.isDragged) {
    return;
  }

  // Süper top zamanlayıcısı (yerçekimsiz düz uçuş)
  if (this.isSuperBall) {
    this.superTimer -= dt;
    if (this.superTimer <= 0) {
      this.isSuperBall = false;
    }
  }

  // Alt adım (sub-stepping) hesaplama: Hızlı top bir adımda yarıçapının yarısından fazla gitmesin
  var speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
  var maxStepDist = this.radius * 0.45; // ~8 px
  var steps = Math.max(1, Math.ceil((speed * dt) / maxStepDist));
  steps = Math.min(steps, 8); // En fazla 8 alt adım
  var subDt = dt / steps;

  for (var s = 0; s < steps; s++) {
    this.subStep(subDt);
  }

  // Görsel açı dönüşü
  this.angle += this.spin * dt;

  // Hareketsizlik ve sıkışma kontrolleri
  this.checkStuck(dt);
};

Ball.prototype.subStep = function(dt) {
  // 1. Kuvvetler: Yerçekimi (Süper topta yerçekimi geçici olarak devre dışıdır)
  var grav = CONFIG.GRAVITY;
  if (this.isSuperBall && this.superTimer > 0) {
    grav = 0;
  } else if (this.isHeavy) {
    grav *= 1.35;
  }
  this.vy += grav * dt;

  // 2. Falso (Magnus etkisi): Dengeli, gerçekçi falso
  var magnus = UTILS.clamp(this.spin * CONFIG.BALL_MAGNUS_FORCE * 120, -1.2, 1.2);
  this.vx += -this.vy * magnus * dt;
  this.vy += this.vx * magnus * dt;

  // 3. Hava direnci sönümü (alt adım sayısından bağımsız)
  var airDrag = Math.pow(CONFIG.AIR_DRAG, dt * 120);
  this.vx *= airDrag;
  this.vy *= airDrag;

  // Maksimum hız sınırlaması
  var maxSpd = this.isSuperBall ? CONFIG.SUPER_SHOT_SPEED : CONFIG.BALL_MAX_SPEED;
  if (this.isHeavy) maxSpd *= 0.75;

  var currentSpeed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
  if (currentSpeed > maxSpd) {
    var ratio = maxSpd / currentSpeed;
    this.vx *= ratio;
    this.vy *= ratio;
  }

  // 4. Konum güncellemesi
  this.x += this.vx * dt;
  this.y += this.vy * dt;

  // 5. Çarpışma çözümleri
  this.resolveWallAndCeiling();
  this.resolveGround(dt);
  this.resolveCrossbars();
  this.resolveNet(dt);
  this.checkGoal();
};

// Duvar ve Tavan Çarpışmaları
Ball.prototype.resolveWallAndCeiling = function() {
  var r = this.radius;
  var w = CONFIG.CANVAS_WIDTH;

  // Tavan (y = 0)
  if (this.y - r < 0) {
    this.y = r;
    this.vy = Math.abs(this.vy) * CONFIG.WALL_RESTITUTION;
  }

  // Sol Arka Duvar (x = 0) - Kale ağının arkası
  if (this.x - r < 0) {
    var impactLeft = Math.abs(this.vx);
    this.x = r;
    this.vx = Math.abs(this.vx) * CONFIG.WALL_RESTITUTION * 0.7; // Ağ arkasında yumuşak sek
    if (this.y > FIELD.leftGoal.topY && typeof FIELD.triggerNetImpact === 'function') {
      FIELD.triggerNetImpact('left', this.y, impactLeft);
    }
    if (typeof AUDIO !== 'undefined') AUDIO.playNet();
  }

  // Sağ Arka Duvar (x = w)
  if (this.x + r > w) {
    var impactRight = Math.abs(this.vx);
    this.x = w - r;
    this.vx = -Math.abs(this.vx) * CONFIG.WALL_RESTITUTION * 0.7;
    if (this.y > FIELD.rightGoal.topY && typeof FIELD.triggerNetImpact === 'function') {
      FIELD.triggerNetImpact('right', this.y, impactRight);
    }
    if (typeof AUDIO !== 'undefined') AUDIO.playNet();
  }
};

// Zemin Çarpışması
Ball.prototype.resolveGround = function(dt) {
  var gy = CONFIG.GROUND_Y;
  var r = this.radius;

  if (this.y + r >= gy) {
    this.y = gy - r;

    // Dikey hız kontrolü (sonsuz mikrosekmeyi kesme)
    if (Math.abs(this.vy) < CONFIG.BALL_BOUNCE_CUTOFF) {
      this.vy = 0;
    } else {
      var rest = CONFIG.GROUND_RESTITUTION;
      if (this.isHeavy) rest *= 0.55;
      this.vy = -Math.abs(this.vy) * rest;
    }

    // Yerde yuvarlanma sürtünmesi ve dönüş transferi (alt adım bağımsız)
    var groundFriction = (FIELD && FIELD.theme === 'snow') ? 0.994 : 0.982;
    this.vx *= Math.pow(groundFriction, dt * 120);

    // Yerde yuvarlanma dönüş eşlemesi: spin = vx / r
    var targetSpin = this.vx / r;
    this.spin = UTILS.lerp(this.spin, targetSpin, 0.25);

    // Düşük hızda durdurma (titreme engelleme)
    if (Math.abs(this.vx) < CONFIG.BALL_REST_VELOCITY) {
      this.vx = 0;
      this.spin = 0;
    }
  }
};

// Üst Direk Kapsülleri Çarpışması
Ball.prototype.resolveCrossbars = function() {
  var crossbars = FIELD.getCrossbars();
  for (var i = 0; i < crossbars.length; i++) {
    var bar = crossbars[i];
    // Daire - Kapsül testi
    var hit = UTILS.checkCircleCapsule(this.x, this.y, this.radius, bar.x1, bar.y1, bar.x2, bar.y2, bar.r);

    if (hit.collided) {
      // 1. Pozisyon düzeltmesi (%100 + küçük slop)
      this.x += hit.nx * (hit.depth + 0.1);
      this.y += hit.ny * (hit.depth + 0.1);

      // 2. Normal yönünde hız yansıması
      var dot = this.vx * hit.nx + this.vy * hit.ny;
      if (dot < 0) {
        var rest = CONFIG.POST_RESTITUTION;
        this.vx -= (1 + rest) * dot * hit.nx;
        this.vy -= (1 + rest) * dot * hit.ny;

        // Teğetsel sürtünme dönüşe geçer
        var tx = -hit.ny;
        var ty = hit.nx;
        var tDot = this.vx * tx + this.vy * ty;
        this.spin += tDot * CONFIG.BALL_SPIN_FRICTION;

        // Metalik direk sesi
        if (typeof AUDIO !== 'undefined') AUDIO.playPostHit();
        if (typeof PARTICLES !== 'undefined') {
          PARTICLES.createSparks(this.x, this.y, 8);
          PARTICLES.triggerShake(3, 0.12);
        }
      }
    }
  }
};

// Kale Ağı Sönümü
Ball.prototype.resolveNet = function(dt) {
  var gy = CONFIG.GROUND_Y;
  var topY = FIELD.leftGoal.topY;
  var r = this.radius;

  // Sol kale içi (x < 95 ve y > 400)
  if (this.x < 95 && this.y > topY && this.y < gy) {
    this.vx *= Math.pow(1 - CONFIG.NET_DAMPING, dt * 6);
    this.vy *= Math.pow(1 - CONFIG.NET_DAMPING, dt * 4);
    if (typeof FIELD.triggerNetImpact === 'function') {
      FIELD.triggerNetImpact('left', this.y, Math.abs(this.vx) * 0.12);
    } else {
      FIELD.leftNetDisplacement = Math.min(FIELD.leftNetDisplacement + Math.abs(this.vx) * 0.05, 30);
    }
  }

  // Sağ kale içi (x > 1185 ve y > 400)
  if (this.x > 1185 && this.y > topY && this.y < gy) {
    this.vx *= Math.pow(1 - CONFIG.NET_DAMPING, dt * 6);
    this.vy *= Math.pow(1 - CONFIG.NET_DAMPING, dt * 4);
    if (typeof FIELD.triggerNetImpact === 'function') {
      FIELD.triggerNetImpact('right', this.y, Math.abs(this.vx) * 0.12);
    } else {
      FIELD.rightNetDisplacement = Math.min(FIELD.rightNetDisplacement + Math.abs(this.vx) * 0.05, 30);
    }
  }
};

// Gol Algılama: Topun tamamı ve merkezi kale çizgisini geçtiğinde ve direğin altındaysa
Ball.prototype.checkGoal = function() {
  if (this.inGoal) return; // Zaten gol olmuşsa tekrar tetikleme

  var gy = CONFIG.GROUND_Y;
  var topY = FIELD.leftGoal.topY;
  var r = this.radius;

  // Sol kale çizgisi x = 95
  // Top sol kaleye girdiğinde (sağ kenarı x < 95)
  if (this.x + r < 95 && this.y - r > topY && this.y < gy) {
    this.inGoal = 'left'; // Sağ oyuncu gol attı
    if (typeof GAME !== 'undefined') {
      GAME.onGoalScored('p2');
    }
  }
  // Sağ kale çizgisi x = 1185
  // Top sağ kaleye girdiğinde (sol kenarı x > 1185)
  else if (this.x - r > 1185 && this.y - r > topY && this.y < gy) {
    this.inGoal = 'right'; // Sol oyuncu gol attı
    if (typeof GAME !== 'undefined') {
      GAME.onGoalScored('p1');
    }
  }
};

// Sıkışma ve Hareketsizlik Kontrolü
Ball.prototype.checkStuck = function(dt) {
  var speedSq = this.vx * this.vx + this.vy * this.vy;

  // 1. Üst direkte hareketsiz kalma (3 sn)
  var onLeftBar = (this.y <= FIELD.leftGoal.topY && this.x <= 100);
  var onRightBar = (this.y <= FIELD.rightGoal.topY && this.x >= 1180);
  if ((onLeftBar || onRightBar) && speedSq < 400) {
    this.crossbarRestTimer += dt;
    if (this.crossbarRestTimer >= CONFIG.STUCK_CROSSBAR_TIME) {
      // Sahaya doğru hafif it
      this.vx = onLeftBar ? 260 : -260;
      this.vy = -180;
      this.crossbarRestTimer = 0;
    }
  } else {
    this.crossbarRestTimer = 0;
  }

  // 2. Tamamen hareketsizlik (7 sn neredeyse 0 hız)
  if (speedSq < 100) {
    this.inactiveTimer += dt;
    if (this.inactiveTimer >= CONFIG.STUCK_INACTIVE_TIME) {
      // Hakem atışı: Ortadan yukarıdan tekrar bırak
      this.reset(CONFIG.CANVAS_WIDTH / 2, 180, 0, 50);
      if (typeof AUDIO !== 'undefined') AUDIO.playWhistle(false);
      this.inactiveTimer = 0;
    }
  } else {
    this.inactiveTimer = 0;
  }
};

// İnterpolasyonlu Çizim
Ball.prototype.draw = function(ctx, alpha) {
  var renderX = UTILS.lerp(this.prevX, this.x, alpha);
  var renderY = UTILS.lerp(this.prevY, this.y, alpha);
  var r = this.radius;

  ctx.save();
  ctx.translate(renderX, renderY);

  // Top gölgesi zeminde
  var gy = CONFIG.GROUND_Y;
  var distToGround = gy - (renderY + r);
  if (distToGround >= 0 && distToGround < 300) {
    var shadowScale = Math.max(0.2, 1 - distToGround / 300);
    ctx.save();
    ctx.translate(0, distToGround + r);
    ctx.scale(shadowScale, shadowScale * 0.35);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Süper ateş topu alev aurası
  if (this.isSuperBall) {
    ctx.save();
    var auraGrad = ctx.createRadialGradient(0, 0, r * 0.8, 0, 0, r * 2.2);
    auraGrad.addColorStop(0, 'rgba(255, 100, 0, 0.9)');
    auraGrad.addColorStop(0.5, 'rgba(255, 220, 0, 0.6)');
    auraGrad.addColorStop(1, 'rgba(255, 50, 0, 0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Topun dönüş açısı (enterpolasyonlu)
  var renderAngle = UTILS.lerp(this.prevAngle !== undefined ? this.prevAngle : this.angle, this.angle, alpha);
  ctx.rotate(renderAngle);

  // Klasik Futbol Topu Çizimi (Beyaz taban + Beşgen siyah yamalar)
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = this.isHeavy ? '#7f8c8d' : '#ffffff';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#2c3e50';
  ctx.stroke();

  // Merkez beşgen
  ctx.fillStyle = this.isHeavy ? '#34495e' : (this.isSuperBall ? '#e74c3c' : '#2c3e50');
  this._drawPentagon(ctx, 0, 0, r * 0.42);

  // Çevre beşgenler / dikiş çizgileri
  for (var i = 0; i < 5; i++) {
    var a = (i * Math.PI * 2) / 5;
    var px = Math.cos(a) * (r * 0.72);
    var py = Math.sin(a) * (r * 0.72);
    ctx.beginPath();
    ctx.arc(px, py, r * 0.22, 0, Math.PI * 2);
    ctx.fill();

    // Dikiş çizgisi
    ctx.strokeStyle = '#2c3e50';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r * 0.42), Math.sin(a) * (r * 0.42));
    ctx.lineTo(px, py);
    ctx.stroke();
  }

  // Işık parıltısı (3D küre etkisi)
  var shineGrad = ctx.createRadialGradient(-r * 0.35, -r * 0.35, 1, -r * 0.35, -r * 0.35, r);
  shineGrad.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
  shineGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.1)');
  shineGrad.addColorStop(1, 'rgba(0, 0, 0, 0.25)');
  ctx.fillStyle = shineGrad;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
};

Ball.prototype._drawPentagon = function(ctx, cx, cy, rad) {
  ctx.beginPath();
  for (var i = 0; i < 5; i++) {
    var angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
    var x = cx + Math.cos(angle) * rad;
    var y = cy + Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
};
