@echo off
echo =====================================================
echo      ETF Algo Trading Bot - Windows Setup
echo =====================================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from: https://nodejs.org/
    echo After installation, restart this script.
    pause
    exit /b 1
)

echo ✓ Node.js is installed
node --version

REM Check if npm is available
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm is not available!
    pause
    exit /b 1
)

echo ✓ npm is available
npm --version
echo.

echo Installing project dependencies...
npm install

echo.
echo Installing additional dependencies for real-time trading...
npm install axios ws @types/ws date-fns
npm install -D @types/node

echo.
echo Setting up environment configuration...
if not exist .env (
    if exist .env.example (
        copy .env.example .env
        echo ✓ Created .env file from .env.example
        echo.
        echo IMPORTANT: Please edit .env file and add your API keys:
        echo - Market data API keys (Alpha Vantage, Finnhub)
        echo - Broker API credentials (Zerodha, Angel One)
        echo - Notification service tokens (Telegram, WhatsApp)
        echo.
    ) else (
        echo WARNING: .env.example file not found
    )
) else (
    echo ✓ .env file already exists
)

echo.
echo =====================================================
echo           Setup Complete!
echo =====================================================
echo.
echo Next steps:
echo 1. Edit .env file with your API keys
echo 2. Start with paper trading mode first
echo 3. Run 'npm run dev' to start the application
echo.
echo For detailed setup instructions, see SETUP_GUIDE.md
echo.
echo Press any key to exit...
pause >nul
