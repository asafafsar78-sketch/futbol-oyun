/* =============================================================================
   KAFA KAFAYA - TÜM OYUN SABİTLERİ VE FİZİK AYARLARI
   Tüm değerler piksel ve saniye cinsindendir. F1 panelinden canlı değiştirilebilir.
   ============================================================================= */

var CONFIG = {
  // --- EKRAN VE TUVAL ---
  CANVAS_WIDTH: 1280,
  CANVAS_HEIGHT: 720,
  GROUND_Y: 630,

  // --- OYUN DÖNGÜSÜ & FİZİK ADIMI ---
  FIXED_DT: 1 / 120,          // 120 Hz sabit zaman adımı (~0.00833 s)
  MAX_SUB_STEPS: 8,           // Kare başına en fazla fizik adımı
  SUB_STEPS_BALL: 4,          // Topun tünelleme yapmaması için alt adım sayısı

  // --- DÜNYA FİZİĞİ ---
  GRAVITY: 1750,              // Yerçekimi ivmesi (px/s²) - Kafa Topu dengesi
  FALL_GRAVITY_MULT: 1.12,    // Düşerken yerçekimi çarpanı
  AIR_DRAG: 0.9995,           // Her fizik adımında hava direnci sönümü

  // --- SAHA VE KALELER ---
  GOAL_WIDTH: 95,             // Kale derinliği (sol: 0-95, sağ: 1185-1280)
  GOAL_HEIGHT: 230,           // Kale ağzı yüksekliği (zemin 630 -> üst direk y = 400)
  CROSSBAR_THICKNESS: 16,     // Üst direk et kalınlığı
  POST_RESTITUTION: 0.82,     // Direkten sekme katsayısı
  NET_DAMPING: 0.70,          // Ağın topu yavaşlatma oranı (%70 sönüm)
  WALL_RESTITUTION: 0.80,     // Yan ve üst duvar sekme katsayısı
  GROUND_RESTITUTION: 0.76,   // Zemin sekme katsayısı

  // --- TOP FİZİĞİ ---
  BALL_RADIUS: 22,            // Top yarıçapı (Kafa Topu ölçeği)
  BALL_MAX_SPEED: 1700,       // Maksimum top hızı
  BALL_REST_VELOCITY: 8,      // Bu hızın altında yuvarlanma yatay hızı sıfırlanır
  BALL_BOUNCE_CUTOFF: 60,     // Bu dikey hızın altında zıplama kesilir (titreme önleme)
  BALL_SPIN_FRICTION: 0.04,   // Yüzey temasında dönüşe aktarılan sürtünme
  BALL_MAGNUS_FORCE: 0.000018,// Havada falso (Magnus etkisi) çarpanı

  // --- OYUNCU HAREKETİ ---
  PLAYER_HEAD_RADIUS: 42,     // Kafa yarıçapı
  PLAYER_BODY_RADIUS: 28,     // Gövde alt dairesi yarıçapı
  PLAYER_MAX_SPEED: 340,      // Maksimum yürüme hızı (px/s)
  PLAYER_GROUND_ACCEL: 4000,  // Yerde hızlanma ivmesi (px/s²)
  PLAYER_GROUND_BRAKE: 5000,  // Yerde frenleme ivmesi (px/s²)
  PLAYER_AIR_ACCEL_MULT: 0.60,// Havada ivme çarpanı (%60)
  PLAYER_AIR_BRAKE_MULT: 0.30,// Havada fren çarpanı (%30)
  PLAYER_JUMP_SPEED: -800,    // Zıplama ilk hızı (px/s)
  PLAYER_VARIABLE_JUMP_CUT: 0.45, // Tuş erken bırakılınca dikey hız koruma oranı
  PLAYER_COYOTE_TIME: 0.080,  // Havada zıplama tolerans süresi (80 ms)
  PLAYER_JUMP_BUFFER: 0.100,  // Yere inmeden basılan zıplama tamponu (100 ms)
  PLAYER_PUSH_SLOWDOWN: 0.40, // İtilen oyuncunun yavaşlama oranı (%40)
  PLAYER_HEAD_STAND_TIME: 0.6,// Rakip kafasında kaymadan durabilme süresi (sn)

  // --- KAFA VURUŞU ---
  HEAD_RESTITUTION: 0.60,     // Kafa sekme katsayısı
  HEAD_VELOCITY_TRANSFER: 0.85, // Oyuncu hızının topa aktarılma oranı (%85)
  HEAD_TOP_DAMP_X: 0.50,      // Kafanın tam tepesinde yatay hız sönümü (dribbling için)

  // --- TEKME / ŞUT ---
  FOOT_RADIUS: 16,            // Ayak hitbox yarıçapı
  KICK_DURATION: 0.18,        // Ayak yay açılma süresi (sn)
  KICK_RETURN_DURATION: 0.12, // Ayak geri çekilme süresi (sn)
  KICK_COOLDOWN: 0.30,        // İki şut arasındaki bekleme (sn)
  KICK_SWEET_SPEED: 1050,     // Tatlı noktada şut hızı (px/s)
  KICK_NORMAL_SPEED: 820,     // Yay başı/sonu şut hızı (px/s)
  KICK_ANGLE_SWEET_MIN: 25,   // Tatlı nokta min fırlatma açısı (derece)
  KICK_ANGLE_SWEET_MAX: 40,   // Tatlı nokta maks fırlatma açısı (derece)
  KICK_PLAYER_VEL_TRANSFER: 0.50, // Şuta eklenen oyuncu koşu hızı oranı
  HIT_STOP_DURATION: 0.040,   // Sert vuruşta ekran donma süresi (40 ms)

  // --- SIKIŞMA ÖNLEME ---
  STUCK_BETWEEN_TIME: 2.5,    // İki oyuncu / direk arasında sıkışma süresi (sn)
  STUCK_CROSSBAR_TIME: 3.0,   // Üst direkte hareketsiz kalma süresi (sn)
  STUCK_INACTIVE_TIME: 7.0,   // Topun tamamen hareketsiz kalma süresi (sn)

  // --- SÜPER GÜÇ ---
  SUPER_CHARGE_TIME: 20.0,    // Süper gücün otomatik dolma süresi (sn)
  SUPER_TOUCH_BONUS: 2.5,     // Topa her dokunuşta eklenen şarj saniyesi
  SUPER_SHOT_SPEED: 1450,     // Süper alev topu hızı
  SUPER_STUN_TIME: 1.0,       // Çarptığı rakibi sersemletme süresi (sn)
  SUPER_KNOCKBACK: 500,       // Geri itme kuvveti
  SUPER_ANTI_GRAVITY_TIME: 0.30, // Süper şutta yerçekimsiz düz uçuş süresi (sn)

  // --- GÜÇLENDİRMELER ---
  POWERUP_INTERVAL_MIN: 12,   // Min güçlendirme çıkma aralığı (sn)
  POWERUP_INTERVAL_MAX: 18,   // Maks güçlendirme çıkma aralığı (sn)
  POWERUP_DURATION: 6.0,      // Güçlendirme etki süresi (sn)
  POWERUP_GIANT_HEAD: 1.45,   // Dev kafa büyütme oranı (+%45)
  POWERUP_MINI_RIVAL: 0.65,   // Mini rakip küçültme oranı (-%35)
  POWERUP_FREEZE_TIME: 2.0,   // Buz dondurma süresi (sn)
  POWERUP_SPEED_BOOST: 1.30,  // Hızlı ayak sürat çarpanı (+%30)
  POWERUP_SHIELD_TIME: 4.0,   // Kale kalkanı süresi (sn)

  // --- MAÇ VE GOL TEKRARI ---
  REPLAY_DURATION: 2.5,       // Gol tekrarı süresi (sn)
  REPLAY_SPEED: 0.50,         // Tekrar oynatma hızı çarpanı (ağır çekim)
  GOAL_CELEBRATION_TIME: 2.2, // "GOL!" kutlama ve sevinç süresi (sn)
  COUNTDOWN_DURATION: 3.0,    // 3-2-1 geri sayım süresi (sn)
  DEFAULT_TARGET_SCORE: 5     // Varsayılan hedef gol
};
