# App Icons

Bu klasör uygulama ikonlarını içerir.

## Gerekli Dosyalar

### Windows (.ico)
- `icon.ico` - Windows için ikon (256x256, 128x128, 64x64, 48x48, 32x32, 16x16 boyutlarını içermeli)

### macOS (.icns)
- `icon.icns` - macOS için ikon (1024x1024'e kadar boyutları içermeli)

## İkon Oluşturma

1. 1024x1024 boyutunda PNG dosyası hazırlayın
2. Online dönüştürücü kullanarak .ico ve .icns formatlarına çevirin

## Önerilen Araçlar

- [iConvert Icons](https://iconverticons.com/)
- [CloudConvert](https://cloudconvert.com/png-to-ico)
- [makeicns](https://github.com/fikovnik/make-icns) (macOS)

## Not

Şu anda placeholder ikonlar yoktur. Gerçek ikonlar eklenmeden build almak için 
electron-builder.json dosyasındaki icon ayarlarını kaldırın veya yorum satırı yapın.
