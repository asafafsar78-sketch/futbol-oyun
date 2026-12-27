/* =============================================================================
   KAFA KAFAYA - CANLI FİZİK AYAR PANELİ (F1 TUNER)
   Canlı kaydırıcılar, hitbox ve hız vektörü çizimi, config kopyalama
   ============================================================================= */

var TUNER = {
  visible: false,
  showHitboxes: false,
  showVectors: false,
  slowMotion: false,
  stepByStep: false,
  stepRequested: false,

  // Ayarların orijinal varsayılan kopyası
  defaults: null,

  init: function() {
    var self = this;
    this.defaults = JSON.parse(JSON.stringify(CONFIG));

    // F1 ile açma/kapama, N ile adım ilerleme
    window.addEventListener('keydown', function(e) {
      if (e.code === 'F1') {
        e.preventDefault();
        self.toggle();
      } else if (e.code === 'KeyN' && self.stepByStep) {
        self.stepRequested = true;
      }
    });

    this.createDom();
  },

  toggle: function() {
    this.visible = !this.visible;
    var el = document.getElementById('tuner-panel');
    if (el) {
      el.style.display = this.visible ? 'block' : 'none';
    }
  },

  createDom: function() {
    var self = this;
    var existing = document.getElementById('tuner-panel');
    if (existing) existing.remove();

    var panel = document.createElement('div');
    panel.id = 'tuner-panel';
    panel.style.cssText = [
      'position: fixed',
      'top: 15px',
      'right: 15px',
      'width: 340px',
      'max-height: 90vh',
      'overflow-y: auto',
      'background: rgba(20, 28, 40, 0.94)',
      'color: #ecf0f1',
      'font-family: monospace',
      'font-size: 12px',
      'padding: 14px',
      'border-radius: 10px',
      'border: 2px solid #3498db',
      'box-shadow: 0 8px 32px rgba(0,0,0,0.6)',
      'z-index: 99999',
      'display: none',
      'user-select: none'
    ].join(';');

    var html = [
      '<div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #34495e; padding-bottom:8px; margin-bottom:10px;">',
      '  <span style="font-weight:bold; color:#f1c40f; font-size:14px;">⚡ FİZİK AYAR PANELİ (F1)</span>',
      '  <button id="tuner-close" style="background:#e74c3c; color:white; border:none; padding:2px 8px; border-radius:4px; cursor:pointer;">✕</button>',
      '</div>',

      // Görsel ve Hata Ayıklama Seçenekleri
      '<div style="background:rgba(0,0,0,0.3); padding:8px; border-radius:6px; margin-bottom:12px;">',
      '  <label style="display:block; margin:4px 0;"><input type="checkbox" id="chk-hitboxes"> Hitboxları Göster</label>',
      '  <label style="display:block; margin:4px 0;"><input type="checkbox" id="chk-vectors"> Hız Vektörlerini Göster</label>',
      '  <label style="display:block; margin:4px 0;"><input type="checkbox" id="chk-slowmo"> Ağır Çekim (×0.25)</label>',
      '  <label style="display:block; margin:4px 0;"><input type="checkbox" id="chk-step"> Kare Kare İlerle (N tuşu)</label>',
      '</div>',

      // Kaydırıcılar Listesi
      '<div id="tuner-sliders"></div>',

      // Aksiyon Butonları
      '<div style="display:flex; gap:8px; margin-top:14px;">',
      '  <button id="btn-copy-config" style="flex:1; background:#2ecc71; color:white; border:none; padding:8px; border-radius:6px; font-weight:bold; cursor:pointer;">📋 Değerleri Kopyala</button>',
      '  <button id="btn-reset-config" style="flex:1; background:#e67e22; color:white; border:none; padding:8px; border-radius:6px; font-weight:bold; cursor:pointer;">↺ Varsayılana Dön</button>',
      '</div>',
      '<div id="tuner-toast" style="text-align:center; color:#2ecc71; margin-top:8px; font-size:11px; display:none;">Kopyalandı!</div>'
    ].join('');

    panel.innerHTML = html;
    document.body.appendChild(panel);

    // Olay Dinleyicileri
    document.getElementById('tuner-close').onclick = function() { self.toggle(); };

    var chkHitboxes = document.getElementById('chk-hitboxes');
    chkHitboxes.onchange = function() { self.showHitboxes = this.checked; };

    var chkVectors = document.getElementById('chk-vectors');
    chkVectors.onchange = function() { self.showVectors = this.checked; };

    var chkSlowmo = document.getElementById('chk-slowmo');
    chkSlowmo.onchange = function() { self.slowMotion = this.checked; };

    var chkStep = document.getElementById('chk-step');
    chkStep.onchange = function() { self.stepByStep = this.checked; };

    // Tanımlı Kaydırıcılar
    this.sliderDefs = [
      { key: 'GRAVITY', label: 'Yerçekimi', min: 800, max: 3500, step: 50 },
      { key: 'PLAYER_JUMP_SPEED', label: 'Zıplama Gücü', min: -1200, max: -400, step: 20 },
      { key: 'PLAYER_MAX_SPEED', label: 'Yürüme Hızı', min: 200, max: 600, step: 10 },
      { key: 'PLAYER_GROUND_ACCEL', label: 'Yerde İvme', min: 1500, max: 8000, step: 100 },
      { key: 'PLAYER_GROUND_BRAKE', label: 'Yerde Fren', min: 2000, max: 9000, step: 100 },
      { key: 'GROUND_RESTITUTION', label: 'Zemin Sekmesi', min: 0.3, max: 0.95, step: 0.02 },
      { key: 'POST_RESTITUTION', label: 'Direk Sekmesi', min: 0.4, max: 1.0, step: 0.02 },
      { key: 'AIR_DRAG', label: 'Hava Direnci', min: 0.995, max: 1.0, step: 0.0002 },
      { key: 'KICK_SWEET_SPEED', label: 'Şut Gücü (Tatlı)', min: 600, max: 1600, step: 25 },
      { key: 'KICK_ANGLE_SWEET_MIN', label: 'Şut Açısı Min', min: 10, max: 45, step: 1 },
      { key: 'KICK_ANGLE_SWEET_MAX', label: 'Şut Açısı Maks', min: 30, max: 70, step: 1 },
      { key: 'HEAD_VELOCITY_TRANSFER', label: 'Kafa Hız Aktarımı', min: 0.4, max: 1.3, step: 0.05 },
      { key: 'BALL_SPIN_FRICTION', label: 'Spin Sürtünmesi', min: 0.0, max: 0.15, step: 0.005 },
      { key: 'HIT_STOP_DURATION', label: 'Hit-Stop Süresi (s)', min: 0.0, max: 0.15, step: 0.01 }
    ];

    this.renderSliders();

    // Değerleri Kopyala
    document.getElementById('btn-copy-config').onclick = function() {
      var lines = ['// Güncel F1 Fizik Ayarları'];
      for (var k in CONFIG) {
        if (typeof CONFIG[k] === 'number') {
          lines.push('  ' + k + ': ' + CONFIG[k] + ',');
        }
      }
      var text = lines.join('\n');
      navigator.clipboard.writeText(text).then(function() {
        var toast = document.getElementById('tuner-toast');
        toast.style.display = 'block';
        setTimeout(function() { toast.style.display = 'none'; }, 2000);
      });
    };

    // Varsayılana Dön
    document.getElementById('btn-reset-config').onclick = function() {
      for (var k in self.defaults) {
        CONFIG[k] = self.defaults[k];
      }
      self.renderSliders();
    };
  },

  renderSliders: function() {
    var container = document.getElementById('tuner-sliders');
    if (!container) return;
    container.innerHTML = '';

    for (var i = 0; i < this.sliderDefs.length; i++) {
      (function(def) {
        var row = document.createElement('div');
        row.style.marginBottom = '8px';

        var labelWrap = document.createElement('div');
        labelWrap.style.display = 'flex';
        labelWrap.style.justifyContent = 'space-between';

        var title = document.createElement('span');
        title.textContent = def.label;
        var valSpan = document.createElement('span');
        valSpan.style.color = '#3498db';
        valSpan.textContent = CONFIG[def.key];

        labelWrap.appendChild(title);
        labelWrap.appendChild(valSpan);

        var slider = document.createElement('input');
        slider.type = 'range';
        slider.min = def.min;
        slider.max = def.max;
        slider.step = def.step;
        slider.value = CONFIG[def.key];
        slider.style.width = '100%';

        slider.oninput = function() {
          var val = parseFloat(this.value);
          CONFIG[def.key] = val;
          valSpan.textContent = val;
        };

        row.appendChild(labelWrap);
        row.appendChild(slider);
        container.appendChild(row);
      })(this.sliderDefs[i]);
    }
  },

  // Hitbox ve Vektör Çizimleri
  drawDebug: function(ctx, ball, p1, p2) {
    if (!this.showHitboxes && !this.showVectors) return;

    ctx.save();

    // 1. Üst Direk Hitboxları (Kapsüller)
    if (this.showHitboxes) {
      var bars = FIELD.getCrossbars();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#e74c3c';
      ctx.fillStyle = 'rgba(231, 76, 60, 0.25)';

      for (var b = 0; b < bars.length; b++) {
        var bar = bars[b];
        ctx.beginPath();
        // Kapsül çizimi
        ctx.arc(bar.x1, bar.y1, bar.r, Math.PI / 2, Math.PI * 1.5);
        ctx.arc(bar.x2, bar.y2, bar.r, -Math.PI / 2, Math.PI / 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Top Hitbox
      if (ball) {
        ctx.strokeStyle = '#2ecc71';
        ctx.fillStyle = 'rgba(46, 204, 113, 0.2)';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Oyuncu Hitboxları (Kafa + Gövde + Ayak)
      var players = [p1, p2];
      for (var p = 0; p < players.length; p++) {
        var pl = players[p];
        if (!pl) continue;
        var shapes = pl.getHitboxes();

        // Kafa
        ctx.strokeStyle = '#f1c40f';
        ctx.fillStyle = 'rgba(241, 196, 15, 0.25)';
        ctx.beginPath();
        ctx.arc(shapes.head.x, shapes.head.y, shapes.head.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Gövde
        ctx.strokeStyle = '#3498db';
        ctx.fillStyle = 'rgba(52, 152, 219, 0.25)';
        ctx.beginPath();
        ctx.arc(shapes.body.x, shapes.body.y, shapes.body.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Ayak
        ctx.strokeStyle = '#e67e22';
        ctx.fillStyle = 'rgba(230, 126, 34, 0.35)';
        ctx.beginPath();
        ctx.arc(shapes.foot.x, shapes.foot.y, shapes.foot.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 2. Hız Vektörleri
    if (this.showVectors) {
      ctx.lineWidth = 2;
      // Top vektörü
      if (ball) {
        this._drawArrow(ctx, ball.x, ball.y, ball.x + ball.vx * 0.1, ball.y + ball.vy * 0.1, '#2ecc71');
      }
      if (p1) {
        this._drawArrow(ctx, p1.x, p1.y, p1.x + p1.vx * 0.1, p1.y + p1.vy * 0.1, '#f1c40f');
      }
      if (p2) {
        this._drawArrow(ctx, p2.x, p2.y, p2.x + p2.vx * 0.1, p2.y + p2.vy * 0.1, '#3498db');
      }
    }

    ctx.restore();
  },

  _drawArrow: function(ctx, fromX, fromY, toX, toY, color) {
    var headLen = 8;
    var dx = toX - fromX;
    var dy = toY - fromY;
    var angle = Math.atan2(dy, dx);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headLen * Math.cos(angle - Math.PI / 6), toY - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(toX - headLen * Math.cos(angle + Math.PI / 6), toY - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  }
};
