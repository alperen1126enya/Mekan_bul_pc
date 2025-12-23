# Mekan Bul Desktop

Restoran ve eğlence mekanı öneri platformu - Electron.js + React + SQLite ile geliştirilmiş masaüstü uygulaması.

## 🚀 Özellikler

- **Kullanıcı Kimlik Doğrulama**: Kayıt ve giriş sistemi
- **Yaş Bazlı Filtreleme**: Yaşınıza uygun mekanları keşfedin
- **Kategori Seçimi**: Restoran, kafe, bar, eğlence ve daha fazlası
- **Puan Sistemi**: Mekanları puanlayın ve yorumlarınızı paylaşın
- **Favoriler**: Beğendiğiniz mekanları kaydedin
- **Son Bakılanlar**: Ziyaret ettiğiniz mekanları takip edin
- **Modern UI**: Koyu tema, glassmorphism efektleri, smooth animasyonlar

## 🛠 Teknolojiler

- **Frontend**: React 18, TailwindCSS, Framer Motion
- **Backend**: Electron 32+
- **Veritabanı**: SQLite (better-sqlite3)
- **Paketleme**: electron-builder

## 📦 Kurulum

### Gereksinimler

- Node.js 18+
- npm veya yarn
- Windows veya macOS

### Adımlar

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Geliştirme modunda çalıştırın:
```bash
npm run dev
```

3. Üretim için derleyin:
```bash
# Windows için
npm run build:win

# macOS için
npm run build:mac
```

## 📁 Proje Yapısı

```
/app
  /main           → Electron main process
    main.js       → Ana pencere ve uygulama başlatma
    preload.js    → IPC bridge (contextBridge)
    updater.js    → Otomatik güncelleme (placeholder)
  /renderer       → React arayüzü
    /components   → UI bileşenleri
    /pages        → Sayfa bileşenleri
    /context      → React context'leri
  /database       → SQLite veritabanı
    db.js         → Veritabanı bağlantısı
    queries.js    → CRUD operasyonları
    schema.sql    → Tablo şemaları
  /services       → İş mantığı servisleri
  /ipc            → IPC kanal tanımları ve handlerl'ları
  /assets         → Görseller ve ikonlar
/tests            → Jest test dosyaları
```

## 🗄 Veritabanı Şeması

### users
| Alan | Tip | Açıklama |
|------|-----|----------|
| id | INTEGER | Primary Key |
| username | TEXT | Benzersiz kullanıcı adı |
| email | TEXT | Benzersiz e-posta |
| password_hash | TEXT | Bcrypt ile şifrelenmiş şifre |
| created_at | DATETIME | Oluşturulma tarihi |

### mekanlar
| Alan | Tip | Açıklama |
|------|-----|----------|
| id | INTEGER | Primary Key |
| name | TEXT | Mekan adı |
| category | TEXT | Kategori (restoran, kafe, vb.) |
| age_min | INTEGER | Minimum yaş |
| age_max | INTEGER | Maximum yaş |
| rating | REAL | Ortalama puan |
| address | TEXT | Adres |
| maps_url | TEXT | Google Maps linki |
| description | TEXT | Açıklama |
| image_url | TEXT | Görsel URL'si |

### yorumlar
| Alan | Tip | Açıklama |
|------|-----|----------|
| id | INTEGER | Primary Key |
| mekan_id | INTEGER | Foreign Key → mekanlar |
| user_id | INTEGER | Foreign Key → users |
| rating | INTEGER | 1-5 arası puan |
| comment | TEXT | Yorum metni |
| created_at | DATETIME | Oluşturulma tarihi |

## 🔌 IPC Kanalları

| Kanal | Yön | Açıklama |
|-------|-----|----------|
| auth:register | Renderer → Main | Kullanıcı kaydı |
| auth:login | Renderer → Main | Kullanıcı girişi |
| auth:logout | Renderer → Main | Çıkış yapma |
| mekan:getByPreferences | Renderer → Main | Tercihlere göre filtreleme |
| mekan:addComment | Renderer → Main | Yorum ekleme |
| favorites:add | Renderer → Main | Favorilere ekleme |
| favorites:get | Renderer → Main | Favorileri listeleme |

## 🧪 Test

```bash
npm test
```

## 🔧 Geliştirme

### Ortam Değişkenleri

- `NODE_ENV=development`: Geliştirme modu (DevTools açık)
- `NODE_ENV=production`: Üretim modu

### Güvenlik Ayarları

- `contextIsolation: true` - Renderer ve main process izole
- `nodeIntegration: false` - Node.js erişimi kapalı
- `sandbox: false` - better-sqlite3 için gerekli

## 📝 Lisans

MIT License

## 👥 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit'leyin (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request açın
