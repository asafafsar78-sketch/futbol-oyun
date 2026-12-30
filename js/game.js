/* =============================================================================
   KAFA KAFAYA - MAÇ AKIŞI, KURALLAR, SERİ VE DURUM MAKİNESİ
   Geri sayım (3-2-1), gol kutlaması, altın gol, maç sonu ve rövanş
   ============================================================================= */

var GAME = {
  state: 'menu', // 'menu' | 'countdown' | 'playing' | 'goal_celebration' | 'replay' | 'match_over'
  paused: false,

  // Nesneler
  ball: null,
  p1: null,
  p2: null,

  // Skor ve Kurallar
  scoreP1: 0,
  scoreP2: 0,
  p1Control: 'human',
  p2Control: 'human',
  targetScore: 5,
  timeLimit: 0,
  timeRemaining: 0,
  isGoldenGoal: false,

  // Sayaçlar
  countdownTimer: 3.0,
  celebrationTimer: 0,
  matchOverTimer: 0,
  matchOverZoom: 1.0,
  matchOverWinner: null,
  matchOverUiShown: false,
  concedingPlayerId: null,

  // Son Maç Sonucu Özeti
  lastMatchResult: null,

  init: function () {
    this.ball = new Ball();
    this.p1 = new Player('p1', true);
    this.p2 = new Player('p2', false);
  },

  // Yeni Maç Başlatma
  startMatch: function (setup) {
    var chars = CHARACTERS.list;
    var p1Idx = UTILS.clamp(setup.p1CharIndex || 0, 0, chars.length - 1);
    var p2Idx = UTILS.clamp(setup.p2CharIndex || 1, 0, chars.length - 1);
    this.p1.name = setup.p1Name;
    this.p2.name = setup.p2Name;
    this.p1Control = setup.p1Control || 'human';
    this.p2Control = setup.p2Control || 'human';
    this.p1.teamName = setup.p1Team || 'Ev Sahibi';
    this.p2.teamName = setup.p2Team || 'Deplasman';
    this.p1.characterId = (chars[p1Idx] || chars[0]).id;
    this.p2.characterId = (chars[p2Idx] || chars[0]).id;
    this.p1.jerseyId = (typeof SHOP !== 'undefined') ? SHOP.data.equipped.p1.jersey : 'default';
    this.p1.hatId = (typeof SHOP !== 'undefined') ? SHOP.data.equipped.p1.hat : 'none';
    this.p2.jerseyId = (typeof SHOP !== 'undefined') ? SHOP.data.equipped.p2.jersey : 'default';
    this.p2.hatId = (typeof SHOP !== 'undefined') ? SHOP.data.equipped.p2.hat : 'none';

    this.targetScore = setup.targetScore || 5;
    this.timeLimit = setup.timeLimit || 0;
    this.timeRemaining = this.timeLimit;
    this.isGoldenGoal = false;

    this.scoreP1 = 0;
    this.scoreP2 = 0;
    this.paused = false;

    FIELD.setTheme(setup.theme);
    POWERUPS.enabled = setup.powerupsEnabled;
    POWERUPS.reset();

    // Oyuncuları ve topu sıfırla
    this.p1.reset(320);
    this.p2.reset(960);
    this.ball.reset(CONFIG.CANVAS_WIDTH / 2, 200, 0, 80);

    REPLAY.stop();
    PARTICLES.reset();
    if (typeof AI !== 'undefined') AI.reset();

    // 3-2-1 Geri sayımına geç
    this.state = 'countdown';
    this.countdownTimer = CONFIG.COUNTDOWN_DURATION;
    this.matchOverTimer = 0;
    this.matchOverZoom = 1.0;
    this.matchOverWinner = null;
    this.matchOverUiShown = false;
    UI.setScreen('game');

    if (typeof AUDIO !== 'undefined') AUDIO.playWhistle(false);
  },

  // Rövanş / Yeniden Başlatma
  restartMatch: function () {
    this.startMatch(UI.setup);
  },

  // Duraklatma / Devam
  togglePause: function () {
    if (this.state === 'playing' || this.state === 'countdown') {
      this.paused = !this.paused;
      if (this.paused) {
        UI.setScreen('pause');
      } else {
        UI.setScreen('game');
      }
    }
  },

  resumeMatch: function () {
    this.paused = false;
    UI.setScreen('game');
  },

  // Sabit Zaman Adımlı Güncelleme (dt = 1/120 sn)
  update: function (dt) {
    if (this.paused) return;

    // Duraklatma tuş kontrolü (Esc veya P)
    if (INPUT.wasPressed('Escape') || INPUT.wasPressed('KeyP')) {
      this.togglePause();
      return;
    }

    // Saha ve Efektler
    FIELD.update(dt);
    PARTICLES.update(dt);
    if (typeof TOUCH !== 'undefined') TOUCH.updateGameState(this.state, this.p1, this.p2);

    var inP1 = INPUT.getP1();
    var inP2 = INPUT.getP2();

    // --- 1. GERİ SAYIM (3-2-1) ---
    if (this.state === 'countdown') {
      this.countdownTimer -= dt;
      if (this.p1 && this.p1.syncPrev) this.p1.syncPrev();
      if (this.p2 && this.p2.syncPrev) this.p2.syncPrev();
      // Top hafif havadan düşer
      this.ball.update(dt);

      if (this.countdownTimer <= 0) {
        this.state = 'playing';
        if (typeof AUDIO !== 'undefined') AUDIO.playWhistle(true);
      }
      return;
    }

    // --- 2. GOL KUTLAMASI ---
    if (this.state === 'goal_celebration') {
      this.celebrationTimer -= dt;

      // Gol sevinci sırasında hareket ve sevinç tuşları (1-2-3 / 8-9-0)
      var celP1 = INPUT.getCelebrationP1();
      var celP2 = INPUT.getCelebrationP2();
      if (celP1 && this.p1Control === 'human') this.p1.triggerCelebration(celP1);
      if (celP2 && this.p2Control === 'human') this.p2.triggerCelebration(celP2);

      var moveP1 = (this.p1Control === 'human') ? inP1 : null;
      var moveP2 = (this.p2Control === 'human') ? inP2 : null;
      PHYSICS.step(dt, this.ball, this.p1, this.p2, moveP1, moveP2);

      if (this.celebrationTimer <= 0) {
        // Maç bitti mi kontrol et; bitmediyse tekrar oynatmadan doğrudan oyuna dön
        if (this.checkMatchEnd()) {
          this.endMatch();
        } else {
          this.resetAfterGoal();
        }
      }
      return;
    }

    // --- 3B. MAÇ SONU KUTLAMASI (Merkeze gel, yakınlaş ve rastgele sevinç) ---
    if (this.state === 'match_over') {
      this.matchOverTimer -= dt;
      this.matchOverZoom = Math.min(1.9, this.matchOverZoom + dt * 0.65);

      var w = this.matchOverWinner;
      if (w) {
        w.syncPrev();
        var targetX = CONFIG.CANVAS_WIDTH / 2;
        var diffX = targetX - w.x;
        if (Math.abs(diffX) > 4) {
          w.facing = diffX > 0 ? 1 : -1;
          w.vx = UTILS.clamp(diffX * 4.5, -360, 360);
        } else {
          w.x = targetX;
          w.vx = 0;
        }
        w.integratePhysics(dt);
        if (w.clampBounds) w.clampBounds();
        w.updateKickArc(dt);
        w.updateAnimations(dt, null);
        if (w.celebrationTimer <= 0) {
          var endEmotes = ['flip', 'dance', 'slide', 'siu', 'knee_slide'];
          w.triggerCelebration(endEmotes[Math.floor(Math.random() * endEmotes.length)]);
        }
      }

      if (this.matchOverTimer <= 0 && !this.matchOverUiShown) {
        this.matchOverUiShown = true;
        UI.setScreen('match_over');
      }
      return;
    }

    // --- 3. GOL TEKRARI ---
    if (this.state === 'replay') {
      var stillPlaying = REPLAY.update(dt, inP1, inP2);
      if (!stillPlaying) {
        // Tekrar bitti; başlama vuruşuna dön
        this.resetAfterGoal();
      }
      return;
    }

    // --- 4. MAÇ OYNANIŞI (PLAYING) ---
    if (this.state === 'playing') {
      // Süreli maç ise süreyi azalt
      if (this.timeLimit > 0) {
        this.timeRemaining -= dt;
        if (this.timeRemaining <= 0) {
          this.timeRemaining = 0;
          if (this.scoreP1 === this.scoreP2) {
            // Beraberlik -> Altın Gol!
            if (!this.isGoldenGoal) {
              this.isGoldenGoal = true;
              PARTICLES.createFloatingText('⚡ ALTIN GOL ⚡', CONFIG.CANVAS_WIDTH / 2, 280, '#f1c40f');
              if (typeof AUDIO !== 'undefined') AUDIO.playWhistle(true);
            }
          } else {
            // Süre bitti ve biri önde -> Maç biter
            this.endMatch();
            return;
          }
        }
      }

      // Fizik ve Çarpışmalar (İnsan veya Yapay Zeka)
      var ctrlP1 = (this.p1Control !== 'human' && typeof AI !== 'undefined')
        ? AI.getInput(this.p1, this.p2, this.ball, this.p1Control, dt)
        : inP1;
      var ctrlP2 = (this.p2Control !== 'human' && typeof AI !== 'undefined')
        ? AI.getInput(this.p2, this.p1, this.ball, this.p2Control, dt)
        : inP2;
      PHYSICS.step(dt, this.ball, this.p1, this.p2, ctrlP1, ctrlP2);

      // Güçlendirmeler
      POWERUPS.update(dt, this.ball, this.p1, this.p2);

      // Gol tekrarı tamponuna anlık görüntüyü kaydet
      REPLAY.recordFrame(this.ball, this.p1, this.p2);
    }
  },

  // Gol Atıldığında Tetiklenir
  onGoalScored: function (scoringPlayer) {
    if (this.state !== 'playing') return;

    if (scoringPlayer === 'p1') {
      this.scoreP1++;
      this.concedingPlayerId = 'p2';
      this.p1.setExpression('happy', 3.0);
      this.p2.setExpression('sad', 3.0);
      if (this.p1Control !== 'human') {
        var emotes1 = ['flip', 'dance', 'slide'];
        this.p1.triggerCelebration(emotes1[Math.floor(Math.random() * emotes1.length)]);
      }
    } else {
      this.scoreP2++;
      this.concedingPlayerId = 'p1';
      this.p2.setExpression('happy', 3.0);
      this.p1.setExpression('sad', 3.0);
      if (this.p2Control !== 'human') {
        var emotes2 = ['flip', 'dance', 'slide'];
        this.p2.triggerCelebration(emotes2[Math.floor(Math.random() * emotes2.length)]);
      }
    }

    this.state = 'goal_celebration';
    this.celebrationTimer = CONFIG.GOAL_CELEBRATION_TIME;

    // Ses ve Efektler
    if (typeof AUDIO !== 'undefined') {
      AUDIO.playGoalCrowd();
      AUDIO.playWhistle(false);
    }
    FIELD.triggerCrowdCheer();
    PARTICLES.triggerShake(12, 0.45);
    PARTICLES.createConfetti();
    var scoringTeam = (scoringPlayer === 'p1') ? this.p1.teamName : this.p2.teamName;
    PARTICLES.createFloatingText('⚽ ' + scoringTeam.toUpperCase() + ' GOL! ⚽', CONFIG.CANVAS_WIDTH / 2, 250, '#f1c40f');
  },

  // Golden Sonra Oyuncuları ve Topu Hazırlama
  resetAfterGoal: function () {
    this.p1.reset(320);
    this.p2.reset(960);

    // Top golü yiyen tarafa daha yakın yukarıdan düşer
    var dropX = (this.concedingPlayerId === 'p1') ? 420 : 860;
    this.ball.reset(dropX, 190, 0, 70);

    this.state = 'countdown';
    this.countdownTimer = 1.0; // 1 sn hızlı başlama
    if (typeof AI !== 'undefined') AI.reset();
    if (typeof AUDIO !== 'undefined') AUDIO.playWhistle(false);
  },

  // Maç Bitiş Koşulu
  checkMatchEnd: function () {
    // 1. Hedef gole ulaşıldı mı?
    if (this.scoreP1 >= this.targetScore || this.scoreP2 >= this.targetScore) {
      return true;
    }
    // 2. Altın gol modunda gol oldu mu?
    if (this.isGoldenGoal && (this.scoreP1 !== this.scoreP2)) {
      return true;
    }
    return false;
  },

  // Maçı Sonlandırma ve İstatistik Kaydı
  endMatch: function () {
    this.state = 'match_over';
    var winnerId = (this.scoreP1 > this.scoreP2) ? 'p1' : 'p2';

    // Seri skorunu güncelle
    UI.series.p1Name = this.p1.teamName;
    UI.series.p2Name = this.p2.teamName;
    if (winnerId === 'p1') {
      UI.series.p1Wins++;
    } else {
      UI.series.p2Wins++;
    }
    UI.saveSettings();

    // İstatistik hesaplamaları
    var totalPossession = this.p1.stats.possessionSteps + this.p2.stats.possessionSteps;
    var p1Pct = totalPossession > 0 ? Math.round((this.p1.stats.possessionSteps / totalPossession) * 100) : 50;
    var p2Pct = 100 - p1Pct;

    // Maç sonu altın ödülü hesapla (50 maç ödülü + gol başına 10 altın)
    var coinsEarned = 50 + (this.scoreP1 + this.scoreP2) * 10;
    var totalCoins = (typeof SHOP !== 'undefined') ? SHOP.addCoins(coinsEarned) : coinsEarned;

    this.lastMatchResult = {
      winnerId: winnerId,
      p1Team: this.p1.teamName,
      p2Team: this.p2.teamName,
      p1Name: this.p1.name,
      p2Name: this.p2.name,
      scoreP1: this.scoreP1,
      scoreP2: this.scoreP2,
      coinsEarned: coinsEarned,
      totalCoins: totalCoins,
      stats: {
        p1Shots: this.p1.stats.shots,
        p2Shots: this.p2.stats.shots,
        p1Heads: this.p1.stats.headHits,
        p2Heads: this.p2.stats.headHits,
        p1Possession: p1Pct,
        p2Possession: p2Pct,
        p1Hardest: UTILS.speedToKmh(this.p1.stats.hardestShot),
        p2Hardest: UTILS.speedToKmh(this.p2.stats.hardestShot)
      }
    };

    if (typeof AUDIO !== 'undefined') AUDIO.playWhistle(true);
    PARTICLES.createConfetti();

    // Kazanan karakter ekranın ortasına gelir, kamera yakınlaşır ve rastgele gol sevinci yapar
    this.matchOverTimer = 3.5;
    this.matchOverZoom = 1.0;
    this.matchOverWinner = (winnerId === 'p1') ? this.p1 : this.p2;
    this.matchOverUiShown = false;

    if (this.matchOverWinner) {
      var endEmotes = ['flip', 'dance', 'slide', 'siu', 'knee_slide'];
      var pick = endEmotes[Math.floor(Math.random() * endEmotes.length)];
      this.matchOverWinner.suspendedTimer = 0;
      this.matchOverWinner.isKicking = false;
      this.matchOverWinner.kickTimer = 0;
      this.matchOverWinner.updateKickArc(0);
      this.matchOverWinner.triggerCelebration(pick);
    }
  },

  // Ana Çizim Yönlendiricisi
  draw: function (ctx, alpha) {
    // Tam ekran arka plan main.js'de cizilir; saha burada ustune cizilir

    // Replay modunda sahneyi replay çizici yönetir
    if (this.state === 'replay') {
      REPLAY.draw(ctx);
      return;
    }

    ctx.save();
    // Maç sonu kamera yakınlaştırması (kazanan karakter merkeze gelirken)
    if (this.state === 'match_over' && this.matchOverWinner && this.matchOverZoom > 1.001) {
      var w = this.matchOverWinner;
      var wx = UTILS.lerp(w.prevX, w.x, alpha);
      var wy = UTILS.lerp(w.prevY, w.y, alpha) + 12;
      ctx.translate(CONFIG.CANVAS_WIDTH / 2, CONFIG.CANVAS_HEIGHT / 2);
      ctx.scale(this.matchOverZoom, this.matchOverZoom);
      ctx.translate(-wx, -wy);
    }

    // Ekran sarsıntısı dönüşümü
    if (PARTICLES.offsetX !== 0 || PARTICLES.offsetY !== 0) {
      ctx.translate(PARTICLES.offsetX, PARTICLES.offsetY);
    }

    // 1. Saha, Zemin, Kaleler ve Tribün
    FIELD.draw(ctx);

    // 2. Güçlendirmeler ve Kale Kalkanları
    POWERUPS.draw(ctx);

    // 3. Oyuncular
    var isAltJersey = (this.p1.jerseyId !== 'default' && this.p1.jerseyId === this.p2.jerseyId) ||
      (this.p1.jerseyId === 'default' && this.p2.jerseyId === 'default' && this.p1.characterId === this.p2.characterId);
    CHARACTERS.drawPlayer(ctx, this.p1, this.ball, alpha, false);
    CHARACTERS.drawPlayer(ctx, this.p2, this.ball, alpha, isAltJersey);

    // 4. Top
    this.ball.draw(ctx, alpha);

    // 5. Parçacıklar, Konfeti ve Kayan Metinler
    PARTICLES.draw(ctx);

    // 6. Geri Sayım Görseli (3 - 2 - 1 - BAŞLA!)
    if (this.state === 'countdown') {
      var num = Math.ceil(this.countdownTimer);
      var text = num > 0 ? num : 'BAŞLA!';
      ctx.save();
      ctx.font = 'bold 72px "Fredoka", sans-serif';
      ctx.fillStyle = '#f1c40f';
      ctx.strokeStyle = '#1e272c';
      ctx.lineWidth = 6;
      ctx.textAlign = 'center';
      var textY = CONFIG.CANVAS_HEIGHT / 2 - 20;
      ctx.strokeText(text, CONFIG.CANVAS_WIDTH / 2, textY);
      ctx.fillText(text, CONFIG.CANVAS_WIDTH / 2, textY);
      ctx.restore();
    }

    // 6B. Gol Sevinci Tuşları Rehberi
    if (this.state === 'goal_celebration') {
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = '#f1c40f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(170, CONFIG.CANVAS_HEIGHT - 54, CONFIG.CANVAS_WIDTH - 340, 38, 12);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 15px "Fredoka", sans-serif';
      ctx.fillStyle = '#fde047';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        '🎉 GOL SEVİNCİ!   Sol (P1): [1] Takla  [2] Dans  [3] Kayma    |    Sağ (P2): [8/Num1] Takla  [9/Num2] Dans  [0/Num3] Kayma',
        CONFIG.CANVAS_WIDTH / 2,
        CONFIG.CANVAS_HEIGHT - 35
      );
      ctx.restore();
    }

    ctx.restore(); // Sarsıntı matrisini geri al

    // 7. HUD (Üst skor tabelası ve süper güç barları)
    UI.drawHUD(ctx, this, this.p1, this.p2);

    // 8. F1 Fizik Tuner Hitbox ve Hata Ayıklama Çizimleri
    if (TUNER.visible) {
      TUNER.drawDebug(ctx, this.ball, this.p1, this.p2);
    }
  }
};
