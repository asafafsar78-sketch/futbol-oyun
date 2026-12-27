/* =============================================================================
   KAFA KAFAYA - GOL TEKRARI SİSTEMİ (REPLAY - RING BUFFER)
   Son 3 saniyenin kaydedilmesi, ağır çekim (0.5x) tekrar ve şutla atlama
   ============================================================================= */

var REPLAY = {
  active: false,
  buffer: [],
  maxFrames: 360, // 120 Hz'de 3 saniye = 360 kare
  playbackIndex: 0,
  playbackSpeed: 0.5, // 0.5x ağır çekim
  progressTimer: 0,
  duration: CONFIG.REPLAY_DURATION, // 2.5 sn

  recordFrame: function(ball, p1, p2) {
    if (this.active) return; // Tekrar oynatılırken kayıt durur

    var snapshot = {
      ball: {
        x: ball.x,
        y: ball.y,
        angle: ball.angle,
        isSuper: ball.isSuperBall,
        isHeavy: ball.isHeavy
      },
      p1: {
        x: p1.x,
        y: p1.y,
        footX: p1.footX,
        footY: p1.footY,
        footAngle: p1.footAngle,
        facing: p1.facing,
        squash: p1.squashStretch,
        expression: p1.expression,
        isKicking: p1.isKicking,
        characterId: p1.characterId,
        jerseyId: p1.jerseyId || 'default',
        hatId: p1.hatId || 'none',
        headRadius: p1.getEffectiveHeadRadius ? p1.getEffectiveHeadRadius() : p1.headRadius
      },
      p2: {
        x: p2.x,
        y: p2.y,
        footX: p2.footX,
        footY: p2.footY,
        footAngle: p2.footAngle,
        facing: p2.facing,
        squash: p2.squashStretch,
        expression: p2.expression,
        isKicking: p2.isKicking,
        characterId: p2.characterId,
        jerseyId: p2.jerseyId || 'default',
        hatId: p2.hatId || 'none',
        headRadius: p2.getEffectiveHeadRadius ? p2.getEffectiveHeadRadius() : p2.headRadius
      }
    };

    this.buffer.push(snapshot);
    if (this.buffer.length > this.maxFrames) {
      this.buffer.shift();
    }
  },

  start: function() {
    if (this.buffer.length < 30) return; // Yeterli kare yoksa geç
    this.active = true;
    this.playbackIndex = 0;
    this.progressTimer = 0;
  },

  stop: function() {
    this.active = false;
    this.buffer = [];
  },

  update: function(dt, inputP1, inputP2) {
    if (!this.active) return false;

    // Herhangi bir oyuncu şut tuşuna basarsa tekrarı atla
    if ((inputP1 && inputP1.kickPressed) || (inputP2 && inputP2.kickPressed)) {
      this.stop();
      return false;
    }

    this.progressTimer += dt;
    var totalFrames = this.buffer.length;
    // 0.5x hızda kare indeksini ilerlet
    this.playbackIndex = Math.floor((this.progressTimer / this.duration) * totalFrames);

    if (this.playbackIndex >= totalFrames || this.progressTimer >= this.duration) {
      this.stop();
      return false;
    }

    return true;
  },

  draw: function(ctx) {
    if (!this.active || this.buffer.length === 0) return;

    var frame = this.buffer[Math.min(this.playbackIndex, this.buffer.length - 1)];
    if (!frame) return;

    // 1. Sahayı çiz (mevcut zemin ve kaleler)
    FIELD.draw(ctx);

    // 2. Oyuncuları karedeki durumlarıyla çiz
    var isAltJersey = (frame.p1.jerseyId !== 'default' && frame.p1.jerseyId === frame.p2.jerseyId) ||
      (frame.p1.jerseyId === 'default' && frame.p2.jerseyId === 'default' && frame.p1.characterId === frame.p2.characterId);
    this._drawPlayerSnapshot(ctx, frame.p1, true, false);
    this._drawPlayerSnapshot(ctx, frame.p2, false, isAltJersey);

    // 3. Topu çiz
    this._drawBallSnapshot(ctx, frame.ball);

    // 4. "TEKRAR" Filigranı ve TV Efekti
    ctx.save();
    // Sağ üstte yanıp sönen kırmızı kayıt noktası ve TEKRAR yazısı
    var blink = Math.floor(Date.now() / 400) % 2 === 0;
    if (blink) {
      ctx.fillStyle = '#e74c3c';
      ctx.beginPath();
      ctx.arc(CONFIG.CANVAS_WIDTH - 150, 45, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px "Fredoka", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('TEKRAR (0.5×)', CONFIG.CANVAS_WIDTH - 130, 52);

    // Altta şut ile atlama ipucu
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.font = '16px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Şut tuşuna basarak tekrarı geç', CONFIG.CANVAS_WIDTH / 2, CONFIG.CANVAS_HEIGHT - 25);

    ctx.restore();
  },

  _drawBallSnapshot: function(ctx, b) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.angle);

    var r = CONFIG.BALL_RADIUS;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = b.isHeavy ? '#7f8c8d' : '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#2c3e50';
    ctx.stroke();

    ctx.fillStyle = b.isHeavy ? '#34495e' : (b.isSuper ? '#e74c3c' : '#2c3e50');
    Ball.prototype._drawPentagon(ctx, 0, 0, r * 0.42);
    for (var i = 0; i < 5; i++) {
      var a = (i * Math.PI * 2) / 5;
      var px = Math.cos(a) * (r * 0.72);
      var py = Math.sin(a) * (r * 0.72);
      ctx.beginPath();
      ctx.arc(px, py, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  },

  _drawPlayerSnapshot: function(ctx, p, isLeft, isAltJersey) {
    CHARACTERS.drawSnapshot(ctx, p, isLeft, isAltJersey);
  }
};
