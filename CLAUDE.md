# Dev Assistant Projesi

> Tamamen konfigürasyonlu bir Claude Code referans projesi.

## Hızlı Başlangıç
```bash
npm install
npm run dev
npm test
```

## Komutlar

| Komut | Açıklama |
|-------|---------|
| `npm run dev` | Geliştirme sunucusunu başlat |
| `npm test` | Tüm testleri çalıştır |
| `npm run lint` | Kod kalite kontrolü |
| `npm run build` | Üretim yapısı oluştur |

## Dosya Yapısı
```
src/
  index.js     → Uygulama giriş noktası
  api/          → REST endpoint'leri
  utils/        → Paylaşılan yardımcılar
tests/          → Test dosyaları
```

## Güncel Durum (Otomatik)
- Mevcut dal: !`git branch --show-current 2>/dev/null || echo "git yok"`
- Son commit: !`git log --oneline -1 2>/dev/null || echo "commit yok"`

## Kod Kuralları
- 2 boşluk girintileme
- Tüm async fonksiyonlarda try/catch
- Sihirli sayı yok — adlandırılmış sabitler kullan
- Tüm fonksiyonlarda JSDoc yorumu

## Önemli Bilgiler
- Veritabanı `DB_URL` ortam değişkeni gerektirir — `.env.example`'ı kopyala
- Testler her çalıştırmada veritabanını sıfırlar — production'a karşı çalıştırma
- Node.js >= 18 gerekli
- `api/middleware/auth.js` route handler'lardan ÖNCE uygulanmalı
