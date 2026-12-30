/* =============================================================================
   KAFA KAFAYA - OYUNCU SINIFI (HAREKET, ZIPLAMA, TEKME, KAFA, İFADELER)
   Coyote time, zıplama tamponu, değişken zıplama, vuruş yayı ve göz takibi
   ============================================================================= */

function Player(id, isLeft) {
  this.id = id;               // 'p1' veya 'p2'
  this.isLeft = isLeft;       // true: Sol taraf (sağa bakar), false: Sağ taraf (sola bakar)
  this.facing = isLeft ? 1 : -1; // 1: Sağa, -1: Sola

  this.name = isLeft ? 'Oyuncu 1' : 'Oyuncu 2';
  this.teamName = isLeft ? 'Ev Sahibi' : 'Deplasman';
  this.characterId = isLeft ? 'aslan' : 'firtina';
  this.jerseyId = 'default';
  this.hatId = 'none';

  // Pozisyon ve Hız (Referans noktası: Kafa merkezi)
  this.headRadius = CONFIG.PLAYER_HEAD_RADIUS;
  this.bodyRadius = CONFIG.PLAYER_BODY_RADIUS;
  this.footRadius = CONFIG.FOOT_RADIUS;

  this.spawnX = isLeft ? 320 : 960;
  this.x = this.spawnX;
  this.y = CONFIG.GROUND_Y - this.headRadius - this.bodyRadius;
  this.vx = 0;
  this.vy = 0;
  this.prevX = this.x;
  this.prevY = this.y;

  // Durumlar
  this.onGround = false;
  this.onCrossbar = false;
  this.onPlayerHead = false;
  this.headStandTimer = 0;

  // Tolerans sayaçları
  this.coyoteTimer = 0;
  this.jumpBufferTimer = 0;

  // Tekme durumu
  this.isKicking = false;
  this.hasHitBallThisKick = false;
  this.kickTimer = 0;
  this.kickCooldownTimer = 0;
  this.footAngle = 0;
  this.footX = this.x + this.facing * 16;
  this.footY = this.y + this.headRadius * 0.75 + this.bodyRadius * 0.6;
  this.prevFootX = this.footX;
  this.prevFootY = this.footY;
  this.prevFootAngle = 0;
  this.footVx = 0;
  this.footVy = 0;

  // Süper güç
  this.superCharge = 0;       // 0 - 100
  this.superActive = false;   // Şut için hazır alevli mod
  this.stunTimer = 0;         // Sersemleme süresi

  // Faul ve Kart Sistemi
  this.yellowCards = 0;
  this.foulMeter = 0;
  this.foulHitCooldown = 0;
  this.suspendedTimer = 0;    // 2 sarı karttan sonra 5 sn oyun dışı süresi

  // Güçlendirme
  this.powerup = null;        // 'giant_head' | 'mini_rival' | 'freeze' | 'speed_boost' | 'shield' | 'heavy_ball'
  this.powerupTimer = 0;

  // Animasyon ve Görsel Durumlar
  this.walkCycle = 0;
  this.bobOffset = 0;
  this.squashStretch = 1;     // 1.0 = normal, >1 = uzamış, <1 = basık
  this.blinkTimer = 2.0 + Math.random() * 3.0;
  this.isBlinking = false;
  this.expression = 'normal'; // 'normal' | 'focused' | 'happy' | 'sad' | 'dizzy'
  this.expressionTimer = 0;
  this.celebrationType = null; // 'flip' | 'dance' | 'slide' | null
  this.celebrationTimer = 0;

  // Maç İstatistikleri
  this.stats = {
    shots: 0,
    headHits: 0,
    onTargetShots: 0,
    postHits: 0,
    possessionSteps: 0,
    hardestShot: 0
  };
}

Player.prototype.reset = function(x) {
  this.x = x !== undefined ? x : this.spawnX;
  this.y = CONFIG.GROUND_Y - this.headRadius - this.bodyRadius;
  this.vx = 0;
  this.vy = 0;
  this.prevX = this.x;
  this.prevY = this.y;
  this.onGround = true;
  this.onCrossbar = false;
  this.onPlayerHead = false;
  this.headStandTimer = 0;
  this.coyoteTimer = 0;
  this.jumpBufferTimer = 0;
  this.isKicking = false;
  this.hasHitBallThisKick = false;
  this.kickTimer = 0;
  this.kickCooldownTimer = 0;
  this.footAngle = 0;
  this.footX = this.x + this.facing * 16;
  this.footY = this.y + this.headRadius * 0.75 + this.bodyRadius * 0.6;
  this.prevFootX = this.footX;
  this.prevFootY = this.footY;
  this.prevFootAngle = 0;
  this.footVx = 0;
  this.footVy = 0;
  this.walkCycle = 0;
  this.bobOffset = 0;
  this.superActive = false;
  this.stunTimer = 0;
  this.foulMeter = 0;
  this.foulHitCooldown = 0;
  this.suspendedTimer = 0;
  this.powerup = null;
  this.powerupTimer = 0;
  this.squashStretch = 1;
  this.expression = 'normal';
  this.celebrationType = null;
  this.celebrationTimer = 0;
  this.facing = this.isLeft ? 1 : -1;
};

Player.prototype.syncPrev = function() {
  this.prevX = this.x;
  this.prevY = this.y;
  this.prevFootX = this.footX;
  this.prevFootY = this.footY;
  this.prevFootAngle = this.footAngle;
};

Player.prototype.getEffectiveHeadRadius = function() {
  var headR = this.headRadius;
  if (this.powerup === 'giant_head') headR *= CONFIG.POWERUP_GIANT_HEAD;
  if (this.powerup === 'mini_rival') headR *= CONFIG.POWERUP_MINI_RIVAL;
  return headR;
};

// Hitbox geometrileri: Kafa dairesi, Gövde dairesi ve Ayak dairesi
Player.prototype.getHitboxes = function() {
  var headR = this.getEffectiveHeadRadius();

  var bodyR = this.bodyRadius;
  var headCenterY = this.y;
  var bodyCenterY = this.y + headR * 0.75;

  return {
    head: { x: this.x, y: headCenterY, r: headR },
    body: { x: this.x, y: bodyCenterY, r: bodyR },
    foot: { x: this.footX, y: this.footY, r: this.footRadius, vx: this.footVx, vy: this.footVy }
  };
};

Player.prototype.update = function(dt, input, ball) {
  // Önceki pozisyonu kaydet
  this.prevX = this.x;
  this.prevY = this.y;
  this.prevFootX = this.footX;
  this.prevFootY = this.footY;
  this.prevFootAngle = this.footAngle;

  // 1. Sersemleme / Donma / Oyun Dışı kontrolü
  if (this.foulHitCooldown > 0) {
    this.foulHitCooldown -= dt;
  }
  if (this.foulMeter > 0) {
    this.foulMeter = Math.max(0, this.foulMeter - dt * 0.35);
  }
  if (this.suspendedTimer > 0) {
    this.suspendedTimer -= dt;
    this.expression = 'sad';
    if (this.suspendedTimer <= 0) {
      this.suspendedTimer = 0;
      this.yellowCards = 0;
      this.foulMeter = 0;
      this.expression = 'normal';
      if (typeof PARTICLES !== 'undefined') {
        PARTICLES.createFloatingText('✅ OYUNA DÖNDÜ!', this.x, this.y - 65, '#22c55e');
      }
    }
  }

  var isFrozen = (this.powerup === 'freeze') || (this.stunTimer > 0) || (this.suspendedTimer > 0);
  if (this.stunTimer > 0) {
    this.stunTimer -= dt;
    this.expression = 'dizzy';
  }

  // Güçlendirme süresi
  if (this.powerup && this.powerupTimer > 0) {
    this.powerupTimer -= dt;
    if (this.powerupTimer <= 0) {
      this.powerup = null;
    }
  }

  // Süper güç pasif dolumu (~20 sn)
  if (!this.superActive && this.superCharge < 100) {
    this.superCharge = Math.min(100, this.superCharge + (100 / CONFIG.SUPER_CHARGE_TIME) * dt);
  }

  // Süper gücü tetikleme
  if (input && input.superPressed && this.superCharge >= 100 && !isFrozen) {
    this.superActive = true;
    this.superCharge = 0;
    if (typeof AUDIO !== 'undefined') AUDIO.playSuperShot();
    if (typeof PARTICLES !== 'undefined') PARTICLES.triggerAura(this.x, this.y, this.facing);
  }

  // Tekme bekleme süresi
  if (this.kickCooldownTimer > 0) {
    this.kickCooldownTimer -= dt;
  }

  // 2. Hareket ve Girdiler
  if (!isFrozen && input) {
    this.handleMovementInput(dt, input);
    this.handleKickInput(dt, input);
  } else {
    // Donmuşsa sadece sürtünmeyle dur
    this.vx *= 0.85;
  }

  // 3. Fizik integrasyonu
  this.integratePhysics(dt);

  // 4. Tekme yayı ve ayak kinematiği
  this.updateKickArc(dt);

  // 5. Animasyonlar ve İfadeler
  this.updateAnimations(dt, ball);
};

// Hareket İvmesi, Frenleme ve Zıplama
Player.prototype.handleMovementInput = function(dt, input) {
  var maxSpd = CONFIG.PLAYER_MAX_SPEED;
  if (this.powerup === 'speed_boost') maxSpd *= CONFIG.POWERUP_SPEED_BOOST;

  var accel = this.onGround ? CONFIG.PLAYER_GROUND_ACCEL : (CONFIG.PLAYER_GROUND_ACCEL * CONFIG.PLAYER_AIR_ACCEL_MULT);
  var brake = this.onGround ? CONFIG.PLAYER_GROUND_BRAKE : (CONFIG.PLAYER_GROUND_BRAKE * CONFIG.PLAYER_AIR_BRAKE_MULT);

  // Yatay giriş
  var moveDir = 0;
  if (input.left) moveDir -= 1;
  if (input.right) moveDir += 1;

  if (moveDir !== 0) {
    this.vx += moveDir * accel * dt;
    this.vx = UTILS.clamp(this.vx, -maxSpd, maxSpd);
    this.walkCycle += dt * 12;
  } else {
    // Frenleme (ani duruş)
    if (this.vx > 0) {
      this.vx = Math.max(0, this.vx - brake * dt);
    } else if (this.vx < 0) {
      this.vx = Math.min(0, this.vx + brake * dt);
    }
  }

  // Zıplama Tamponu (Jump Buffer)
  if (input.jumpPressed) {
    this.jumpBufferTimer = CONFIG.PLAYER_JUMP_BUFFER;
  } else if (this.jumpBufferTimer > 0) {
    this.jumpBufferTimer -= dt;
  }

  // Coyote Time
  if (this.onGround || this.onCrossbar || this.onPlayerHead) {
    this.coyoteTimer = CONFIG.PLAYER_COYOTE_TIME;
  } else if (this.coyoteTimer > 0) {
    this.coyoteTimer -= dt;
  }

  // Zıplama Tetikleme (Coyote + Tampon)
  if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
    this.vy = CONFIG.PLAYER_JUMP_SPEED;
    this.onGround = false;
    this.onCrossbar = false;
    this.onPlayerHead = false;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.squashStretch = 1.25; // Zıplarken uzama
    if (typeof AUDIO !== 'undefined') AUDIO.playJump();
    if (typeof PARTICLES !== 'undefined') PARTICLES.createDust(this.x, CONFIG.GROUND_Y - 5, 6);
  }

  // Değişken Zıplama Yüksekliği: Tuş erken bırakılınca yukarı hız kesilir
  if (input.jumpReleased && this.vy < 0) {
    this.vy *= CONFIG.PLAYER_VARIABLE_JUMP_CUT;
  }
};

// Tekme Tetikleme
Player.prototype.handleKickInput = function(dt, input) {
  if (input.kickPressed && !this.isKicking && this.kickCooldownTimer <= 0) {
    this.isKicking = true;
    this.hasHitBallThisKick = false;
    this.kickTimer = 0;
    this.kickCooldownTimer = CONFIG.KICK_COOLDOWN;
  }
};

// Fizik İntegrasyonu (Yerçekimi, Zemin, Direk ve Sınırlar)
Player.prototype.integratePhysics = function(dt) {
  // Yerçekimi: Düşerken daha tok iniş için %15 fazla
  var grav = CONFIG.GRAVITY;
  if (this.vy > 0) {
    grav *= CONFIG.FALL_GRAVITY_MULT;
  }
  this.vy += grav * dt;

  // Konum güncellemesi
  this.x += this.vx * dt;
  this.y += this.vy * dt;

  // Zemin Çarpışması
  var headR = this.headRadius;
  if (this.powerup === 'giant_head') headR *= CONFIG.POWERUP_GIANT_HEAD;
  if (this.powerup === 'mini_rival') headR *= CONFIG.POWERUP_MINI_RIVAL;

  var groundLimit = CONFIG.GROUND_Y - headR - this.bodyRadius;

  // Üst direkte durma kontrolü
  var crossbars = FIELD.getCrossbars();
  var landedOnBar = false;

  for (var b = 0; b < crossbars.length; b++) {
    var bar = crossbars[b];
    var barTopY = bar.y1 - bar.r;
    var playerBottomY = this.y + headR + this.bodyRadius;

    // Oyuncu direğin üstüne iniyor mu?
    if (this.x >= bar.x1 && this.x <= bar.x2 && this.vy >= 0) {
      if (playerBottomY >= barTopY && (playerBottomY - this.vy * dt) <= barTopY + 12) {
        this.y = barTopY - headR - this.bodyRadius;
        this.vy = 0;
        this.onCrossbar = true;
        this.onGround = true;
        landedOnBar = true;
        break;
      }
    }
  }

  if (!landedOnBar) {
    this.onCrossbar = false;
    if (this.y >= groundLimit) {
      this.y = groundLimit;
      if (this.vy > 100) {
        this.squashStretch = 0.82; // İnişte basılma
        if (typeof PARTICLES !== 'undefined' && this.vy > 400) {
          PARTICLES.createDust(this.x, CONFIG.GROUND_Y - 5, 8);
        }
      }
      this.vy = 0;
      this.onGround = true;
    } else {
      this.onGround = false;
    }
  }

  // Ekran Duvarları ve Kale İçi Sınırlandırması
  this.clampBounds();
};

// Sınır ve Zemin Kısıtlaması (çarpışma çözücü sonrası da çağrılır)
Player.prototype.clampBounds = function() {
  var headR = this.getEffectiveHeadRadius();
  var groundLimit = CONFIG.GROUND_Y - headR - this.bodyRadius;

  if (this.y > groundLimit) {
    this.y = groundLimit;
    if (this.vy > 0) this.vy = 0;
  }

  var minX, maxX;
  if (this.isLeft) {
    minX = FIELD.leftGoal.x2 - this.bodyRadius * 0.5; // ~75
    maxX = FIELD.rightGoal.x1 - headR;                // 1185 - r
  } else {
    minX = FIELD.leftGoal.x2 + headR;                 // 95 + r
    maxX = FIELD.rightGoal.x1 + this.bodyRadius * 0.5;// ~1205
  }

  this.x = UTILS.clamp(this.x, minX, maxX);

  // Tavan sınırı
  if (this.y - headR < 10) {
    this.y = 10 + headR;
    this.vy = Math.max(0, this.vy);
  }
};

// Ayak Kinematiği ve Vuruş Yayı (0.18s ileri-yukarı, 0.12s geri)
Player.prototype.updateKickArc = function(dt) {
  var headR = this.headRadius;
  if (this.powerup === 'giant_head') headR *= CONFIG.POWERUP_GIANT_HEAD;
  if (this.powerup === 'mini_rival') headR *= CONFIG.POWERUP_MINI_RIVAL;

  var baseFootX = this.x + this.facing * 16;
  var baseFootY = this.y + headR * 0.75 + this.bodyRadius * 0.6;

  var prevFootX = this.footX;
  var prevFootY = this.footY;

  if (this.isKicking) {
    this.kickTimer += dt;
    var totalKickDur = CONFIG.KICK_DURATION + CONFIG.KICK_RETURN_DURATION;

    if (this.kickTimer <= CONFIG.KICK_DURATION) {
      // İleri - Yukarı savurma (0 -> 1)
      var progress = this.kickTimer / CONFIG.KICK_DURATION;
      var ease = UTILS.easeOutQuad(progress);
      // Ayak yayı: öne 42 px, yukarı 32 px
      this.footX = baseFootX + this.facing * (ease * 44);
      this.footY = baseFootY - Math.sin(progress * Math.PI * 0.7) * 36;
      this.footAngle = this.facing * (progress * 1.2);
    } else if (this.kickTimer <= totalKickDur) {
      // Geri çekilme (1 -> 0)
      var returnProgress = (this.kickTimer - CONFIG.KICK_DURATION) / CONFIG.KICK_RETURN_DURATION;
      var returnEase = 1 - UTILS.easeInOutQuad(returnProgress);
      this.footX = baseFootX + this.facing * (returnEase * 44);
      this.footY = baseFootY - Math.sin(returnEase * Math.PI * 0.7) * 36;
      this.footAngle = this.facing * (returnEase * 1.2);
    } else {
      this.isKicking = false;
      this.kickTimer = 0;
      this.footX = baseFootX;
      this.footY = baseFootY;
      this.footAngle = 0;
    }
  } else {
    // Yürüme sallantısı (hız sıfırlandığında yumuşakça merkeze döner)
    var speedFactor = UTILS.clamp(Math.abs(this.vx) / CONFIG.PLAYER_MAX_SPEED, 0, 1);
    var walkOffset = Math.sin(this.walkCycle) * 6 * speedFactor;
    this.footX = UTILS.lerp(this.footX, baseFootX + walkOffset, Math.min(1, dt * 28));
    this.footY = UTILS.lerp(this.footY, baseFootY, Math.min(1, dt * 28));
    this.footAngle = UTILS.lerp(this.footAngle, 0, Math.min(1, dt * 28));
  }

  // Ayağın anlık hız vektörü
  this.footVx = (this.footX - prevFootX) / Math.max(dt, 0.001);
  this.footVy = (this.footY - prevFootY) / Math.max(dt, 0.001);
};

// Animasyonlar (Squash/stretch, Göz kırpma, Top takibi)
Player.prototype.updateAnimations = function(dt, ball) {
  // Squash/stretch toparlanması
  this.squashStretch = UTILS.lerp(this.squashStretch, 1.0, dt * 10);

  // Yürüme bobbing yumuşak geçişi
  var isMovingOnGround = this.onGround && Math.abs(this.vx) > 15;
  var targetBob = isMovingOnGround ? Math.abs(Math.sin(this.walkCycle)) * 3.5 : 0;
  this.bobOffset = UTILS.lerp(this.bobOffset, targetBob, Math.min(1, dt * 16));

  // Göz kırpma sayacı
  this.blinkTimer -= dt;
  if (this.blinkTimer <= 0) {
    this.isBlinking = true;
    if (this.blinkTimer <= -0.15) {
      this.isBlinking = false;
      this.blinkTimer = 2.5 + Math.random() * 3.5;
    }
  }

  // Gol sevinci animasyon zamanlayıcısı
  if (this.celebrationTimer > 0) {
    this.celebrationTimer -= dt;
    if (this.celebrationType === 'slide' && this.onGround && typeof PARTICLES !== 'undefined' && Math.random() < 0.35) {
      PARTICLES.createGrass(this.x - this.facing * 12, CONFIG.GROUND_Y - 4, 2);
    }
    if (this.celebrationTimer <= 0) {
      this.celebrationTimer = 0;
      this.celebrationType = null;
    }
  }

  // İfade zamanlayıcısı
  if (this.expressionTimer > 0) {
    this.expressionTimer -= dt;
    if (this.expressionTimer <= 0 && this.expression !== 'dizzy') {
      this.expression = 'normal';
    }
  } else if (ball) {
    // Top çok yakınsa odaklanmış ifade
    var dToBall = UTILS.dist(this.x, this.y, ball.x, ball.y);
    if (dToBall < 180) {
      this.expression = 'focused';
    } else if (this.expression === 'focused') {
      this.expression = 'normal';
    }
  }
};

Player.prototype.setExpression = function(expr, duration) {
  this.expression = expr;
  this.expressionTimer = duration || 2.0;
};

Player.prototype.triggerCelebration = function(type) {
  this.celebrationType = type;
  this.celebrationTimer = 0.9;
  this.setExpression('happy', 2.2);

  if (type === 'flip') {
    this.vy = -640;
    this.onGround = false;
    this.squashStretch = 1.18;
    if (typeof AUDIO !== 'undefined') AUDIO.playJump();
    if (typeof PARTICLES !== 'undefined') PARTICLES.createSparks(this.x, this.y, 10);
  } else if (type === 'dance') {
    if (this.onGround) {
      this.vy = -380;
      this.onGround = false;
    }
    if (typeof PARTICLES !== 'undefined') PARTICLES.createFloatingText('🕺 OLEEY!', this.x, this.y - 65, '#2ecc71');
  } else if (type === 'slide') {
    this.vx = this.facing * 420;
    this.squashStretch = 0.85;
    if (typeof PARTICLES !== 'undefined') {
      PARTICLES.createGrass(this.x, CONFIG.GROUND_Y - 6, 10);
      PARTICLES.createFloatingText('⚡ SIUUU!', this.x, this.y - 65, '#f1c40f');
    }
  } else if (type === 'siu') {
    this.vy = -660;
    this.onGround = false;
    this.squashStretch = 1.2;
    if (typeof AUDIO !== 'undefined') AUDIO.playJump();
    if (typeof PARTICLES !== 'undefined') {
      PARTICLES.createSparks(this.x, this.y, 12);
      PARTICLES.createFloatingText('🏆 SİUUU!', this.x, this.y - 72, '#facc15');
    }
  } else if (type === 'knee_slide') {
    this.vx = this.facing * 360;
    this.squashStretch = 0.82;
    if (typeof PARTICLES !== 'undefined') {
      PARTICLES.createGrass(this.x, CONFIG.GROUND_Y - 6, 12);
      PARTICLES.createFloatingText('🔥 DİZ KAYMASI!', this.x, this.y - 68, '#fb923c');
    }
  }
};
