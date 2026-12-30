/* =============================================================================
   KAFA KAFAYA - 22 ÖZGÜN KAFA TOPU KARAKTERİ, ÜSTLER VE KOSTÜM BAŞLIKLARI
   Büyük ifadeli kafa, forma-şort desenleri, kramponlu şut bacağı ve mağaza kostümleri
   ============================================================================= */

var CHARACTERS = {
  list: [
    {
      id: 'aslan',
      name: 'Aslan Kral',
      hairStyle: 'spiky',
      skinColor: '#f3c68f',
      skinShadow: '#d9a166',
      hairColor: '#d35400',
      eyeColor: '#b7560b',
      jerseyColor: '#e74c3c',
      jerseyAltColor: '#c0392b',
      shortsColor: '#2c3e50',
      shoeColor: '#f39c12',
      jerseyPattern: 'stripe',
      accessory: 'headband',
      beardStyle: 'none',
      superColor: '#e67e22'
    },
    {
      id: 'firtina',
      name: 'Fırtına',
      hairStyle: 'ponytail',
      skinColor: '#ffdbac',
      skinShadow: '#e6b885',
      hairColor: '#2c3e50',
      eyeColor: '#2980b9',
      jerseyColor: '#2980b9',
      jerseyAltColor: '#16a085',
      shortsColor: '#1a252f',
      shoeColor: '#3498db',
      jerseyPattern: 'stripe',
      accessory: 'lightning',
      beardStyle: 'none',
      superColor: '#00d2d3'
    },
    {
      id: 'panter',
      name: 'Kara Panter',
      hairStyle: 'bald',
      skinColor: '#8d5524',
      skinShadow: '#6b3e17',
      hairColor: '#1a1a1a',
      eyeColor: '#5c3c1e',
      jerseyColor: '#2c3e50',
      jerseyAltColor: '#34495e',
      shortsColor: '#111827',
      shoeColor: '#f1c40f',
      jerseyPattern: 'stripe',
      accessory: 'sweatband',
      beardStyle: 'goatee',
      superColor: '#9b59b6'
    },
    {
      id: 'volkan',
      name: 'Volkan',
      hairStyle: 'mohawk',
      skinColor: '#e0ac69',
      skinShadow: '#c48b47',
      hairColor: '#c0392b',
      eyeColor: '#8e2a1d',
      jerseyColor: '#e67e22',
      jerseyAltColor: '#d35400',
      shortsColor: '#2d3436',
      shoeColor: '#e74c3c',
      jerseyPattern: 'stripe',
      accessory: 'scar',
      beardStyle: 'stubble',
      superColor: '#ff4757'
    },
    {
      id: 'samuray',
      name: 'Samuray',
      hairStyle: 'topknot',
      skinColor: '#ffdbac',
      skinShadow: '#e2b580',
      hairColor: '#1e272c',
      eyeColor: '#2c3e50',
      jerseyColor: '#16a085',
      jerseyAltColor: '#27ae60',
      shortsColor: '#1e272c',
      shoeColor: '#ecf0f1',
      jerseyPattern: 'stripe',
      accessory: 'ninja_band',
      beardStyle: 'goatee',
      superColor: '#1dd1a1'
    },
    {
      id: 'turbo',
      name: 'Kasklı Turbo',
      hairStyle: 'helmet',
      skinColor: '#f1c27d',
      skinShadow: '#d49e58',
      hairColor: '#f39c12',
      eyeColor: '#16a085',
      jerseyColor: '#27ae60',
      jerseyAltColor: '#2ecc71',
      shortsColor: '#1e272c',
      shoeColor: '#2c3e50',
      jerseyPattern: 'stripe',
      accessory: 'goggles',
      beardStyle: 'none',
      superColor: '#10ac84'
    },
    {
      id: 'afro',
      name: 'Disko Afro',
      hairStyle: 'afro',
      skinColor: '#7a4b2a',
      skinShadow: '#5a3319',
      hairColor: '#222629',
      eyeColor: '#4b2c17',
      jerseyColor: '#8e44ad',
      jerseyAltColor: '#9b59b6',
      shortsColor: '#2c2238',
      shoeColor: '#e056fd',
      jerseyPattern: 'stripe',
      accessory: 'star_glasses',
      beardStyle: 'none',
      superColor: '#be2edd'
    },
    {
      id: 'buzkurt',
      name: 'Buzkurt',
      hairStyle: 'braids',
      skinColor: '#ffdfba',
      skinShadow: '#e2ba8c',
      hairColor: '#dff9fb',
      eyeColor: '#3498db',
      jerseyColor: '#3498db',
      jerseyAltColor: '#54a0ff',
      shortsColor: '#1e3799',
      shoeColor: '#ffffff',
      jerseyPattern: 'stripe',
      accessory: 'earrings',
      beardStyle: 'stubble',
      superColor: '#70a1ff'
    },
    {
      id: 'kaptan',
      name: 'Kaptan',
      hairStyle: 'wavy',
      skinColor: '#f5cba7',
      skinShadow: '#d4a373',
      hairColor: '#4a2c11',
      eyeColor: '#b7560b',
      jerseyColor: '#1b4f72',
      jerseyAltColor: '#154360',
      shortsColor: '#f8f9fa',
      shoeColor: '#f1c40f',
      jerseyPattern: 'sash',
      accessory: 'captain_band',
      beardStyle: 'stubble',
      superColor: '#f1c40f'
    },
    {
      id: 'ninja',
      name: 'Gölge Ninja',
      hairStyle: 'ninja_hood',
      skinColor: '#ffdbac',
      skinShadow: '#e0b078',
      hairColor: '#111827',
      eyeColor: '#ef4444',
      jerseyColor: '#1f2937',
      jerseyAltColor: '#374151',
      shortsColor: '#111827',
      shoeColor: '#ef4444',
      jerseyPattern: 'stripe',
      accessory: 'ninja_mask',
      beardStyle: 'none',
      superColor: '#ef4444'
    },
    {
      id: 'midas',
      name: 'Kral Midas',
      hairStyle: 'curly',
      skinColor: '#f3c68f',
      skinShadow: '#d6a063',
      hairColor: '#5d4037',
      eyeColor: '#d97706',
      jerseyColor: '#7e22ce',
      jerseyAltColor: '#6b21a8',
      shortsColor: '#facc15',
      shoeColor: '#facc15',
      jerseyPattern: 'hoop',
      accessory: 'crown',
      beardStyle: 'mustache',
      superColor: '#facc15'
    },
    {
      id: 'robot',
      name: 'Siber Bot',
      hairStyle: 'antenna',
      skinColor: '#cbd5e1',
      skinShadow: '#94a3b8',
      hairColor: '#06b6d4',
      eyeColor: '#22c55e',
      jerseyColor: '#0284c7',
      jerseyAltColor: '#0369a1',
      shortsColor: '#0f172a',
      shoeColor: '#22d3ee',
      jerseyPattern: 'stripe',
      accessory: 'cyber_visor',
      beardStyle: 'none',
      superColor: '#22d3ee'
    },
    {
      id: 'viking',
      name: 'Kızıl Viking',
      hairStyle: 'viking_helmet',
      skinColor: '#fad7a0',
      skinShadow: '#dcad6e',
      hairColor: '#d35400',
      eyeColor: '#2563eb',
      jerseyColor: '#991b1b',
      jerseyAltColor: '#7f1d1d',
      shortsColor: '#451a03',
      shoeColor: '#78350f',
      jerseyPattern: 'sash',
      accessory: 'none',
      beardStyle: 'full_beard',
      superColor: '#f97316'
    },
    {
      id: 'samba',
      name: 'Samba Yıldız',
      hairStyle: 'fade',
      skinColor: '#c68642',
      skinShadow: '#9e6229',
      hairColor: '#1a1a1a',
      eyeColor: '#4a2c11',
      jerseyColor: '#eab308',
      jerseyAltColor: '#ca8a04',
      shortsColor: '#15803d',
      shoeColor: '#22c55e',
      jerseyPattern: 'hoop',
      accessory: 'cool_shades',
      beardStyle: 'none',
      superColor: '#22c55e'
    },
    {
      id: 'korsan',
      name: 'Kaptan Korsan',
      hairStyle: 'bandana',
      skinColor: '#e0ac69',
      skinShadow: '#bd8342',
      hairColor: '#1e272c',
      eyeColor: '#2c3e50',
      jerseyColor: '#b91c1c',
      jerseyAltColor: '#991b1b',
      shortsColor: '#18181b',
      shoeColor: '#18181b',
      jerseyPattern: 'hoop',
      accessory: 'eyepatch',
      beardStyle: 'mustache',
      superColor: '#f43f5e'
    },
    {
      id: 'uzayli',
      name: 'Uzaylı Zorg',
      hairStyle: 'alien_antennae',
      skinColor: '#84cc16',
      skinShadow: '#65a30d',
      hairColor: '#4d7c0f',
      eyeColor: '#9333ea',
      jerseyColor: '#6d28d9',
      jerseyAltColor: '#5b21b6',
      shortsColor: '#312e81',
      shoeColor: '#a3e635',
      jerseyPattern: 'sash',
      accessory: 'none',
      beardStyle: 'none',
      superColor: '#a3e635'
    },
    // --- MAĞAZA ÖZEL KARAKTER KOSTÜMLERİ ---
    {
      id: 'kovboy',
      name: 'Kovboy Joe',
      hairStyle: 'cowboy',
      skinColor: '#f1c27d',
      skinShadow: '#cf9652',
      hairColor: '#5c3c1e',
      eyeColor: '#78350f',
      jerseyColor: '#b45309',
      jerseyAltColor: '#92400e',
      shortsColor: '#1e3a8a',
      shoeColor: '#78350f',
      jerseyPattern: 'check',
      accessory: 'none',
      beardStyle: 'stubble',
      superColor: '#f59e0b'
    },
    {
      id: 'kardanadam',
      name: 'Kardan Adam',
      hairStyle: 'tophat',
      skinColor: '#f8fafc',
      skinShadow: '#cbd5e1',
      hairColor: '#1e293b',
      eyeColor: '#0f172a',
      jerseyColor: '#0ea5e9',
      jerseyAltColor: '#0284c7',
      shortsColor: '#1e293b',
      shoeColor: '#ef4444',
      jerseyPattern: 'hoop',
      accessory: 'carrot_nose',
      beardStyle: 'none',
      superColor: '#38bdf8'
    },
    {
      id: 'buyucu',
      name: 'Büyücü Merlin',
      hairStyle: 'wizard',
      skinColor: '#ffdbac',
      skinShadow: '#d9b080',
      hairColor: '#e2e8f0',
      eyeColor: '#6366f1',
      jerseyColor: '#4338ca',
      jerseyAltColor: '#312e81',
      shortsColor: '#1e1b4b',
      shoeColor: '#facc15',
      jerseyPattern: 'star',
      accessory: 'none',
      beardStyle: 'full_beard',
      superColor: '#818cf8'
    },
    {
      id: 'superkahraman',
      name: 'Süper Şimşek',
      hairStyle: 'super_hair',
      skinColor: '#ffdbac',
      skinShadow: '#dfb07c',
      hairColor: '#1e293b',
      eyeColor: '#0284c7',
      jerseyColor: '#dc2626',
      jerseyAltColor: '#b91c1c',
      shortsColor: '#1d4ed8',
      shoeColor: '#facc15',
      jerseyPattern: 'star',
      accessory: 'hero_mask',
      beardStyle: 'none',
      superColor: '#facc15'
    },
    {
      id: 'firavun',
      name: 'Firavun Ra',
      hairStyle: 'pharaoh',
      skinColor: '#d99b52',
      skinShadow: '#b07433',
      hairColor: '#1e293b',
      eyeColor: '#eab308',
      jerseyColor: '#eab308',
      jerseyAltColor: '#ca8a04',
      shortsColor: '#1d4ed8',
      shoeColor: '#facc15',
      jerseyPattern: 'halves',
      accessory: 'none',
      beardStyle: 'goatee',
      superColor: '#fde047'
    },
    {
      id: 'sovalye',
      name: 'Altın Şövalye',
      hairStyle: 'knight_helm',
      skinColor: '#e2e8f0',
      skinShadow: '#94a3b8',
      hairColor: '#dc2626',
      eyeColor: '#f59e0b',
      jerseyColor: '#f59e0b',
      jerseyAltColor: '#d97706',
      shortsColor: '#334155',
      shoeColor: '#cbd5e1',
      jerseyPattern: 'sash',
      accessory: 'none',
      beardStyle: 'none',
      superColor: '#fbbf24'
    },
    {
      id: 'herkul',
      name: 'Yakışıklı Herkül',
      hairStyle: 'handsome_quiff',
      skinColor: '#f4c794',
      skinShadow: '#d89f63',
      hairColor: '#2d1e14',
      eyeColor: '#0ea5e9',
      jerseyColor: '#e11d48',
      jerseyAltColor: '#9f1239',
      shortsColor: '#0f172a',
      shoeColor: '#f59e0b',
      jerseyPattern: 'sash',
      accessory: 'none',
      beardStyle: 'stubble',
      superColor: '#f43f5e',
      muscular: true
    },
    {
      id: 'emicey',
      name: 'Emicey',
      hairStyle: 'fade',
      skinColor: '#f1c27d',
      skinShadow: '#d19b54',
      hairColor: '#1e293b',
      eyeColor: '#16a34a',
      jerseyColor: '#22c55e',
      jerseyAltColor: '#0f172a',
      shortsColor: '#0f172a',
      shoeColor: '#84cc16',
      jerseyPattern: 'keeper',
      accessory: 'none',
      beardStyle: 'stubble',
      superColor: '#4ade80',
      isGoalkeeper: true
    },
    {
      id: 'selman_hoca',
      name: 'Selman Hoca',
      hairStyle: 'wavy',
      skinColor: '#f3c68f',
      skinShadow: '#d9a166',
      hairColor: '#1e293b',
      eyeColor: '#1e40af',
      jerseyColor: '#1e3a8a',
      jerseyAltColor: '#f59e0b',
      shortsColor: '#0f172a',
      shoeColor: '#facc15',
      jerseyPattern: 'stripe',
      accessory: 'sweatband',
      beardStyle: 'goatee',
      superColor: '#38bdf8',
      muscular: true
    }
  ],

  getById: function(id) {
    for (var i = 0; i < this.list.length; i++) {
      if (this.list[i].id === id) return this.list[i];
    }
    return this.list[0];
  },

  // Ana Çizim Metodu (İnterpolasyonlu render)
  drawPlayer: function(ctx, player, ball, alpha, isAlternateJersey) {
    var charData = this.getById(player.characterId);
    var renderX = UTILS.lerp(player.prevX, player.x, alpha);
    var renderY = UTILS.lerp(player.prevY, player.y, alpha);
    var renderFootX = UTILS.lerp(player.prevFootX !== undefined ? player.prevFootX : player.footX, player.footX, alpha);
    var renderFootY = UTILS.lerp(player.prevFootY !== undefined ? player.prevFootY : player.footY, player.footY, alpha);
    var renderFootAngle = UTILS.lerp(player.prevFootAngle !== undefined ? player.prevFootAngle : player.footAngle, player.footAngle, alpha);

    var headR = player.getEffectiveHeadRadius ? player.getEffectiveHeadRadius() : player.headRadius;
    var bodyR = player.bodyRadius;

    var ballX = ball ? UTILS.lerp(ball.prevX !== undefined ? ball.prevX : ball.x, ball.x, alpha) : null;
    var ballY = ball ? UTILS.lerp(ball.prevY !== undefined ? ball.prevY : ball.y, ball.y, alpha) : null;

    ctx.save();
    ctx.translate(renderX, renderY);

    if (player.suspendedTimer > 0) {
      ctx.globalAlpha = 0.38;
    }

    // Yerde yumuşak gölge
    var gy = CONFIG.GROUND_Y;
    var bottomY = headR + bodyR;
    var distToGround = gy - (renderY + bottomY);
    if (distToGround >= -10 && distToGround < 280) {
      var clampedDist = Math.max(0, distToGround);
      var shadowW = (bodyR + 20) * Math.max(0.32, 1 - clampedDist / 280);
      ctx.save();
      ctx.translate(0, bottomY + distToGround);
      ctx.scale(shadowW / 32, 0.28);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Yön çevirme (sağa veya sola)
    ctx.scale(player.facing, 1);

    // Koşu sırasında hafif öne eğilme + gol sevinci dönüşü + squash & stretch
    var lean = UTILS.clamp(player.vx * 0.00022 * player.facing, -0.09, 0.09);
    if (player.celebrationTimer > 0) {
      if (player.celebrationType === 'flip' || player.celebrationType === 'siu') {
        var flipProg = 1 - (player.celebrationTimer / 0.9);
        lean += -flipProg * Math.PI * 2;
      } else if (player.celebrationType === 'dance') {
        lean += Math.sin(player.celebrationTimer * 26) * 0.24;
      } else if (player.celebrationType === 'slide' || player.celebrationType === 'knee_slide') {
        lean = -0.40;
      }
    }
    ctx.rotate(lean);
    ctx.scale(1 / player.squashStretch, player.squashStretch);

    // Süper güç aurası (hazırsa)
    if (player.superActive) {
      ctx.save();
      ctx.strokeStyle = charData.superColor;
      ctx.lineWidth = 6;
      ctx.shadowColor = charData.superColor;
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(0, 4, headR + 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Buz gücü / donma bloğu
    if (player.powerup === 'freeze') {
      ctx.save();
      ctx.fillStyle = 'rgba(116, 185, 255, 0.35)';
      ctx.strokeStyle = '#74b9ff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-headR - 8, -headR - 12, headR * 2 + 16, headR * 2 + bodyR * 2 + 12, 16);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    var relFootX = (renderFootX - renderX) * player.facing;
    var relFootY = renderFootY - renderY;

    this._drawCharacterBodyAndHead(ctx, {
      charData: charData,
      jerseyId: player.jerseyId || 'default',
      hatId: player.hatId || 'none',
      headR: headR,
      bodyR: bodyR,
      isAlternateJersey: isAlternateJersey,
      jerseyNumber: player.isLeft ? '10' : '7',
      bobY: player.bobOffset || 0,
      walkCycle: player.walkCycle,
      speedFactor: UTILS.clamp(Math.abs(player.vx) / CONFIG.PLAYER_MAX_SPEED, 0, 1),
      isMoving: Math.abs(player.vx) > 20,
      isKicking: player.isKicking,
      kickTimer: player.kickTimer,
      relFootX: relFootX,
      relFootY: relFootY,
      footAngle: -(renderFootAngle * player.facing) * 0.45,
      footRadius: player.footRadius,
      isBlinking: player.isBlinking,
      expression: player.expression,
      facing: player.facing,
      renderX: renderX,
      renderY: renderY,
      ballX: ballX,
      ballY: ballY
    });

    // Sersemleme Yıldızları (Dizzy)
    if (player.expression === 'dizzy' || player.stunTimer > 0) {
      this.drawDizzyStars(ctx, headR);
    }

    // Güçlendirme İkonu ve Geri Sayım Halkası
    if (player.powerup && player.powerupTimer > 0) {
      this.drawPowerupRing(ctx, player, headR);
    }

    ctx.restore();

    // Sarı kart veya 5 sn oyun dışı göstergesi (oyuncu üstünde)
    if (player.suspendedTimer > 0 || player.yellowCards > 0) {
      ctx.save();
      ctx.translate(renderX, renderY - headR - 30);
      if (player.suspendedTimer > 0) {
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-24, -14, 16, 22, 3);
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 14px "Fredoka", sans-serif';
        ctx.fillStyle = '#fca5a5';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        var secTxt = Math.max(0.1, player.suspendedTimer).toFixed(1) + 's';
        ctx.strokeText(secTxt, 12, 2);
        ctx.fillText(secTxt, 12, 2);
      } else if (player.yellowCards > 0) {
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-8, -12, 16, 22, 3);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  },

  // Paylaşılan Kafa Topu Karakter Çizici (Maç + Tekrar + Önizleme)
  _drawCharacterBodyAndHead: function(ctx, opts) {
    var charData = opts.charData;
    var headR = opts.headR * 1.06; // Kafa Topu ikonik büyük kafa oranı
    var bodyR = opts.bodyR * 0.92; // Kompakt gövde
    var kit = (typeof SHOP !== 'undefined')
      ? SHOP.getEffectiveKit(charData, opts.jerseyId, opts.isAlternateJersey)
      : {
          jerseyColor: opts.isAlternateJersey ? charData.jerseyAltColor : charData.jerseyColor,
          shortsColor: charData.shortsColor || '#1e272c',
          shoeColor: charData.shoeColor,
          pattern: charData.jerseyPattern || 'stripe',
          trimColor: '#ffffff'
        };
    var bodyY = headR * 0.72;
    var bobY = opts.bobY || 0;

    // 1. Arka Destek Kramponu (Şortun hemen altında, Kafa Topu tarzı)
    var sf = opts.speedFactor !== undefined ? opts.speedFactor : (opts.isMoving ? 1 : 0);
    var backSwing = -Math.sin(opts.walkCycle) * 4 * sf;
    this._drawCleat(ctx, -9 + backSwing, bodyY + bodyR * 0.80, opts.footRadius * 0.92, -0.05, kit.shoeColor, true);

    // 2. Kompakt Futbolcu Gövdesi (Forma, Şort, Kollar)
    this._drawKitTorso(ctx, charData, kit, headR, bodyR, bodyY, opts);

    // 3. Ön Şut Bacağı, Çorap ve Kafa Topu Kramponu
    this._drawKickingLegAndCleat(ctx, kit, bodyY, bodyR, opts);

    // 4. Büyük Kafa Topu Kafası
    ctx.save();
    ctx.translate(0, -bobY);

    this.drawHairBack(ctx, charData, headR);

    var headGrad = ctx.createRadialGradient(-headR * 0.25, -headR * 0.32, headR * 0.12, 0, 0, headR * 1.1);
    headGrad.addColorStop(0, charData.skinColor);
    headGrad.addColorStop(0.75, charData.skinColor);
    headGrad.addColorStop(1, charData.skinShadow || charData.skinColor);

    ctx.fillStyle = headGrad;
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = Math.max(2.5, headR * 0.08);
    ctx.beginPath();
    ctx.arc(0, 0, headR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Kafa üstü parlaklık ve alt-arka çene gölgesi
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.beginPath();
    ctx.ellipse(-headR * 0.15, -headR * 0.52, headR * 0.42, headR * 0.18, -0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(0, 0, 0, 0.10)';
    ctx.beginPath();
    ctx.arc(0, 0, headR * 0.96, Math.PI * 0.35, Math.PI * 1.12);
    ctx.quadraticCurveTo(-headR * 0.35, headR * 0.55, headR * 0.45, headR * 0.85);
    ctx.closePath();
    ctx.fill();

    // Arka Kulak
    ctx.fillStyle = charData.skinColor;
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = Math.max(2, headR * 0.065);
    ctx.beginPath();
    ctx.ellipse(-headR * 0.88, headR * 0.08, headR * 0.16, headR * 0.22, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = charData.skinShadow || '#b97a4b';
    ctx.lineWidth = Math.max(1.5, headR * 0.04);
    ctx.beginPath();
    ctx.arc(-headR * 0.88, headR * 0.09, headR * 0.08, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();

    this.drawBeard(ctx, charData, headR);
    this.drawFace(ctx, opts, charData, headR);
    this.drawHair(ctx, charData, headR);

    // Saç üstü parlak vurgu (kel değilse)
    if (charData.hairStyle !== 'bald') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.beginPath();
      ctx.ellipse(-headR * 0.18, -headR * 0.72, headR * 0.36, headR * 0.12, -0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    this.drawAccessory(ctx, charData, headR);

    // Mağazadan takılan özel kostüm başlığı / şapka
    if (opts.hatId && opts.hatId !== 'none') {
      this.drawShopHat(ctx, opts.hatId, headR);
    }

    ctx.restore();
  },

  _drawKitTorso: function(ctx, charData, kit, headR, bodyR, bodyY, opts) {
    var jerseyColor = kit.jerseyColor;
    var topY = bodyY - bodyR * 0.36;
    var waistY = bodyY + bodyR * 0.44;
    var shortsBottomY = bodyY + bodyR * 0.78;
    var shoulderW = charData.muscular ? bodyR * 1.14 : bodyR * 0.92;
    var waistW = charData.muscular ? bodyR * 0.80 : bodyR * 0.82;

    ctx.save();

    // Kaslı oyuncu (Herkül) için belirgin kaslı kollar ve pazı gölgeleri
    if (charData.muscular) {
      var armSides = [-1, 1];
      for (var ai = 0; ai < armSides.length; ai++) {
        var s = armSides[ai];
        ctx.save();
        ctx.fillStyle = charData.skinColor || '#f4c794';
        ctx.strokeStyle = '#1a202c';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(s * (shoulderW + 4), topY + 13, 7.5, 10, s * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(s * (shoulderW + 7), topY + 25, 5.5, 8, s * -0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = charData.skinShadow || '#d89f63';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(s * (shoulderW + 3), topY + 12, 4.2, 0.2, Math.PI - 0.2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Kaleci (Emicey) için uzun kollu kaleci kazağı ve kaleci eldivenleri
    if (charData.isGoalkeeper || kit.pattern === 'keeper') {
      var gkSides = [-1, 1];
      for (var gi = 0; gi < gkSides.length; gi++) {
        var gs = gkSides[gi];
        ctx.save();
        ctx.fillStyle = kit.jerseyColor || '#22c55e';
        ctx.strokeStyle = '#1a202c';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(gs * (shoulderW - 3), topY + 6);
        ctx.lineTo(gs * (shoulderW + 10), topY + 18);
        ctx.lineTo(gs * (shoulderW + 6), topY + 29);
        ctx.lineTo(gs * (waistW - 2), topY + 19);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.ellipse(gs * (shoulderW + 9), topY + 29, 7.5, 6.2, gs * 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#22c55e';
        ctx.fillRect(gs * (shoulderW + 3), topY + 23, 8, 3.5);
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(gs * (shoulderW + 10), topY + 30, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Şort + yan şerit detayı (Kafa Topu kompakt alt gövde, kol yok)
    ctx.fillStyle = kit.shortsColor || '#1e272c';
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-waistW, waistY - 2);
    ctx.lineTo(waistW, waistY - 2);
    ctx.lineTo(waistW * 1.05, shortsBottomY);
    ctx.lineTo(2, shortsBottomY);
    ctx.lineTo(0, waistY + 5);
    ctx.lineTo(-2, shortsBottomY);
    ctx.lineTo(-waistW * 1.05, shortsBottomY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = kit.trimColor || 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(waistW * 0.78, waistY + 1);
    ctx.lineTo(waistW * 0.84, shortsBottomY - 2);
    ctx.stroke();

    // Forma gövdesi
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-shoulderW, topY + 6);
    ctx.quadraticCurveTo(0, topY - 4, shoulderW, topY + 6);
    ctx.lineTo(waistW, waistY);
    ctx.quadraticCurveTo(0, waistY + 5, -waistW, waistY);
    ctx.closePath();
    ctx.fillStyle = jerseyColor;
    ctx.fill();

    // Forma desenleri (içine kırpılmış)
    ctx.clip();
    var pat = kit.pattern || 'stripe';
    ctx.fillStyle = kit.trimColor || 'rgba(255, 255, 255, 0.25)';

    if (pat === 'hoop') {
      ctx.globalAlpha = 0.85;
      ctx.fillRect(-shoulderW, bodyY - bodyR * 0.14, shoulderW * 2, bodyR * 0.34);
    } else if (pat === 'sash') {
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(-shoulderW * 0.72, topY + 2);
      ctx.lineTo(-shoulderW * 0.25, topY + 2);
      ctx.lineTo(waistW * 0.82, waistY + 2);
      ctx.lineTo(waistW * 0.34, waistY + 2);
      ctx.closePath();
      ctx.fill();
    } else if (pat === 'halves') {
      ctx.globalAlpha = 0.9;
      ctx.fillRect(0, topY - 4, shoulderW + 4, waistY - topY + 12);
    } else if (pat === 'check') {
      ctx.globalAlpha = 0.35;
      var cw = 8;
      for (var cy = topY; cy < waistY; cy += cw) {
        for (var cx = -shoulderW; cx < shoulderW; cx += cw) {
          if ((Math.floor((cx + 50) / cw) + Math.floor((cy + 50) / cw)) % 2 === 0) {
            ctx.fillRect(cx, cy, cw, cw);
          }
        }
      }
    } else if (pat === 'star') {
      ctx.globalAlpha = 0.3;
      ctx.fillRect(-waistW * 0.9, bodyY - 4, waistW * 1.8, 8);
      ctx.globalAlpha = 0.95;
      ctx.beginPath();
      ctx.arc(-8, bodyY, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (pat === 'flame') {
      var fGrad = ctx.createLinearGradient(0, topY, 0, waistY);
      fGrad.addColorStop(0, '#facc15');
      fGrad.addColorStop(0.55, '#ea580c');
      fGrad.addColorStop(1, '#7f1d1d');
      ctx.fillStyle = fGrad;
      ctx.fillRect(-shoulderW, topY - 4, shoulderW * 2, waistY - topY + 10);
    } else if (pat === 'rainbow') {
      var rb = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#a855f7'];
      var rh = (waistY - topY + 4) / rb.length;
      for (var ri = 0; ri < rb.length; ri++) {
        ctx.fillStyle = rb[ri];
        ctx.fillRect(-shoulderW, topY + ri * rh, shoulderW * 2, rh + 1);
      }
    } else if (pat === 'keeper') {
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(-shoulderW, topY + 4);
      ctx.lineTo(shoulderW, topY + 4);
      ctx.lineTo(0, bodyY + 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#84cc16';
      ctx.fillRect(-waistW, bodyY + 3, waistW * 2, 4);
    } else {
      ctx.globalAlpha = 0.28;
      ctx.fillRect(-waistW * 0.25, topY, waistW * 0.5, waistY - topY + 4);
    }
    ctx.restore();

    // Forma dış çizgisi
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-shoulderW, topY + 6);
    ctx.quadraticCurveTo(0, topY - 4, shoulderW, topY + 6);
    ctx.lineTo(waistW, waistY);
    ctx.quadraticCurveTo(0, waistY + 5, -waistW, waistY);
    ctx.closePath();
    ctx.stroke();

    // Beyaz V-yaka
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, topY + 2);
    ctx.lineTo(2, topY + 11);
    ctx.lineTo(10, topY + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Forma göğüs arması (küçük kulüp kalkanı)
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-shoulderW * 0.56, topY + 7);
    ctx.lineTo(-shoulderW * 0.32, topY + 7);
    ctx.lineTo(-shoulderW * 0.32, topY + 13);
    ctx.quadraticCurveTo(-shoulderW * 0.44, topY + 17, -shoulderW * 0.56, topY + 13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Kaslı vücut göğüs/karın kası çizgileri
    if (charData.muscular) {
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.32)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-shoulderW * 0.42, topY + 14);
      ctx.quadraticCurveTo(-shoulderW * 0.16, topY + 20, -2, topY + 16);
      ctx.moveTo(shoulderW * 0.42, topY + 14);
      ctx.quadraticCurveTo(shoulderW * 0.16, topY + 20, 2, topY + 16);
      ctx.stroke();
    }

    // Kaleci göğsünde "1" arması
    if ((charData.isGoalkeeper || pat === 'keeper') && !opts.jerseyNumber) {
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.4;
      ctx.font = 'bold ' + Math.round(bodyR * 0.52) + 'px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeText('1', 2, bodyY + 5);
      ctx.fillText('1', 2, bodyY + 5);
    }

    // Forma numarası
    if (opts.jerseyNumber) {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 2.6;
      ctx.font = 'bold ' + Math.round(bodyR * 0.56) + 'px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeText(opts.jerseyNumber, 3, bodyY + 3);
      ctx.fillText(opts.jerseyNumber, 3, bodyY + 3);
    }

    ctx.restore();
  },

  _drawKickingLegAndCleat: function(ctx, kit, bodyY, bodyR, opts) {
    var hipX = 3;
    var hipY = bodyY + bodyR * 0.48;
    var fx = opts.relFootX;
    var fy = opts.relFootY;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(hipX, hipY);
    ctx.lineTo(fx - 3, fy - 3);
    ctx.stroke();

    ctx.strokeStyle = kit.jerseyColor;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(hipX, hipY);
    ctx.lineTo(fx - 3, fy - 3);
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    var midX = (hipX + fx - 3) * 0.5;
    var midY = (hipY + fy - 3) * 0.5;
    ctx.beginPath();
    ctx.moveTo(midX - 4, midY - 1);
    ctx.lineTo(midX + 4, midY + 1);
    ctx.stroke();
    ctx.restore();

    if (opts.isKicking && opts.kickTimer <= CONFIG.KICK_DURATION) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(hipX + 10, hipY + 4, 34, 0.4, -0.7, true);
      ctx.stroke();
      ctx.restore();
    }

    this._drawCleat(ctx, fx, fy - 2, opts.footRadius, opts.footAngle, kit.shoeColor, false);
  },

  _drawCleat: function(ctx, x, y, r, angle, shoeColor, isBack) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle || 0);
    if (isBack) ctx.globalAlpha = 0.88;

    // Daha büyük ve gerçekçi krampon oranları
    var w = r * 1.85;
    var h = r * 1.05;

    // 1. Krampon Çivileri (Tabanın altında, 2 topuk + 3 ön ayak metalik çivi)
    var studs = [-w * 0.62, -w * 0.34, w * 0.20, w * 0.48, w * 0.74];
    for (var i = 0; i < studs.length; i++) {
      ctx.fillStyle = '#cbd5e1';
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(studs[i] - 3, h * 0.46);
      ctx.lineTo(studs[i] - 2, h * 0.76);
      ctx.lineTo(studs[i] + 2, h * 0.76);
      ctx.lineTo(studs[i] + 3, h * 0.46);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 2. Dil (Bağcıkların altındaki krampon dili)
    ctx.fillStyle = isBack ? '#1e293b' : '#f8fafc';
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-w * 0.14, -h * 0.56);
    ctx.quadraticCurveTo(w * 0.04, -h * 0.96, w * 0.24, -h * 0.58);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3. Ana Krampon Gövdesi (3D gradyanlı deri/sentetik üst yüzey)
    var upperGrad = ctx.createLinearGradient(0, -h * 0.8, 0, h * 0.5);
    if (isBack) {
      upperGrad.addColorStop(0, '#475569');
      upperGrad.addColorStop(1, '#1e293b');
    } else {
      upperGrad.addColorStop(0, shoeColor);
      upperGrad.addColorStop(0.75, shoeColor);
      upperGrad.addColorStop(1, '#1e293b');
    }

    ctx.fillStyle = upperGrad;
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    // Topuk arkası -> bilek oyuntusu -> tarak/burun -> taban kavisi
    ctx.moveTo(-w * 0.78, h * 0.40);
    ctx.quadraticCurveTo(-w * 0.86, -h * 0.22, -w * 0.76, -h * 0.76);
    ctx.quadraticCurveTo(-w * 0.42, -h * 0.58, -w * 0.08, -h * 0.68);
    ctx.quadraticCurveTo(w * 0.36, -h * 0.42, w * 0.86, -h * 0.26);
    ctx.quadraticCurveTo(w * 1.10, -h * 0.14, w * 1.02, h * 0.32);
    ctx.quadraticCurveTo(w * 0.94, h * 0.52, w * 0.65, h * 0.52);
    ctx.quadraticCurveTo(w * 0.05, h * 0.44, -w * 0.62, h * 0.52);
    ctx.quadraticCurveTo(-w * 0.76, h * 0.52, -w * 0.78, h * 0.40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!isBack) {
      // 4. Parlak üst deri ışık yansıması
      ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.beginPath();
      ctx.ellipse(w * 0.48, -h * 0.12, w * 0.34, h * 0.12, 0.18, 0, Math.PI * 2);
      ctx.fill();

      // 5. Topuk koruyucu (Heel Counter) ve dikiş çizgisi
      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      ctx.beginPath();
      ctx.moveTo(-w * 0.77, h * 0.38);
      ctx.quadraticCurveTo(-w * 0.82, -h * 0.20, -w * 0.74, -h * 0.68);
      ctx.quadraticCurveTo(-w * 0.40, -h * 0.36, -w * 0.36, h * 0.42);
      ctx.closePath();
      ctx.fill();

      // 6. Bilek yaka astarı (Padded Collar)
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-w * 0.72, -h * 0.70);
      ctx.quadraticCurveTo(-w * 0.42, -h * 0.52, -w * 0.12, -h * 0.62);
      ctx.stroke();

      // 7. Sert Taban Plakası (Outsole: beyaz orta şerit + koyu alt taban)
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-w * 0.74, h * 0.36);
      ctx.quadraticCurveTo(w * 0.05, h * 0.30, w * 0.98, h * 0.34);
      ctx.lineTo(w * 0.94, h * 0.48);
      ctx.quadraticCurveTo(w * 0.05, h * 0.42, -w * 0.70, h * 0.48);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 8. 3 Sportif Yan Şerit
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      for (var s = 0; s < 3; s++) {
        var sx = -w * 0.26 + s * (w * 0.15);
        ctx.beginPath();
        ctx.moveTo(sx, -h * 0.34 + s * 1.5);
        ctx.lineTo(sx + w * 0.14, h * 0.28);
        ctx.stroke();
      }

      // 9. Çapraz Bağcıklar
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      for (var l = 0; l < 3; l++) {
        var lx = w * 0.04 + l * (w * 0.15);
        var ly = -h * 0.54 + l * (h * 0.11);
        ctx.beginPath();
        ctx.moveTo(lx - 3, ly - 3);
        ctx.lineTo(lx + 4, ly + 4);
        ctx.moveTo(lx + 4, ly - 3);
        ctx.lineTo(lx - 3, ly + 4);
        ctx.stroke();
      }

      // 10. Burun dikiş kavisi
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(w * 0.62, -h * 0.28);
      ctx.quadraticCurveTo(w * 0.80, 0, w * 0.74, h * 0.30);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.restore();
  },

  drawHairBack: function(ctx, charData, r) {
    if (charData.hairStyle === 'ponytail') {
      ctx.fillStyle = charData.hairColor;
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-r * 0.6, -r * 0.55);
      ctx.quadraticCurveTo(-r * 1.55, -r * 0.35, -r * 1.32, r * 0.38);
      ctx.quadraticCurveTo(-r * 1.02, 0, -r * 0.55, -r * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (charData.hairStyle === 'afro') {
      ctx.fillStyle = charData.hairColor;
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(-r * 0.12, -r * 0.32, r * 1.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (charData.hairStyle === 'pharaoh') {
      ctx.fillStyle = '#eab308';
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-r * 0.2, -r * 1.12);
      ctx.lineTo(-r * 1.15, r * 0.65);
      ctx.lineTo(-r * 0.55, r * 0.78);
      ctx.lineTo(r * 0.55, -r * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  },

  drawHair: function(ctx, charData, r) {
    ctx.fillStyle = charData.hairColor;
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = Math.max(2.2, r * 0.07);
    ctx.lineJoin = 'round';

    var style = charData.hairStyle;

    if (style === 'spiky') {
      ctx.beginPath();
      ctx.moveTo(-r * 0.88, -r * 0.25);
      ctx.lineTo(-r * 1.05, -r * 0.85);
      ctx.lineTo(-r * 0.62, -r * 0.72);
      ctx.lineTo(-r * 0.52, -r * 1.25);
      ctx.lineTo(-r * 0.12, -r * 0.92);
      ctx.lineTo(r * 0.18, -r * 1.32);
      ctx.lineTo(r * 0.42, -r * 0.92);
      ctx.lineTo(r * 0.82, -r * 1.15);
      ctx.lineTo(r * 0.72, -r * 0.55);
      ctx.quadraticCurveTo(0, -r * 0.75, -r * 0.88, -r * 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style === 'ponytail') {
      ctx.beginPath();
      ctx.arc(-r * 0.05, -r * 0.42, r * 0.76, Math.PI * 0.92, -0.05, false);
      ctx.quadraticCurveTo(0, -r * 0.65, -r * 0.8, -r * 0.32);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style === 'bald') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.beginPath();
      ctx.ellipse(-r * 0.22, -r * 0.62, r * 0.28, r * 0.11, -0.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (style === 'mohawk') {
      ctx.beginPath();
      ctx.moveTo(-r * 0.25, -r * 0.72);
      ctx.lineTo(-r * 0.18, -r * 1.38);
      ctx.lineTo(r * 0.08, -r * 1.22);
      ctx.lineTo(r * 0.26, -r * 1.42);
      ctx.lineTo(r * 0.38, -r * 0.75);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style === 'topknot') {
      ctx.beginPath();
      ctx.arc(0, -r * 0.5, r * 0.72, Math.PI * 0.95, 0.05, false);
      ctx.quadraticCurveTo(0, -r * 0.72, -r * 0.7, -r * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(-r * 0.05, -r * 1.15, r * 0.24, r * 0.2, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (style === 'helmet') {
      ctx.fillStyle = '#f39c12';
      ctx.beginPath();
      ctx.arc(0, -r * 0.08, r * 1.07, Math.PI * 0.88, Math.PI * 2.08);
      ctx.quadraticCurveTo(r * 0.2, -r * 0.45, -r * 0.95, -r * 0.05);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, -r * 0.08, r * 1.04, -Math.PI * 0.62, -Math.PI * 0.38);
      ctx.lineTo(0, -r * 0.5);
      ctx.closePath();
      ctx.fill();
    } else if (style === 'afro') {
      ctx.beginPath();
      ctx.arc(-r * 0.35, -r * 0.68, r * 0.38, 0, Math.PI * 2);
      ctx.arc(r * 0.15, -r * 0.76, r * 0.35, 0, Math.PI * 2);
      ctx.fill();
    } else if (style === 'braids') {
      ctx.beginPath();
      ctx.arc(-r * 0.08, -r * 0.45, r * 0.72, Math.PI * 0.9, 0.05, false);
      ctx.fill();
      ctx.stroke();
      for (var b = -2; b <= 1; b++) {
        ctx.beginPath();
        ctx.roundRect(b * (r * 0.26) - 4, -r * 0.78, 8, r * 0.5, 4);
        ctx.fill();
        ctx.stroke();
      }
    } else if (style === 'wavy') {
      ctx.beginPath();
      ctx.moveTo(-r * 0.92, -r * 0.2);
      ctx.quadraticCurveTo(-r * 1.05, -r * 0.95, -r * 0.15, -r * 1.18);
      ctx.quadraticCurveTo(r * 0.55, -r * 1.25, r * 0.85, -r * 0.55);
      ctx.quadraticCurveTo(r * 0.25, -r * 0.82, -r * 0.92, -r * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style === 'ninja_hood') {
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.04, Math.PI * 0.65, -0.38, false);
      ctx.quadraticCurveTo(r * 0.10, -r * 0.48, -r * 0.35, -r * 0.25);
      ctx.quadraticCurveTo(-r * 0.55, r * 0.15, -r * 0.42, r * 0.92);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style === 'curly') {
      var puffs = [[-0.65, -0.58, 0.32], [-0.28, -0.82, 0.34], [0.18, -0.84, 0.34], [0.58, -0.64, 0.28]];
      for (var p = 0; p < puffs.length; p++) {
        ctx.beginPath();
        ctx.arc(r * puffs[p][0], r * puffs[p][1], r * puffs[p][2], 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else if (style === 'antenna') {
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(0, -r * 0.2, r * 1.02, Math.PI * 1.15, Math.PI * 1.85);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.0);
      ctx.lineTo(0, -r * 1.42);
      ctx.stroke();
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.arc(0, -r * 1.45, r * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (style === 'viking_helmet') {
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(0, -r * 0.12, r * 1.05, Math.PI * 0.96, Math.PI * 2.04);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(-r * 1.04, -r * 0.34, r * 2.08, r * 0.22, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.moveTo(-r * 0.72, -r * 0.42);
      ctx.quadraticCurveTo(-r * 1.38, -r * 0.72, -r * 1.18, -r * 1.32);
      ctx.quadraticCurveTo(-r * 0.98, -r * 0.86, -r * 0.56, -r * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(r * 0.55, -r * 0.42);
      ctx.quadraticCurveTo(r * 1.18, -r * 0.72, r * 1.02, -r * 1.28);
      ctx.quadraticCurveTo(r * 0.85, -r * 0.85, r * 0.38, -r * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style === 'fade') {
      ctx.beginPath();
      ctx.roundRect(-r * 0.78, -r * 1.15, r * 1.42, r * 0.55, 8);
      ctx.fill();
      ctx.stroke();
    } else if (style === 'bandana') {
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(0, -r * 0.15, r * 1.03, Math.PI * 1.02, Math.PI * 1.98);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.96, -r * 0.25);
      ctx.lineTo(-r * 1.4, -r * 0.4);
      ctx.lineTo(-r * 1.26, -r * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style === 'alien_antennae') {
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = Math.max(2.5, r * 0.08);
      ctx.beginPath();
      ctx.moveTo(-r * 0.35, -r * 0.88);
      ctx.quadraticCurveTo(-r * 0.52, -r * 1.32, -r * 0.62, -r * 1.38);
      ctx.moveTo(r * 0.25, -r * 0.92);
      ctx.quadraticCurveTo(r * 0.42, -r * 1.34, r * 0.52, -r * 1.38);
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(-r * 0.62, -r * 1.38, r * 0.14, 0, Math.PI * 2);
      ctx.arc(r * 0.52, -r * 1.38, r * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (style === 'cowboy') {
      this._drawHatCowboy(ctx, r);
    } else if (style === 'tophat') {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(-r * 1.1, -r * 0.68, r * 2.2, r * 0.18, 4);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(-r * 0.65, -r * 1.35, r * 1.3, r * 0.72, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-r * 0.62, -r * 0.82, r * 1.24, r * 0.14);
    } else if (style === 'wizard') {
      this._drawHatWizard(ctx, r);
    } else if (style === 'super_hair') {
      ctx.beginPath();
      ctx.arc(-r * 0.05, -r * 0.45, r * 0.8, Math.PI * 0.95, 0.02, false);
      ctx.quadraticCurveTo(r * 0.3, -r * 0.45, r * 0.45, -r * 0.25);
      ctx.quadraticCurveTo(r * 0.18, -r * 0.42, -r * 0.85, -r * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style === 'pharaoh') {
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.arc(0, -r * 0.15, r * 1.05, Math.PI * 0.96, Math.PI * 2.02);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-r * 0.98, -r * 0.42, r * 1.96, r * 0.16);
      ctx.strokeRect(-r * 0.98, -r * 0.42, r * 1.96, r * 0.16);
      ctx.beginPath();
      ctx.arc(r * 0.25, -r * 0.56, r * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (style === 'knight_helm') {
      this._drawHatKnight(ctx, r, '#cbd5e1', '#dc2626');
    } else if (style === 'handsome_quiff') {
      // Yakışıklı hacimli geriye taranmış saç (pompadour/quiff)
      ctx.beginPath();
      ctx.moveTo(-r * 0.90, -r * 0.12);
      ctx.quadraticCurveTo(-r * 0.95, -r * 0.78, -r * 0.45, -r * 1.12);
      ctx.quadraticCurveTo(r * 0.12, -r * 1.32, r * 0.78, -r * 0.92);
      ctx.quadraticCurveTo(r * 0.92, -r * 0.62, r * 0.64, -r * 0.46);
      ctx.quadraticCurveTo(r * 0.15, -r * 0.68, -r * 0.42, -r * 0.52);
      ctx.quadraticCurveTo(-r * 0.72, -r * 0.36, -r * 0.90, -r * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
      ctx.lineWidth = Math.max(2, r * 0.06);
      ctx.beginPath();
      ctx.moveTo(-r * 0.38, -r * 0.94);
      ctx.quadraticCurveTo(r * 0.10, -r * 1.08, r * 0.52, -r * 0.84);
      ctx.stroke();
    }
  },

          drawBeard: function(ctx, charData, r) {
            if (!charData.beardStyle || charData.beardStyle === 'none') return;
            ctx.save();
            if (charData.beardStyle === 'goatee') {
              ctx.fillStyle = charData.hairColor;
              ctx.strokeStyle = '#1a202c';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(r * 0.08, r * 0.62);
              ctx.quadraticCurveTo(r * 0.48, r * 1.05, r * 0.62, r * 0.65);
              ctx.quadraticCurveTo(r * 0.35, r * 0.75, r * 0.08, r * 0.62);
              ctx.fill();
              ctx.stroke();
            } else if (charData.beardStyle === 'stubble') {
              ctx.fillStyle = 'rgba(30, 39, 44, 0.22)';
              ctx.beginPath();
              ctx.arc(r * 0.1, r * 0.18, r * 0.82, 0.18, Math.PI * 0.78);
              ctx.quadraticCurveTo(r * 0.25, r * 0.65, r * 0.78, r * 0.34);
              ctx.closePath();
              ctx.fill();
            } else if (charData.beardStyle === 'mustache') {
              ctx.fillStyle = charData.hairColor;
              ctx.strokeStyle = '#1a202c';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(r * 0.25, r * 0.28);
              ctx.quadraticCurveTo(r * 0.02, r * 0.24, -r * 0.08, r * 0.38);
              ctx.quadraticCurveTo(r * 0.12, r * 0.42, r * 0.28, r * 0.35);
              ctx.quadraticCurveTo(r * 0.48, r * 0.42, r * 0.64, r * 0.32);
              ctx.quadraticCurveTo(r * 0.48, r * 0.22, r * 0.25, r * 0.28);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            } else if (charData.beardStyle === 'full_beard') {
              ctx.fillStyle = charData.hairColor;
              ctx.strokeStyle = '#1a202c';
              ctx.lineWidth = 2.6;
              ctx.beginPath();
              ctx.moveTo(-r * 0.42, r * 0.22);
              ctx.quadraticCurveTo(-r * 0.1, r * 1.18, r * 0.52, r * 1.12);
              ctx.quadraticCurveTo(r * 0.92, r * 0.82, r * 0.82, r * 0.32);
              ctx.quadraticCurveTo(r * 0.32, r * 0.54, -r * 0.42, r * 0.22);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }
            ctx.restore();
          },

  drawFace: function(ctx, opts, charData, r) {
    var eyeY = -r * 0.11;
    var frontEyeX = r * 0.43;
    var backEyeX = r * 0.03;
    var frontRx = r * 0.22;
    var frontRy = r * 0.27;
    var backRx = r * 0.18;
    var backRy = r * 0.24;

    ctx.fillStyle = 'rgba(231, 76, 60, 0.16)';
    ctx.beginPath();
    ctx.ellipse(r * 0.50, r * 0.20, r * 0.16, r * 0.09, 0, 0, Math.PI * 2);
    ctx.fill();

    if (opts.isBlinking) {
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = Math.max(2.2, r * 0.07);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(frontEyeX - frontRx, eyeY);
      ctx.quadraticCurveTo(frontEyeX, eyeY + 5, frontEyeX + frontRx, eyeY);
      ctx.moveTo(backEyeX - backRx, eyeY);
      ctx.quadraticCurveTo(backEyeX, eyeY + 4, backEyeX + backRx, eyeY);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = Math.max(2, r * 0.06);

      ctx.beginPath();
      ctx.ellipse(backEyeX, eyeY, backRx, backRy, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(frontEyeX, eyeY, frontRx, frontRy, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (opts.expression === 'dizzy') {
        ctx.strokeStyle = '#1a202c';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(frontEyeX, eyeY, frontRx * 0.45, 0, Math.PI * 1.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(backEyeX, eyeY, backRx * 0.45, Math.PI * 0.5, Math.PI * 2);
        ctx.stroke();
      } else {
        var pupilOffsetX = frontRx * 0.3;
        var pupilOffsetY = 0;

        if (opts.ballX !== null && opts.ballY !== null && opts.renderX !== undefined) {
          var dx = (opts.ballX - opts.renderX) * opts.facing;
          var dy = opts.ballY - (opts.renderY + eyeY);
          var angle = Math.atan2(dy, dx);
          pupilOffsetX = Math.cos(angle) * (frontRx * 0.42);
          pupilOffsetY = Math.sin(angle) * (frontRy * 0.38);
        }

        ctx.fillStyle = charData.eyeColor || '#2c3e50';
        ctx.beginPath();
        ctx.arc(frontEyeX + pupilOffsetX, eyeY + pupilOffsetY, frontRx * 0.56, 0, Math.PI * 2);
        ctx.arc(backEyeX + pupilOffsetX * 0.78, eyeY + pupilOffsetY * 0.85, backRx * 0.56, 0, Math.PI * 2);
        ctx.fill();

        // İris iç parlama halkası
        ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
        ctx.beginPath();
        ctx.arc(frontEyeX + pupilOffsetX, eyeY + pupilOffsetY + 1, frontRx * 0.42, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#111827';
        ctx.beginPath();
        ctx.arc(frontEyeX + pupilOffsetX, eyeY + pupilOffsetY, frontRx * 0.34, 0, Math.PI * 2);
        ctx.arc(backEyeX + pupilOffsetX * 0.78, eyeY + pupilOffsetY * 0.85, backRx * 0.34, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(frontEyeX + pupilOffsetX - 2, eyeY + pupilOffsetY - 2.5, Math.max(1.5, r * 0.055), 0, Math.PI * 2);
        ctx.arc(backEyeX + pupilOffsetX * 0.78 - 1.5, eyeY + pupilOffsetY * 0.85 - 2, Math.max(1.2, r * 0.045), 0, Math.PI * 2);
        ctx.fill();
      }

      // Üst göz kapağı çizgisi (karikatür derinliği)
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = Math.max(2, r * 0.065);
      ctx.beginPath();
      ctx.arc(frontEyeX, eyeY, frontRx, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }

    // Burun
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = Math.max(1.8, r * 0.05);
    ctx.beginPath();
    ctx.moveTo(r * 0.25, r * 0.04);
    ctx.quadraticCurveTo(r * 0.42, r * 0.14, r * 0.24, r * 0.23);
    ctx.stroke();

    // Kaşlar
    ctx.strokeStyle = (charData.hairColor === '#dff9fb' || charData.hairColor === '#e2e8f0') ? '#64748b' : charData.hairColor;
    ctx.lineWidth = Math.max(2.6, r * 0.095);
    ctx.lineCap = 'round';
    if (opts.expression === 'focused' || opts.isKicking) {
      ctx.beginPath();
      ctx.moveTo(frontEyeX - frontRx * 0.9, eyeY - frontRy * 1.18);
      ctx.lineTo(frontEyeX + frontRx * 0.9, eyeY - frontRy * 0.85);
      ctx.moveTo(backEyeX - backRx * 0.7, eyeY - backRy * 1.0);
      ctx.lineTo(backEyeX + backRx * 0.9, eyeY - backRy * 0.85);
      ctx.stroke();
    } else if (opts.expression === 'sad') {
      ctx.beginPath();
      ctx.moveTo(frontEyeX - frontRx * 0.8, eyeY - frontRy * 0.9);
      ctx.lineTo(frontEyeX + frontRx * 0.9, eyeY - frontRy * 1.28);
      ctx.moveTo(backEyeX - backRx * 0.8, eyeY - backRy * 1.25);
      ctx.lineTo(backEyeX + backRx * 0.7, eyeY - backRy * 0.95);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(frontEyeX - frontRx * 0.85, eyeY - frontRy * 1.12);
      ctx.quadraticCurveTo(frontEyeX, eyeY - frontRy * 1.26, frontEyeX + frontRx * 0.85, eyeY - frontRy * 1.08);
      ctx.moveTo(backEyeX - backRx * 0.75, eyeY - backRy * 1.12);
      ctx.lineTo(backEyeX + backRx * 0.75, eyeY - backRy * 1.16);
      ctx.stroke();
    }

    // Ağız
    var mouthX = r * 0.30;
    var mouthY = r * 0.45;
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = Math.max(2, r * 0.065);

    if (opts.expression === 'happy') {
      ctx.fillStyle = '#922b21';
      ctx.beginPath();
      ctx.arc(mouthX, mouthY - 2, r * 0.28, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e74c3c';
      ctx.beginPath();
      ctx.arc(mouthX, mouthY + r * 0.14, r * 0.13, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(mouthX - r * 0.22, mouthY - 2, r * 0.44, r * 0.08);
      ctx.beginPath();
      ctx.arc(mouthX, mouthY - 2, r * 0.28, 0, Math.PI);
      ctx.closePath();
      ctx.stroke();
    } else if (opts.expression === 'sad') {
      ctx.beginPath();
      ctx.arc(mouthX, mouthY + r * 0.20, r * 0.22, Math.PI * 1.12, -0.12);
      ctx.stroke();
    } else if (opts.expression === 'focused' || opts.isKicking) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(mouthX - r * 0.20, mouthY - 4, r * 0.42, r * 0.18, 5);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(mouthX - r * 0.18, mouthY + 1);
      ctx.lineTo(mouthX + r * 0.20, mouthY + 1);
      ctx.stroke();
    } else if (opts.expression === 'dizzy') {
      ctx.fillStyle = '#2c3e50';
      ctx.beginPath();
      ctx.ellipse(mouthX, mouthY + 4, r * 0.12, r * 0.15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(mouthX - r * 0.16, mouthY);
      ctx.quadraticCurveTo(mouthX + r * 0.05, mouthY + r * 0.14, mouthX + r * 0.22, mouthY - r * 0.04);
      ctx.stroke();
    }
  },

  drawAccessory: function(ctx, charData, r) {
    var acc = charData.accessory;
    if (acc === 'headband' || acc === 'ninja_band' || acc === 'sweatband') {
      var bandColor = acc === 'ninja_band' ? '#e74c3c' : (acc === 'sweatband' ? '#f1c40f' : '#ffffff');
      ctx.fillStyle = bandColor;
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(-r * 0.94, -r * 0.56, r * 1.88, Math.max(8, r * 0.28), 4);
      ctx.fill();
      ctx.stroke();
      if (acc === 'ninja_band') {
        ctx.beginPath();
        ctx.moveTo(-r * 0.92, -r * 0.44);
        ctx.lineTo(-r * 1.38, -r * 0.58);
        ctx.lineTo(-r * 1.24, -r * 0.34);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if (acc === 'star_glasses') {
      ctx.fillStyle = 'rgba(241, 196, 15, 0.85)';
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(r * 0.42, -r * 0.11, r * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(r * 0.04, -r * 0.11, r * 0.20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (acc === 'goggles') {
      this._drawHatPilotGoggles(ctx, r);
    } else if (acc === 'lightning') {
      ctx.fillStyle = '#f1c40f';
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-r * 0.35, r * 0.18);
      ctx.lineTo(-r * 0.18, r * 0.18);
      ctx.lineTo(-r * 0.28, r * 0.35);
      ctx.lineTo(-r * 0.12, r * 0.35);
      ctx.lineTo(-r * 0.38, r * 0.58);
      ctx.lineTo(-r * 0.30, r * 0.38);
      ctx.lineTo(-r * 0.44, r * 0.38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (acc === 'scar') {
      ctx.strokeStyle = '#c0392b';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-r * 0.36, r * 0.05);
      ctx.lineTo(-r * 0.14, r * 0.34);
      ctx.stroke();
    } else if (acc === 'earrings') {
      ctx.strokeStyle = '#f1c40f';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(-r * 0.88, r * 0.28, r * 0.1, 0, Math.PI * 2);
      ctx.stroke();
    } else if (acc === 'captain_band') {
      ctx.fillStyle = '#f1c40f';
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-r * 0.92, -r * 0.52, r * 1.84, Math.max(7, r * 0.22), 4);
      ctx.fill();
      ctx.stroke();
    } else if (acc === 'ninja_mask') {
      ctx.fillStyle = '#111827';
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-r * 0.75, r * 0.18);
      ctx.quadraticCurveTo(r * 0.28, r * 0.04, r * 0.96, r * 0.16);
      ctx.arc(0, 0, r, 0.16, Math.PI * 0.82);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-r * 0.92, -r * 0.48, r * 1.84, Math.max(6, r * 0.20));
    } else if (acc === 'crown') {
      this._drawHatCrown(ctx, r, false);
    } else if (acc === 'cyber_visor') {
      ctx.fillStyle = 'rgba(34, 211, 238, 0.48)';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-r * 0.2, -r * 0.32, r * 1.12, r * 0.42, 7);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-r * 0.05, -r * 0.22);
      ctx.lineTo(r * 0.45, -r * 0.22);
      ctx.stroke();
    } else if (acc === 'cool_shades') {
      ctx.fillStyle = '#111827';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(r * 0.22, -r * 0.30, r * 0.44, r * 0.34, 6);
      ctx.roundRect(-r * 0.16, -r * 0.30, r * 0.36, r * 0.32, 6);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(r * 0.18, -r * 0.18);
      ctx.lineTo(r * 0.24, -r * 0.18);
      ctx.stroke();
    } else if (acc === 'eyepatch') {
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-r * 0.65, -r * 0.42);
      ctx.lineTo(r * 0.65, r * 0.15);
      ctx.stroke();
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.ellipse(r * 0.04, -r * 0.11, r * 0.20, r * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (acc === 'carrot_nose') {
      ctx.fillStyle = '#f97316';
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(r * 0.24, r * 0.02);
      ctx.lineTo(r * 0.68, r * 0.14);
      ctx.lineTo(r * 0.24, r * 0.22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (acc === 'hero_mask') {
      this._drawHatSuperMask(ctx, r, '#dc2626');
    }
  },

  // Mağazadan satın alınabilen 12 kostüm başlığı çizimi
  drawShopHat: function(ctx, hatId, r) {
    if (!hatId || hatId === 'none') return;
    ctx.save();
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = Math.max(2, r * 0.065);
    ctx.lineJoin = 'round';

    if (hatId === 'party_hat') {
      ctx.fillStyle = '#ec4899';
      ctx.beginPath();
      ctx.moveTo(-r * 0.45, -r * 0.72);
      ctx.lineTo(0, -r * 1.52);
      ctx.lineTo(r * 0.45, -r * 0.72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(0, -r * 1.52, r * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (hatId === 'headphones') {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = Math.max(4, r * 0.14);
      ctx.beginPath();
      ctx.arc(0, -r * 0.05, r * 1.08, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-r * 1.18, -r * 0.25, r * 0.34, r * 0.6, 6);
      ctx.fill();
      ctx.stroke();
    } else if (hatId === 'cowboy_hat') {
      this._drawHatCowboy(ctx, r);
    } else if (hatId === 'pilot_goggles') {
      this._drawHatPilotGoggles(ctx, r);
    } else if (hatId === 'bunny_ears') {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.ellipse(-r * 0.25, -r * 1.25, r * 0.16, r * 0.48, -0.15, 0, Math.PI * 2);
      ctx.ellipse(r * 0.22, -r * 1.25, r * 0.16, r * 0.48, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.ellipse(-r * 0.25, -r * 1.24, r * 0.08, r * 0.30, -0.15, 0, Math.PI * 2);
      ctx.ellipse(r * 0.22, -r * 1.24, r * 0.08, r * 0.30, 0.15, 0, Math.PI * 2);
      ctx.fill();
    } else if (hatId === 'super_mask') {
      this._drawHatSuperMask(ctx, r, '#2563eb');
    } else if (hatId === 'wizard_hat') {
      this._drawHatWizard(ctx, r);
    } else if (hatId === 'devil_horns') {
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(-r * 0.55, -r * 0.72);
      ctx.quadraticCurveTo(-r * 0.85, -r * 1.25, -r * 0.42, -r * 1.38);
      ctx.quadraticCurveTo(-r * 0.42, -r * 1.05, -r * 0.24, -r * 0.82);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(r * 0.42, -r * 0.75);
      ctx.quadraticCurveTo(r * 0.78, -r * 1.22, r * 0.58, -r * 1.38);
      ctx.quadraticCurveTo(r * 0.42, -r * 1.02, r * 0.18, -r * 0.84);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (hatId === 'angel_halo') {
      ctx.strokeStyle = '#fde047';
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 10;
      ctx.lineWidth = Math.max(3, r * 0.11);
      ctx.beginPath();
      ctx.ellipse(0, -r * 1.26, r * 0.55, r * 0.16, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (hatId === 'gold_helmet') {
      this._drawHatKnight(ctx, r, '#facc15', '#2563eb');
    } else if (hatId === 'royal_crown') {
      this._drawHatCrown(ctx, r, true);
    } else if (hatId === 'flame_aura') {
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(-r * 0.85, -r * 0.55);
      ctx.quadraticCurveTo(-r * 0.95, -r * 1.25, -r * 0.45, -r * 1.05);
      ctx.quadraticCurveTo(-r * 0.22, -r * 1.55, 0, -r * 1.25);
      ctx.quadraticCurveTo(r * 0.28, -r * 1.58, r * 0.45, -r * 1.05);
      ctx.quadraticCurveTo(r * 0.92, -r * 1.22, r * 0.82, -r * 0.55);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(-r * 0.45, -r * 0.65);
      ctx.lineTo(-r * 0.15, -r * 1.22);
      ctx.lineTo(r * 0.15, -r * 0.95);
      ctx.lineTo(r * 0.38, -r * 1.2);
      ctx.lineTo(r * 0.48, -r * 0.65);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  },

  _drawHatCowboy: function(ctx, r) {
    ctx.fillStyle = '#92400e';
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = Math.max(2, r * 0.065);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.62, r * 1.25, r * 0.22, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 0.68, -r * 0.68);
    ctx.lineTo(-r * 0.52, -r * 1.28);
    ctx.quadraticCurveTo(0, -r * 1.15, r * 0.52, -r * 1.28);
    ctx.lineTo(r * 0.68, -r * 0.68);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-r * 0.62, -r * 0.82, r * 1.24, r * 0.12);
  },

  _drawHatWizard: function(ctx, r) {
    ctx.fillStyle = '#4338ca';
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = Math.max(2, r * 0.065);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.66, r * 1.22, r * 0.20, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 0.68, -r * 0.72);
    ctx.quadraticCurveTo(-r * 0.25, -r * 1.48, -r * 0.45, -r * 1.62);
    ctx.quadraticCurveTo(r * 0.15, -r * 1.38, r * 0.65, -r * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(0, -r * 1.08, r * 0.12, 0, Math.PI * 2);
    ctx.fill();
  },

  _drawHatKnight: function(ctx, r, metalColor, plumeColor) {
    ctx.fillStyle = metalColor;
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = Math.max(2, r * 0.065);
    ctx.beginPath();
    ctx.arc(0, -r * 0.1, r * 1.06, Math.PI * 0.9, Math.PI * 2.08);
    ctx.quadraticCurveTo(r * 0.15, -r * 0.42, -r * 0.95, -r * 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = plumeColor;
    ctx.beginPath();
    ctx.moveTo(-r * 0.45, -r * 1.05);
    ctx.quadraticCurveTo(-r * 0.1, -r * 1.55, r * 0.35, -r * 1.15);
    ctx.lineTo(r * 0.1, -r * 1.0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  },

  _drawHatCrown: function(ctx, r, isDiamond) {
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-r * 0.55, -r * 0.78);
    ctx.lineTo(-r * 0.62, -r * 1.28);
    ctx.lineTo(-r * 0.25, -r * 1.05);
    ctx.lineTo(0, -r * 1.40);
    ctx.lineTo(r * 0.25, -r * 1.05);
    ctx.lineTo(r * 0.62, -r * 1.28);
    ctx.lineTo(r * 0.55, -r * 0.78);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDiamond ? '#38bdf8' : '#ef4444';
    ctx.beginPath();
    ctx.arc(0, -r * 0.94, r * 0.10, 0, Math.PI * 2);
    ctx.fill();
  },

  _drawHatPilotGoggles: function(ctx, r) {
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-r * 0.72, -r * 0.70, r * 1.44, Math.max(8, r * 0.26), 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(r * 0.02, -r * 0.66, r * 0.55, Math.max(5, r * 0.18));
  },

  _drawHatSuperMask: function(ctx, r, color) {
    ctx.fillStyle = color;
    ctx.strokeStyle = '#1a202c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-r * 0.15, -r * 0.30, r * 0.95, r * 0.36, 8);
    ctx.fill();
    ctx.stroke();
  },

  // Karakter Seçim & Mağaza Önizlemesi
  drawPreview: function(ctx, charData, centerX, centerY, isLeft, isAlternateJersey, jerseyId, hatId) {
    ctx.save();
    ctx.translate(centerX, centerY);
    if (!isLeft) ctx.scale(-1, 1);

    var headR = 26;
    var bodyR = 17;
    this._drawCharacterBodyAndHead(ctx, {
      charData: charData,
      jerseyId: jerseyId || 'default',
      hatId: hatId || 'none',
      headR: headR,
      bodyR: bodyR,
      isAlternateJersey: isAlternateJersey,
      jerseyNumber: isLeft ? '10' : '7',
      bobY: 0,
      walkCycle: 0,
      speedFactor: 0,
      isMoving: false,
      isKicking: false,
      kickTimer: 0,
      relFootX: 10,
      relFootY: headR * 0.72 + bodyR * 0.6,
      footAngle: 0,
      footRadius: 10.5,
      isBlinking: false,
      expression: 'normal',
      facing: isLeft ? 1 : -1,
      ballX: null,
      ballY: null
    });
    ctx.restore();
  },

  // Gol Tekrarı Anlık Görüntü Çizimi
  drawSnapshot: function(ctx, p, isLeft, isAlternateJersey) {
    var charData = this.getById(p.characterId);
    var headR = p.headRadius || CONFIG.PLAYER_HEAD_RADIUS;
    var bodyR = CONFIG.PLAYER_BODY_RADIUS;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(p.facing, 1);
    ctx.scale(1 / p.squash, p.squash);

    this._drawCharacterBodyAndHead(ctx, {
      charData: charData,
      jerseyId: p.jerseyId || 'default',
      hatId: p.hatId || 'none',
      headR: headR,
      bodyR: bodyR,
      isAlternateJersey: isAlternateJersey,
      jerseyNumber: isLeft ? '10' : '7',
      bobY: 0,
      walkCycle: 0,
      speedFactor: 0,
      isMoving: false,
      isKicking: p.isKicking,
      kickTimer: 0.08,
      relFootX: (p.footX - p.x) * p.facing,
      relFootY: p.footY - p.y,
      footAngle: -((p.footAngle || 0) * p.facing) * 0.45,
      footRadius: CONFIG.FOOT_RADIUS,
      isBlinking: false,
      expression: p.expression || 'normal',
      facing: p.facing,
      ballX: null,
      ballY: null
    });

    ctx.restore();
  },

  drawDizzyStars: function(ctx, r) {
    var time = Date.now() * 0.006;
    ctx.save();
    ctx.translate(0, -r - 18);
    for (var i = 0; i < 3; i++) {
      var a = time + (i * Math.PI * 2) / 3;
      var sx = Math.cos(a) * 26;
      var sy = Math.sin(a) * 8;
      ctx.fillStyle = '#f1c40f';
      ctx.strokeStyle = '#1a202c';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  },

  drawPowerupRing: function(ctx, player, r) {
    ctx.save();
    ctx.translate(0, -r - 28);

    var maxTime = CONFIG.POWERUP_DURATION;
    var pct = UTILS.clamp(player.powerupTimer / maxTime, 0, 1);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#f1c40f';
    ctx.beginPath();
    ctx.arc(0, 0, 14, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var icon = '★';
    if (player.powerup === 'giant_head') icon = '👑';
    else if (player.powerup === 'freeze') icon = '❄️';
    else if (player.powerup === 'speed_boost') icon = '⚡';
    else if (player.powerup === 'shield') icon = '🛡️';
    else if (player.powerup === 'heavy_ball') icon = '💣';
    else if (player.powerup === 'mini_rival') icon = '🤏';

    ctx.fillText(icon, 0, 0);
    ctx.restore();
  }
};
