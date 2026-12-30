/* =============================================================================
   KAFA KAFAYA - MAĞAZA, ALTIN EKONOMİSİ, ÜSTLER (FORMALAR) VE KOSTÜMLER
   Maçlardan kazanılan altınlarla forma, kostüm başlığı ve yeni karakter satın alma
   ============================================================================= */

var SHOP = {
  STORAGE_KEY: 'kafa_shop_v1',

  data: {
    coins: 250,
    ownedJerseys: ['default'],
    ownedHats: ['none'],
    ownedChars: [
      'aslan', 'firtina', 'panter', 'volkan',
      'samuray', 'turbo', 'afro', 'buzkurt',
      'kaptan', 'ninja', 'midas', 'robot',
      'viking', 'samba', 'korsan', 'uzayli',
      'herkul', 'emicey', 'selman_hoca'
    ],
    equipped: {
      p1: { jersey: 'default', hat: 'none' },
      p2: { jersey: 'default', hat: 'none' }
    }
  },

  // 17 Adet Üst / Forma Kostümü
  jerseys: [
    { id: 'default', name: 'Karakter Forması', price: 0, isDefault: true, jerseyColor: '#64748b', jerseyAltColor: '#475569', shortsColor: '#1e293b', shoeColor: '#f8fafc', pattern: 'stripe', trimColor: '#ffffff' },
    { id: 'altin_sampiyon', name: 'Altın Şampiyon', price: 100, jerseyColor: '#eab308', jerseyAltColor: '#ca8a04', shortsColor: '#111827', shoeColor: '#facc15', pattern: 'sash', trimColor: '#111827' },
    { id: 'kirmizi_seytan', name: 'Kırmızı Şeytanlar', price: 120, jerseyColor: '#dc2626', jerseyAltColor: '#991b1b', shortsColor: '#ffffff', shoeColor: '#ef4444', pattern: 'stripe', trimColor: '#ffffff' },
    { id: 'sari_kanarya', name: 'Sarı Kanarya', price: 120, jerseyColor: '#facc15', jerseyAltColor: '#eab308', shortsColor: '#1e3a8a', shoeColor: '#1d4ed8', pattern: 'hoop', trimColor: '#1e3a8a' },
    { id: 'kara_kartal', name: 'Kara Kartal', price: 120, jerseyColor: '#18181b', jerseyAltColor: '#3f3f46', shortsColor: '#ffffff', shoeColor: '#18181b', pattern: 'halves', trimColor: '#ffffff' },
    { id: 'bordo_mavi', name: 'Bordo Mavi Fırtına', price: 140, jerseyColor: '#7f1d1d', jerseyAltColor: '#0284c7', shortsColor: '#0c4a6e', shoeColor: '#38bdf8', pattern: 'halves', trimColor: '#38bdf8' },
    { id: 'samba_brezilya', name: 'Samba Yıldızı', price: 150, jerseyColor: '#fde047', jerseyAltColor: '#16a34a', shortsColor: '#1d4ed8', shoeColor: '#22c55e', pattern: 'sash', trimColor: '#16a34a' },
    { id: 'neon_siber', name: 'Neon Siber', price: 180, jerseyColor: '#0f172a', jerseyAltColor: '#1e293b', shortsColor: '#020617', shoeColor: '#22d3ee', pattern: 'sash', trimColor: '#22d3ee' },
    { id: 'buz_kristal', name: 'Buz Kristali', price: 190, jerseyColor: '#38bdf8', jerseyAltColor: '#0284c7', shortsColor: '#f0f9ff', shoeColor: '#e0f2fe', pattern: 'check', trimColor: '#ffffff' },
    { id: 'pembe_panter', name: 'Pembe Panter', price: 200, jerseyColor: '#ec4899', jerseyAltColor: '#be185d', shortsColor: '#1e1b4b', shoeColor: '#f472b6', pattern: 'hoop', trimColor: '#fbcfe8' },
    { id: 'zumrut_ejder', name: 'Zümrüt Ejder', price: 220, jerseyColor: '#059669', jerseyAltColor: '#047857', shortsColor: '#064e3b', shoeColor: '#fbbf24', pattern: 'sash', trimColor: '#fbbf24' },
    { id: 'alev_zirhi', name: 'Alev Zırhı', price: 240, jerseyColor: '#ea580c', jerseyAltColor: '#b91c1c', shortsColor: '#292524', shoeColor: '#fb923c', pattern: 'flame', trimColor: '#fde047' },
    { id: 'mor_galaksi', name: 'Mor Galaksi', price: 260, jerseyColor: '#6d28d9', jerseyAltColor: '#4c1d95', shortsColor: '#1e1b4b', shoeColor: '#e879f9', pattern: 'star', trimColor: '#f0abfc' },
    { id: 'karbon_ninja', name: 'Karbon Gölge', price: 280, jerseyColor: '#1f2937', jerseyAltColor: '#111827', shortsColor: '#030712', shoeColor: '#ef4444', pattern: 'check', trimColor: '#ef4444' },
    { id: 'kraliyet_beyaz', name: 'Kraliyet Beyazı', price: 320, jerseyColor: '#f8fafc', jerseyAltColor: '#e2e8f0', shortsColor: '#f8fafc', shoeColor: '#eab308', pattern: 'sash', trimColor: '#eab308' },
    { id: 'gokkusagi', name: 'Gökkuşağı Efsane', price: 400, jerseyColor: '#ef4444', jerseyAltColor: '#3b82f6', shortsColor: '#1e293b', shoeColor: '#facc15', pattern: 'rainbow', trimColor: '#ffffff' },
    { id: 'elmas_sampiyon', name: 'Elmas Şampiyon', price: 500, jerseyColor: '#06b6d4', jerseyAltColor: '#67e8f9', shortsColor: '#0f172a', shoeColor: '#a5f3fc', pattern: 'star', trimColor: '#ffffff' }
  ],

  // 13 Adet Kostüm Başlığı / Şapka (Her karaktere takılabilir)
  hats: [
    { id: 'none', name: 'Şapkasız', price: 0, icon: '🚫' },
    { id: 'party_hat', name: 'Parti Şapkası', price: 60, icon: '🎉' },
    { id: 'headphones', name: 'Oyuncu Kulaklığı', price: 90, icon: '🎧' },
    { id: 'cowboy_hat', name: 'Kovboy Şapkası', price: 110, icon: '🤠' },
    { id: 'pilot_goggles', name: 'Pilot Gözlüğü', price: 120, icon: '🥽' },
    { id: 'bunny_ears', name: 'Tavşan Kulağı', price: 130, icon: '🐰' },
    { id: 'super_mask', name: 'Süper Maske', price: 150, icon: '🦸' },
    { id: 'wizard_hat', name: 'Büyücü Şapkası', price: 180, icon: '🧙' },
    { id: 'devil_horns', name: 'Şeytan Boynuzu', price: 200, icon: '😈' },
    { id: 'angel_halo', name: 'Melek Halesi', price: 220, icon: '😇' },
    { id: 'gold_helmet', name: 'Altın Miğfer', price: 260, icon: '🛡️' },
    { id: 'royal_crown', name: 'Elmaslı Taç', price: 320, icon: '👑' },
    { id: 'flame_aura', name: 'Alev Tacı', price: 400, icon: '🔥' }
  ],

  // Mağazadan açılabilen 6 yeni özel karakter kostümü
  premiumCharPrices: {
    kovboy: 150,
    kardanadam: 180,
    buyucu: 220,
    superkahraman: 250,
    firavun: 300,
    sovalye: 380
  },

  init: function() {
    this.load();
  },

  load: function() {
    var saved = UTILS.storageGet(this.STORAGE_KEY, null);
    if (saved) {
      if (typeof saved.coins === 'number') this.data.coins = Math.max(0, Math.floor(saved.coins));
      if (Array.isArray(saved.ownedJerseys)) this.data.ownedJerseys = saved.ownedJerseys;
      if (Array.isArray(saved.ownedHats)) this.data.ownedHats = saved.ownedHats;
      if (Array.isArray(saved.ownedChars)) {
        // Temel karakterlerin her zaman açık olduğundan emin ol
        var baseChars = [
          'aslan', 'firtina', 'panter', 'volkan',
          'samuray', 'turbo', 'afro', 'buzkurt',
          'kaptan', 'ninja', 'midas', 'robot',
          'viking', 'samba', 'korsan', 'uzayli',
          'herkul', 'emicey', 'selman_hoca'
        ];
        var merged = baseChars.slice();
        for (var i = 0; i < saved.ownedChars.length; i++) {
          if (merged.indexOf(saved.ownedChars[i]) === -1) merged.push(saved.ownedChars[i]);
        }
        this.data.ownedChars = merged;
      }
      if (saved.equipped) {
        if (saved.equipped.p1) {
          this.data.equipped.p1.jersey = saved.equipped.p1.jersey || 'default';
          this.data.equipped.p1.hat = saved.equipped.p1.hat || 'none';
        }
        if (saved.equipped.p2) {
          this.data.equipped.p2.jersey = saved.equipped.p2.jersey || 'default';
          this.data.equipped.p2.hat = saved.equipped.p2.hat || 'none';
        }
      }
    }
    if (this.data.ownedJerseys.indexOf('default') === -1) this.data.ownedJerseys.unshift('default');
    if (this.data.ownedHats.indexOf('none') === -1) this.data.ownedHats.unshift('none');
  },

  save: function() {
    UTILS.storageSet(this.STORAGE_KEY, this.data);
  },

  getCoins: function() {
    return this.data.coins;
  },

  addCoins: function(amount) {
    this.data.coins = Math.max(0, this.data.coins + Math.floor(amount));
    this.save();
    return this.data.coins;
  },

  isJerseyOwned: function(id) {
    return this.data.ownedJerseys.indexOf(id) !== -1;
  },

  isHatOwned: function(id) {
    return this.data.ownedHats.indexOf(id) !== -1;
  },

  isCharOwned: function(id) {
    if (!this.premiumCharPrices[id]) return true;
    return this.data.ownedChars.indexOf(id) !== -1;
  },

  getCharPrice: function(id) {
    return this.premiumCharPrices[id] || 0;
  },

  getJerseyById: function(id) {
    for (var i = 0; i < this.jerseys.length; i++) {
      if (this.jerseys[i].id === id) return this.jerseys[i];
    }
    return this.jerseys[0];
  },

  getHatById: function(id) {
    for (var i = 0; i < this.hats.length; i++) {
      if (this.hats[i].id === id) return this.hats[i];
    }
    return this.hats[0];
  },

  // Karakterin forması üzerine seçili mağaza üstünü uygular
  getEffectiveKit: function(charData, jerseyId, isAlternateJersey) {
    var j = this.getJerseyById(jerseyId || 'default');
    if (j.isDefault) {
      return {
        jerseyColor: isAlternateJersey ? charData.jerseyAltColor : charData.jerseyColor,
        shortsColor: charData.shortsColor || '#1e272c',
        shoeColor: charData.shoeColor,
        pattern: charData.jerseyPattern || 'stripe',
        trimColor: '#ffffff'
      };
    }
    return {
      jerseyColor: isAlternateJersey ? j.jerseyAltColor : j.jerseyColor,
      shortsColor: j.shortsColor,
      shoeColor: j.shoeColor,
      pattern: j.pattern,
      trimColor: j.trimColor || '#ffffff'
    };
  },

  buyJersey: function(id, equipForPlayer) {
    var item = this.getJerseyById(id);
    if (!item || this.isJerseyOwned(id)) return false;
    if (this.data.coins < item.price) return false;

    this.data.coins -= item.price;
    this.data.ownedJerseys.push(id);
    if (equipForPlayer && this.data.equipped[equipForPlayer]) {
      this.data.equipped[equipForPlayer].jersey = id;
    }
    this.save();
    return true;
  },

  equipJersey: function(playerKey, id) {
    if (!this.isJerseyOwned(id) || !this.data.equipped[playerKey]) return false;
    this.data.equipped[playerKey].jersey = id;
    this.save();
    return true;
  },

  buyHat: function(id, equipForPlayer) {
    var item = this.getHatById(id);
    if (!item || this.isHatOwned(id)) return false;
    if (this.data.coins < item.price) return false;

    this.data.coins -= item.price;
    this.data.ownedHats.push(id);
    if (equipForPlayer && this.data.equipped[equipForPlayer]) {
      this.data.equipped[equipForPlayer].hat = id;
    }
    this.save();
    return true;
  },

  equipHat: function(playerKey, id) {
    if (!this.isHatOwned(id) || !this.data.equipped[playerKey]) return false;
    this.data.equipped[playerKey].hat = id;
    this.save();
    return true;
  },

  buyChar: function(id) {
    var price = this.getCharPrice(id);
    if (price <= 0 || this.isCharOwned(id)) return false;
    if (this.data.coins < price) return false;

    this.data.coins -= price;
    this.data.ownedChars.push(id);
    this.save();
    return true;
  }
};
