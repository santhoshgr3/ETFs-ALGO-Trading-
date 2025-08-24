import { ETF } from '../types/trading';

export const ETF_SYMBOLS = [
  'NIFTYBEES',
  'JUNIORBEES', 
  'BANKBEES',
  'GOLDBEES',
  'LIQUIDBEES'
];

export const ETF_NAMES: { [key: string]: string } = {
  'NIFTYBEES': 'Nippon India ETF Nifty BeES',
  'JUNIORBEES': 'Nippon India ETF Junior BeES',
  'BANKBEES': 'Nippon India ETF Bank BeES',
  'GOLDBEES': 'Nippon India ETF Gold BeES',
  'LIQUIDBEES': 'Nippon India ETF Liquid BeES'
};

export const BASE_PRICES: { [key: string]: number } = {
  'NIFTYBEES': 185.50,
  'JUNIORBEES': 425.80,
  'BANKBEES': 445.20,
  'GOLDBEES': 4850.00,
  'LIQUIDBEES': 1000.15
};

// Simulated market data generator
export function generateETFData(): ETF[] {
  return ETF_SYMBOLS.map(symbol => {
    const basePrice = BASE_PRICES[symbol];
    const volatility = symbol === 'LIQUIDBEES' ? 0.002 : 0.025;
    
    // Generate realistic price movement
    const randomChange = (Math.random() - 0.5) * 2 * volatility;
    const currentPrice = basePrice * (1 + randomChange);
    const previousClose = basePrice * (1 + (Math.random() - 0.5) * 0.01);
    
    const dailyChange = currentPrice - previousClose;
    const dailyChangePercent = (dailyChange / previousClose) * 100;
    
    return {
      symbol,
      name: ETF_NAMES[symbol],
      currentPrice: parseFloat(currentPrice.toFixed(2)),
      previousClose: parseFloat(previousClose.toFixed(2)),
      dailyChange: parseFloat(dailyChange.toFixed(2)),
      dailyChangePercent: parseFloat(dailyChangePercent.toFixed(2)),
      volume: Math.floor(Math.random() * 1000000) + 100000,
      lastUpdated: new Date().toLocaleTimeString('en-IN')
    };
  });
}

export function isMarketOpen(): boolean {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  
  // Market is closed on weekends
  if (day === 0 || day === 6) {
    return false;
  }
  
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentTime = hours * 60 + minutes;
  
  // Market hours: 9:15 AM to 3:30 PM IST
  const marketOpen = 9 * 60 + 15; // 555 minutes
  const marketClose = 15 * 60 + 30; // 930 minutes
  
  return currentTime >= marketOpen && currentTime <= marketClose;
}