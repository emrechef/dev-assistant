---
description: Yeni bir geliştiriciyi bu projeye alıştır
argument-hint: "[geliştirici-adı]"
allowed-tools: ["Bash", "Read"]
---

# Yeni Geliştirici Kurulumu

Hoş geldin $ARGUMENTS!

## Sistem Kontrolü
Node versiyonu: !`node --version`
npm versiyonu: !`npm --version`
Git kullanıcısı: !`git config user.name` / !`git config user.email`

## Kurulum Adımları

Her adımı gerçekleştir ve çalışıp çalışmadığını doğrula:

1. Bağımlılıkları kur: `npm install`
2. Ortam dosyasını kopyala: `.env.example`'ı `.env` olarak kopyala
3. Testleri çalıştır: `npm test` — hepsi geçmeli
4. Geliştirme sunucusunu başlat: `npm run dev`
5. Test değişikliği yap, kaydedince hot-reload çalışıyor mu kontrol et
6. Test değişikliğini geri al

Sonunda ortama özel notlar içeren bir "Kurulum Tamamlandı" özeti yaz.
