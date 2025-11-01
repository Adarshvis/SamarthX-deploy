# Create deployment zip file
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Creating Deployment Package" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Generate timestamp
$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$outputFile = "samx-deploy-$timestamp.zip"

Write-Host "Output file: $outputFile" -ForegroundColor Yellow
Write-Host ""

# Remove existing zip if exists
if (Test-Path $outputFile) {
    Remove-Item $outputFile -Force
}

Write-Host "Collecting files (excluding node_modules, .next, .git)..." -ForegroundColor Yellow

# Get all files except excluded folders
$files = Get-ChildItem -Path . -Recurse | Where-Object {
    $_.FullName -notmatch '\\node_modules\\' -and
    $_.FullName -notmatch '\\.next\\' -and
    $_.FullName -notmatch '\\.git\\' -and
    $_.FullName -notmatch '\\mongodb-exports\\' -and
    $_.Extension -ne '.zip'
}

Write-Host "Found $($files.Count) files to include" -ForegroundColor Green
Write-Host ""
Write-Host "Creating zip archive (this may take a moment)..." -ForegroundColor Yellow

# Create zip
try {
    # Create a list of items to compress
    $itemsToCompress = @()
    
    # Get all items in current directory
    $allItems = Get-ChildItem -Path . | Where-Object {
        $_.Name -ne 'node_modules' -and
        $_.Name -ne '.next' -and
        $_.Name -ne '.git' -and
        $_.Name -ne 'mongodb-exports' -and
        $_.Extension -ne '.zip'
    }
    
    # Create zip
    $allItems | Compress-Archive -DestinationPath $outputFile -CompressionLevel Optimal
    
    Write-Host ""
    Write-Host "=====================================" -ForegroundColor Green
    Write-Host "  ZIP CREATED SUCCESSFULLY!" -ForegroundColor Green
    Write-Host "=====================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "File: $outputFile" -ForegroundColor Green
    
    $size = [math]::Round((Get-Item $outputFile).Length / 1MB, 2)
    Write-Host "Size: $size MB" -ForegroundColor Green
    
    Write-Host ""
    Write-Host "Verifying contents..." -ForegroundColor Yellow
    
    # Verify media files
    $mediaCount = (Get-ChildItem -Path ".\public\media\" -File).Count
    if ($mediaCount -eq 37) {
        Write-Host "Media files: $mediaCount ✓" -ForegroundColor Green
    } else {
        Write-Host "Media files: $mediaCount (expected 37) ⚠" -ForegroundColor Red
    }
    
    # Check key files
    $keyFiles = @("package.json", "next.config.mjs", "tsconfig.json")
    foreach ($file in $keyFiles) {
        if (Test-Path $file) {
            Write-Host "$file ✓" -ForegroundColor Green
        } else {
            Write-Host "$file ✗ MISSING" -ForegroundColor Red
        }
    }
    
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Transfer $outputFile to your organization server" -ForegroundColor White
    Write-Host "2. Extract it on the server" -ForegroundColor White
    Write-Host "3. Follow TODAY_DEPLOYMENT.md for deployment steps" -ForegroundColor White
    Write-Host ""
    
} catch {
    Write-Host ""
    Write-Host "ERROR: Failed to create zip file" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}

Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
