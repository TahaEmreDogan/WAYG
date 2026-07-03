# WAYG - Where Are You Going

WAYG, seyahat öncesi bütçe belirsizliğini azaltmak için geliştirilmiş bir rota planlama ve maliyet hesaplama uygulamasıdır. Kullanıcılar destinasyon seçebilir, ulaşım ve konaklama tercihlerine göre tahmini bütçe çıkarabilir, rotaları favorileyebilir, planlarını kaydedebilir ve WAYG AI üzerinden seyahat soruları sorabilir.

## Özellikler

- Seyahat maliyeti hesaplama
- Bütçeye göre rota önerileri
- Giriş yapan kullanıcılara favori ve beğenilere göre kişisel rota önerileri
- Favori destinasyonlar ve kayıtlı planlar
- Çoklu rota planlayıcı
- Destinasyon detayları, hava durumu, etkinlikler ve kullanıcı yorumları
- Topluluk ve moderasyon alanı
- Döviz kuru takibi ve para çevirici
- Firebase Auth ve Firestore entegrasyonu
- Vercel API ve Cloudflare Worker seçenekleriyle AI asistan akışı

## Proje Yapısı

```text
.
├── api/                         Vercel serverless API endpointleri
├── assets/                      Görseller ve SVG varlıkları
├── functions/                   Firebase Functions kodları
├── worker/                      Cloudflare Worker alternatifi
├── app.js                       Ana uygulama mantığı
├── firebase.js                  Firebase başlatma dosyası
├── firebase.config.example.js   Firebase config örneği
├── firestore.rules              Firestore güvenlik kuralları
├── index.html                   Ana arayüz
├── styles.css                   Ana stil dosyası
└── mobile.css                   Mobil düzenlemeler
```

## Yerel Kurulum

Bağımlılıkları yükle:

```powershell
npm install
```

Firebase config dosyasını oluştur:

```powershell
Copy-Item firebase.config.example.js firebase.config.js
```

`firebase.config.js` içindeki değerleri kendi Firebase web app config değerlerinle doldur.

Ortam değişkeni örneklerini oluştur:

```powershell
Copy-Item .env.example .env
Copy-Item functions/.env.example functions/.env
```

Geliştirme için basit bir statik sunucu çalıştırabilirsin:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Sonra tarayıcıda aç:

```text
http://127.0.0.1:4173/
```

## Güvenlik

Bu repo public GitHub için hazırlanırken gerçek secret değerleri dışarıda bırakılmıştır.

Commitlenmemesi gereken dosyalar:

```text
.env
.env.local
.env.*.local
functions/.env
firebase.config.js
worker/.dev.vars
worker/.wrangler/
node_modules/
functions/node_modules/
.firebase/
.vercel/
scratch/
*.log
```

Firebase web config değerleri klasik anlamda gizli secret değildir; asıl güvenlik Firestore Rules, Firebase Auth ve Google Cloud API key kısıtları ile sağlanır. Yine de public repo'da proje bilgilerini doğrudan paylaşmamak için gerçek config `firebase.config.js` dosyasında tutulur ve `.gitignore` kapsamındadır.

## Backend ve AI

Vercel endpointleri `api/` klasöründedir:

- `api/communityAssistant.js`
- `api/contact.js`
- `api/exploreCity.js`
- `api/moderateText.js`
- `api/restaurantPriceSnapshot.js`

Gerekli ortam değişkenleri platform üzerinde tanımlanmalıdır:

```text
OPENAI_API_KEY
OPENAI_MODEL
CONTACT_WEBHOOK_URL
SERPAPI_KEY
GOOGLE_PLACES_API_KEY
```

`api/restaurantPriceSnapshot.js` Google Places verisini dogrudan fiyat olarak kullanmaz; restoran/kafe `priceLevel` sinyalinden sehir bazli pahalilik snapshot'i uretir. Google Places cagrilari sadece backend'de calisir ve admin tarafindan manuel tetiklenir.

Cloudflare Worker alternatifi için:

```powershell
npx wrangler secret put OPENAI_API_KEY --cwd worker
npx wrangler deploy --cwd worker
```

## Firebase

Firestore kuralları:

```text
firestore.rules
```

Firebase Hosting ve Functions ayarları:

```text
firebase.json
functions/
```

Deploy etmeden önce Firebase projesi, Auth sağlayıcıları ve Firestore kuralları kontrol edilmelidir.

## GitHub'a Yükleme

Normal git akışında `.gitignore` hassas dosyaları dışarıda bırakır:

```powershell
git add .
git commit -m "Update project"
git push
```

GitHub web arayüzünden sürükle-bırak yükleme yapılırsa `.gitignore` otomatik ayıklama yapmaz. Bu durumda yukarıdaki güvenlik listesindeki dosyalar manuel olarak yüklenmemelidir.

## Lisans

Bu proje için henüz bir lisans dosyası eklenmemiştir. Public kullanım koşullarını netleştirmek için ayrıca `LICENSE` dosyası eklenebilir.
