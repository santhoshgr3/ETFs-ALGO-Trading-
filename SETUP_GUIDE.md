# ETF Algo Trading Bot - Real-Time Setup Guide

## Prerequisites Installation

### 1. Install Node.js and npm
Download and install from: https://nodejs.org/
- Minimum version: Node.js 18.x
- Verify installation: `node --version` and `npm --version`

### 2. Clone and Setup Project
```bash
cd "c:\Users\hp\Downloads\ETFs  algo trading\project"
npm install
```

### 3. Install Additional Dependencies
```bash
npm install axios ws @types/ws date-fns
npm install -D @types/node
```

## Environment Configuration

### 1. Create Environment File
Copy `.env.example` to `.env` and fill in your API keys:

```bash
copy .env.example .env
```

### 2. Required API Keys and Setup

#### Market Data APIs (Choose at least one):

**Alpha Vantage (Free: 5 calls/minute)**
- Sign up: https://www.alphavantage.co/support/#api-key
- Add to .env: `VITE_ALPHA_VANTAGE_API_KEY=your_key_here`

**Finnhub (Free: 60 calls/minute)**
- Sign up: https://finnhub.io/register
- Add to .env: `VITE_FINNHUB_API_KEY=your_key_here`

**Yahoo Finance**
- No API key required (already configured)

#### Broker APIs (For Live Trading):

**Zerodha Kite API**
1. Login to Kite Connect: https://kite.trade/
2. Create an app: https://developers.kite.trade/
3. Get API key and secret
4. Generate access token (daily manual process)
5. Add to .env:
   ```
   VITE_ZERODHA_API_KEY=your_api_key
   VITE_ZERODHA_API_SECRET=your_api_secret
   VITE_ZERODHA_ACCESS_TOKEN=your_access_token
   ```

**Angel One (AngelBroking)**
1. Open Angel One account: https://www.angelone.in/
2. Enable API access
3. Get API credentials
4. Add to .env:
   ```
   VITE_ANGEL_ONE_API_KEY=your_api_key
   VITE_ANGEL_ONE_CLIENT_ID=your_client_id
   VITE_ANGEL_ONE_PASSWORD=your_password
   ```

#### Notification Services (Optional):

**Telegram Bot**
1. Message @BotFather on Telegram
2. Create new bot: `/newbot`
3. Get bot token and your chat ID
4. Add to .env:
   ```
   VITE_TELEGRAM_BOT_TOKEN=your_bot_token
   VITE_TELEGRAM_CHAT_ID=your_chat_id
   ```

**WhatsApp Business API**
1. Sign up for WhatsApp Business API
2. Get API key and phone number
3. Add to .env:
   ```
   VITE_WHATSAPP_API_KEY=your_api_key
   VITE_WHATSAPP_PHONE_NUMBER=your_phone_number
   ```

**Email Notifications (SendGrid)**
1. Sign up: https://sendgrid.com/
2. Create API key
3. Add to .env: `VITE_EMAIL_SERVICE_API_KEY=your_sendgrid_key`

### 3. Enable Live Trading
Set in .env:
```
VITE_ENABLE_LIVE_TRADING=false  # Set to true for live trading
VITE_ENVIRONMENT=development    # or production
```

## Running the Application

### Development Mode (Paper Trading)
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

## Safety Measures

### 1. Start with Paper Trading
- Keep `VITE_ENABLE_LIVE_TRADING=false` initially
- Test all strategies with simulated data
- Monitor alerts and notifications

### 2. Risk Management
- Set conservative position sizes (max 5-10% per trade)
- Enable stop-loss limits
- Limit maximum simultaneous positions
- Start with small amounts in live trading

### 3. Monitoring
- Check browser notifications are working
- Test Telegram/WhatsApp/Email alerts
- Monitor console logs for errors
- Keep track of API rate limits

## Market Hours and Operations

### Indian Stock Market Hours:
- **Trading**: 9:15 AM - 3:30 PM IST (Monday-Friday)
- **Pre-market**: 9:00 AM - 9:15 AM IST
- **After-market**: 3:40 PM - 4:00 PM IST

### Bot Behavior:
- **Market Hours**: Active trading, real-time data updates every 30 seconds
- **After Hours**: Monitoring mode, no new positions
- **Weekends**: Inactive, no trading operations

## Troubleshooting

### Common Issues:

1. **"npm not recognized"**
   - Install Node.js from official website
   - Restart PowerShell/Command Prompt

2. **API Rate Limit Errors**
   - Reduce update frequency in settings
   - Switch to different data provider
   - Upgrade to paid API plan

3. **Broker Connection Failed**
   - Check API credentials
   - Verify account permissions
   - Check if API access is enabled

4. **No Real-time Data**
   - Verify API keys in .env file
   - Check internet connection
   - Fallback to simulated data

### Support:
- Check browser console for detailed error logs
- Review network tab for API call failures
- Verify all environment variables are set correctly

## Important Legal Disclaimers

⚠️ **Risk Warning**: 
- Algorithmic trading involves significant financial risk
- Past performance does not guarantee future results
- Start with paper trading and small amounts
- Consult financial advisors before live trading

⚠️ **Compliance**:
- Ensure compliance with local trading regulations
- Some features may require special permissions
- Broker APIs may have terms of service restrictions

## Security Best Practices

1. **API Key Security**:
   - Never commit .env files to version control
   - Use environment-specific configurations
   - Rotate API keys regularly

2. **Access Control**:
   - Run on secure, private networks
   - Use strong passwords for broker accounts
   - Enable 2FA where available

3. **Monitoring**:
   - Set up alerts for unusual activity
   - Monitor account balances regularly
   - Keep logs of all trading activities
