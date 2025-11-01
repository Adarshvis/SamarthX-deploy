# Move zip file to Desktop
$zipFile = Get-ChildItem -Path . -Filter "samx-deploy-*.zip" | Select-Object -First 1

if ($zipFile) {
    $destination = Join-Path $PSScriptRoot "..\$($zipFile.Name)"
    Move-Item -Path $zipFile.FullName -Destination $destination -Force
    Write-Host "Zip file moved to Desktop!" -ForegroundColor Green
    Write-Host "Location: $destination" -ForegroundColor Cyan
} else {
    Write-Host "No zip file found!" -ForegroundColor Red
}
