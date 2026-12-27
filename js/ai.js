/* =============================================================================
   KAFA KAFAYA - YAPAY ZEKA (YZ) RAKİP KONTROLÜ
   Her iki taraf (P1 veya P2) için 3 zorluk seviyesi: Kolay, Orta, Zor
   ============================================================================= */

var AI = {
  state: {
    p1: { timer: 0, jumpCd: 0, stuckTimer: 0, cachedTargetX: 320, moveDir: 0 },
    p2: { timer: 0, jumpCd: 0, stuckTimer: 0, cachedTargetX: 960, moveDir: 0 }
  },

  reset: function() {
    this.state.p1 = { timer: 0, jumpCd: 0, stuckTimer: 0, cachedTargetX: 320, moveDir: 0 };
    this.state.p2 = { timer: 0, jumpCd: 0, stuckTimer: 0, cachedTargetX: 960, moveDir: 0 };
  },

  // Topun ilerideki tahmini X konumu (duvar sekmesi dahil)
  _predictBallX: function(ball, lookAhead) {
    var x = ball.x + ball.vx * lookAhead;
    var minX = 105;
    var maxX = CONFIG.CANVAS_WIDTH - 105;
    if (x < minX) x = minX + (minX - x) * 0.7;
    if (x > maxX) x = maxX - (x - maxX) * 0.7;
    return UTILS.clamp(x, minX, maxX);
  },

  getInput: function(player, opponent, ball, mode, dt) {
    var empty = {
      left: false, right: false,
      jump: false, jumpPressed: false, jumpReleased: false,
      kick: false, kickPressed: false, superPressed: false
    };
    if (!player || !ball || mode === 'human') return empty;

    var st = player.isLeft ? this.state.p1 : this.state.p2;
    var attackDir = player.isLeft ? 1 : -1;
    var ownGoalX = player.isLeft ? FIELD.leftGoal.x2 : FIELD.rightGoal.x1;

    // 3 Zorluk Profili: Kolay, Orta, Zor
    var cfg = {
      reaction: 0.08,
      lookAhead: 0.22,
      deadzone: 14,
      kickChance: 0.85,
      jumpChance: 0.78,
      superChance: 0.70,
      aggression: 0.82
    };
    if (mode === 'ai_easy') {
      cfg = {
        reaction: 0.22,
        lookAhead: 0.10,
        deadzone: 32,
        kickChance: 0.42,
        jumpChance: 0.40,
        superChance: 0.30,
        aggression: 0.45
      };
    } else if (mode === 'ai_hard') {
      cfg = {
        reaction: 0.025,
        lookAhead: 0.30,
        deadzone: 6,
        kickChance: 0.98,
        jumpChance: 0.96,
        superChance: 0.96,
        aggression: 1.0
      };
    }

    st.timer -= dt;
    if (st.jumpCd > 0) st.jumpCd -= dt;

    // Baş başa sıkışma tespiti
    if (opponent && Math.abs(opponent.x - player.x) < 105 && Math.abs(ball.x - player.x) < 100) {
      st.stuckTimer += dt;
    } else {
      st.stuckTimer = 0;
    }

    var predX = this._predictBallX(ball, cfg.lookAhead);

    if (st.timer <= 0) {
      st.timer = cfg.reaction;

      var ballBehind = (ball.x - player.x) * attackDir < -16;
      var ballDanger = (ball.x - ownGoalX) * attackDir < 260;

      if (ballBehind) {
        // Kendi kalesi tarafına geçip topu temizle
        var safeBack = ball.x - attackDir * 70;
        st.cachedTargetX = player.isLeft
          ? Math.max(ownGoalX + 18, safeBack)
          : Math.min(ownGoalX - 18, safeBack);
      } else if (ballDanger && ball.vx * attackDir < -70) {
        // Kaleye gelen tehlikeli topu karşıla
        st.cachedTargetX = predX - attackDir * 24;
      } else if (mode === 'ai_easy' && (ball.x - ownGoalX) * attackDir > 720) {
        // Kolay modda rakip yarı sahaya çok derin baskı yapma
        st.cachedTargetX = player.isLeft ? 480 : 800;
      } else {
        // Saldırı: Topun gerisinde pozisyon al
        var offset = (mode === 'ai_hard') ? 28 : 42;
        st.cachedTargetX = predX - attackDir * offset;
      }

      var dxTarget = st.cachedTargetX - player.x;
      if (dxTarget > cfg.deadzone) st.moveDir = 1;
      else if (dxTarget < -cfg.deadzone) st.moveDir = -1;
      else st.moveDir = 0;
    }

    var left = (st.moveDir === -1);
    var right = (st.moveDir === 1);

    // Zıplama kararı
    var jumpPressed = false;
    if (st.jumpCd <= 0 && (player.onGround || player.onCrossbar || player.onPlayerHead)) {
      var distToBallX = Math.abs(predX - player.x);
      var ballHighInReach = (ball.y < player.y - 30 && ball.y > 150 && distToBallX < 85);
      var ballBehindHigh = ((ball.x - player.x) * attackDir < -10 && (ball.x - ownGoalX) * attackDir < 230 && Math.abs(ball.x - player.x) < 95);
      var headerChance = (ball.vy > 40 && ball.y < player.y - 8 && distToBallX < 68);
      var breakStuck = (st.stuckTimer > 0.40);

      if ((ballHighInReach || ballBehindHigh || headerChance || breakStuck) && Math.random() < cfg.jumpChance) {
        jumpPressed = true;
        st.jumpCd = (mode === 'ai_hard') ? 0.22 : (mode === 'ai_easy' ? 0.55 : 0.36);
      }
    }

    // Şut kararı
    var kickPressed = false;
    if (!player.isKicking && player.kickCooldownTimer <= 0) {
      var relBallX = (ball.x - player.x) * attackDir;
      var inKickHoriz = (relBallX >= -6 && relBallX <= 74);
      var inKickVert = (ball.y >= player.y - 20 && ball.y <= CONFIG.GROUND_Y + 12);
      if (inKickHoriz && inKickVert && Math.random() < cfg.kickChance) {
        kickPressed = true;
      }
    }

    // Süper güç kararı
    var superPressed = false;
    if (player.superCharge >= 100 && !player.superActive) {
      var relSuperX = (ball.x - player.x) * attackDir;
      var clearShot = !opponent || ((opponent.x - player.x) * attackDir < 0 || Math.abs(opponent.y - player.y) > 75);
      if (relSuperX > 0 && relSuperX < 95 && Math.abs(ball.y - player.y) < 95 && (mode !== 'ai_hard' || clearShot) && Math.random() < cfg.superChance) {
        superPressed = true;
      }
    }

    return {
      left: left,
      right: right,
      jump: jumpPressed,
      jumpPressed: jumpPressed,
      jumpReleased: false,
      kick: kickPressed,
      kickPressed: kickPressed,
      superPressed: superPressed
    };
  }
};
