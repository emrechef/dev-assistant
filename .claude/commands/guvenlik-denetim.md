---
description: Projeyi güvenlik açıkları için tara
argument-hint: "[dosya-veya-dizin]"
allowed-tools: ["Read", "Grep", "Glob", "Bash"]
---

# Güvenlik Denetimi

Hedef: $ARGUMENTS (belirtilmemişse tüm proje)

## Kontrol Listesi

### 1. Hardcoded Sırlar (Gizli bilgi var mı?)
```bash
grep -rn "password\s*=\s*['\"]" --include="*.js" . 2>/dev/null
grep -rn "api_key\s*=\s*['\"]" --include="*.js" . 2>/dev/null
grep -rn "secret\s*=\s*['\"]" --include="*.js" . 2>/dev/null
```

### 2. SQL Enjeksiyon Riski
```bash
grep -rn "query.*+.*req\." --include="*.js" . 2>/dev/null
```

### 3. Bağımlılık Açıkları
```bash
npm audit 2>&1 | head -20
```

### 4. .env Kontrolü
`.env` dosyası `.gitignore`'da mı? `.env.example` gerçek değer içeriyor mu?

## Çıktı Formatı

Her bulgu için:
- ÖNEM: KRİTİK / YÜKSEK / ORTA / DÜŞÜK
- DOSYA: yol ve satır numarası
- SORUN: ne yanlış
- DÜZELTMEÖNERİSİ: nasıl düzeltilir

Sonunda önem derecesine göre sayı özeti.
