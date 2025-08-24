# ETF Algorithmic Trading Bot 🚀

[![CI/CD Pipeline](https://github.com/your-username/etf-algo-trading/actions/workflows/ci.yml/badge.svg)](https://github.com/your-username/etf-algo-trading/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-blue)](https://reactjs.org/)

A sophisticated real-time algorithmic trading bot specifically designed for Indian ETF markets. Built with React, TypeScript, and modern web technologies.

## 🌟 Features

### 📊 **Real-Time Trading**
- Live market data integration from multiple providers (Alpha Vantage, Finnhub, Yahoo Finance)
- Automated buy/sell execution based on configurable algorithms
- Support for major Indian brokers (Zerodha Kite, Angel One)
- Real-time position monitoring and P&L tracking

### 🤖 **Smart Algorithms**
- **Auto Buy**: Triggers when price drops 1% below previous close
- **Auto Sell**: Executes when profit reaches 5% target
- **Loss Alerts**: Notifications when positions drop 3% below entry
- **Dollar Cost Averaging (DCA)**: Automated averaging down strategies
- **Stop Loss**: Risk management with configurable stop-loss percentages

### 🏦 **Multi-Broker Support**
- **Paper Trading**: Virtual trading for strategy testing
- **Zerodha Kite**: Live trading integration
- **Angel One**: Real-time order execution
- **Account Management**: Multiple account monitoring

### 📱 **Advanced Notifications**
- **Telegram**: Instant trade alerts
- **WhatsApp Business**: Real-time notifications
- **Email**: Detailed trading reports
- **Browser Push**: Desktop notifications

### 📈 **Comprehensive Dashboard**
- Real-time ETF price monitoring
- Interactive charts and technical indicators
- Position management and portfolio overview
- Risk analytics and performance metrics
- Market hours detection and automated scheduling

## 🎯 Supported ETFs

- **NIFTYBEES** - Nippon India ETF Nifty BeES
- **JUNIORBEES** - Nippon India ETF Junior BeES  
- **BANKBEES** - Nippon India ETF Bank BeES
- **GOLDBEES** - Nippon India ETF Gold BeES
- **LIQUIDBEES** - Nippon India ETF Liquid BeES

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.0 or higher
- **npm** 8.0 or higher
- **Git** (optional, for version control)

### 1. Clone & Install

```bash
# Clone the repository
git clone https://github.com/your-username/etf-algo-trading.git
cd etf-algo-trading

# Run the automated setup
npm run setup

# Or install manually
npm install
```

### 2. Configure Environment

```bash
# Copy environment template
copy .env.example .env

# Edit .env file with your API keys
notepad .env  # Windows
```

### 3. Get API Keys

#### **Market Data (Required)**
- **Alpha Vantage**: [Get Free API Key](https://www.alphavantage.co/support/#api-key) (5 calls/min)
- **Finnhub**: [Register Here](https://finnhub.io/register) (60 calls/min)

#### **Brokers (For Live Trading)**
- **Zerodha**: [Kite Connect](https://kite.trade/)
- **Angel One**: [API Access](https://www.angelone.in/)

#### **Notifications (Optional)**
- **Telegram**: Message [@BotFather](https://t.me/botfather) to create a bot
- **WhatsApp**: [Business API](https://business.whatsapp.com/)

### 4. Start Trading

```bash
# Development mode (Paper Trading)
npm run dev

# Production build
npm run build && npm run preview
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## ⚙️ Configuration

### Environment Variables

```env
# Market Data APIs
VITE_ALPHA_VANTAGE_API_KEY=your_alpha_vantage_key
VITE_FINNHUB_API_KEY=your_finnhub_key

# Broker APIs (Live Trading)
VITE_ZERODHA_API_KEY=your_zerodha_key
VITE_ZERODHA_ACCESS_TOKEN=your_access_token

VITE_ANGEL_ONE_API_KEY=your_angel_key
VITE_ANGEL_ONE_CLIENT_ID=your_client_id

# Notifications
VITE_TELEGRAM_BOT_TOKEN=your_bot_token
VITE_TELEGRAM_CHAT_ID=your_chat_id

# Settings
VITE_ENABLE_LIVE_TRADING=false  # Set to true for live trading
VITE_ENVIRONMENT=development
```

### Trading Parameters

```typescript
const DEFAULT_CONFIG = {
  portfolioValue: 100000,      // ₹1,00,000 starting capital
  buyThreshold: 1.0,           // Buy when price drops 1%
  sellTarget: 5.0,             // Sell when profit reaches 5%
  lossAlertThreshold: 3.0,     // Alert when loss exceeds 3%
  maxPositionSize: 10.0,       // Max 10% per trade
  maxSimultaneousPositions: 5,  // Max 5 ETFs at once
  updateInterval: 30,          // Update every 30 seconds
};
```

## 📊 Market Hours

**Indian Stock Market Operating Hours:**
- **Regular Trading**: 9:15 AM - 3:30 PM IST (Monday-Friday)
- **Pre-Market**: 9:00 AM - 9:15 AM IST
- **After-Market**: 3:40 PM - 4:00 PM IST

**Bot Behavior:**
- ✅ **Market Hours**: Active trading, real-time updates
- 🔄 **After Hours**: Monitoring mode, no new positions
- ⏸️ **Weekends**: Inactive, no operations

## 🛡️ Safety Features

### Risk Management
- **Position Limits**: Maximum exposure per trade and total positions
- **Stop Loss**: Automated loss cutting at configurable thresholds
- **Paper Trading**: Risk-free strategy testing
- **Account Isolation**: Separate paper, demo, and live trading accounts

### Security
- **API Key Encryption**: Secure storage of sensitive credentials
- **Rate Limiting**: Respect API call limits to prevent blocking
- **Error Handling**: Graceful fallbacks and error recovery
- **Audit Logging**: Complete trade history and system events

## 📱 Usage Examples

### Paper Trading (Recommended First)
```bash
# Set in .env
VITE_ENABLE_LIVE_TRADING=false

# Start development server
npm run dev
```

### Live Trading Setup
```bash
# 1. Test with paper trading first
# 2. Configure broker API credentials
# 3. Start with small amounts
# 4. Enable live trading
VITE_ENABLE_LIVE_TRADING=true

npm run start:trading
```

### Monitoring & Alerts
- **Dashboard**: Real-time positions and P&L
- **Telegram**: Instant buy/sell notifications
- **Email**: Daily performance reports
- **Browser**: Desktop notifications for important events

## 🧪 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run test         # Run unit tests
npm run test:ui      # Run tests with UI
npm run lint         # Check code quality
npm run lint:fix     # Fix linting issues
npm run type-check   # TypeScript type checking
npm run coverage     # Generate test coverage
```

### Project Structure

```
src/
├── components/      # React components
├── hooks/          # Custom React hooks
├── services/       # API services (market data, brokers)
├── types/          # TypeScript type definitions
├── utils/          # Utility functions
├── data/           # Static data and configurations
└── test/           # Test files and setup
```

### Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a Pull Request

## 🚨 Important Disclaimers

### ⚠️ **Financial Risk Warning**
- Algorithmic trading involves substantial financial risk
- Past performance does not guarantee future results
- Only trade with money you can afford to lose
- Start with paper trading and small amounts

### 📋 **Legal Compliance**
- Ensure compliance with local trading regulations
- Some features may require special broker permissions
- API usage subject to broker terms of service
- Consult financial advisors before live trading

### 🔒 **Security Best Practices**
- Never commit API keys to version control
- Use environment-specific configurations
- Enable 2FA on all broker accounts
- Monitor accounts regularly for unauthorized activity

## 🆘 Troubleshooting

### Common Issues

**"npm not recognized"**
- Install Node.js from [official website](https://nodejs.org/)
- Restart terminal after installation

**API Rate Limit Errors**
- Reduce update frequency in settings
- Switch to different data provider
- Upgrade to paid API plan

**Broker Connection Failed**
- Verify API credentials in .env
- Check broker account permissions
- Ensure API access is enabled

**No Real-time Data**
- Check API keys are correctly set
- Verify internet connection
- Monitor browser console for errors

### Getting Help

- 📚 **Documentation**: See [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- 🐛 **Issues**: [GitHub Issues](https://github.com/your-username/etf-algo-trading/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/your-username/etf-algo-trading/discussions)
- 📧 **Email**: support@yourdomain.com

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Indian Stock Market APIs**: Alpha Vantage, Finnhub, Yahoo Finance
- **Broker APIs**: Zerodha Kite Connect, Angel One API
- **UI Components**: Lucide React, Recharts, Framer Motion
- **Development Tools**: Vite, TypeScript, Tailwind CSS

## 📈 Roadmap

- [ ] **Options Trading**: Add support for ETF options
- [ ] **Backtesting**: Historical strategy validation
- [ ] **Machine Learning**: AI-powered prediction models
- [ ] **Mobile App**: React Native companion app
- [ ] **Cloud Deployment**: AWS/Azure hosting options
- [ ] **Advanced Strategies**: Mean reversion, momentum trading
- [ ] **Multi-Asset**: Stocks, commodities, crypto support

---

**⭐ Star this repository if you find it helpful!**

**🔔 Watch for updates and new features**

**🍴 Fork to customize for your trading strategies**
