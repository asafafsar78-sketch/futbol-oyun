/* =============================================================================
   KAFA KAFAYA - MATEMATİK, VEKTÖR VE ÇARPIŞMA YARDIMCILARI
   ============================================================================= */

var UTILS = {
  // Sınırlandırma
  clamp: function(val, min, max) {
    return Math.max(min, Math.min(max, val));
  },

  // Doğrusal enterpolasyon (lerp)
  lerp: function(a, b, t) {
    return a + (b - a) * t;
  },

  // İki nokta arası mesafe karesi ve gerçek mesafe
  distSq: function(x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    return dx * dx + dy * dy;
  },

  dist: function(x1, y1, x2, y2) {
    return Math.sqrt(UTILS.distSq(x1, y1, x2, y2));
  },

  // Radyan / Derece dönüşümleri
  degToRad: function(deg) {
    return (deg * Math.PI) / 180;
  },

  radToDeg: function(rad) {
    return (rad * 180) / Math.PI;
  },

  // Easing fonksiyonları
  easeOutQuad: function(t) {
    return t * (2 - t);
  },

  easeOutBack: function(t) {
    var c1 = 1.70158;
    var c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },

  easeInOutQuad: function(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  },

  // Daire ile Daire çarpışma testi
  // Dönüş: { collided, nx, ny, depth, dist }
  checkCircleCircle: function(x1, y1, r1, x2, y2, r2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var dSq = dx * dx + dy * dy;
    var rSum = r1 + r2;

    if (dSq >= rSum * rSum) {
      return { collided: false };
    }

    var d = Math.sqrt(dSq);
    if (d < 0.0001) {
      // Tam merkezde çakışma durumu
      return { collided: true, nx: 1, ny: 0, depth: rSum, dist: 0 };
    }

    return {
      collided: true,
      nx: dx / d, // 1'den 2'ye doğru normal
      ny: dy / d,
      depth: rSum - d,
      dist: d
    };
  },

  // Bir noktanın doğru parçasına (segment) en yakın noktası
  closestPointOnSegment: function(px, py, x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var lenSq = dx * dx + dy * dy;

    if (lenSq < 0.00001) {
      return { x: x1, y: y1, t: 0 };
    }

    var t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
    t = UTILS.clamp(t, 0, 1);

    return {
      x: x1 + t * dx,
      y: y1 + t * dy,
      t: t
    };
  },

  // Daire ile Kapsül (veya kalın yuvarlak uçlu çizgi) çarpışması
  // cx, cy, cr: daire
  // x1, y1, x2, y2, capRadius: kapsül ekseni ve yarıçapı
  checkCircleCapsule: function(cx, cy, cr, x1, y1, x2, y2, capRadius) {
    var closest = UTILS.closestPointOnSegment(cx, cy, x1, y1, x2, y2);
    return UTILS.checkCircleCircle(closest.x, closest.y, capRadius, cx, cy, cr);
  },

  // LocalStorage güvenli erişim
  storageGet: function(key, defaultVal) {
    try {
      var item = localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : defaultVal;
    } catch (e) {
      return defaultVal;
    }
  },

  storageSet: function(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // Gizli mod veya kota aşımı durumunda sessizce geç
    }
  },

  // Hız (px/s) -> km/s dönüşümü (ekran boyutu ve top ölçeğine göre yaklaşık görsel hız)
  // 1000 px/s ≈ 90 km/s olarak ölçeklenir
  speedToKmh: function(speedPx) {
    return Math.round(speedPx * 0.09);
  }
};

// Eski tarayıcılar için ctx.roundRect polyfill desteği
if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, radii) {
    var r = radii || 0;
    if (typeof r === 'number') r = [r, r, r, r];
    this.beginPath();
    this.moveTo(x + r[0], y);
    this.lineTo(x + w - r[1], y);
    this.quadraticCurveTo(x + w, y, x + w, y + r[1]);
    this.lineTo(x + w, y + h - r[2]);
    this.quadraticCurveTo(x + w, y + h, x + w - r[2], y + h);
    this.lineTo(x + r[3], y + h);
    this.quadraticCurveTo(x, y + h, x, y + h - r[3]);
    this.lineTo(x, y + r[0]);
    this.quadraticCurveTo(x, y, x + r[0], y);
    this.closePath();
    return this;
  };
}

