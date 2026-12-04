$Port = 8080
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $Root

Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host " Menjalankan Catatan Lab DFIR & OSINT untuk HP (Wi-Fi)" -ForegroundColor Cyan
Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host ""

$ips = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
  Where-Object {
    $_.IPAddress -notlike "127.*" -and
    $_.IPAddress -notlike "169.254.*" -and
    $_.InterfaceAlias -notmatch "Loopback|vEthernet"
  } |
  Select-Object -ExpandProperty IPAddress -Unique

if (-not $ips) {
  Write-Host "Tidak menemukan IP Wi-Fi/LAN aktif. Pastikan laptop dan HP terhubung ke Wi-Fi atau Hotspot yang sama." -ForegroundColor Yellow
} else {
  Write-Host "Pastikan HP dan laptop ada di Wi-Fi / Hotspot yang SAMA, lalu buka alamat berikut di Chrome/Safari HP:" -ForegroundColor Green
  Write-Host ""
  foreach ($ip in $ips) {
    Write-Host ("  -> http://{0}:{1}" -f $ip, $Port) -ForegroundColor White
  }
}

Write-Host ""
Write-Host "Catatan: Jika muncul jendela Windows Security Alert, pilih 'Allow access' untuk Private networks." -ForegroundColor DarkGray
Write-Host "Tekan Ctrl+C untuk mematikan server setelah selesai belajar." -ForegroundColor DarkGray
Write-Host ""

python -m http.server $Port --bind 0.0.0.0
