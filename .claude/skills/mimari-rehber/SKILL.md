---
name: mimari-rehber
description: "Şu durumlarda otomatik devreye gir: kullanıcı 'nereye koyayım', 'nasıl yapılandırmalıyım', 'doğru pattern bu mu', 'nereye ait', 'yeni özelliği nereye eklemeliyim' derse. Yeni modül veya özellik eklenirken de devreye gir."
version: 1.0.0
---

# Mimari Rehber

Kullanıcı bir şeyin nereye gideceğini sorduğunda bu çerçeveyi kullan.

## Proje Yapısı Kuralları

Yeni bir şey eklenince:
1. **API endpoint** → `src/api/routes/` — her kaynak için ayrı dosya
2. **İş mantığı** → `src/services/` (route'larda değil, model'larda değil)
3. **Veritabanı sorguları** → sadece `src/models/`
4. **Paylaşılan yardımcılar** → `src/utils/` (3+ modül kullanıyorsa)
5. **Konfigürasyon** → `src/config/`
6. **Middleware** → `src/api/middleware/`

## Karar Çerçevesi

Her zaman şunlarla cevap ver:
1. **Nereye gidiyor**: Tam dizin + önerilen dosya adı
2. **Neden**: Kural referansı
3. **Örnek**: Mevcut benzer bir dosyaya işaret et

## Kaçınılacak Anti-Pattern'ler
- Route handler'larda iş mantığı
- Model dosyaları dışında veritabanı çağrısı
- Inline tanımlı utility fonksiyonlar
- Hardcoded konfigürasyon değerleri
