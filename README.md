# ⚡ KAFA KAFAYA (2D Kafa Futbolu)

Aynı klavyede iki kişilik, akıcı ve tatmin edici fizik motoruna sahip, tamamen saf HTML5 Canvas ve JavaScript ile geliştirilmiş büyük kafalı futbol oyunu.

---

## 🚀 Nasıl Oynanır ve Açılır?

- **Hızlı Başlatma**: `index.html` dosyasına çift tıklayarak doğrudan herhangi bir tarayıcıda (`file://` protokolüyle) oynayabilirsiniz. Herhangi bir kuruluma, npm'e veya web sunucusuna ihtiyaç yoktur!
- **Statik Barındırma**: Bu klasördeki tüm dosyaları GitHub Pages, Netlify veya Vercel gibi herhangi bir statik hostinge olduğu gibi yükleyebilirsiniz.

---

## 🎮 Kontroller

| Eylem | Sol Oyuncu (P1) | Sağ Oyuncu (P2) |
|---|---|---|
| **Sola / Sağa Hareket** | `A` / `D` | `←` / `→` (Sol / Sağ Ok) |
| **Zıpla** | `W` | `↑` (Yukarı Ok) |
| **Şut / Tekme** | `E` (veya `S`) | `I` (veya `↓` Aşağı Ok) |
| **Süper Güç** | `Sol Shift` | `Sağ Shift` veya `Enter` |
| **Gol Sevinci** | `1` (Takla) / `2` (Dans) / `3` (Kayma) | `8` / `9` / `0` (veya `Num 1/2/3`) |

- **Duraklatma / Menü**: `Esc` veya `P`
- **F1**: Canlı Fizik Ayar Paneli (Tuner)
- **N**: Ağır çekimde / adım modunda kare kare ilerleme

> **⚠️ Klavye Ghosting Uyarısı:**
> Bazı standart ofis klavyelerinde aynı anda çok sayıda tuşa basıldığında donanımsal kilitlenme (ghosting) yaşanabilir. İki oyuncu aynı anda çok tuşa basarken basmama hissi olursa oyuncuların biri veya ikisi harici bir oyun klavyesi kullanabilir.

---

## ⚽ Özel Hareketler ve Mekanikler

1. **Tatlı Nokta Şutu (Sweet Spot):** Ayak savurma yayının tam ortasında (0.09–0.14 sn) topa vurulduğunda top rakip kaleye füze hızıyla (~1050 px/s) ve 25–40° açıyla fırlar.
2. **Vole Vuruşu:** Top havadayken zıplayıp şut çekildiğinde ayak topu çok daha sert ve yere paralel düz bir hatla rakip kaleye yollar.
3. **Kafada Sektirme (Dribbling):** Kafanın tam tepe noktasıyla yapılan durgun temaslarda yatay hız %50 sönümlenir ve top yumuşakça kafanın üstünde seker.
4. **Kafa Üstünden Zıplama:** Rakip oyuncunun kafasının üstüne inildiğinde kısa bir süre dengede durulabilir ve oradan zıplayarak kaleye doğru hamle yapılabilir.
5. **Coyote Time & Zıplama Tamponu:** Platformdan ayrıldıktan sonraki 80 ms içinde hâlâ zıplanabilir; yere inmeden önceki 100 ms içinde basılan zıplama tuşu ise yere değer değmez tetiklenir.
6. **Değişken Zıplama:** Zıplama tuşu erken bırakıldığında karakterin yukarı hızı %45'e kesilerek alçak zıplama yapılabilir.

---

## 🛠️ Canlı Fizik Paneli (F1) ve `config.js` Parametreleri

Oyundayken `F1` tuşuna basarak yarı saydam ayar panelini açabilir, tüm fizik değerlerini anında canlı olarak değiştirebilirsiniz:

- `GRAVITY`: Yerçekimi ivmesi (varsayılan: 1900 px/s²).
- `PLAYER_JUMP_SPEED`: Zıplama ilk fırlatma hızı (-800 px/s).
- `PLAYER_MAX_SPEED`: Karakterin maksimum koşu hızı (340 px/s).
- `PLAYER_GROUND_ACCEL`: Yerdeki ivmelenme hızı (4000 px/s²).
- `PLAYER_GROUND_BRAKE`: Tuş bırakıldığında durma freni (5000 px/s²).
- `GROUND_RESTITUTION`: Zemin sekme katsayısı (0.68).
- `POST_RESTITUTION`: Üst direk yuvarlak kapsül sekme katsayısı (0.82).
- `AIR_DRAG`: Hava direnci katsayısı (0.9993).
- `KICK_SWEET_SPEED`: Ayak tatlı nokta vuruş hızı (1050 px/s).
- `HEAD_VELOCITY_TRANSFER`: Kafa vuruşunda oyuncu hızının topa aktarılma oranı (%85).
- `BALL_SPIN_FRICTION`: Yüzey temasında dönüşe (spin) aktarılan sürtünme.
- `HIT_STOP_DURATION`: Sert şut anındaki görsel donma süresi (0.040 sn).

**📋 "Değerleri Kopyala" Butonu:**
Paneldeki "Değerleri Kopyala" butonuna basarak mevcut canlı ayarları panoya kopyalayabilir ve doğrudan `js/config.js` dosyasına yapıştırarak kalıcı hale getirebilirsiniz.
"# futbol-oyun" 
