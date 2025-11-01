# Simple deployment zip creator
Write-Host "Creating deployment zip..." -ForegroundColor Cyan

$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$outputFile = "samx-deploy-$timestamp.zip"

if (Test-Path $outputFile) {
    Remove-Item $outputFile -Force
}

# Get all items except excluded folders
$allItems = Get-ChildItem -Path . | Where-Object {
    $_.Name -ne 'node_modules' -and
    $_.Name -ne '.next' -and
    $_.Name -ne '.git' -and
    $_.Name -ne 'mongodb-exports' -and
    $_.Extension -ne '.zip'
}

Write-Host "Compressing files..." -ForegroundColor Yellow

# Create zip
$allItems | Compress-Archive -DestinationPath $outputFile -CompressionLevel Optimal

# Verify
if (Test-Path $outputFile) {
    Write-Host ""
    Write-Host "SUCCESS! Zip created:" -ForegroundColor Green
    Write-Host $outputFile -ForegroundColor Green
    $size = [math]::Round((Get-Item $outputFile).Length / 1MB, 2)
    Write-Host "Size: $size MB" -ForegroundColor Green
    Write-Host ""
    
    # Check media files
    $mediaCount = (Get-ChildItem -Path ".\public\media\" -File).Count
    Write-Host "Media files: $mediaCount (expected 37)" -ForegroundColor $(if($mediaCount -eq 37){'Green'}else{'Yellow'})
    Write-Host ""
    Write-Host "Transfer this file to your server!" -ForegroundColor Cyan
} else {
    Write-Host "ERROR: Failed to create zip" -ForegroundColor Red
}
