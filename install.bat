@echo off
title ETF Trading Bot - Node.js Setup Checker
echo ===============================================
echo     ETF Algo Trading Bot - Setup Checker
echo ===============================================
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Running with administrator privileges
) else (
    echo ⚠ Warning: Not running as administrator
    echo   Some installations may require admin rights
)

echo.
echo Checking system requirements...
echo.

REM Check if Node.js is installed
echo [1/4] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Node.js is installed
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo   Version: %NODE_VERSION%
    
    REM Check if version is 18 or higher
    for /f "tokens=2 delims=." %%a in ("%NODE_VERSION:~1%") do set MAJOR_VERSION=%%a
    if %MAJOR_VERSION% geq 18 (
        echo ✓ Node.js version is compatible
    ) else (
        echo ❌ Node.js version is too old. Minimum required: 18.x
        echo    Please update from https://nodejs.org/
        goto :error
    )
) else (
    echo ❌ Node.js is not installed!
    echo.
    echo Please download and install Node.js:
    echo 1. Go to https://nodejs.org/
    echo 2. Download the LTS version
    echo 3. Run the installer
    echo 4. Restart this script after installation
    echo.
    pause
    goto :error
)

echo.
echo [2/4] Checking npm...
npm --version >nul 2>&1
if %errorlevel__ == 0 (
    echo ✓ npm is available
    for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
    echo   Version: %NPM_VERSION%
) else (
    echo ❌ npm is not available!
    goto :error
)

echo.
echo [3/4] Checking Git (optional)...
git --version >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Git is installed
    for /f "tokens=*" %%i in ('git --version') do set GIT_VERSION=%%i
    echo   %GIT_VERSION%
) else (
    echo ⚠ Git is not installed (optional for development)
    echo   Download from: https://git-scm.com/
)

echo.
echo [4/4] Checking project structure...
if exist "package.json" (
    echo ✓ package.json found
) else (
    echo ❌ package.json not found!
    echo   Make sure you're in the correct project directory
    goto :error
)

if exist ".env.example" (
    echo ✓ .env.example found
) else (
    echo ⚠ .env.example not found
)

if exist "src" (
    echo ✓ src directory found
) else (
    echo ❌ src directory not found!
    goto :error
)

echo.
echo ===============================================
echo          All checks passed! ✓
echo ===============================================
echo.
echo Ready to install dependencies...
echo.
pause
echo Installing project dependencies...
call npm install

if %errorlevel% == 0 (
    echo.
    echo ===============================================
    echo         Installation completed! 🎉
    echo ===============================================
    echo.
    echo Next steps:
    echo 1. Copy .env.example to .env
    echo 2. Add your API keys to .env file
    echo 3. Run: npm run dev
    echo.
    echo For detailed setup instructions, see:
    echo - README.md
    echo - SETUP_GUIDE.md
    echo.
    pause
) else (
    echo.
    echo ❌ Installation failed!
    echo Please check the error messages above
    pause
)

goto :end

:error
echo.
echo ===============================================
echo           Setup incomplete ❌
echo ===============================================
echo.
echo Please resolve the issues above and try again.
echo.
pause
exit /b 1

:end
