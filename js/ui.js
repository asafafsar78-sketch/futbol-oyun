/* =============================================================================
   KAFA KAFAYA - KULLANICI ARAYÜZÜ, MENÜLER, HUD VE EKRANLAR
   Ana Menü, Maç Kurulumu, Karakter Seçimi, Duraklatma, Maç Sonu, Nasıl Oynanır
   ============================================================================= */

var UI = {
  currentScreen: 'menu', // 'menu' | 'setup' | 'game' | 'pause' | 'match_over' | 'how_to' | 'settings'

  // Kurulum Seçimleri
  setup: {
    p1Name: 'Oyuncu 1',
    p2Name: 'Oyuncu 2',
    p1Team: 'Ev Sahibi',
    p2Team: 'Deplasman',
    p1Control: 'human',
    p2Control: 'human',
    p1CharIndex: 0,
    p2CharIndex: 1,
    p1Ready: false,
    p2Ready: false,
    targetScore: 5,
    timeLimit: 0, // 0: Süresiz, 120, 180, 300
    powerupsEnabled: true,
    superEnabled: true,
    theme: 'day'
  },

  // Seri Skoru
  series: {
    p1Wins: 0,
    p2Wins: 0,
    p1Name: 'Ev Sahibi',
    p2Name: 'Deplasman'
  },

  // Mağaza arayüz durumu
  shopTab: 'jerseys', // 'jerseys' | 'hats' | 'chars'
  shopTarget: 'p1',   // 'p1' | 'p2'
  shopReturnTo: 'menu',

  // Oturum Maç Geçmişi
  matchHistory: [],

  escapeHtml: function (str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  init: function () {
    this.loadSavedSettings();
    this.createDomElements();
  },

  loadSavedSettings: function () {
    var savedSetup = UTILS.storageGet('kafa_setup', null);
    if (savedSetup) {
      for (var k in savedSetup) {
        if (this.setup[k] !== undefined) this.setup[k] = savedSetup[k];
      }
    }
    var maxCharIdx = (typeof CHARACTERS !== 'undefined' && CHARACTERS.list) ? CHARACTERS.list.length - 1 : 0;
    this.setup.p1CharIndex = UTILS.clamp(this.setup.p1CharIndex || 0, 0, maxCharIdx);
    this.setup.p2CharIndex = UTILS.clamp(this.setup.p2CharIndex || 1, 0, maxCharIdx);

    var savedSeries = UTILS.storageGet('kafa_series', null);
    if (savedSeries) {
      this.series = savedSeries;
    }
  },

  saveSettings: function () {
    UTILS.storageSet('kafa_setup', this.setup);
    UTILS.storageSet('kafa_series', this.series);
  },

  setScreen: function (screenName) {
    this.currentScreen = screenName;
    var overlay = document.getElementById('ui-overlay');
    if (!overlay) return;

    if (screenName === 'game') {
      overlay.style.display = 'none';
    } else {
      overlay.style.display = 'flex';
      this.renderScreenContent();
    }
    if (typeof TOUCH !== 'undefined') {
      TOUCH.updateVisibility();
    }
  },

  createDomElements: function () {
    var existing = document.getElementById('ui-overlay');
    if (existing) existing.remove();

    var overlay = document.createElement('div');
    overlay.id = 'ui-overlay';
    overlay.style.cssText = [
      'position: absolute',
      'top: 0',
      'left: 0',
      'width: 100%',
      'height: 100%',
      'display: flex',
      'justify-content: center',
      'align-items: center',
      'background: rgba(10, 15, 25, 0.75)',
      'z-index: 100',
      'font-family: "Fredoka", sans-serif',
      'user-select: none'
    ].join(';');

    document.getElementById('game-container').appendChild(overlay);
    this.renderScreenContent();
  },

  renderScreenContent: function () {
    var overlay = document.getElementById('ui-overlay');
    if (!overlay) return;

    if (this.currentScreen === 'menu') {
      this.renderMainMenu(overlay);
    } else if (this.currentScreen === 'setup') {
      this.renderSetupScreen(overlay);
    } else if (this.currentScreen === 'pause') {
      this.renderPauseScreen(overlay);
    } else if (this.currentScreen === 'match_over') {
      this.renderMatchOverScreen(overlay);
    } else if (this.currentScreen === 'how_to') {
      this.renderHowToScreen(overlay);
    } else if (this.currentScreen === 'settings') {
      this.renderSettingsScreen(overlay);
    } else if (this.currentScreen === 'shop') {
      this.renderShopScreen(overlay);
    }
  },

  // 1. ANA MENÜ
  renderMainMenu: function (container) {
    var self = this;
    var coins = (typeof SHOP !== 'undefined') ? SHOP.getCoins() : 0;
    var devLabel = (typeof TOUCH !== 'undefined') ? TOUCH.device.label : '💻 Masaüstü';
    var seriesText = (this.series.p1Wins > 0 || this.series.p2Wins > 0)
      ? '<div style="color:#f1c40f; font-size:16px; margin-bottom:10px;">🏆 Seri: ' + this.escapeHtml(this.series.p1Name) + ' ' + this.series.p1Wins + ' – ' + this.series.p2Wins + ' ' + this.escapeHtml(this.series.p2Name) + '</div>'
      : '';

    container.innerHTML = [
      '<div class="menu-card" style="text-align:center; background:rgba(20, 28, 45, 0.95); border:3px solid #3498db; border-radius:18px; padding:24px 36px; box-shadow:0 12px 40px rgba(0,0,0,0.8); max-width:500px; width:92%; max-height:92vh; overflow-y:auto;">',
      '  <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">',
      '    <span style="display:inline-block; background:rgba(241, 196, 15, 0.16); border:1px solid #f1c40f; color:#facc15; font-weight:bold; font-size:14px; padding:4px 12px; border-radius:20px;">🪙 ' + coins + ' Altın</span>',
      '    <span style="display:inline-block; background:rgba(52, 152, 219, 0.18); border:1px solid #3498db; color:#93c5fd; font-weight:bold; font-size:13px; padding:4px 12px; border-radius:20px;">' + devLabel + '</span>',
      '  </div>',
      '  <h1 style="font-size:46px; margin:0 0 6px 0; color:#f1c40f; text-shadow:3px 3px 0 #d35400, 5px 5px 0 #000; letter-spacing:1px;">⚡ KAFA KAFAYA ⚡</h1>',
      '  <p style="color:#ecf0f1; font-size:15px; margin:0 0 14px 0;">Aynı Klavyede 2 Kişilik Efsane Kafa Futbolu</p>',
      seriesText,
      '  <div style="display:flex; flex-direction:column; gap:10px;">',
      '    <button id="btn-play-ai" class="btn-main" style="background:#2ecc71; border-color:#27ae60;">🤖 BİLGİSAYARA KARŞI OYNA</button>',
      '    <button id="btn-play" class="btn-main" style="background:#10b981; border-color:#059669;">👥 2 KİŞİLİK OYNA (AYNI KLAVYE)</button>',
      '    <button id="btn-shop" class="btn-main" style="background:#f59e0b; border-color:#d97706;">🛒 MAĞAZA (ÜSTLER & KOSTÜMLER)</button>',
      '    <button id="btn-how" class="btn-main" style="background:#3498db; border-color:#2980b9;">📖 NASIL OYNANIR</button>',
      '    <button id="btn-settings" class="btn-main" style="background:#9b59b6; border-color:#8e44ad;">⚙️ AYARLAR</button>',
      '    <button id="btn-fullscreen" class="btn-main" style="background:#e67e22; border-color:#d35400;">⛶ TAM EKRAN</button>',
      '  </div>',
      '  <div style="margin-top:16px; color:#95a5a6; font-size:12px;">F1: Canlı Fizik Paneli &nbsp;|&nbsp; Esc/P: Duraklat</div>',
      '</div>'
    ].join('');

    document.getElementById('btn-play-ai').onclick = function () {
      if (typeof AUDIO !== 'undefined') AUDIO.playClick();
      self.setup.p1Control = 'human';
      if (self.setup.p2Control === 'human') {
        self.setup.p2Control = 'ai_medium';
      }
      self.setScreen('setup');
    };
    document.getElementById('btn-play').onclick = function () {
      if (typeof AUDIO !== 'undefined') AUDIO.playClick();
      self.setup.p1Control = 'human';
      self.setup.p2Control = 'human';
      self.setScreen('setup');
    };
    document.getElementById('btn-shop').onclick = function () {
      if (typeof AUDIO !== 'undefined') AUDIO.playClick();
      self.shopReturnTo = 'menu';
      self.setScreen('shop');
    };
    document.getElementById('btn-how').onclick = function () {
      if (typeof AUDIO !== 'undefined') AUDIO.playClick();
      self.setScreen('how_to');
    };
    document.getElementById('btn-settings').onclick = function () {
      if (typeof AUDIO !== 'undefined') AUDIO.playClick();
      self.setScreen('settings');
    };
    document.getElementById('btn-fullscreen').onclick = function () {
      if (typeof AUDIO !== 'undefined') AUDIO.playClick();
      self.toggleFullscreen();
    };
  },

  // 2. MAÇ KURULUMU VE ÇİFT OYUNCULU KARAKTER SEÇİMİ
  renderSetupScreen: function (container) {
    var self = this;
    var chars = CHARACTERS.list;
    this.setup.p1Ready = false;
    this.setup.p2Ready = false;

    // Seçili karakter kilitliyse açık bir karaktere çek
    if (typeof SHOP !== 'undefined') {
      if (!SHOP.isCharOwned(chars[this.setup.p1CharIndex].id)) this.setup.p1CharIndex = 0;
      if (!SHOP.isCharOwned(chars[this.setup.p2CharIndex].id)) this.setup.p2CharIndex = 1;
    }
    var coins = (typeof SHOP !== 'undefined') ? SHOP.getCoins() : 0;

    container.innerHTML = [
      '<div class="menu-card" style="background:rgba(20, 28, 45, 0.96); border:3px solid #f1c40f; border-radius:18px; padding:18px 26px; box-shadow:0 12px 40px rgba(0,0,0,0.8); max-width:940px; width:95%; max-height:94vh; overflow-y:auto;">',
      '  <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px; flex-wrap:wrap;">',
      '    <h2 style="font-size:24px; color:#f1c40f; margin:0;">MAÇ KURULUMU, TAKIM & KOSTÜM</h2>',
      '    <div style="display:flex; align-items:center; gap:10px;">',
      '      <span style="background:rgba(241,196,15,0.16); border:1px solid #f1c40f; color:#facc15; font-weight:bold; font-size:14px; padding:5px 12px; border-radius:16px;">🪙 ' + coins + ' Altın</span>',
      '      <button id="btn-setup-shop" class="btn-sm" style="background:#f59e0b; color:#fff; padding:6px 12px;">🛒 Mağaza / Üst Değiştir</button>',
      '    </div>',
      '  </div>',

      '  <div style="display:flex; justify-content:space-between; gap:16px; margin-bottom:12px;">',
      // Sol Oyuncu (P1)
      '    <div style="flex:1; background:rgba(231, 76, 60, 0.15); border:2px solid #e74c3c; border-radius:12px; padding:10px 12px; text-align:center;">',
      '      <h3 style="color:#e74c3c; margin:0 0 6px 0; font-size:16px;">SOL TAKIM (P1)</h3>',
      '      <div style="display:flex; flex-direction:column; gap:5px; align-items:center; margin-bottom:8px;">',
      '        <input type="text" id="p1-team-input" maxlength="16" placeholder="Takım İsmi (ör. Aslan SK)" value="' + this.escapeHtml(this.setup.p1Team) + '" style="font-family:Fredoka; font-size:14px; font-weight:bold; padding:4px 8px; border-radius:6px; border:2px solid #f1c40f; background:#1e272c; color:#ffffff; text-align:center; width:90%;">',
      '        <input type="text" id="p1-name-input" maxlength="12" placeholder="Oyuncu Adı" value="' + this.escapeHtml(this.setup.p1Name) + '" style="font-family:Fredoka; font-size:12px; padding:4px 8px; border-radius:6px; border:1px solid #e74c3c; background:#1e272c; color:#ecf0f1; text-align:center; width:90%;">',
      '        <select id="p1-control-sel" class="sel-opt" style="font-size:12px; padding:4px 8px; width:90%; text-align:center;">',
      '          <option value="human"' + (this.setup.p1Control === 'human' ? ' selected' : '') + '>👤 İnsan (WASD + E)</option>',
      '          <option value="ai_easy"' + (this.setup.p1Control === 'ai_easy' ? ' selected' : '') + '>🤖 Yapay Zeka (Kolay)</option>',
      '          <option value="ai_medium"' + (this.setup.p1Control === 'ai_medium' ? ' selected' : '') + '>🤖 Yapay Zeka (Orta)</option>',
      '          <option value="ai_hard"' + (this.setup.p1Control === 'ai_hard' ? ' selected' : '') + '>🤖 Yapay Zeka (Zor)</option>',
      '        </select>',
      '      </div>',
      '      <div id="p1-char-card" style="background:rgba(0,0,0,0.3); border-radius:8px; padding:6px; margin-bottom:6px; position:relative;">',
      '        <span id="p1-ready-badge" style="display:none; position:absolute; top:6px; right:8px; background:#2ecc71; color:#fff; font-size:11px; font-weight:bold; padding:2px 6px; border-radius:4px;">✓ HAZIR</span>',
      '        <canvas id="p1-char-preview" width="84" height="84" style="margin:0 auto; display:block;"></canvas>',
      '        <div id="p1-char-name" style="color:#ffffff; font-weight:bold; font-size:16px; margin-top:2px;"></div>',
      '        <div id="p1-char-count" style="color:#95a5a6; font-size:11px;"></div>',
      '        <div style="color:#bdc3c7; font-size:11px;">Tuşlar: A / D (Geç) &nbsp;|&nbsp; S (Hazır)</div>',
      '      </div>',
      '      <div style="display:flex; justify-content:center; align-items:center; gap:8px; margin-bottom:6px;">',
      '        <button id="p1-prev-char" class="btn-sm">◀</button>',
      '        <button id="p1-next-char" class="btn-sm">▶</button>',
      '      </div>',
      '      <div style="display:flex; gap:6px; justify-content:center; margin-bottom:6px; flex-wrap:wrap;">',
      '        <select id="p1-jersey-sel" class="sel-opt" style="font-size:11px; padding:3px 6px; max-width:48%;"></select>',
      '        <select id="p1-hat-sel" class="sel-opt" style="font-size:11px; padding:3px 6px; max-width:48%;"></select>',
      '      </div>',
      '      <div id="p1-char-grid" style="display:flex; flex-wrap:wrap; justify-content:center; gap:4px;"></div>',
      '    </div>',

      // Sağ Oyuncu (P2)
      '    <div style="flex:1; background:rgba(52, 152, 219, 0.15); border:2px solid #3498db; border-radius:12px; padding:10px 12px; text-align:center;">',
      '      <h3 style="color:#3498db; margin:0 0 6px 0; font-size:16px;">SAĞ TAKIM (P2)</h3>',
      '      <div style="display:flex; flex-direction:column; gap:5px; align-items:center; margin-bottom:8px;">',
      '        <input type="text" id="p2-team-input" maxlength="16" placeholder="Takım İsmi (ör. Fırtına SK)" value="' + this.escapeHtml(this.setup.p2Team) + '" style="font-family:Fredoka; font-size:14px; font-weight:bold; padding:4px 8px; border-radius:6px; border:2px solid #f1c40f; background:#1e272c; color:#ffffff; text-align:center; width:90%;">',
      '        <input type="text" id="p2-name-input" maxlength="12" placeholder="Oyuncu Adı" value="' + this.escapeHtml(this.setup.p2Name) + '" style="font-family:Fredoka; font-size:12px; padding:4px 8px; border-radius:6px; border:1px solid #3498db; background:#1e272c; color:#ecf0f1; text-align:center; width:90%;">',
      '        <select id="p2-control-sel" class="sel-opt" style="font-size:12px; padding:4px 8px; width:90%; text-align:center;">',
      '          <option value="human"' + (this.setup.p2Control === 'human' ? ' selected' : '') + '>👤 İnsan (Oklar + I)</option>',
      '          <option value="ai_easy"' + (this.setup.p2Control === 'ai_easy' ? ' selected' : '') + '>🤖 Yapay Zeka (Kolay)</option>',
      '          <option value="ai_medium"' + (this.setup.p2Control === 'ai_medium' ? ' selected' : '') + '>🤖 Yapay Zeka (Orta)</option>',
      '          <option value="ai_hard"' + (this.setup.p2Control === 'ai_hard' ? ' selected' : '') + '>🤖 Yapay Zeka (Zor)</option>',
      '        </select>',
      '      </div>',
      '      <div id="p2-char-card" style="background:rgba(0,0,0,0.3); border-radius:8px; padding:6px; margin-bottom:6px; position:relative;">',
      '        <span id="p2-ready-badge" style="display:none; position:absolute; top:6px; right:8px; background:#2ecc71; color:#fff; font-size:11px; font-weight:bold; padding:2px 6px; border-radius:4px;">✓ HAZIR</span>',
      '        <canvas id="p2-char-preview" width="84" height="84" style="margin:0 auto; display:block;"></canvas>',
      '        <div id="p2-char-name" style="color:#ffffff; font-weight:bold; font-size:16px; margin-top:2px;"></div>',
      '        <div id="p2-char-count" style="color:#95a5a6; font-size:11px;"></div>',
      '        <div style="color:#bdc3c7; font-size:11px;">Tuşlar: ← / → (Geç) &nbsp;|&nbsp; ↓ (Hazır)</div>',
      '      </div>',
      '      <div style="display:flex; justify-content:center; align-items:center; gap:8px; margin-bottom:6px;">',
      '        <button id="p2-prev-char" class="btn-sm">◀</button>',
      '        <button id="p2-next-char" class="btn-sm">▶</button>',
      '      </div>',
      '      <div style="display:flex; gap:6px; justify-content:center; margin-bottom:6px; flex-wrap:wrap;">',
      '        <select id="p2-jersey-sel" class="sel-opt" style="font-size:11px; padding:3px 6px; max-width:48%;"></select>',
      '        <select id="p2-hat-sel" class="sel-opt" style="font-size:11px; padding:3px 6px; max-width:48%;"></select>',
      '      </div>',
      '      <div id="p2-char-grid" style="display:flex; flex-wrap:wrap; justify-content:center; gap:4px;"></div>',
      '    </div>',
      '  </div>',

      // Maç Ayarları (Hedef gol, Süre, Güçlendirme, Saha)
      '  <div style="background:rgba(0,0,0,0.3); border-radius:12px; padding:10px 12px; margin-bottom:12px; display:grid; grid-template-columns:1fr 1fr; gap:8px; font-size:13px; color:#ecf0f1;">',
      '    <div>',
      '      <label>🎯 Kaçta Bitsin?: </label>',
      '      <select id="sel-target-score" class="sel-opt">',
      '        <option value="3"' + (this.setup.targetScore === 3 ? ' selected' : '') + '>3 Gol</option>',
      '        <option value="5"' + (this.setup.targetScore === 5 ? ' selected' : '') + '>5 Gol (Varsayılan)</option>',
      '        <option value="7"' + (this.setup.targetScore === 7 ? ' selected' : '') + '>7 Gol</option>',
      '        <option value="10"' + (this.setup.targetScore === 10 ? ' selected' : '') + '>10 Gol</option>',
      '      </select>',
      '    </div>',
      '    <div>',
      '      <label>⏱️ Süre: </label>',
      '      <select id="sel-time-limit" class="sel-opt">',
      '        <option value="0"' + (this.setup.timeLimit === 0 ? ' selected' : '') + '>Süresiz</option>',
      '        <option value="120"' + (this.setup.timeLimit === 120 ? ' selected' : '') + '>2 Dakika</option>',
      '        <option value="180"' + (this.setup.timeLimit === 180 ? ' selected' : '') + '>3 Dakika</option>',
      '        <option value="300"' + (this.setup.timeLimit === 300 ? ' selected' : '') + '>5 Dakika</option>',
      '      </select>',
      '    </div>',
      '    <div>',
      '      <label>⚡ Güçlendirmeler: </label>',
      '      <select id="sel-powerups" class="sel-opt">',
      '        <option value="1"' + (this.setup.powerupsEnabled ? ' selected' : '') + '>Açık</option>',
      '        <option value="0"' + (!this.setup.powerupsEnabled ? ' selected' : '') + '>Kapalı</option>',
      '      </select>',
      '    </div>',
      '    <div>',
      '      <label>🏟️ Saha: </label>',
      '      <select id="sel-theme" class="sel-opt">',
      '        <option value="day"' + (this.setup.theme === 'day' ? ' selected' : '') + '>Gündüz Çim</option>',
      '        <option value="night"' + (this.setup.theme === 'night' ? ' selected' : '') + '>Akşam Işıklı</option>',
      '        <option value="snow"' + (this.setup.theme === 'snow' ? ' selected' : '') + '>Karlı Kış Sahası</option>',
      '      </select>',
      '    </div>',
      '  </div>',

      // Başla ve Geri Butonları
      '  <div style="display:flex; justify-content:space-between; gap:14px;">',
      '    <button id="btn-back-menu" class="btn-main" style="flex:1; background:#7f8c8d; border-color:#95a5a6;">◀ GERİ</button>',
      '    <button id="btn-start-match" class="btn-main" style="flex:2; background:#2ecc71; border-color:#27ae60; font-size:20px;">🚀 BAŞLA (MAÇA GEÇ)</button>',
      '  </div>',
      '</div>'
    ].join('');

    // Sahip olunan üstler & şapkalar seçicilerini doldur
    this.populateOutfitSelects('p1');
    this.populateOutfitSelects('p2');

    // Hızlı karakter seçim butonlarını oluştur
    this.buildCharGrid('p1-char-grid', 'p1');
    this.buildCharGrid('p2-char-grid', 'p2');

    // Karakter önizlemelerini çiz
    this.updateCharPreviews();

    // Mağaza kısayolu
    document.getElementById('btn-setup-shop').onclick = function () {
      self.saveSetupFromDom();
      if (typeof AUDIO !== 'undefined') AUDIO.playClick();
      self.shopReturnTo = 'setup';
      self.setScreen('shop');
    };

    // Dinleyiciler (sadece açık karakterler arasında gezinir)
    document.getElementById('p1-prev-char').onclick = function () {
      self.cycleOwnedChar('p1', -1);
    };
    document.getElementById('p1-next-char').onclick = function () {
      self.cycleOwnedChar('p1', 1);
    };
    document.getElementById('p2-prev-char').onclick = function () {
      self.cycleOwnedChar('p2', -1);
    };
    document.getElementById('p2-next-char').onclick = function () {
      self.cycleOwnedChar('p2', 1);
    };

    // Klavyeden Karakter Seçimi (P1: A/D/S, P2: Oklar/Aşağı)
    if (this._setupKeyHandler) {
      window.removeEventListener('keydown', this._setupKeyHandler);
    }
    this._setupKeyHandler = function (e) {
      if (self.currentScreen !== 'setup') return;
      if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'SELECT')) return;

      var handled = false;
      if (e.code === 'KeyA') {
        self.cycleOwnedChar('p1', -1);
        handled = true;
      } else if (e.code === 'KeyD') {
        self.cycleOwnedChar('p1', 1);
        handled = true;
      } else if (e.code === 'KeyS') {
        self.setup.p1Ready = !self.setup.p1Ready;
        var b1 = document.getElementById('p1-ready-badge');
        if (b1) b1.style.display = self.setup.p1Ready ? 'inline-block' : 'none';
        handled = true;
      } else if (e.code === 'ArrowLeft') {
        self.cycleOwnedChar('p2', -1);
        handled = true;
      } else if (e.code === 'ArrowRight') {
        self.cycleOwnedChar('p2', 1);
        handled = true;
      } else if (e.code === 'ArrowDown') {
        self.setup.p2Ready = !self.setup.p2Ready;
        var b2 = document.getElementById('p2-ready-badge');
        if (b2) b2.style.display = self.setup.p2Ready ? 'inline-block' : 'none';
        handled = true;
      }

      if (handled) {
        e.preventDefault();
        if (typeof AUDIO !== 'undefined') AUDIO.playClick();
      }
    };
    window.addEventListener('keydown', this._setupKeyHandler);

    document.getElementById('btn-back-menu').onclick = function () {
      if (typeof AUDIO !== 'undefined') AUDIO.playClick();
      self.setScreen('menu');
    };

    document.getElementById('btn-start-match').onclick = function () {
      self.saveSetupFromDom();
      if (typeof TOUCH !== 'undefined' && TOUCH.device && TOUCH.device.type === 'mobile') {
        try {
          var docEl = document.documentElement;
          var req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
          if (req) {
            var res = req.call(docEl);
            if (res && typeof res.catch === 'function') res.catch(function () {});
          }
        } catch (e) {}
      }
      if (typeof AUDIO !== 'undefined') AUDIO.playWhistle(true);
      if (typeof GAME !== 'undefined') {
        GAME.startMatch(self.setup);
      }
    };
  },

  cycleOwnedChar: function (playerKey, dir) {
    var chars = CHARACTERS.list;
    var cur = (playerKey === 'p1') ? this.setup.p1CharIndex : this.setup.p2CharIndex;
    for (var step = 0; step < chars.length; step++) {
      cur = (cur + dir + chars.length) % chars.length;
      if (typeof SHOP === 'undefined' || SHOP.isCharOwned(chars[cur].id)) {
        break;
      }
    }
    if (playerKey === 'p1') this.setup.p1CharIndex = cur;
    else this.setup.p2CharIndex = cur;
    this.updateCharPreviews();
  },

  populateOutfitSelects: function (playerKey) {
    if (typeof SHOP === 'undefined') return;
    var self = this;
    var jSel = document.getElementById(playerKey + '-jersey-sel');
    var hSel = document.getElementById(playerKey + '-hat-sel');
    var eq = SHOP.data.equipped[playerKey];

    if (jSel) {
      jSel.innerHTML = '';
      for (var i = 0; i < SHOP.jerseys.length; i++) {
        var j = SHOP.jerseys[i];
        if (!SHOP.isJerseyOwned(j.id)) continue;
        var opt = document.createElement('option');
        opt.value = j.id;
        opt.textContent = '👕 ' + j.name;
        if (eq.jersey === j.id) opt.selected = true;
        jSel.appendChild(opt);
      }
      jSel.onchange = function () {
        SHOP.equipJersey(playerKey, this.value);
        self.updateCharPreviews();
      };
    }

    if (hSel) {
      hSel.innerHTML = '';
      for (var k = 0; k < SHOP.hats.length; k++) {
        var h = SHOP.hats[k];
        if (!SHOP.isHatOwned(h.id)) continue;
        var optH = document.createElement('option');
        optH.value = h.id;
        optH.textContent = h.icon + ' ' + h.name;
        if (eq.hat === h.id) optH.selected = true;
        hSel.appendChild(optH);
      }
      hSel.onchange = function () {
        SHOP.equipHat(playerKey, this.value);
        self.updateCharPreviews();
      };
    }
  },

  buildCharGrid: function (containerId, playerKey) {
    var self = this;
    var container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    var chars = CHARACTERS.list;
    for (var i = 0; i < chars.length; i++) {
      (function (idx, ch) {
        var owned = (typeof SHOP === 'undefined') ? true : SHOP.isCharOwned(ch.id);
        var btn = document.createElement('button');
        btn.title = owned ? ch.name : (ch.name + ' (Mağazadan Aç: ' + SHOP.getCharPrice(ch.id) + ' Altın)');
        btn.textContent = (owned ? '' : '🔒') + ch.name.split(' ')[0].substring(0, 6);
        btn.dataset.charIdx = idx;
        btn.style.cssText = 'font-family:Fredoka; font-size:10px; padding:3px 6px; border-radius:5px; border:1px solid rgba(255,255,255,0.25); background:' + (owned ? ch.jerseyColor : '#334155') + '; color:#fff; cursor:pointer; opacity:0.75;';
        btn.onclick = function () {
          if (!owned) {
            self.saveSetupFromDom();
            self.shopTab = 'chars';
            self.shopTarget = playerKey;
            self.shopReturnTo = 'setup';
            self.setScreen('shop');
            return;
          }
          if (playerKey === 'p1') self.setup.p1CharIndex = idx;
          else self.setup.p2CharIndex = idx;
          self.updateCharPreviews();
          if (typeof AUDIO !== 'undefined') AUDIO.playClick();
        };
        container.appendChild(btn);
      })(i, chars[i]);
    }
  },

  updateCharPreviews: function () {
    var chars = CHARACTERS.list;
    var c1 = chars[this.setup.p1CharIndex] || chars[0];
    var c2 = chars[this.setup.p2CharIndex] || chars[1];

    var elName1 = document.getElementById('p1-char-name');
    var elName2 = document.getElementById('p2-char-name');
    if (elName1) elName1.textContent = c1.name;
    if (elName2) elName2.textContent = c2.name;

    var elCount1 = document.getElementById('p1-char-count');
    var elCount2 = document.getElementById('p2-char-count');
    if (elCount1) elCount1.textContent = (this.setup.p1CharIndex + 1) + ' / ' + chars.length;
    if (elCount2) elCount2.textContent = (this.setup.p2CharIndex + 1) + ' / ' + chars.length;

    this._highlightGrid('p1-char-grid', this.setup.p1CharIndex);
    this._highlightGrid('p2-char-grid', this.setup.p2CharIndex);

    var j1 = (typeof SHOP !== 'undefined') ? SHOP.data.equipped.p1.jersey : 'default';
    var h1 = (typeof SHOP !== 'undefined') ? SHOP.data.equipped.p1.hat : 'none';
    var j2 = (typeof SHOP !== 'undefined') ? SHOP.data.equipped.p2.jersey : 'default';
    var h2 = (typeof SHOP !== 'undefined') ? SHOP.data.equipped.p2.hat : 'none';

    var isAlt = (j1 !== 'default' && j1 === j2) || (j1 === 'default' && j2 === 'default' && c1.id === c2.id);

    this._drawMiniPreview('p1-char-preview', c1, true, false, j1, h1);
    this._drawMiniPreview('p2-char-preview', c2, false, isAlt, j2, h2);
  },

  _highlightGrid: function (gridId, selectedIdx) {
    var grid = document.getElementById(gridId);
    if (!grid) return;
    var btns = grid.children;
    for (var i = 0; i < btns.length; i++) {
      var isSel = (i === selectedIdx);
      btns[i].style.border = isSel ? '2px solid #f1c40f' : '1px solid rgba(255,255,255,0.25)';
      btns[i].style.opacity = isSel ? '1' : '0.68';
      btns[i].style.transform = isSel ? 'scale(1.08)' : 'scale(1)';
    }
  },

  _drawMiniPreview: function (canvasId, charData, isLeft, isAlt, jerseyId, hatId) {
    var cvs = document.getElementById(canvasId);
    if (!cvs) return;
    var ctx = cvs.getContext('2d');
    ctx.clearRect(0, 0, cvs.width, cvs.height);

    CHARACTERS.drawPreview(ctx, charData, cvs.width / 2, cvs.height / 2 - 2, isLeft, isAlt, jerseyId, hatId);
  },

  saveSetupFromDom: function () {
    var p1TeamInput = document.getElementById('p1-team-input');
    var p2TeamInput = document.getElementById('p2-team-input');
    if (p1TeamInput) this.setup.p1Team = (p1TeamInput.value.trim() || 'Ev Sahibi').substring(0, 16);
    if (p2TeamInput) this.setup.p2Team = (p2TeamInput.value.trim() || 'Deplasman').substring(0, 16);

    var p1Input = document.getElementById('p1-name-input');
    var p2Input = document.getElementById('p2-name-input');
    if (p1Input) this.setup.p1Name = (p1Input.value.trim() || 'Oyuncu 1').substring(0, 12);
    if (p2Input) this.setup.p2Name = (p2Input.value.trim() || 'Oyuncu 2').substring(0, 12);

    var p1Ctrl = document.getElementById('p1-control-sel');
    var p2Ctrl = document.getElementById('p2-control-sel');
    if (p1Ctrl) this.setup.p1Control = p1Ctrl.value;
    if (p2Ctrl) this.setup.p2Control = p2Ctrl.value;

    this.series.p1Name = this.setup.p1Team;
    this.series.p2Name = this.setup.p2Team;

    var selScore = document.getElementById('sel-target-score');
    if (selScore) this.setup.targetScore = parseInt(selScore.value, 10);

    var selTime = document.getElementById('sel-time-limit');
    if (selTime) this.setup.timeLimit = parseInt(selTime.value, 10);

    var selPower = document.getElementById('sel-powerups');
    if (selPower) this.setup.powerupsEnabled = (selPower.value === '1');

    var selTheme = document.getElementById('sel-theme');
    if (selTheme) this.setup.theme = selTheme.value;

    this.saveSettings();
  },

  // 3. DURAKLATMA EKRANI
  renderPauseScreen: function (container) {
    var self = this;
    container.innerHTML = [
      '<div class="menu-card" style="text-align:center; background:rgba(20, 28, 45, 0.96); border:3px solid #3498db; border-radius:18px; padding:28px 40px; box-shadow:0 12px 40px rgba(0,0,0,0.8); max-width:540px; width:90%;">',
      '  <h2 style="font-size:36px; color:#f1c40f; margin:0 0 14px 0;">OYUN DURAKLATILDI</h2>',
      '  <div style="background:rgba(0,0,0,0.3); border-radius:10px; padding:12px; margin-bottom:18px; font-size:13px; color:#ecf0f1; text-align:left;">',
      '    <div style="font-weight:bold; color:#3498db; margin-bottom:6px; text-align:center;">KONTROL TABLOSU</div>',
      '    <div style="display:flex; justify-content:space-around;">',
      '      <div><b>Sol (P1):</b> A/D = Hareket, W = Zıpla, E (veya S) = Şut, L-Shift = Süper, 1/2/3 = Gol Sevinci</div>',
      '      <div><b>Sağ (P2):</b> Oklar = Hareket, ↑ = Zıpla, I (veya ↓) = Şut, R-Shift = Süper, 8/9/0 = Gol Sevinci</div>',
      '    </div>',
      '  </div>',
      '  <div style="display:flex; flex-direction:column; gap:12px;">',
      '    <button id="btn-resume" class="btn-main" style="background:#2ecc71; border-color:#27ae60;">▶ DEVAM ET (P / Esc)</button>',
      '    <button id="btn-restart" class="btn-main" style="background:#e67e22; border-color:#d35400;">↺ YENİDEN BAŞLAT</button>',
      '    <button id="btn-pause-menu" class="btn-main" style="background:#e74c3c; border-color:#c0392b;">🏠 ANA MENÜ</button>',
      '  </div>',
      '</div>'
    ].join('');

    document.getElementById('btn-resume').onclick = function () {
      if (typeof GAME !== 'undefined') GAME.resumeMatch();
    };
    document.getElementById('btn-restart').onclick = function () {
      if (typeof GAME !== 'undefined') GAME.restartMatch();
    };
    document.getElementById('btn-pause-menu').onclick = function () {
      self.setScreen('menu');
    };
  },

  // 4. MAÇ SONU EKRANI
  renderMatchOverScreen: function (container) {
    var self = this;
    var match = (typeof GAME !== 'undefined') ? GAME.lastMatchResult : null;
    if (!match) {
      self.setScreen('menu');
      return;
    }

    var winnerColor = match.winnerId === 'p1' ? '#e74c3c' : '#3498db';
    var p1Team = this.escapeHtml(match.p1Team || this.setup.p1Team || 'Ev Sahibi');
    var p2Team = this.escapeHtml(match.p2Team || this.setup.p2Team || 'Deplasman');
    var p1Name = this.escapeHtml(match.p1Name || this.setup.p1Name);
    var p2Name = this.escapeHtml(match.p2Name || this.setup.p2Name);
    var winnerTeam = match.winnerId === 'p1' ? p1Team : p2Team;
    var winnerPlayer = match.winnerId === 'p1' ? p1Name : p2Name;

    var coinsEarned = match.coinsEarned || 0;
    var totalCoins = (typeof SHOP !== 'undefined') ? SHOP.getCoins() : (match.totalCoins || 0);

    container.innerHTML = [
      '<div class="menu-card" style="background:rgba(20, 28, 45, 0.96); border:3px solid ' + winnerColor + '; border-radius:18px; padding:22px 34px; box-shadow:0 12px 40px rgba(0,0,0,0.8); max-width:680px; width:92%; text-align:center;">',
      '  <h2 style="font-size:36px; color:#f1c40f; margin:0 0 6px 0;">🎉 MAÇ BİTTİ! 🎉</h2>',
      '  <h3 style="font-size:26px; color:' + winnerColor + '; margin:0 0 2px 0;">KAZANAN: ' + winnerTeam.toUpperCase() + '</h3>',
      '  <div style="color:#bdc3c7; font-size:14px; margin-bottom:8px;">(' + winnerPlayer + ')</div>',
      '  <div style="font-size:40px; font-weight:bold; color:#ffffff; margin-bottom:10px;">' + match.scoreP1 + ' – ' + match.scoreP2 + '</div>',

      // Altın Ödülü
      '  <div style="background:rgba(250, 204, 21, 0.18); border:1px solid #facc15; border-radius:8px; padding:7px; color:#fde047; font-weight:bold; margin-bottom:10px;">',
      '    🪙 +' + coinsEarned + ' Altın Kazanıldı! &nbsp;|&nbsp; Toplam Altın: ' + totalCoins + ' 🪙',
      '  </div>',

      // Seri Skoru
      '  <div style="background:rgba(241, 196, 15, 0.12); border:1px solid #f1c40f; border-radius:8px; padding:7px; color:#f1c40f; font-weight:bold; margin-bottom:12px;">',
      '    🏆 Seri Toplamı: ' + this.escapeHtml(this.series.p1Name) + ' ' + this.series.p1Wins + ' – ' + this.series.p2Wins + ' ' + this.escapeHtml(this.series.p2Name),
      '  </div>',

      // İstatistik Tablosu
      '  <div style="background:rgba(0,0,0,0.35); border-radius:10px; padding:12px; margin-bottom:14px; font-size:14px; color:#ecf0f1;">',
      '    <div style="display:grid; grid-template-columns:1fr 1fr 1fr; align-items:center; font-weight:bold; border-bottom:1px solid rgba(255,255,255,0.2); padding-bottom:6px; margin-bottom:6px;">',
      '      <span style="color:#e74c3c;">' + p1Team + '<br><small style="color:#bdc3c7; font-weight:normal;">' + p1Name + '</small></span>',
      '      <span style="color:#f1c40f;">İSTATİSTİK</span>',
      '      <span style="color:#3498db;">' + p2Team + '<br><small style="color:#bdc3c7; font-weight:normal;">' + p2Name + '</small></span>',
      '    </div>',
      '    <div style="display:grid; grid-template-columns:1fr 1fr 1fr; margin-bottom:4px;"><span>' + match.stats.p1Shots + '</span><span>Toplam Şut</span><span>' + match.stats.p2Shots + '</span></div>',
      '    <div style="display:grid; grid-template-columns:1fr 1fr 1fr; margin-bottom:4px;"><span>' + match.stats.p1Heads + '</span><span>Kafa Vuruşu</span><span>' + match.stats.p2Heads + '</span></div>',
      '    <div style="display:grid; grid-template-columns:1fr 1fr 1fr; margin-bottom:4px;"><span>' + match.stats.p1Possession + '%</span><span>Topla Oynama</span><span>' + match.stats.p2Possession + '%</span></div>',
      '    <div style="display:grid; grid-template-columns:1fr 1fr 1fr;"><span>' + match.stats.p1Hardest + ' km/s</span><span>En Sert Şut</span><span>' + match.stats.p2Hardest + ' km/s</span></div>',
      '  </div>',

      // Aksiyon Butonları
      '  <div style="display:flex; justify-content:center; gap:10px;">',
      '    <button id="btn-rematch" class="btn-main" style="background:#2ecc71; border-color:#27ae60; flex:2;">🔥 RÖVANŞ</button>',
      '    <button id="btn-over-shop" class="btn-main" style="background:#f59e0b; border-color:#d97706; flex:1;">🛒 MAĞAZA</button>',
      '    <button id="btn-change-setup" class="btn-main" style="background:#3498db; border-color:#2980b9; flex:1;">⚙️ KURULUM</button>',
      '    <button id="btn-over-menu" class="btn-main" style="background:#e74c3c; border-color:#c0392b; flex:1;">🏠 MENÜ</button>',
      '  </div>',
      '</div>'
    ].join('');

    document.getElementById('btn-rematch').onclick = function () {
      if (typeof GAME !== 'undefined') GAME.startMatch(self.setup);
    };
    document.getElementById('btn-over-shop').onclick = function () {
      self.shopReturnTo = 'setup';
      self.setScreen('shop');
    };
    document.getElementById('btn-change-setup').onclick = function () {
      self.setScreen('setup');
    };
    document.getElementById('btn-over-menu').onclick = function () {
      self.setScreen('menu');
    };
  },

  // 4B. MAĞAZA EKRANI (Üstler, Kostüm Başlıkları ve Özel Karakterler)
  renderShopScreen: function (container) {
    var self = this;
    if (typeof SHOP === 'undefined') {
      self.setScreen('menu');
      return;
    }

    var coins = SHOP.getCoins();
    var target = this.shopTarget;
    var tab = this.shopTab;
    var chars = CHARACTERS.list;

    var p1Char = chars[this.setup.p1CharIndex] || chars[0];
    var p2Char = chars[this.setup.p2CharIndex] || chars[1];
    var p1Eq = SHOP.data.equipped.p1;
    var p2Eq = SHOP.data.equipped.p2;

    container.innerHTML = [
      '<div class="menu-card" style="background:rgba(20, 28, 45, 0.97); border:3px solid #f59e0b; border-radius:18px; padding:18px 26px; box-shadow:0 12px 40px rgba(0,0,0,0.85); max-width:960px; width:95%; max-height:94vh; display:flex; flex-direction:column;">',
      // Üst Bar
      '  <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px; flex-wrap:wrap;">',
      '    <button id="shop-back" class="btn-sm" style="background:#64748b; padding:7px 14px;">◀ GERİ</button>',
      '    <h2 style="font-size:26px; color:#facc15; margin:0;">🛒 MAĞAZA & KOSTÜM DOLABI</h2>',
      '    <div style="background:rgba(250, 204, 21, 0.18); border:2px solid #facc15; color:#fde047; font-weight:bold; font-size:16px; padding:5px 14px; border-radius:20px;">🪙 ' + coins + ' Altın</div>',
      '  </div>',

      // P1 / P2 Canlı Önizleme ve Kuşanılacak Oyuncu Seçici
      '  <div style="display:flex; gap:14px; margin-bottom:10px;">',
      '    <div id="shop-target-p1" style="flex:1; cursor:pointer; display:flex; align-items:center; gap:12px; background:' + (target === 'p1' ? 'rgba(231,76,60,0.28)' : 'rgba(0,0,0,0.28)') + '; border:' + (target === 'p1' ? '2px solid #facc15' : '2px solid #475569') + '; border-radius:12px; padding:8px 12px;">',
      '      <canvas id="shop-prev-p1" width="70" height="70" style="flex-shrink:0;"></canvas>',
      '      <div style="text-align:left; font-size:12px; color:#ecf0f1;">',
      '        <div style="font-weight:bold; font-size:15px; color:#fca5a5;">🔴 ' + this.escapeHtml(this.setup.p1Team) + (target === 'p1' ? ' (SEÇİLİ)' : '') + '</div>',
      '        <div>Üst: <b>' + SHOP.getJerseyById(p1Eq.jersey).name + '</b></div>',
      '        <div>Başlık: <b>' + SHOP.getHatById(p1Eq.hat).name + '</b></div>',
      '      </div>',
      '    </div>',
      '    <div id="shop-target-p2" style="flex:1; cursor:pointer; display:flex; align-items:center; gap:12px; background:' + (target === 'p2' ? 'rgba(52,152,219,0.28)' : 'rgba(0,0,0,0.28)') + '; border:' + (target === 'p2' ? '2px solid #facc15' : '2px solid #475569') + '; border-radius:12px; padding:8px 12px;">',
      '      <canvas id="shop-prev-p2" width="70" height="70" style="flex-shrink:0;"></canvas>',
      '      <div style="text-align:left; font-size:12px; color:#ecf0f1;">',
      '        <div style="font-weight:bold; font-size:15px; color:#93c5fd;">🔵 ' + this.escapeHtml(this.setup.p2Team) + (target === 'p2' ? ' (SEÇİLİ)' : '') + '</div>',
      '        <div>Üst: <b>' + SHOP.getJerseyById(p2Eq.jersey).name + '</b></div>',
      '        <div>Başlık: <b>' + SHOP.getHatById(p2Eq.hat).name + '</b></div>',
      '      </div>',
      '    </div>',
      '  </div>',

      // Sekmeler
      '  <div style="display:flex; gap:8px; justify-content:center; margin-bottom:10px;">',
      '    <button id="tab-jerseys" class="btn-sm" style="padding:8px 16px; background:' + (tab === 'jerseys' ? '#f59e0b' : '#334155') + '; color:#fff;">👕 Üstler / Formalar (' + SHOP.jerseys.length + ')</button>',
      '    <button id="tab-hats" class="btn-sm" style="padding:8px 16px; background:' + (tab === 'hats' ? '#f59e0b' : '#334155') + '; color:#fff;">🎩 Kostüm Başlıkları (' + SHOP.hats.length + ')</button>',
      '    <button id="tab-chars" class="btn-sm" style="padding:8px 16px; background:' + (tab === 'chars' ? '#f59e0b' : '#334155') + '; color:#fff;">🧑 Özel Karakterler (' + Object.keys(SHOP.premiumCharPrices).length + ')</button>',
      '  </div>',

      // Ürün Listesi Izgarası
      '  <div id="shop-grid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:10px; overflow-y:auto; padding:4px; max-height:46vh;"></div>',
      '</div>'
    ].join('');

    // Üst P1 / P2 önizlemeleri
    var isAlt = (p1Eq.jersey !== 'default' && p1Eq.jersey === p2Eq.jersey) ||
      (p1Eq.jersey === 'default' && p2Eq.jersey === 'default' && p1Char.id === p2Char.id);
    this._drawMiniPreview('shop-prev-p1', p1Char, true, false, p1Eq.jersey, p1Eq.hat);
    this._drawMiniPreview('shop-prev-p2', p2Char, false, isAlt, p2Eq.jersey, p2Eq.hat);

    // Sekme & hedef olayları
    document.getElementById('shop-back').onclick = function () {
      if (typeof AUDIO !== 'undefined') AUDIO.playClick();
      self.setScreen(self.shopReturnTo || 'menu');
    };
    document.getElementById('shop-target-p1').onclick = function () {
      self.shopTarget = 'p1';
      self.renderScreenContent();
    };
    document.getElementById('shop-target-p2').onclick = function () {
      self.shopTarget = 'p2';
      self.renderScreenContent();
    };
    document.getElementById('tab-jerseys').onclick = function () {
      self.shopTab = 'jerseys';
      self.renderScreenContent();
    };
    document.getElementById('tab-hats').onclick = function () {
      self.shopTab = 'hats';
      self.renderScreenContent();
    };
    document.getElementById('tab-chars').onclick = function () {
      self.shopTab = 'chars';
      self.renderScreenContent();
    };

    this._populateShopGrid();
  },

  _populateShopGrid: function () {
    var self = this;
    var grid = document.getElementById('shop-grid');
    if (!grid) return;
    grid.innerHTML = '';

    var target = this.shopTarget;
    var targetEq = SHOP.data.equipped[target];
    var chars = CHARACTERS.list;
    var targetCharIdx = (target === 'p1') ? this.setup.p1CharIndex : this.setup.p2CharIndex;
    var targetChar = chars[targetCharIdx] || chars[0];
    var coins = SHOP.getCoins();

    if (this.shopTab === 'jerseys') {
      for (var i = 0; i < SHOP.jerseys.length; i++) {
        (function (item) {
          var owned = SHOP.isJerseyOwned(item.id);
          var equipped = (targetEq.jersey === item.id);
          var card = self._createShopCard(item.name, item.price, owned, equipped, coins, function (cvs) {
            var ctx = cvs.getContext('2d');
            CHARACTERS.drawPreview(ctx, targetChar, cvs.width / 2, cvs.height / 2 - 2, target === 'p1', false, item.id, targetEq.hat);
          }, function () {
            if (owned) {
              SHOP.equipJersey(target, item.id);
              if (typeof AUDIO !== 'undefined') AUDIO.playClick();
            } else if (SHOP.buyJersey(item.id, target)) {
              if (typeof AUDIO !== 'undefined') AUDIO.playPowerup();
            }
            self.renderScreenContent();
          });
          grid.appendChild(card);
        })(SHOP.jerseys[i]);
      }
    } else if (this.shopTab === 'hats') {
      for (var h = 0; h < SHOP.hats.length; h++) {
        (function (hat) {
          var owned = SHOP.isHatOwned(hat.id);
          var equipped = (targetEq.hat === hat.id);
          var card = self._createShopCard(hat.icon + ' ' + hat.name, hat.price, owned, equipped, coins, function (cvs) {
            var ctx = cvs.getContext('2d');
            CHARACTERS.drawPreview(ctx, targetChar, cvs.width / 2, cvs.height / 2 + 4, target === 'p1', false, targetEq.jersey, hat.id);
          }, function () {
            if (owned) {
              SHOP.equipHat(target, hat.id);
              if (typeof AUDIO !== 'undefined') AUDIO.playClick();
            } else if (SHOP.buyHat(hat.id, target)) {
              if (typeof AUDIO !== 'undefined') AUDIO.playPowerup();
            }
            self.renderScreenContent();
          });
          grid.appendChild(card);
        })(SHOP.hats[h]);
      }
    } else if (this.shopTab === 'chars') {
      for (var c = 0; c < chars.length; c++) {
        (function (idx, ch) {
          var price = SHOP.getCharPrice(ch.id);
          if (price <= 0) return; // Sadece mağaza özel karakterlerini göster
          var owned = SHOP.isCharOwned(ch.id);
          var equipped = (targetChar.id === ch.id);
          var card = self._createShopCard(ch.name, price, owned, equipped, coins, function (cvs) {
            var ctx = cvs.getContext('2d');
            CHARACTERS.drawPreview(ctx, ch, cvs.width / 2, cvs.height / 2 + 2, target === 'p1', false, 'default', 'none');
          }, function () {
            if (owned) {
              if (target === 'p1') self.setup.p1CharIndex = idx;
              else self.setup.p2CharIndex = idx;
              self.saveSettings();
              if (typeof AUDIO !== 'undefined') AUDIO.playClick();
            } else if (SHOP.buyChar(ch.id)) {
              if (target === 'p1') self.setup.p1CharIndex = idx;
              else self.setup.p2CharIndex = idx;
              self.saveSettings();
              if (typeof AUDIO !== 'undefined') AUDIO.playPowerup();
            }
            self.renderScreenContent();
          });
          grid.appendChild(card);
        })(c, chars[c]);
      }
    }
  },

  _createShopCard: function (title, price, owned, equipped, coins, drawFn, onClick) {
    var card = document.createElement('div');
    card.style.cssText = 'background:rgba(15,23,42,0.85); border:2px solid ' + (equipped ? '#2ecc71' : (owned ? '#3b82f6' : '#475569')) + '; border-radius:10px; padding:8px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:5px;';

    var cvs = document.createElement('canvas');
    cvs.width = 72;
    cvs.height = 72;
    drawFn(cvs);
    card.appendChild(cvs);

    var label = document.createElement('div');
    label.textContent = title;
    label.style.cssText = 'color:#f8fafc; font-size:12px; font-weight:bold; min-height:16px;';
    card.appendChild(label);

    var btn = document.createElement('button');
    btn.className = 'btn-sm';
    btn.style.width = '100%';
    if (equipped) {
      btn.textContent = '✓ TAKILI';
      btn.style.background = '#16a34a';
      btn.style.cursor = 'default';
    } else if (owned) {
      btn.textContent = 'KUŞAN';
      btn.style.background = '#2563eb';
      btn.onclick = onClick;
    } else if (coins >= price) {
      btn.textContent = '🪙 ' + price + ' AL';
      btn.style.background = '#d97706';
      btn.onclick = onClick;
    } else {
      btn.textContent = '🔒 ' + price + ' 🪙';
      btn.style.background = '#334155';
      btn.style.opacity = '0.65';
      btn.style.cursor = 'not-allowed';
    }
    card.appendChild(btn);
    return card;
  },

  // 5. NASIL OYNANIR EKRANI
  renderHowToScreen: function (container) {
    var self = this;
    container.innerHTML = [
      '<div class="menu-card" style="background:rgba(20, 28, 45, 0.96); border:3px solid #3498db; border-radius:18px; padding:24px 36px; box-shadow:0 12px 40px rgba(0,0,0,0.8); max-width:760px; width:92%; max-height:90vh; overflow-y:auto; color:#ecf0f1;">',
      '  <h2 style="font-size:32px; color:#f1c40f; text-align:center; margin:0 0 16px 0;">📖 NASIL OYNANIR?</h2>',

      '  <div style="background:rgba(0,0,0,0.3); border-radius:10px; padding:14px; margin-bottom:14px;">',
      '    <h3 style="color:#2ecc71; margin:0 0 8px 0;">🎮 KONTROLLER</h3>',
      '    <table style="width:100%; border-collapse:collapse; font-size:14px;">',
      '      <tr style="border-bottom:1px solid #34495e; text-align:left;"><th style="padding:4px;">Eylem</th><th style="padding:4px; color:#e74c3c;">Sol Oyuncu (P1)</th><th style="padding:4px; color:#3498db;">Sağ Oyuncu (P2)</th></tr>',
      '      <tr><td style="padding:4px;">Sola / Sağa</td><td style="padding:4px;">A / D</td><td style="padding:4px;">Sol / Sağ Ok (← / →)</td></tr>',
      '      <tr><td style="padding:4px;">Zıpla</td><td style="padding:4px;">W</td><td style="padding:4px;">Yukarı Ok (↑)</td></tr>',
      '      <tr><td style="padding:4px;">Şut / Ayak</td><td style="padding:4px;">E (veya S)</td><td style="padding:4px;">I (veya Aşağı Ok ↓)</td></tr>',
      '      <tr><td style="padding:4px;">Süper Güç</td><td style="padding:4px;">Sol Shift</td><td style="padding:4px;">Sağ Shift / Enter</td></tr>',
      '      <tr><td style="padding:4px;">Gol Sevinci</td><td style="padding:4px;">1 (Takla) / 2 (Dans) / 3 (Kayma)</td><td style="padding:4px;">8 / 9 / 0 (veya Num 1/2/3)</td></tr>',
      '    </table>',
      '  </div>',

      '  <div style="background:rgba(0,0,0,0.3); border-radius:10px; padding:14px; margin-bottom:14px;">',
      '    <h3 style="color:#f39c12; margin:0 0 8px 0;">⚡ ÖZEL HAREKETLER & İPUÇLARI</h3>',
      '    <ul style="font-size:14px; line-height:1.6; margin:0; padding-left:20px;">',
      '      <li><b>Kafa Üstünden Zıplama:</b> Rakibinizin kafasına inip oradan tekrar zıplayarak kaleye uçabilirsiniz!</li>',
      '      <li><b>Vole Vuruşu:</b> Top havadayken zıplayıp şut tuşuna basarsanız top çok daha sert ve düz gider.</li>',
      '      <li><b>Kafada Sektirme (Dribbling):</b> Kafanızın tam tepesiyle temas ettiğinizde top yumuşakça seker.</li>',
      '      <li><b>Tatlı Nokta:</b> Ayak savurma yayının tam ortasında vurulan şutlar rakip kaleye füze gibi uçar.</li>',
      '    </ul>',
      '  </div>',

      '  <div style="text-align:center;">',
      '    <button id="btn-back-how" class="btn-main" style="background:#3498db; border-color:#2980b9; padding:10px 40px;">◀ MENÜYE DÖN</button>',
      '  </div>',
      '</div>'
    ].join('');

    document.getElementById('btn-back-how').onclick = function () {
      if (typeof AUDIO !== 'undefined') AUDIO.playClick();
      self.setScreen('menu');
    };
  },

  // 6. AYARLAR EKRANI
  renderSettingsScreen: function (container) {
    var self = this;
    var touchMode = (typeof TOUCH !== 'undefined') ? TOUCH.mode : 'auto';
    var devLabel = (typeof TOUCH !== 'undefined') ? TOUCH.device.label : '💻 Masaüstü';
    container.innerHTML = [
      '<div class="menu-card" style="background:rgba(20, 28, 45, 0.96); border:3px solid #9b59b6; border-radius:18px; padding:24px 36px; box-shadow:0 12px 40px rgba(0,0,0,0.8); max-width:540px; width:90%; max-height:92vh; overflow-y:auto; color:#ecf0f1;">',
      '  <h2 style="font-size:32px; color:#f1c40f; text-align:center; margin:0 0 16px 0;">⚙️ AYARLAR</h2>',

      '  <div style="background:rgba(0,0,0,0.3); border-radius:10px; padding:16px; margin-bottom:16px; display:flex; flex-direction:column; gap:14px;">',
      '    <div>',
      '      <label style="display:block; margin-bottom:6px;">🔊 Ses Düzeyi: <span id="vol-val">' + Math.round((AUDIO ? AUDIO.volume : 0.7) * 100) + '%</span></label>',
      '      <input type="range" id="vol-slider" min="0" max="1" step="0.05" value="' + (AUDIO ? AUDIO.volume : 0.7) + '" style="width:100%;">',
      '    </div>',
      '    <div>',
      '      <label><input type="checkbox" id="chk-mute"' + ((AUDIO && AUDIO.muted) ? ' checked' : '') + '> 🔇 Sessiz Mod</label>',
      '    </div>',
      '    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">',
      '      <label>📱 Dokunmatik Tuşlar (' + devLabel + '):</label>',
      '      <select id="sel-touch-mode" class="sel-opt">',
      '        <option value="auto"' + (touchMode === 'auto' ? ' selected' : '') + '>Otomatik (Cihaza Göre)</option>',
      '        <option value="on"' + (touchMode === 'on' ? ' selected' : '') + '>Her Zaman Açık</option>',
      '        <option value="off"' + (touchMode === 'off' ? ' selected' : '') + '>Kapalı</option>',
      '      </select>',
      '    </div>',
      '    <div>',
      '      <button id="btn-reset-series" class="btn-sm" style="background:#e74c3c; width:100%; padding:8px;">🗑️ Seri Skorunu Sıfırla</button>',
      '    </div>',
      '  </div>',

      '  <div style="text-align:center;">',
      '    <button id="btn-back-settings" class="btn-main" style="background:#9b59b6; border-color:#8e44ad; padding:10px 40px;">◀ KAYDET VE ÇIK</button>',
      '  </div>',
      '</div>'
    ].join('');

    var slider = document.getElementById('vol-slider');
    slider.oninput = function () {
      var v = parseFloat(this.value);
      if (typeof AUDIO !== 'undefined') AUDIO.setVolume(v);
      document.getElementById('vol-val').textContent = Math.round(v * 100) + '%';
    };

    var chkMute = document.getElementById('chk-mute');
    chkMute.onchange = function () {
      if (typeof AUDIO !== 'undefined') AUDIO.toggleMute();
    };

    var selTouch = document.getElementById('sel-touch-mode');
    if (selTouch) {
      selTouch.onchange = function () {
        if (typeof TOUCH !== 'undefined') TOUCH.setMode(this.value);
      };
    }

    document.getElementById('btn-reset-series').onclick = function () {
      self.series.p1Wins = 0;
      self.series.p2Wins = 0;
      self.saveSettings();
      alert('Seri skoru sıfırlandı!');
    };

    document.getElementById('btn-back-settings').onclick = function () {
      if (typeof AUDIO !== 'undefined') AUDIO.playClick();
      self.setScreen('menu');
    };
  },

  // HUD Çizimi (Maç Esnasında Üst Skor Tabelası ve Süper Güç Barı)
  drawHUD: function (ctx, match, p1, p2) {
    if (this.currentScreen !== 'game' && this.currentScreen !== 'pause') return;

    var w = CONFIG.CANVAS_WIDTH;
    ctx.save();

    // 1. Üst Skor Tabelası Kartı (Takım isimleri ve oyuncu isimleriyle)
    var barW = 600;
    var barH = 68;
    var barX = (w - barW) / 2;
    var barY = 10;

    ctx.fillStyle = 'rgba(18, 25, 40, 0.92)';
    ctx.strokeStyle = '#f1c40f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, barH, 14);
    ctx.fill();
    ctx.stroke();

    // Sol ve sağ takım renk şeritleri
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.roundRect(barX + 5, barY + 6, 8, barH - 12, 4);
    ctx.fill();

    ctx.fillStyle = '#3498db';
    ctx.beginPath();
    ctx.roundRect(barX + barW - 13, barY + 6, 8, barH - 12, 4);
    ctx.fill();

    var p1Team = this.setup.p1Team || 'Ev Sahibi';
    var p2Team = this.setup.p2Team || 'Deplasman';

    var p1Sub = this.setup.p1Name + (this.setup.p1Control && this.setup.p1Control !== 'human' ? ' 🤖 YZ' : '');
    var p2Sub = (this.setup.p2Control && this.setup.p2Control !== 'human' ? '🤖 YZ ' : '') + this.setup.p2Name;

    // Sol Takım İsmi & Oyuncu Alt Yazısı
    ctx.font = 'bold 19px "Fredoka", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'right';
    ctx.fillText(p1Team, barX + 218, barY + 27, 195);

    ctx.font = '12px "Fredoka", sans-serif';
    ctx.fillStyle = '#fca5a5';
    ctx.fillText(p1Sub, barX + 218, barY + 44, 195);

    // Sol Skor
    ctx.font = 'bold 34px "Fredoka", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(match.scoreP1, barX + 258, barY + 46);

    // Ayırıcı Tire
    ctx.font = 'bold 26px "Fredoka", sans-serif';
    ctx.fillStyle = '#f1c40f';
    ctx.fillText('–', barX + barW / 2, barY + 44);

    // Sağ Skor
    ctx.font = 'bold 34px "Fredoka", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(match.scoreP2, barX + 342, barY + 46);

    // Sağ Takım İsmi & Oyuncu Alt Yazısı
    ctx.font = 'bold 19px "Fredoka", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.fillText(p2Team, barX + 382, barY + 27, 195);

    ctx.font = '12px "Fredoka", sans-serif';
    ctx.fillStyle = '#93c5fd';
    ctx.fillText(p2Sub, barX + 382, barY + 44, 195);

    // Hedef Gol veya Süre Bilgisi (Skor tabelasının üstünde küçük rozet)
    var infoText = this.setup.targetScore + ' GOLDE BİTER';
    if (match.timeLimit > 0) {
      var mins = Math.floor(match.timeRemaining / 60);
      var secs = Math.floor(match.timeRemaining % 60);
      infoText = (mins < 10 ? '0' : '') + mins + ':' + (secs < 10 ? '0' : '') + secs;
      if (match.isGoldenGoal) infoText = '⚡ ALTIN GOL ⚡';
    }

    ctx.fillStyle = '#f1c40f';
    ctx.font = 'bold 12px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(infoText, barX + barW / 2, barY + 17);

    // 2. Seri Skoru (Tabelanın hemen altında küçük yazı)
    if (this.series.p1Wins > 0 || this.series.p2Wins > 0) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.font = '13px "Fredoka", sans-serif';
      ctx.fillText('Seri: ' + p1Team + ' ' + this.series.p1Wins + ' – ' + this.series.p2Wins + ' ' + p2Team, barX + barW / 2, barY + barH + 16);
    }

    // 3. Süper Güç Barları (Sol ve Sağ takımların altında)
    this.drawSuperBar(ctx, p1, barX + 22, barY + barH - 12, 195, 7, '#e74c3c');
    this.drawSuperBar(ctx, p2, barX + barW - 217, barY + barH - 12, 195, 7, '#3498db');

    ctx.restore();
  },

  drawSuperBar: function (ctx, player, x, y, w, h, baseColor) {
    if (!player) return;

    // Arka plan
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(x, y, w, h);

    // Doluluk oranı
    var pct = UTILS.clamp(player.superCharge / 100, 0, 1);
    var fillColor = player.superCharge >= 100 ? '#f1c40f' : baseColor;

    if (player.superActive) {
      fillColor = '#e67e22'; // Alevli parıltı
    }

    ctx.fillStyle = fillColor;
    ctx.fillRect(x, y, w * pct, h);

    // Çerçeve
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);
  },

  toggleFullscreen: function () {
    var container = document.getElementById('game-container');
    if (!document.fullscreenElement) {
      if (container.requestFullscreen) {
        container.requestFullscreen();
      } else if (container.webkitRequestFullscreen) {
        container.webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }
};
