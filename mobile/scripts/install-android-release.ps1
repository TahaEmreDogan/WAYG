$ErrorActionPreference = "Stop"

$adb = Join-Path $env:LOCALAPPDATA "Android\Sdk\platform-tools\adb.exe"
if (!(Test-Path $adb)) {
  throw "adb.exe bulunamadi: $adb"
}

$apk = Join-Path (Get-Location) "android\app\build\outputs\apk\release\app-release.apk"
if (!(Test-Path $apk)) {
  throw "Release APK bulunamadi. Once npm run build:android:local-apk komutunu calistir."
}

& $adb install -r $apk
