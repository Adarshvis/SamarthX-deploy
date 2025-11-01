@echo off
echo ===== Resetting Next.js development environment =====
echo.

echo Stopping any running Node.js processes...
taskkill /F /IM node.exe /T 2>nul
timeout /t 2 /nobreak >nul

echo Cleaning .next directory...
if exist .next (
  echo - Removing .next directory...
  rd /s /q .next 2>nul
  if exist .next (
    echo - Failed to remove .next directory with standard permissions
    echo - Attempting with elevated permissions...
    powershell -Command "Start-Process cmd -ArgumentList '/c rd /s /q .next' -Verb RunAs" 2>nul
    timeout /t 2 /nobreak >nul
  )
)

echo Creating fresh .next directory with proper permissions...
mkdir .next 2>nul
if exist .next (
  echo - Created .next directory
  echo - Setting permissions...
  icacls .next /grant:r "%USERNAME%:(OI)(CI)F" /T
) else (
  echo - Failed to create .next directory
)

echo Clearing node_modules\.cache...
if exist node_modules\.cache (
  rd /s /q node_modules\.cache 2>nul
)

echo.
echo ===== Reset complete =====
echo.
echo To start development server, run: npm run dev:win
echo.




