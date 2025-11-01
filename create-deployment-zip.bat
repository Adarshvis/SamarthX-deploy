@echo off
REM Create deployment zip file with all necessary files

echo ====================================
echo   Creating Deployment Package
echo ====================================
echo.

REM Check if zip is available via PowerShell
echo [INFO] Creating zip file...
echo.

REM Define output filename with timestamp
set TIMESTAMP=%date:~-4%%date:~3,2%%date:~0,2%_%time:~0,2%%time:~3,2%
set TIMESTAMP=%TIMESTAMP: =0%
set OUTPUT_FILE=samx-deploy-%TIMESTAMP%.zip

echo [INFO] Output file: %OUTPUT_FILE%
echo.

REM Use PowerShell to create zip (excluding unnecessary folders)
powershell -Command "& { ^
    Write-Host 'Collecting files...' -ForegroundColor Yellow; ^
    $source = Get-Location; ^
    $destination = Join-Path $source '%OUTPUT_FILE%'; ^
    if (Test-Path $destination) { Remove-Item $destination -Force }; ^
    Write-Host 'Creating zip archive...' -ForegroundColor Yellow; ^
    $exclude = @('node_modules', '.next', '.git', 'mongodb-exports', '*.zip', 'samx-deploy-*.zip'); ^
    Get-ChildItem -Path $source -Recurse -Exclude $exclude | ^
        Where-Object { ^
            $item = $_; ^
            $shouldExclude = $false; ^
            foreach ($pattern in $exclude) { ^
                if ($item.FullName -like \"*\$pattern\*\") { ^
                    $shouldExclude = $true; ^
                    break; ^
                } ^
            } ^
            -not $shouldExclude ^
        } | ^
        Compress-Archive -DestinationPath $destination -CompressionLevel Optimal -Update; ^
    Write-Host ''; ^
    Write-Host 'Zip file created successfully!' -ForegroundColor Green; ^
    Write-Host 'File: %OUTPUT_FILE%' -ForegroundColor Green; ^
    $size = [math]::Round((Get-Item $destination).Length / 1MB, 2); ^
    Write-Host \"Size: $size MB\" -ForegroundColor Green; ^
}"

echo.
echo ====================================
echo   Package Created Successfully!
echo ====================================
echo.
echo Next steps:
echo 1. Copy %OUTPUT_FILE% to your organization server
echo 2. Extract it on the server
echo 3. Follow TODAY_DEPLOYMENT.md for deployment steps
echo.
pause
