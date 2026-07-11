# Where Are You Going (WAYG) Mobile

Bu klasor web sitesinden ayri bir React Native + Expo mobil uygulamasidir.

## Gelistirme

```powershell
cd mobile
npm install
Copy-Item .env.example .env.local
npm start
```

Firebase kullanilacaksa `.env.local` icindeki `EXPO_PUBLIC_FIREBASE_*` alanlarini doldur.

## Android build

Preview APK:

```powershell
npm run build:android:preview
```

Play Store icin production AAB:

```powershell
npm run build:android
```

Expo EAS ilk calistirmada proje baglantisi ve Google Play imzalama ayarlarini sorar. Uygulama adi `Where Are You Going (WAYG)`, Android package id `com.wayg.app`.

## MVP ekranlari

- Kesfet
- Plan ve butce hesaplama
- Kayitli planlar
- WAYG AI
- Profil
