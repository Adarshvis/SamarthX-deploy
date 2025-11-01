@echo off
REM SamX Production Deployment Script for Windows
REM Run this script on your Windows production server

echo ====================================
echo   SamX Production Deployment
echo ====================================
echo.

REM Check if .env exists
if not exist .env (
    echo [ERROR] .env file not found!
    echo Please create .env file with production values
    echo You can copy from .env.production.example
    pause
    exit /b 1
)

echo [OK] .env file found
echo.

REM Install dependencies
echo [STEP 1/3] Installing dependencies...
call npm install --production
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)
echo [OK] Dependencies installed
echo.

REM Build application
echo [STEP 2/3] Building application...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Build failed
    pause
    exit /b 1
)
echo [OK] Build completed
echo.

REM Start/Restart application
echo [STEP 3/3] Starting application...

REM Check if PM2 is available
where pm2 >nul 2>nul
if %errorlevel% equ 0 (
    echo Using PM2 to manage application...
    
    REM Check if app is already running
    pm2 list | find "samx" >nul
    if %errorlevel% equ 0 (
        echo Restarting existing application...
        pm2 restart samx
    ) else (
        echo Starting new application...
        pm2 start npm --name "samx" -- start
        pm2 save
    )
    
    echo.
    echo [OK] Application started with PM2
    echo.
    pm2 status samx
    echo.
    echo View logs with: pm2 logs samx
) else (
    echo [WARNING] PM2 not found. Starting application directly...
    echo [INFO] Install PM2 for production: npm install -g pm2
    echo.
    start npm start
    echo [OK] Application started
)

echo.
echo ====================================
echo   Deployment Completed Successfully!
echo ====================================
echo.
echo Next steps:
echo 1. Visit your admin dashboard: http://localhost:3000/admin
echo 2. Create your first admin user if not already created
echo 3. Configure site settings and upload content
echo.
echo If using PM2, useful commands:
echo   pm2 status        - Check app status
echo   pm2 logs samx     - View logs
echo   pm2 restart samx  - Restart app
echo.
pause
