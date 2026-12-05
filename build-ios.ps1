# Builds the web files the iOS app ships (mobile/www) from the game in ./breakaway, and copies them into
# the Xcode project (mobile/ios/App/App/public) when it exists, so Xcode always builds the current game.
# Runs on Windows PowerShell and on pwsh (macOS CI). No Node needed.
# Unlike the web build there is no service worker or manifest: the app bundle is already offline.
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$src = Join-Path $here 'breakaway'
$www = Join-Path (Join-Path $here 'mobile') 'www'
if (Test-Path $www) { Remove-Item -Recurse -Force $www }
New-Item -ItemType Directory -Force $www | Out-Null
foreach ($d in 'css', 'js', 'icons', 'img') { Copy-Item -Recurse (Join-Path $src $d) (Join-Path $www $d) }
$html = Get-Content -Raw -Encoding utf8 (Join-Path $src 'index.html')
# Native-app extras: no long-press
# text selection or link callouts on taps, except in text fields. (The notch, Dynamic Island and home indicator
# are handled in css/app.css with env(safe-area-inset-*), since the web view runs edge to edge.)
$head = @'
<style>body{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}input,textarea,select{-webkit-user-select:text;user-select:text}</style>
'@
$html = $html.Replace('<link rel="manifest" href="manifest.webmanifest">', $head.TrimEnd())
[IO.File]::WriteAllText((Join-Path $www 'index.html'), $html, (New-Object Text.UTF8Encoding $false))
$public = Join-Path $here (Join-Path 'mobile' (Join-Path 'ios' (Join-Path 'App' (Join-Path 'App' 'public'))))
if (Test-Path (Split-Path -Parent $public)) {
  New-Item -ItemType Directory -Force $public | Out-Null
  # Replace only the game's own files; Capacitor's cordova.js stubs in public/ stay.
  foreach ($d in 'css', 'js', 'icons', 'img') { $t = Join-Path $public $d; if (Test-Path $t) { Remove-Item -Recurse -Force $t }; Copy-Item -Recurse (Join-Path $www $d) $t }
  Copy-Item -Force (Join-Path $www 'index.html') $public
  'ios build: copied the game into the Xcode project'
}
Get-ChildItem -Recurse $www | Measure-Object -Property Length -Sum | ForEach-Object { "ios build: $($_.Count) files, $([math]::Round($_.Sum/1KB)) KB" }
