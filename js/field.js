/* =============================================================================
   KAFA KAFAYA - KAFA TOPU TARZI STADYUM, 2.5D SAHA, KALELER VE DİNAMİK AĞ İPLERİ
   Yay fizikli dalgalanan ağ ipleri, 2.5D perspektif çim saha ve canlı tribün
   ============================================================================= */

var FIELD = {
  theme: 'day', // 'day' | 'night' | 'snow'

  // Kalelerin geometrik tanımları (Fizik kapsülleriyle birebir uyumlu)
  leftGoal: {
    x1: 0,
    x2: 95,
    topY: 400,
    bottomY: 630,
    postRadius: 8
  },
  rightGoal: {
    x1: 1185,
    x2: 1280,
    topY: 400,
    bottomY: 630,
    postRadius: 8
  },

  // Ağ yay fiziği (top ağa girince lokal dalga ve esneme)
  leftNetDisplacement: 0,
  rightNetDisplacement: 0,
  netState: {
    left: { disp: 0, vel: 0, impactY: 515 },
    right: { disp: 0, vel: 0, impactY: 515 }
  },

  // Seyirci kalabalığı (tribün noktaları)
  crowd: [],
  crowdCheerTimer: 0,

  // Kar taneleri (karlı saha teması için)
  snowflakes: [],

  init: function() {
    this.createCrowd();
    this.createSnowflakes();
  },

  setTheme: function(themeName) {
    this.theme = themeName || 'day';
  },

  triggerNetImpact: function(side, ballY, impactSpeed) {
    var net = this.netState[side];
    if (!net) return;
    var gy = CONFIG.GROUND_Y;
    var topY = this.leftGoal.topY;
    net.impactY = UTILS.clamp(ballY, topY + 24, gy - 24);
    var boost = Math.min(impactSpeed * 0.045, 22);
    net.disp = UTILS.clamp(net.disp + boost * 0.45, -24, 34);
    net.vel = UTILS.clamp(net.vel + boost * 10, -240, 260);
  },

  createCrowd: function() {
    this.crowd = [];
    var rows = 4;
    var cols = 40;
    var startY = 185;
    var rowSpacing = 32;
    var colSpacing = 31;

    var colors = [
      '#e74c3c', '#3498db', '#f1c40f', '#2ecc71',
      '#9b59b6', '#e67e22', '#1abc9c', '#ecf0f1'
    ];
    var skins = ['#ffdbac', '#f1c27d', '#e0ac69', '#8d5524'];

    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        // Tribün merdiven koridorlarını boş bırak
        var bx = 36 + c * colSpacing + (r % 2) * 14 + (Math.random() - 0.5) * 6;
        if (Math.abs(bx - 320) < 16 || Math.abs(bx - 640) < 16 || Math.abs(bx - 960) < 16) {
          continue;
        }
        this.crowd.push({
          baseX: bx,
          baseY: startY + r * rowSpacing + (Math.random() - 0.5) * 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          skin: skins[Math.floor(Math.random() * skins.length)],
          hasScarf: Math.random() < 0.25,
          jumpOffset: 0,
          jumpPhase: Math.random() * Math.PI * 2,
          jumpSpeed: 5 + Math.random() * 4
        });
      }
    }
  },

  createSnowflakes: function() {
    this.snowflakes = [];
    for (var i = 0; i < 95; i++) {
      this.snowflakes.push({
        x: Math.random() * CONFIG.CANVAS_WIDTH,
        y: Math.random() * CONFIG.CANVAS_HEIGHT,
        radius: 1.5 + Math.random() * 2.5,
        speedY: 40 + Math.random() * 60,
        speedX: -20 + Math.random() * 40,
        wobble: Math.random() * Math.PI * 2
      });
    }
  },

  triggerCrowdCheer: function() {
    this.crowdCheerTimer = 2.5;
  },

  update: function(dt) {
    // Ağ iplerinin yaylı salınımı ve sönümlenmesi
    var sides = ['left', 'right'];
    for (var k = 0; k < sides.length; k++) {
      var n = this.netState[sides[k]];
      var stiffness = 170;
      var damping = 7.5;
      var force = -stiffness * n.disp - damping * n.vel;
      n.vel += force * dt;
      n.disp += n.vel * dt;
      if (Math.abs(n.disp) < 0.05 && Math.abs(n.vel) < 0.5) {
        n.disp = 0;
        n.vel = 0;
      }
    }
    this.leftNetDisplacement = Math.abs(this.netState.left.disp);
    this.rightNetDisplacement = Math.abs(this.netState.right.disp);

    // Seyirci zıplama güncellemesi
    if (this.crowdCheerTimer > 0) {
      this.crowdCheerTimer -= dt;
    }

    for (var i = 0; i < this.crowd.length; i++) {
      var p = this.crowd[i];
      if (this.crowdCheerTimer > 0) {
        p.jumpPhase += dt * p.jumpSpeed * 2.6;
        p.jumpOffset = Math.abs(Math.sin(p.jumpPhase)) * 15;
      } else {
        p.jumpPhase += dt * 1.6;
        p.jumpOffset = Math.max(0, Math.sin(p.jumpPhase)) * 3;
      }
    }

    // Kar güncellemesi
    if (this.theme === 'snow') {
      for (var s = 0; s < this.snowflakes.length; s++) {
        var flake = this.snowflakes[s];
        flake.y += flake.speedY * dt;
        flake.wobble += dt * 3;
        flake.x += Math.sin(flake.wobble) * 20 * dt;

        if (flake.y > CONFIG.GROUND_Y) {
          flake.y = -10;
          flake.x = Math.random() * CONFIG.CANVAS_WIDTH;
        }
      }
    }
  },

  // Çarpışma için üst direk geometrileri (değiştirilmedi - tam fizik uyumu)
  getCrossbars: function() {
    return [
      {
        id: 'left',
        x1: this.leftGoal.x1,
        y1: this.leftGoal.topY,
        x2: this.leftGoal.x2,
        y2: this.leftGoal.topY,
        r: this.leftGoal.postRadius
      },
      {
        id: 'right',
        x1: this.rightGoal.x1,
        y1: this.rightGoal.topY,
        x2: this.rightGoal.x2,
        y2: this.rightGoal.topY,
        r: this.rightGoal.postRadius
      }
    ];
  },

  draw: function(ctx) {
    this.drawSkyAndStadium(ctx);
    this.drawCrowd(ctx);
    this.drawAdBoards(ctx);
    this.drawLights(ctx);
    this.drawPitch(ctx);
    this.drawGoals(ctx);

    if (this.theme === 'snow') {
      this.drawSnow(ctx);
    }
  },

  drawSkyAndStadium: function(ctx) {
    var w = CONFIG.CANVAS_WIDTH;
    var h = CONFIG.CANVAS_HEIGHT;

    // Gökyüzü gradyanı
    var skyGrad = ctx.createLinearGradient(0, 0, 0, 320);
    if (this.theme === 'day') {
      skyGrad.addColorStop(0, '#1e88e5');
      skyGrad.addColorStop(0.55, '#64b5f6');
      skyGrad.addColorStop(1, '#bbdefb');
    } else if (this.theme === 'night') {
      skyGrad.addColorStop(0, '#050816');
      skyGrad.addColorStop(0.6, '#131d3b');
      skyGrad.addColorStop(1, '#24345c');
    } else {
      skyGrad.addColorStop(0, '#607d8b');
      skyGrad.addColorStop(0.6, '#90a4ae');
      skyGrad.addColorStop(1, '#cfd8dc');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // Arka plan stadyum çatı kemeri ve çelik kafesler
    ctx.save();
    ctx.fillStyle = this.theme === 'night' ? '#161e2e' : '#263238';
    ctx.beginPath();
    ctx.moveTo(0, 80);
    ctx.quadraticCurveTo(w / 2, 130, w, 80);
    ctx.lineTo(w, 150);
    ctx.lineTo(0, 150);
    ctx.closePath();
    ctx.fill();

    // Çatı taşıyıcı çapraz kirişleri
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    for (var tx = 40; tx < w; tx += 80) {
      ctx.beginPath();
      ctx.moveTo(tx, 96);
      ctx.lineTo(tx + 40, 148);
      ctx.moveTo(tx + 40, 96);
      ctx.lineTo(tx, 148);
      ctx.stroke();
    }
    ctx.restore();

    // Çok katmanlı tribün basamakları
    var standGrad = ctx.createLinearGradient(0, 145, 0, 480);
    if (this.theme === 'night') {
      standGrad.addColorStop(0, '#1f2937');
      standGrad.addColorStop(1, '#111827');
    } else {
      standGrad.addColorStop(0, '#455a64');
      standGrad.addColorStop(1, '#263238');
    }
    ctx.fillStyle = standGrad;
    ctx.fillRect(0, 145, w, 340);

    // Tribün basamak gölgeleri ve korkuluklar
    for (var r = 0; r < 5; r++) {
      var ry = 165 + r * 32;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.fillRect(0, ry, w, 7);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fillRect(0, ry + 7, w, 2);
    }

    // Dikey tribün merdiven koridorları (sarı basamak çizgileri)
    var aisles = [320, 640, 960];
    for (var a = 0; a < aisles.length; a++) {
      var ax = aisles[a];
      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      ctx.fillRect(ax - 14, 155, 28, 325);
      ctx.fillStyle = 'rgba(241, 196, 15, 0.45)';
      for (var sy = 170; sy < 470; sy += 16) {
        ctx.fillRect(ax - 12, sy, 24, 3);
      }
    }

    // Alt tribün ön duvarı ve korkuluk barı
    ctx.fillStyle = '#1e272c';
    ctx.fillRect(0, 466, w, 14);
    ctx.fillStyle = '#95a5a6';
    ctx.fillRect(0, 462, w, 4);
  },

  drawCrowd: function(ctx) {
    for (var i = 0; i < this.crowd.length; i++) {
      var p = this.crowd[i];
      var py = p.baseY - p.jumpOffset;

      // Kollar (gol sevincinde yukarı kalkar)
      if (this.crowdCheerTimer > 0) {
        ctx.strokeStyle = p.skin;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.baseX - 8, py + 6);
        ctx.lineTo(p.baseX - 13, py - 5);
        ctx.moveTo(p.baseX + 8, py + 6);
        ctx.lineTo(p.baseX + 13, py - 5);
        ctx.stroke();

        // Atkı sallama
        if (p.hasScarf) {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(p.baseX + 11, py - 5);
          ctx.lineTo(p.baseX + 19, py - 11);
          ctx.stroke();
        }
      }

      // Gövde (forma)
      ctx.fillStyle = p.color;
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(p.baseX - 9, py + 4, 18, 15, 6);
      ctx.fill();
      ctx.stroke();

      // Kafa
      ctx.fillStyle = p.skin;
      ctx.beginPath();
      ctx.arc(p.baseX, py, 7.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  },

  drawAdBoards: function(ctx) {
    var w = CONFIG.CANVAS_WIDTH;
    var boardY = 480;
    var boardH = 60;

    // LED pano dış kasası
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, boardY, w, boardH);

    var panels = [
      { text: '⚽ KAFA TOPU LİGİ', bg1: '#1565c0', bg2: '#0d47a1', fg: '#ffffff' },
      { text: '⚡ SÜPER ŞUT ARENA', bg1: '#c62828', bg2: '#8e0000', fg: '#ffd54f' },
      { text: '🏆 ŞAMPİYONLAR KUPASI', bg1: '#2e7d32', bg2: '#1b5e20', fg: '#ffffff' },
      { text: '🔥 ALTIN GOL ZAMANI', bg1: '#ef6c00', bg2: '#bf360c', fg: '#fff8e1' }
    ];

    var panelW = w / panels.length;
    for (var i = 0; i < panels.length; i++) {
      var px = i * panelW;
      var pnl = panels[i];

      var pGrad = ctx.createLinearGradient(px, boardY + 4, px, boardY + boardH - 4);
      pGrad.addColorStop(0, pnl.bg1);
      pGrad.addColorStop(1, pnl.bg2);
      ctx.fillStyle = pGrad;
      ctx.fillRect(px + 3, boardY + 4, panelW - 6, boardH - 8);

      // Üst/alt parlak LED şeridi
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(px + 3, boardY + 4, panelW - 6, 3);

      // Metin
      ctx.fillStyle = pnl.fg;
      ctx.font = 'bold 19px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pnl.text, px + panelW / 2, boardY + boardH / 2 + 1);
    }
  },

  drawLights: function(ctx) {
    var poles = [140, CONFIG.CANVAS_WIDTH - 140];
    for (var i = 0; i < poles.length; i++) {
      var px = poles[i];

      // Direk gövdesi
      ctx.fillStyle = '#37474f';
      ctx.fillRect(px - 5, 28, 10, 82);

      // Projektör kasası
      ctx.fillStyle = '#1e272c';
      ctx.strokeStyle = '#546e7a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(px - 36, 16, 72, 24, 5);
      ctx.fill();
      ctx.stroke();

      // Projektör ampulleri
      for (var l = -24; l <= 24; l += 12) {
        ctx.fillStyle = this.theme === 'night' ? '#fffde7' : '#ffffff';
        ctx.beginPath();
        ctx.arc(px + l, 28, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Işık huzmesi
      ctx.save();
      var alphaTop = this.theme === 'night' ? 0.24 : 0.06;
      var beamGrad = ctx.createRadialGradient(px, 28, 10, px, 350, 480);
      beamGrad.addColorStop(0, 'rgba(255, 253, 231, ' + alphaTop + ')');
      beamGrad.addColorStop(1, 'rgba(255, 253, 231, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(px - 34, 34);
      ctx.lineTo(px - 320, CONFIG.GROUND_Y);
      ctx.lineTo(px + 320, CONFIG.GROUND_Y);
      ctx.lineTo(px + 34, 34);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  },

  drawPitch: function(ctx) {
    var w = CONFIG.CANVAS_WIDTH;
    var h = CONFIG.CANVAS_HEIGHT;
    var topY = 540;       // Arka taç çizgisi (2.5D perspektif derinlik başlangıcı)
    var gy = CONFIG.GROUND_Y; // Ön oyun zemini (630)
    var midX = w / 2;

    var c1, c2, frontLip, earthTop, earthBottom;
    if (this.theme === 'day') {
      c1 = '#56c242';
      c2 = '#45ad36';
      frontLip = '#328e26';
      earthTop = '#265c23';
      earthBottom = '#183a16';
    } else if (this.theme === 'night') {
      c1 = '#2f8a36';
      c2 = '#236e29';
      frontLip = '#18521d';
      earthTop = '#123815';
      earthBottom = '#091f0b';
    } else {
      c1 = '#e3f2fd';
      c2 = '#cde7df';
      frontLip = '#a7d7c5';
      earthTop = '#78909c';
      earthBottom = '#546e7a';
    }

    // 1. 2.5D Perspektif Çim Şeritleri (y: 540 -> 630)
    var numStripes = 16;
    var topStep = w / numStripes;
    var botStep = (w + 180) / numStripes; // Perspektif için alt kenar daha geniş
    var botStart = -90;

    for (var i = 0; i < numStripes; i++) {
      ctx.fillStyle = (i % 2 === 0) ? c1 : c2;
      ctx.beginPath();
      ctx.moveTo(i * topStep, topY);
      ctx.lineTo((i + 1) * topStep, topY);
      ctx.lineTo(botStart + (i + 1) * botStep, gy);
      ctx.lineTo(botStart + i * botStep, gy);
      ctx.closePath();
      ctx.fill();
    }

    // Çim arka kenar hafif gölge geçişi
    var grassDepthGrad = ctx.createLinearGradient(0, topY, 0, gy);
    grassDepthGrad.addColorStop(0, 'rgba(0, 0, 0, 0.14)');
    grassDepthGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0)');
    grassDepthGrad.addColorStop(1, 'rgba(255, 255, 255, 0.06)');
    ctx.fillStyle = grassDepthGrad;
    ctx.fillRect(0, topY, w, gy - topY);

    // 2. Saha Beyaz Çizgileri (2.5D Perspektif)
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.lineWidth = 4;

    // Arka taç çizgisi
    ctx.beginPath();
    ctx.moveTo(0, topY + 4);
    ctx.lineTo(w, topY + 4);
    ctx.stroke();

    // Orta saha çizgisi
    ctx.beginPath();
    ctx.moveTo(midX, topY + 4);
    ctx.lineTo(midX, gy);
    ctx.stroke();

    // Perspektif orta saha elipsi ve santra noktası
    ctx.beginPath();
    ctx.ellipse(midX, (topY + 4 + gy) / 2, 92, 24, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(midX, (topY + 4 + gy) / 2, 7, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sol ve Sağ Ceza Sahası (2.5D Yamuk)
    ctx.beginPath();
    ctx.moveTo(0, topY + 14);
    ctx.lineTo(175, topY + 14);
    ctx.lineTo(210, gy);
    ctx.lineTo(0, gy);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(w, topY + 14);
    ctx.lineTo(w - 175, topY + 14);
    ctx.lineTo(w - 210, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();

    // Ön beyaz oyun çizgisi (y = 630)
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
    ctx.restore();

    // 3. Ön Zemin Kesiti (y: 630 -> 720) - Kafa Topu çim kalınlığı ve alt apron
    var earthGrad = ctx.createLinearGradient(0, gy, 0, h);
    earthGrad.addColorStop(0, earthTop);
    earthGrad.addColorStop(1, earthBottom);
    ctx.fillStyle = earthGrad;
    ctx.fillRect(0, gy, w, h - gy);

    // Ön çim dudağı (kalın yeşil kesit)
    ctx.fillStyle = frontLip;
    ctx.fillRect(0, gy, w, 16);

    // Dekoratif çim tutamları (ön kenar)
    ctx.fillStyle = c1;
    for (var gx = 0; gx < w; gx += 32) {
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx + 16, gy + 12);
      ctx.lineTo(gx + 32, gy);
      ctx.closePath();
      ctx.fill();
    }
  },

  drawGoals: function(ctx) {
    this._drawSingleGoal(ctx, this.leftGoal, this.netState.left, true);
    this._drawSingleGoal(ctx, this.rightGoal, this.netState.right, false);
  },

  // Kafa Topu 2.5D Kale + Örgülü Yaylı İp Ağı
  _drawSingleGoal: function(ctx, g, net, isLeft) {
    var gy = CONFIG.GROUND_Y;
    var topY = g.topY;

    // 2.5D perspektif koordinatları (gerçek 3 boyutlu kale derinliği)
    var frontX = isLeft ? g.x2 : g.x1;          // 95 veya 1185 (ön kale çizgisi)
    var backX = isLeft ? g.x1 + 4 : g.x2 - 4;   // 4 veya 1276 (ön arka köşe)
    var farFrontX = isLeft ? frontX - 10 : frontX + 10; // Arka-üst ön direk x (derinlik)
    var farPostX = isLeft ? backX + 18 : backX - 18;    // Arka-üst dip direk x
    var farTopY = topY - 14;
    var farBotY = gy - 28;

    // Lokal ip dalgası fonksiyonu
    function bulgeAt(y, weight) {
      var dist = Math.abs(y - net.impactY);
      var wave = Math.exp(-(dist * dist) / 5200);
      var dir = isLeft ? -1 : 1;
      return dir * net.disp * weight * (0.3 + 0.7 * wave);
    }

    ctx.save();

    // 1. Arka ağ ve tavan gölge alanı (2.5D derinlik hacmi)
    ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.beginPath();
    ctx.moveTo(frontX, topY);
    ctx.lineTo(farFrontX, farTopY);
    ctx.lineTo(farPostX, farTopY);
    ctx.lineTo(farPostX, farBotY);
    ctx.lineTo(backX, gy);
    ctx.lineTo(frontX, gy);
    ctx.closePath();
    ctx.fill();

    // Arka-iç kale direkleri (arka düzlem, oyunun arkasında derinlik verir)
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.75)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(farFrontX, farTopY);
    ctx.lineTo(farFrontX, farBotY);
    ctx.moveTo(farPostX, farTopY);
    ctx.lineTo(farPostX, farBotY);
    ctx.lineTo(farFrontX, farBotY);
    ctx.moveTo(farPostX, farTopY);
    ctx.lineTo(farFrontX, farTopY);
    ctx.stroke();

    // 2. Kale İpleri / Örgülü Ağ Çizimi
    var ropeColor = 'rgba(248, 250, 252, 0.88)';
    var ropeBackColor = 'rgba(226, 232, 240, 0.45)';
    var ropeShadow = 'rgba(15, 23, 42, 0.35)';
    var hSteps = 10;
    var vSteps = 7;

    // Arka-iç duvar ipleri (derinlik hissi için arka kale yüzeyi)
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = ropeBackColor;
    for (var bh = 1; bh < hSteps; bh++) {
      var bhf = bh / hSteps;
      var by = UTILS.lerp(farTopY, farBotY, bhf);
      ctx.beginPath();
      ctx.moveTo(farPostX + bulgeAt(by, 0.5), by);
      ctx.lineTo(farFrontX, by);
      ctx.stroke();
    }
    for (var bv = 1; bv < 5; bv++) {
      var bvf = bv / 5;
      var bxWall = UTILS.lerp(farPostX, farFrontX, bvf);
      ctx.beginPath();
      ctx.moveTo(bxWall, farTopY);
      ctx.lineTo(bxWall, farBotY);
      ctx.stroke();
    }

    // Tavan ipleri (ön üst direk ile arka-üst direk arası çapraz gerilmiş ipler)
    ctx.lineWidth = 2.0;
    ctx.strokeStyle = ropeColor;
    for (var t = 0; t <= vSteps; t++) {
      var tf = t / vSteps;
      var fx = UTILS.lerp(backX, frontX, tf);
      var bx = UTILS.lerp(farPostX, farFrontX, tf);
      ctx.beginPath();
      ctx.moveTo(fx, topY);
      ctx.quadraticCurveTo((fx + bx) * 0.5, (topY + farTopY) * 0.5 + 3, bx, farTopY);
      ctx.stroke();
    }
    // Tavan boylamasına ip
    ctx.beginPath();
    ctx.moveTo(UTILS.lerp(backX, farPostX, 0.5), UTILS.lerp(topY, farTopY, 0.5) + 2);
    ctx.lineTo(UTILS.lerp(frontX, farFrontX, 0.5), UTILS.lerp(topY, farTopY, 0.5) + 2);
    ctx.stroke();

    // Dikey ipler (üstten zemine esnek catenary + vuruş dalgası)
    for (var v = 0; v <= vSteps; v++) {
      var vf = v / vSteps;
      var topAnchorX = UTILS.lerp(backX, frontX, vf);
      var botAnchorX = UTILS.lerp(backX, frontX, vf);
      var weight = 1.0 - vf * 0.65; // Arka ipler daha çok esner

      // İp gölgesi + ana beyaz ip
      for (var pass = 0; pass < 2; pass++) {
        ctx.strokeStyle = pass === 0 ? ropeShadow : ropeColor;
        ctx.lineWidth = pass === 0 ? 3.4 : 2.1;
        ctx.beginPath();
        for (var s = 0; s <= hSteps; s++) {
          var sf = s / hSteps;
          var py = UTILS.lerp(topY, gy, sf);
          var sag = Math.sin(sf * Math.PI) * (isLeft ? -5 : 5) * (1 - vf * 0.5);
          var px = UTILS.lerp(topAnchorX, botAnchorX, sf) + sag + bulgeAt(py, weight);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    }

    // Yatay ve çapraz (baklava/kare örgü) ipler + düğüm noktaları
    var knots = [];
    for (var h = 1; h < hSteps; h++) {
      var hf = h / hSteps;
      var rowY = UTILS.lerp(topY, gy, hf);
      var sagY = Math.sin(hf * Math.PI) * 3;
      var rowBulge = bulgeAt(rowY, 1.0);

      for (var passH = 0; passH < 2; passH++) {
        ctx.strokeStyle = passH === 0 ? ropeShadow : ropeColor;
        ctx.lineWidth = passH === 0 ? 3.4 : 2.1;
        ctx.beginPath();
        var startX = backX + rowBulge;
        var midRopeX = UTILS.lerp(backX, frontX, 0.5) + rowBulge * 0.55;
        var endX = frontX;
        ctx.moveTo(startX, rowY);
        ctx.quadraticCurveTo(midRopeX, rowY + sagY + 3, endX, rowY);
        ctx.stroke();
      }

      // Düğüm noktalarını kaydet
      for (var kv = 1; kv < vSteps; kv++) {
        var kvf = kv / vSteps;
        var kx = UTILS.lerp(backX, frontX, kvf) + bulgeAt(rowY, 1 - kvf * 0.65);
        knots.push({ x: kx, y: rowY + sagY * (1 - kvf) });
      }
    }

    // Kalın düğüm noktaları (ip kesişimleri)
    ctx.fillStyle = '#ffffff';
    for (var kn = 0; kn < knots.length; kn++) {
      ctx.beginPath();
      ctx.arc(knots[kn].x, knots[kn].y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Kale Arka Destek Çubuğu (Kıvrımlı Kafa Topu Stadyum Direği)
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Arka köşe birleşim demiri
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(backX, topY);
    ctx.lineTo(farPostX, farTopY);
    ctx.moveTo(backX, gy);
    ctx.lineTo(farPostX, farBotY);
    ctx.stroke();

    // Zemin gergi demiri
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(backX, gy);
    ctx.lineTo(frontX, gy);
    ctx.stroke();

    // Dış arka kavisli destek demiri
    ctx.strokeStyle = '#1e272c';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(backX, topY);
    ctx.lineTo(backX, gy);
    ctx.stroke();

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(backX, topY);
    ctx.lineTo(backX, gy);
    ctx.stroke();

    // 4. Ön Üst Direk Kapsülü (Fiziksel çarpışma yüzeyiyle birebir)
    // Dış koyu kontur
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = CONFIG.CROSSBAR_THICKNESS + 4;
    ctx.beginPath();
    ctx.moveTo(g.x1, topY);
    ctx.lineTo(g.x2, topY);
    ctx.stroke();

    // 3D silindir beyaz direk dolgusu
    var barGrad = ctx.createLinearGradient(0, topY - 8, 0, topY + 8);
    barGrad.addColorStop(0, '#ffffff');
    barGrad.addColorStop(0.55, '#f1f5f9');
    barGrad.addColorStop(1, '#94a3b8');
    ctx.strokeStyle = barGrad;
    ctx.lineWidth = CONFIG.CROSSBAR_THICKNESS;
    ctx.beginPath();
    ctx.moveTo(g.x1, topY);
    ctx.lineTo(g.x2, topY);
    ctx.stroke();

    // Direk ucu takım renkli şerit halkası
    ctx.fillStyle = isLeft ? '#e74c3c' : '#3498db';
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 2;
    var capX = isLeft ? frontX - 8 : frontX + 2;
    ctx.fillRect(capX, topY - 8, 6, 16);
    ctx.strokeRect(capX, topY - 8, 6, 16);

    ctx.restore();
  },

  drawSnow: function(ctx) {
    ctx.fillStyle = '#ffffff';
    for (var i = 0; i < this.snowflakes.length; i++) {
      var s = this.snowflakes[i];
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Direkler üstünde kar birikintisi
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(48, this.leftGoal.topY - 9, 48, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(CONFIG.CANVAS_WIDTH - 48, this.rightGoal.topY - 9, 48, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
};
