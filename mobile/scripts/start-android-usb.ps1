$ErrorActionPreference = "Stop"

$adb = Join-Path $env:LOCALAPPDATA "Android\Sdk\platform-tools\adb.exe"
if (!(Test-Path $adb)) {
  throw "adb.exe bulunamadi: $adb"
}

$appId = "com.wayg.app"
$devClientUrl = "wayg://expo-development-client/?url=http%3A%2F%2F127.0.0.1%3A8081"

& $adb reverse tcp:8081 tcp:8081 | Out-Null

$proxyRunning = Get-CimInstance Win32_Process -Filter "name = 'node.exe'" |
  Where-Object { $_.CommandLine -like "*metro-ipv4-proxy.js*" }

if (!$proxyRunning) {
  Start-Process -FilePath "node.exe" `
    -ArgumentList @("scripts\metro-ipv4-proxy.js") `
    -WorkingDirectory (Get-Location) `
    -WindowStyle Hidden
}

$openAppCommand = @"
`$ErrorActionPreference = "SilentlyContinue"
`$adb = "$adb"
`$appId = "$appId"
`$devClientUrl = "$devClientUrl"

for (`$attempt = 0; `$attempt -lt 60; `$attempt += 1) {
  try {
    `$response = Invoke-WebRequest -UseBasicParsing "http://localhost:8081/status" -TimeoutSec 2
    `$content = if (`$response.Content -is [byte[]]) {
      [Text.Encoding]::UTF8.GetString(`$response.Content)
    } else {
      [string]`$response.Content
    }
    if (`$content -like "*packager-status:running*") {
      break
    }
  } catch {}
  Start-Sleep -Seconds 1
}

& `$adb reverse tcp:8081 tcp:8081 | Out-Null
& `$adb shell am force-stop `$appId | Out-Null
Start-Sleep -Seconds 1
& `$adb shell am start -W -a android.intent.action.VIEW -d `$devClientUrl `$appId | Out-Null
"@

Start-Process -FilePath "powershell.exe" `
  -ArgumentList @("-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", $openAppCommand) `
  -WindowStyle Hidden

npx expo start --dev-client --localhost --clear
