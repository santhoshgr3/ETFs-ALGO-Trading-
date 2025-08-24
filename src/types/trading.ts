export interface ETF {
  symbol: string;
  name: string;
  currentPrice: number;
  previousClose: number;
  dailyChange: number;
  dailyChangePercent: number;
  volume: number;
  lastUpdated: string;
}

export interface Position {
  id: string;
  accountId?: string;
  symbol: string;
  name: string;
  entryPrice: number;
  currentPrice: number;
  quantity: number;
  entryDate: string;
  unrealizedPL: number;
  unrealizedPLPercent: number;
  alertTriggered: boolean;
}

export interface TradeAlert {
  id: string;
  symbol: string;
  type: 'BUY' | 'SELL' | 'LOSS_ALERT';
  message: string;
  timestamp: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface TradingConfig {
  portfolioValue: number;
  buyThreshold: number; // % below previous close
  sellTarget: number; // % profit target
  lossAlertThreshold: number; // % loss alert
  maxPositionSize: number; // % of portfolio per trade
  maxSimultaneousPositions: number; // Max number of positions at once
  priorityBuyingEnabled: boolean; // Enable priority-based buying
  updateInterval: number; // hours
  enableDCA: boolean; // Enable dollar cost averaging
  dcaInterval: number; // DCA interval in hours
  dcaAmount: number; // Amount for each DCA purchase
  stopLossEnabled: boolean; // Enable stop loss
  stopLossPercent: number; // Stop loss percentage
}

export interface BuyCandidate {
  etf: ETF;
  dropPercentage: number; // How much below threshold
  priority: number; // Priority score (1-10)
  suggestedAmount: number; // Suggested investment amount
}</parameter>
export interface MarketReport {
  date: string;
  totalPortfolioValue: number;
  dailyPL: number;
  activePositions: number;
  alerts: number;
  topPerformer: string;
  worstPerformer: string;
  marketSentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
}

export interface AnalysisData {
  symbol: string;
  technicalIndicators: {
    rsi: number;
    sma20: number;
    sma50: number;
    volatility: number;
    volume: number;
    support: number;
    resistance: number;
  };
  performance: {
    daily: number;
    weekly: number;
    monthly: number;
    ytd: number;
  };
  recommendation: 'BUY' | 'SELL' | 'HOLD';
  confidence: number;
}

export interface NewsItem {
  id: string;
  headline: string;
  summary: string;
  source: string;
  publishedAt: string;
  sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  relevanceScore: number;
  category: 'MARKET' | 'ETF' | 'ECONOMY' | 'SECTOR';
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface SearchEngineResult {
  id: string;
  title: string;
  content: string;
  source: 'GROQ' | 'PERPLEXITY' | 'WEB';
  url: string;
  relevance: number;
  timestamp: string;
}

export interface BuyCandidate {
  etf: ETF;
  dropPercentage: number; // How much below threshold
  priority: number; // Priority score (1-10)
  suggestedAmount: number; // Suggested investment amount
}

export interface ETFDetailData {
  symbol: string;
  name: string;
  currentPrice: number;
  previousClose: number;
  dailyChange: number;
  dailyChangePercent: number;
  volume: number;
  marketCap: number;
  peRatio: number;
  dividend: number;
  beta: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
  candleData: CandleData[];
  technicalIndicators: {
    rsi: number;
    sma20: number;
    sma50: number;
    sma200: number;
    macd: number;
    bollingerBands: {
      upper: number;
      middle: number;
      lower: number;
    };
  };
  predictions: {
    nextDay: { price: number; confidence: number; direction: 'UP' | 'DOWN' };
    nextWeek: { price: number; confidence: number; direction: 'UP' | 'DOWN' };
    nextMonth: { price: number; confidence: number; direction: 'UP' | 'DOWN' };
  };
}

export interface CandleData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface TradingAccount {
  id: string;
  name: string;
  accountType: 'PAPER' | 'LIVE' | 'DEMO';
  balance: number;
  availableBalance: number;
  totalValue: number;
  dailyPL: number;
  totalPL: number;
  positions: Position[];
  isActive: boolean;
  broker: string;
  accountNumber: string;
  lastUpdated: string;
}