// Application constants
export const APP_NAME = 'ETF Algo Trading Bot';
export const APP_VERSION = '1.0.0';

// Market constants
export const MARKET_HOURS = {
  OPEN: { hours: 9, minutes: 15 }, // 9:15 AM IST
  CLOSE: { hours: 15, minutes: 30 }, // 3:30 PM IST
  PRE_MARKET_START: { hours: 9, minutes: 0 }, // 9:00 AM IST
  AFTER_MARKET_END: { hours: 16, minutes: 0 }, // 4:00 PM IST
};

// Trading constants
export const TRADING_CONFIG = {
  DEFAULT_UPDATE_INTERVAL: 30000, // 30 seconds
  MAX_POSITION_SIZE_PERCENT: 10, // 10% of portfolio
  DEFAULT_BUY_THRESHOLD: 1.0, // 1% drop
  DEFAULT_SELL_TARGET: 5.0, // 5% profit
  DEFAULT_LOSS_ALERT: 3.0, // 3% loss
  MAX_SIMULTANEOUS_POSITIONS: 5,
  MIN_TRADE_AMOUNT: 1000, // ₹1,000
  DEFAULT_PORTFOLIO_VALUE: 100000, // ₹1,00,000
};

// ETF symbols and names
export const ETF_SYMBOLS = [
  'NIFTYBEES',
  'JUNIORBEES',
  'BANKBEES',
  'GOLDBEES',
  'LIQUIDBEES',
] as const;

export const ETF_NAMES: Record<string, string> = {
  NIFTYBEES: 'Nippon India ETF Nifty BeES',
  JUNIORBEES: 'Nippon India ETF Junior BeES',
  BANKBEES: 'Nippon India ETF Bank BeES',
  GOLDBEES: 'Nippon India ETF Gold BeES',
  LIQUIDBEES: 'Nippon India ETF Liquid BeES',
};

export const BASE_PRICES: Record<string, number> = {
  NIFTYBEES: 185.50,
  JUNIORBEES: 425.80,
  BANKBEES: 445.20,
  GOLDBEES: 4850.00,
  LIQUIDBEES: 1000.15,
};

// API endpoints and limits
export const API_LIMITS = {
  ALPHA_VANTAGE_FREE: 5, // calls per minute
  FINNHUB_FREE: 60, // calls per minute
  YAHOO_FINANCE: 2000, // calls per hour
};

export const API_ENDPOINTS = {
  ALPHA_VANTAGE: 'https://www.alphavantage.co/query',
  FINNHUB: 'https://finnhub.io/api/v1',
  YAHOO_FINANCE: 'https://query1.finance.yahoo.com/v7/finance/quote',
  ZERODHA_BASE: 'https://api.kite.trade',
  ANGEL_ONE_BASE: 'https://apiconnect.angelbroking.com',
};

// Notification settings
export const NOTIFICATION_TYPES = {
  BUY: 'BUY',
  SELL: 'SELL',
  LOSS_ALERT: 'LOSS_ALERT',
  SYSTEM: 'SYSTEM',
} as const;

export const NOTIFICATION_PRIORITIES = {
  HIGH: 'HIGH',
  MEDIUM: 'MEDIUM',
  LOW: 'LOW',
} as const;

// Account types
export const ACCOUNT_TYPES = {
  PAPER: 'PAPER',
  DEMO: 'DEMO',
  LIVE: 'LIVE',
} as const;

// Order types
export const ORDER_TYPES = {
  BUY: 'BUY',
  SELL: 'SELL',
} as const;

export const PRODUCT_TYPES = {
  DELIVERY: 'DELIVERY',
  INTRADAY: 'INTRADAY',
} as const;

// Chart colors
export const CHART_COLORS = {
  POSITIVE: '#10b981', // green-500
  NEGATIVE: '#ef4444', // red-500
  NEUTRAL: '#6b7280', // gray-500
  PRIMARY: '#3b82f6', // blue-500
  SECONDARY: '#8b5cf6', // violet-500
};

// Local storage keys
export const STORAGE_KEYS = {
  TRADING_POSITIONS: 'trading-positions',
  TRADING_ALERTS: 'trading-alerts',
  TRADING_CONFIG: 'trading-config',
  SELECTED_ACCOUNTS: 'selected-accounts',
  USER_PREFERENCES: 'user-preferences',
} as const;

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your internet connection.',
  API_ERROR: 'API error. Please try again later.',
  INVALID_CREDENTIALS: 'Invalid API credentials. Please check your configuration.',
  MARKET_CLOSED: 'Market is currently closed.',
  INSUFFICIENT_BALANCE: 'Insufficient account balance.',
  POSITION_LIMIT_REACHED: 'Maximum position limit reached.',
  INVALID_ORDER: 'Invalid order parameters.',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  ORDER_PLACED: 'Order placed successfully',
  POSITION_CLOSED: 'Position closed successfully',
  ALERT_CREATED: 'Alert created successfully',
  SETTINGS_SAVED: 'Settings saved successfully',
  NOTIFICATION_SENT: 'Notification sent successfully',
} as const;

// Routes
export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  ETF_LIST: '/etfs',
  ETF_DETAILS: '/etf/:symbol',
  POSITIONS: '/positions',
  NEGATIVE_POSITIONS: '/negative-positions',
  PROFITS: '/profits',
  ACCOUNTS: '/accounts',
  ACCOUNT_DETAILS: '/account/:id',
  STOCKS: '/stocks',
  STOCK_DETAILS: '/stock/:symbol',
  NEWS: '/news',
  SEARCH: '/search',
  SETTINGS: '/settings',
} as const;

// Environment variables
export const ENV = {
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
  enableLiveTrading: import.meta.env.VITE_ENABLE_LIVE_TRADING === 'true',
  apiKeys: {
    alphaVantage: import.meta.env.VITE_ALPHA_VANTAGE_API_KEY,
    finnhub: import.meta.env.VITE_FINNHUB_API_KEY,
    zerodha: import.meta.env.VITE_ZERODHA_API_KEY,
    angelOne: import.meta.env.VITE_ANGEL_ONE_API_KEY,
    telegram: import.meta.env.VITE_TELEGRAM_BOT_TOKEN,
    whatsapp: import.meta.env.VITE_WHATSAPP_API_KEY,
    email: import.meta.env.VITE_EMAIL_SERVICE_API_KEY,
  },
} as const;
