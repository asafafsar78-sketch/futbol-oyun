/* =============================================================================
   KAFA KAFAYA - ÇARPIŞMA ÇÖZÜCÜ, CCD, KAFA, TEKME VE SIKIŞMA ÖNLEME
   Darbe mekaniği, kafa üstünde durma, tatlı nokta vuruşu ve hit-stop
   ============================================================================= */

var PHYSICS = {
  hitStopTimer: 0, // Hit-stop (ekran donması) süresi

  // Ana fizik adımı: 2-3 iterasyonlu çözücü
  step: function (dt, ball, p1, p2, inputP1, inputP2) {
    // Hit-stop aktifse fizik saati donar (iki oyuncu için de adil); titreme olmaması için prev konumları eşitle
    if (this.hitStopTimer > 0) {
      this.hitStopTimer -= dt;
      if (ball && ball.syncPrev) ball.syncPrev();
      if (p1 && p1.syncPrev) p1.syncPrev();
      if (p2 && p2.syncPrev) p2.syncPrev();
      return;
    }

    // 1. Oyuncuların güncellenmesi
    if (p1) p1.update(dt, inputP1, ball);
    if (p2) p2.update(dt, inputP2, ball);

    // 2. Topun güncellenmesi (kendi içinde sub-stepping uygular)
    if (ball) ball.update(dt);

    // 3. Çoklu iterasyon ile sıkışma ve temas çözümü (2 iterasyon)
    var iterations = 2;
    for (var iter = 0; iter < iterations; iter++) {
      var stepDt = (iter === 0) ? dt : 0;
      if (p1 && p2) {
        if (p1.suspendedTimer <= 0 && p2.suspendedTimer <= 0) {
          this.resolvePlayerPlayer(p1, p2, stepDt);
        }
        if (iter === 0) {
          this.checkFoul(p1, p2, ball);
          this.checkFoul(p2, p1, ball);
        }
        if (p1.clampBounds) p1.clampBounds();
        if (p2.clampBounds) p2.clampBounds();
      }
      if (ball && p1 && p1.suspendedTimer <= 0) {
        this.resolveBallPlayer(ball, p1, dt);
      }
      if (ball && p2 && p2.suspendedTimer <= 0) {
        this.resolveBallPlayer(ball, p2, dt);
      }
      if (ball && p1 && p2) {
        this.checkBallPinch(ball, p1, p2, stepDt);
      }
      if (ball) {
        ball.resolveWallAndCeiling();
        ball.resolveGround(dt);
        ball.resolveCrossbars();
        ball.checkGoal();
      }
    }

    // Topla oynama yüzdesi istatistiği
    if (ball && p1 && p2) {
      var d1 = UTILS.distSq(ball.x, ball.y, p1.x, p1.y);
      var d2 = UTILS.distSq(ball.x, ball.y, p2.x, p2.y);
      if (d1 < d2 && d1 < 36000) {
        p1.stats.possessionSteps++;
      } else if (d2 < 36000) {
        p2.stats.possessionSteps++;
      }
    }
  },

  // Top yokken rakibe sürekli tekme vurma faulü -> Sarı kart / 2 sarı kartta 5 sn oyun dışı
  checkFoul: function (attacker, defender, ball) {
    if (!attacker || !defender || !ball) return;
    if (attacker.suspendedTimer > 0 || defender.suspendedTimer > 0) return;
    if (!attacker.isKicking || attacker.foulHitCooldown > 0) return;

    // Top her iki oyuncudan da uzaksa ("top yokken")
    var ballNearAttacker = UTILS.distSq(ball.x, ball.y, attacker.x, attacker.y) < 135 * 135;
    var ballNearDefender = UTILS.distSq(ball.x, ball.y, defender.x, defender.y) < 135 * 135;
    if (ballNearAttacker || ballNearDefender) return;

    var ha = attacker.getHitboxes();
    var hd = defender.getHitboxes();
    var hitHead = UTILS.checkCircleCircle(ha.foot.x, ha.foot.y, ha.foot.r, hd.head.x, hd.head.y, hd.head.r);
    var hitBody = UTILS.checkCircleCircle(ha.foot.x, ha.foot.y, ha.foot.r, hd.body.x, hd.body.y, hd.body.r);
    if (!hitHead.collided && !hitBody.collided) return;

    attacker.foulHitCooldown = 0.40;
    defender.vx += attacker.facing * 240;
    defender.vy = Math.min(defender.vy, -150);
    if (typeof PARTICLES !== 'undefined') {
      PARTICLES.createSparks(ha.foot.x, ha.foot.y, 8);
    }

    attacker.foulMeter += 1;
    if (attacker.foulMeter >= 2) {
      attacker.foulMeter = 0;
      attacker.yellowCards += 1;
      if (typeof AUDIO !== 'undefined') AUDIO.playWhistle(false);

      if (attacker.yellowCards >= 2) {
        attacker.suspendedTimer = 5.0;
        attacker.isKicking = false;
        if (typeof PARTICLES !== 'undefined') {
          PARTICLES.createFloatingText('🟥 2. SARI KART! 5 SN OYUN DIŞI!', attacker.x, attacker.y - 78, '#ef4444');
          PARTICLES.triggerShake(8, 0.25);
        }
      } else {
        if (typeof PARTICLES !== 'undefined') {
          PARTICLES.createFloatingText('🟨 SARI KART! (' + attacker.name + ')', attacker.x, attacker.y - 75, '#facc15');
        }
      }
    } else {
      if (typeof PARTICLES !== 'undefined') {
        PARTICLES.createFloatingText('⚠️ FAUL UYARISI!', attacker.x, attacker.y - 60, '#fb923c');
      }
    }
  },

  // 1. Oyuncu - Oyuncu Çarpışması
  // İtme, yavaşlama ve kafa üstünde durma/zıplama
  resolvePlayerPlayer: function (p1, p2, dt) {
    var h1 = p1.getHitboxes();
    var h2 = p2.getHitboxes();

    var dx = p2.x - p1.x;
    var dy = p2.y - p1.y;

    // Kafa üstünde durma kontrolü (P1 gerçekten P2'nin kafasının üstündeyse)
    var headStandDist = h1.head.r + h2.head.r;
    var verticalOverlap = p2.y - p1.y; // Pozitifse P1 yukarıda

    if (Math.abs(dx) < h2.head.r * 0.82) {
      // P1 P2'nin kafasının üstünde
      if (verticalOverlap >= headStandDist * 0.65 && verticalOverlap < headStandDist * 1.05 && p1.vy >= 0) {
        p1.y = p2.y - headStandDist + 2;
        p1.vy = 0;
        p1.onGround = true;
        p1.onPlayerHead = true;
        p2.onPlayerHead = false;
        p1.headStandTimer += dt;

        // 0.6 sn sonra yana kaydır
        if (p1.headStandTimer > CONFIG.PLAYER_HEAD_STAND_TIME) {
          p1.vx += (p1.x < p2.x ? -1 : 1) * 140 * dt * 10;
        }
        return;
      }
      // P2 P1'in kafasının üstünde
      else if (verticalOverlap <= -headStandDist * 0.65 && Math.abs(verticalOverlap) < headStandDist * 1.05 && p2.vy >= 0) {
        p2.y = p1.y - headStandDist + 2;
        p2.vy = 0;
        p2.onGround = true;
        p2.onPlayerHead = true;
        p1.onPlayerHead = false;
        p2.headStandTimer += dt;

        if (p2.headStandTimer > CONFIG.PLAYER_HEAD_STAND_TIME) {
          p2.vx += (p2.x < p1.x ? -1 : 1) * 140 * dt * 10;
        }
        return;
      }
    }

    p1.onPlayerHead = false;
    p2.onPlayerHead = false;
    p1.headStandTimer = 0;
    p2.headStandTimer = 0;

    // Kafa / Gövde yatay çarpışma ve itme (kafa yarıçapını esas alarak örtüşmeyi önle)
    var minDist = (h1.head.r + h2.head.r) * 0.85;
    var dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < minDist) {
      var nx = dist > 0.001 ? (dx / dist) : (p1.x <= p2.x ? 1 : -1);
      var overlap = minDist - dist;

      // Yan yana dururken yatay ayır
      if (Math.abs(dy) < headStandDist * 0.65) {
        var horizDir = dx >= 0 ? 1 : -1;
        var horizOverlap = minDist - Math.abs(dx);
        if (horizOverlap > 0) {
          p1.x -= horizDir * horizOverlap * 0.5;
          p2.x += horizDir * horizOverlap * 0.5;
        }
      } else {
        p1.x -= nx * overlap * 0.5;
        p2.x += nx * overlap * 0.5;
      }

      // İtilen tarafın %40 yavaşlaması
      var relVx = p1.vx - p2.vx;
      if (relVx * nx > 0) {
        p1.vx -= relVx * CONFIG.PLAYER_PUSH_SLOWDOWN;
        p2.vx += relVx * CONFIG.PLAYER_PUSH_SLOWDOWN;
      }
    }
  },

  // 2. Top - Oyuncu Çarpışmaları (Kafa, Gövde ve Ayak/Tekme)
  resolveBallPlayer: function (ball, player, dt) {
    var hb = player.getHitboxes();

    // --- A. AYAK / TEKME ÇARPIŞMASI ---
    this.resolveBallFoot(ball, player, hb.foot);

    // --- B. KAFA VURUŞU ÇARPIŞMASI ---
    this.resolveBallHead(ball, player, hb.head);

    // --- C. GÖVDE ÇARPIŞMASI ---
    this.resolveBallBody(ball, player, hb.body);
  },

  // Kafa Vuruşu Mekaniği
  resolveBallHead: function (ball, player, head) {
    var hit = UTILS.checkCircleCircle(head.x, head.y, head.r, ball.x, ball.y, ball.radius);
    if (!hit.collided) return;

    // 1. Pozisyon düzeltmesi (%100 + küçük slop)
    ball.x += hit.nx * (hit.depth + 0.1);
    ball.y += hit.ny * (hit.depth + 0.1);

    // 2. Bağıl hız: Topun oyuncuya göre bağıl hızı
    var relVx = ball.vx - player.vx;
    var relVy = ball.vy - player.vy;
    var dot = relVx * hit.nx + relVy * hit.ny;

    // Top kafaya doğru yaklaşıyorsa yansıt
    if (dot < 0) {
      var rest = CONFIG.HEAD_RESTITUTION;
      var newRelVx = relVx - (1 + rest) * dot * hit.nx;
      var newRelVy = relVy - (1 + rest) * dot * hit.ny;

      // Oyuncunun hızını ekle (%85 transfer)
      ball.vx = newRelVx + player.vx * CONFIG.HEAD_VELOCITY_TRANSFER;
      ball.vy = newRelVy + player.vy * CONFIG.HEAD_VELOCITY_TRANSFER;

      // Zıplarken yukarı giden kafa ekstra yukarı-ileri iter
      if (player.vy < -100) {
        ball.vy += player.vy * 0.45;
        ball.vx += player.facing * 180;
      }

      // Kafanın tam tepesinde durgun temasta kafada sektirme (dribbling)
      // Temas normali yukarıya çok yakınsa ve oyuncu neredeyse duruyorsa
      if (Math.abs(hit.nx) < 0.35 && hit.ny < -0.7 && Math.abs(player.vx) < 45) {
        ball.vx *= CONFIG.HEAD_TOP_DAMP_X; // Yatay hızı %50 sönümle
        if (Math.abs(ball.vy) < 220) {
          ball.vy = -300; // Tatlı hafif zıplama
        }
      }

      // Teğetsel dönüş aktarımı
      var tx = -hit.ny;
      var ty = hit.nx;
      var tDot = relVx * tx + relVy * ty;
      ball.spin += tDot * 0.03;

      // İstatistik ve ses
      ball.lastTouchedPlayer = player.isLeft ? 1 : 2;
      player.stats.headHits++;
      player.stats.shots++;

      var hitSpeed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
      if (hitSpeed > player.stats.hardestShot) {
        player.stats.hardestShot = hitSpeed;
      }

      // Süper top etkinse
      if (player.superActive) {
        this.triggerSuperShot(ball, player);
      }

      if (typeof AUDIO !== 'undefined') AUDIO.playHeadHit(hitSpeed);
      if (typeof PARTICLES !== 'undefined') {
        PARTICLES.createGrass(ball.x, ball.y, 4);
      }
    }
  },

  // Gövde Çarpışması
  resolveBallBody: function (ball, player, body) {
    var hit = UTILS.checkCircleCircle(body.x, body.y, body.r, ball.x, ball.y, ball.radius);
    if (!hit.collided) return;

    ball.x += hit.nx * (hit.depth + 0.1);
    ball.y += hit.ny * (hit.depth + 0.1);

    var dot = ball.vx * hit.nx + ball.vy * hit.ny;
    if (dot < 0) {
      ball.vx -= 1.4 * dot * hit.nx;
      ball.vy -= 1.4 * dot * hit.ny;
      ball.vx += player.vx * 0.4;
      ball.lastTouchedPlayer = player.isLeft ? 1 : 2;
    }
  },

  // Tekme Mekaniği (Tatlı nokta, Vole, Açı, Hız)
  resolveBallFoot: function (ball, player, foot) {
    var hit = UTILS.checkCircleCircle(foot.x, foot.y, foot.r, ball.x, ball.y, ball.radius);
    if (!hit.collided) return;

    // Top ayak ile oyuncu gövdesi arasına sıkışmışsa gövdenin dışına it
    var toPlayerX = ball.x - player.x;
    if (toPlayerX * player.facing < 0) {
      ball.x = player.x + player.facing * (player.bodyRadius + ball.radius + 2);
    } else {
      ball.x += hit.nx * (hit.depth + 0.05);
      ball.y += hit.ny * (hit.depth + 0.05);
    }

    // Pasif ayak teması (şut tuşuna basılmıyorsa yumuşak top sürme / sektirme)
    if (!player.isKicking || player.hasHitBallThisKick) {
      var relVx = ball.vx - player.vx;
      var relVy = ball.vy - player.vy;
      var dot = relVx * hit.nx + relVy * hit.ny;
      if (dot < 0) {
        ball.vx -= 1.5 * dot * hit.nx;
        ball.vy -= 1.5 * dot * hit.ny;
        ball.vx += player.vx * 0.65;
        if (!player.isKicking && Math.abs(player.vx) > 40) {
          ball.vx += player.facing * 80;
          if (ball.vy > -60) ball.vy = -120;
        }
        ball.lastTouchedPlayer = player.isLeft ? 1 : 2;
      }
      return;
    }

    player.hasHitBallThisKick = true;
    var kickProgress = player.kickTimer / CONFIG.KICK_DURATION;
    var isSweetSpot = (kickProgress >= 0.35 && kickProgress <= 0.85);
    var isVolley = (!player.onGround && ball.y < CONFIG.GROUND_Y - 60);

    // Hedef vuruş hızı
    var shotSpeed = isSweetSpot ? CONFIG.KICK_SWEET_SPEED : CONFIG.KICK_NORMAL_SPEED;

    if (isVolley) {
      shotSpeed *= 1.15; // Vole vuruşu daha sert
    }

    // Koşarken çekilen şuta oyuncu hızının %50'si eklenir
    shotSpeed += Math.max(0, player.vx * player.facing) * CONFIG.KICK_PLAYER_VEL_TRANSFER;

    // Şut açısı hesaplama (rakip kaleye doğru 25-40° yukarı)
    var angleDeg;
    if (isSweetSpot) {
      angleDeg = UTILS.lerp(CONFIG.KICK_ANGLE_SWEET_MIN, CONFIG.KICK_ANGLE_SWEET_MAX, Math.random());
    } else {
      angleDeg = isVolley ? 20 : 42;
    }

    var angleRad = UTILS.degToRad(angleDeg);
    var targetVx = player.facing * Math.cos(angleRad) * shotSpeed;
    var targetVy = -Math.sin(angleRad) * shotSpeed;

    ball.vx = targetVx;
    ball.vy = targetVy;
    ball.spin = -player.facing * (shotSpeed * 0.025); // Dengeli falso

    ball.lastTouchedPlayer = player.isLeft ? 1 : 2;
    player.stats.shots++;

    if (shotSpeed > player.stats.hardestShot) {
      player.stats.hardestShot = shotSpeed;
    }

    // Süper Şut Kontrolü
    if (player.superActive) {
      this.triggerSuperShot(ball, player);
    }

    // Sert vuruşta 40 ms hit-stop ve ekran sarsıntısı
    if (shotSpeed >= 950) {
      this.hitStopTimer = CONFIG.HIT_STOP_DURATION;
      if (typeof PARTICLES !== 'undefined') {
        PARTICLES.triggerShake(5, 0.15);
        PARTICLES.createKickLines(foot.x, foot.y, player.facing);
      }
    }

    if (typeof AUDIO !== 'undefined') AUDIO.playKick(shotSpeed);
    if (typeof PARTICLES !== 'undefined') {
      PARTICLES.createGrass(foot.x, foot.y, 6);
    }
  },

  // Süper Şut Tetikleme
  triggerSuperShot: function (ball, player) {
    player.superActive = false;
    ball.isSuperBall = true;
    ball.superTimer = CONFIG.SUPER_ANTI_GRAVITY_TIME;
    ball.vx = player.facing * CONFIG.SUPER_SHOT_SPEED;
    ball.vy = -60; // Düz gider

    if (typeof AUDIO !== 'undefined') AUDIO.playSuperShot();
    if (typeof PARTICLES !== 'undefined') {
      PARTICLES.triggerShake(9, 0.3);
      PARTICLES.createFireExplosion(ball.x, ball.y);
    }
  },

  // İki oyuncu baş başa geldiğinde veya top aralarında sıkıştığında rastgele açıya fırlatma
  checkBallPinch: function (ball, p1, p2, dt) {
    var d1 = UTILS.dist(ball.x, ball.y, p1.x, p1.y);
    var d2 = UTILS.dist(ball.x, ball.y, p2.x, p2.y);
    var pDist = UTILS.dist(p1.x, p1.y, p2.x, p2.y);

    // Karakterler baş başa gelip topu aralarına aldıklarında
    if (d1 < 95 && d2 < 95 && pDist < 135) {
      ball.stuckTimer += dt;
      var triggerTime = (pDist < 100 && d1 < 78 && d2 < 78) ? 0.14 : 0.28;
      if (ball.stuckTimer >= triggerTime) {
        var goRight = Math.random() < 0.5;
        var deg = goRight ? (22 + Math.random() * 52) : (106 + Math.random() * 52);
        var rad = UTILS.degToRad(deg);
        var launchSpeed = 760 + Math.random() * 340;

        ball.y = Math.min(ball.y, Math.min(p1.y, p2.y) - p1.headRadius - ball.radius - 4);
        ball.vx = Math.cos(rad) * launchSpeed;
        ball.vy = -Math.sin(rad) * launchSpeed;
        ball.spin = (Math.random() - 0.5) * 32;
        ball.stuckTimer = 0;

        if (typeof AUDIO !== 'undefined') AUDIO.playHeadHit(launchSpeed);
        if (typeof PARTICLES !== 'undefined') {
          PARTICLES.createDust(ball.x, ball.y, 8);
          PARTICLES.createSparks(ball.x, ball.y, 8);
        }
      }
    } else {
      ball.stuckTimer = 0;
    }
  }
};
