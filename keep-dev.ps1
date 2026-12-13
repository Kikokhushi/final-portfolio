# Keeps the portfolio dev server up on http://localhost:3000.
# Loops: if the port stops answering, restart `next dev`. Survives next dev
# crashes, OneDrive lock hiccups and stray kills.
$ErrorActionPreference = "SilentlyContinue"
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$log = Join-Path $env:TEMP "khushi-dev.log"
Set-Location $dir

function Test-Dev {
  try {
    $r = Invoke-WebRequest -Uri "http://localhost:3000/" -UseBasicParsing -TimeoutSec 6
    return $r.StatusCode -eq 200
  } catch { return $false }
}

while ($true) {
  if (-not (Test-Dev)) {
    "[keep-dev] $(Get-Date -Format o) starting next dev" | Add-Content $log
    $p = Start-Process -FilePath "cmd.exe" `
      -ArgumentList "/c npx next dev >> `"$log`" 2>&1" `
      -WorkingDirectory $dir -WindowStyle Hidden -PassThru
    # give it time to compile before the next health check
    Start-Sleep -Seconds 8
    for ($i = 0; $i -lt 20 -and -not (Test-Dev); $i++) { Start-Sleep -Seconds 2 }
  }
  Start-Sleep -Seconds 15
}
