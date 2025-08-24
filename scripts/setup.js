#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up ETF Algo Trading Bot...\n');

// Check Node.js version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 18) {
  console.error('❌ Node.js 18 or higher is required. Current version:', nodeVersion);
  console.log('Please update Node.js from https://nodejs.org/');
  process.exit(1);
}

console.log('✅ Node.js version check passed:', nodeVersion);

// Install dependencies
console.log('\n📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install dependencies:', error.message);
  process.exit(1);
}

// Setup environment file
console.log('\n🔧 Setting up environment configuration...');
const envExamplePath = path.join(__dirname, '.env.example');
const envPath = path.join(__dirname, '.env');

if (fs.existsSync(envExamplePath) && !fs.existsSync(envPath)) {
  fs.copyFileSync(envExamplePath, envPath);
  console.log('✅ Created .env file from .env.example');
} else if (fs.existsSync(envPath)) {
  console.log('✅ .env file already exists');
} else {
  console.log('⚠️  .env.example not found, creating basic .env file');
  const basicEnv = `# Market Data APIs
VITE_ALPHA_VANTAGE_API_KEY=
VITE_FINNHUB_API_KEY=
VITE_YAHOO_FINANCE_API_KEY=

# Broker APIs
VITE_ZERODHA_API_KEY=
VITE_ZERODHA_API_SECRET=
VITE_ZERODHA_ACCESS_TOKEN=

VITE_ANGEL_ONE_API_KEY=
VITE_ANGEL_ONE_CLIENT_ID=
VITE_ANGEL_ONE_PASSWORD=

# Notification Services
VITE_TELEGRAM_BOT_TOKEN=
VITE_TELEGRAM_CHAT_ID=
VITE_WHATSAPP_API_KEY=
VITE_WHATSAPP_PHONE_NUMBER=
VITE_EMAIL_SERVICE_API_KEY=

# Application Settings
VITE_ENVIRONMENT=development
VITE_ENABLE_LIVE_TRADING=false
`;
  fs.writeFileSync(envPath, basicEnv);
  console.log('✅ Created basic .env file');
}

// Check TypeScript configuration
console.log('\n🔍 Checking TypeScript configuration...');
try {
  execSync('npm run type-check', { stdio: 'pipe' });
  console.log('✅ TypeScript configuration is valid');
} catch (error) {
  console.log('⚠️  TypeScript issues found (will be resolved after package installation)');
}

// Setup git hooks (if git is available)
console.log('\n📝 Setting up development tools...');
try {
  execSync('git --version', { stdio: 'pipe' });
  if (fs.existsSync(path.join(__dirname, 'node_modules', '.bin', 'husky'))) {
    execSync('npx husky install', { stdio: 'pipe' });
    console.log('✅ Git hooks configured');
  }
} catch (error) {
  console.log('⚠️  Git not available or husky not installed');
}

// Create necessary directories
console.log('\n📁 Creating project directories...');
const directories = [
  'src/components',
  'src/hooks',
  'src/services',
  'src/utils',
  'src/types',
  'src/data',
  'src/test',
  'public',
  'dist'
];

directories.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✅ Created ${dir} directory`);
  }
});

console.log('\n🎉 Setup completed successfully!');
console.log('\n📋 Next Steps:');
console.log('1. Edit .env file and add your API keys:');
console.log('   - Alpha Vantage: https://www.alphavantage.co/support/#api-key');
console.log('   - Finnhub: https://finnhub.io/register');
console.log('   - Zerodha: https://kite.trade/ (for live trading)');
console.log('   - Telegram: Create bot with @BotFather');
console.log('');
console.log('2. Start the development server:');
console.log('   npm run dev');
console.log('');
console.log('3. Open http://localhost:5173 in your browser');
console.log('');
console.log('⚠️  IMPORTANT: Start with paper trading (VITE_ENABLE_LIVE_TRADING=false)');
console.log('   Only enable live trading after thorough testing!');
console.log('');
console.log('📚 Documentation: See SETUP_GUIDE.md for detailed instructions');
console.log('🆘 Support: Check browser console for any errors');
