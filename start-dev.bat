@echo off
title ETF Trading Bot - Development Server
color 0A
echo.
echo  ███████╗████████╗███████╗    ████████╗██████╗  █████╗ ██████╗ ██╗███╗   ██╗ ██████╗ 
echo  ██╔════╝╚══██╔══╝██╔════╝    ╚══██╔══╝██╔══██╗██╔══██╗██╔══██╗██║████╗  ██║██╔════╝ 
echo  █████╗     ██║   █████╗         ██║   ██████╔╝███████║██║  ██║██║██╔██╗ ██║██║  ███╗
echo  ██╔══╝     ██║   ██╔══╝         ██║   ██╔══██╗██╔══██║██║  ██║██║██║╚██╗██║██║   ██║
echo  ███████╗   ██║   ██║            ██║   ██║  ██║██║  ██║██████╔╝██║██║ ╚████║╚██████╔╝
echo  ╚══════╝   ╚═╝   ╚═╝            ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚═╝╚═╝  ╚═══╝ ╚═════╝ 
echo.
echo                               Algorithmic Trading Bot v1.0
echo                                 Starting Development Server...
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo ⚠️  Dependencies not installed. Installing now...
    call npm install
    echo.
)

REM Check if .env exists
if not exist ".env" (
    echo ⚠️  Environment file not found.
    if exist ".env.example" (
        echo Creating .env from .env.example...
        copy ".env.example" ".env"
        echo.
        echo ⚠️  IMPORTANT: Please edit .env file and add your API keys!
        echo    - Market data APIs (Alpha Vantage, Finnhub)
        echo    - Broker APIs (Zerodha, Angel One) 
        echo    - Notification services (Telegram, WhatsApp)
        echo.
        echo Press any key to continue when ready...
        pause >nul
    ) else (
        echo ❌ .env.example not found. Creating basic .env file...
        echo # Basic configuration > .env
        echo VITE_ENABLE_LIVE_TRADING=false >> .env
        echo VITE_ENVIRONMENT=development >> .env
        echo # Add your API keys here >> .env
    )
)

echo 🚀 Starting development server...
echo.
echo 📊 Dashboard will open at: http://localhost:5173
echo 🔄 Live reload enabled - changes will update automatically
echo 📱 Mobile responsive - test on different screen sizes
echo 🛡️  Paper trading mode active by default (safe for testing)
echo.
echo ⚠️  IMPORTANT SAFETY NOTES:
echo    - This starts in PAPER TRADING mode (no real money)
echo    - Real trading requires API keys and VITE_ENABLE_LIVE_TRADING=true
echo    - Always test strategies thoroughly before live trading
echo    - Only trade with money you can afford to lose
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start the development server
npm run dev

REM If we get here, the server stopped
echo.
echo 🛑 Development server stopped.
echo.
pause
