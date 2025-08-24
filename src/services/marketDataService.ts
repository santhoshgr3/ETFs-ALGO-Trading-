import axios from 'axios';
import { ETF } from '../types/trading';

interface MarketDataProvider {
  name: string;
  getETFData: (symbols: string[]) => Promise<ETF[]>;
  isConnected: boolean;
}

// Alpha Vantage Provider (Free tier: 5 calls/minute)
class AlphaVantageProvider implements MarketDataProvider {
  name = 'Alpha Vantage';
  isConnected = false;
  private apiKey: string;
  private baseUrl = 'https://www.alphavantage.co/query';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.isConnected = !!apiKey;
  }

  async getETFData(symbols: string[]): Promise<ETF[]> {
    const data: ETF[] = [];
    
    for (const symbol of symbols) {
      try {
        const response = await axios.get(this.baseUrl, {
          params: {
            function: 'GLOBAL_QUOTE',
            symbol: `${symbol}.BSE`, // BSE suffix for Indian ETFs
            apikey: this.apiKey
          }
        });

        const quote = response.data['Global Quote'];
        if (quote) {
          data.push(this.transformAlphaVantageData(symbol, quote));
        }
        
        // Rate limiting - wait 12 seconds between calls for free tier
        await new Promise(resolve => setTimeout(resolve, 12000));
      } catch (error) {
        console.error(`Error fetching data for ${symbol}:`, error);
      }
    }
    
    return data;
  }

  private transformAlphaVantageData(symbol: string, quote: any): ETF {
    return {
      symbol,
      name: this.getETFName(symbol),
      currentPrice: parseFloat(quote['05. price']),
      previousClose: parseFloat(quote['08. previous close']),
      dailyChange: parseFloat(quote['09. change']),
      dailyChangePercent: parseFloat(quote['10. change percent'].replace('%', '')),
      volume: parseInt(quote['06. volume']),
      lastUpdated: new Date().toLocaleTimeString('en-IN')
    };
  }

  private getETFName(symbol: string): string {
    const names: { [key: string]: string } = {
      'NIFTYBEES': 'Nippon India ETF Nifty BeES',
      'JUNIORBEES': 'Nippon India ETF Junior BeES',
      'BANKBEES': 'Nippon India ETF Bank BeES',
      'GOLDBEES': 'Nippon India ETF Gold BeES',
      'LIQUIDBEES': 'Nippon India ETF Liquid BeES'
    };
    return names[symbol] || symbol;
  }
}

// Yahoo Finance Provider (Free)
class YahooFinanceProvider implements MarketDataProvider {
  name = 'Yahoo Finance';
  isConnected = true;

  async getETFData(symbols: string[]): Promise<ETF[]> {
    const data: ETF[] = [];
    
    try {
      // Use Yahoo Finance API with Indian exchange suffix
      const symbolsWithExchange = symbols.map(s => `${s}.BO`); // Bombay Stock Exchange
      const symbolString = symbolsWithExchange.join(',');
      
      const response = await axios.get(
        `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${symbolString}`
      );

      const quotes = response.data.quoteResponse.result;
      
      quotes.forEach((quote: any, index: number) => {
        if (quote) {
          data.push(this.transformYahooData(symbols[index], quote));
        }
      });
    } catch (error) {
      console.error('Error fetching Yahoo Finance data:', error);
    }
    
    return data;
  }

  private transformYahooData(symbol: string, quote: any): ETF {
    return {
      symbol,
      name: quote.longName || this.getETFName(symbol),
      currentPrice: quote.regularMarketPrice || 0,
      previousClose: quote.regularMarketPreviousClose || 0,
      dailyChange: quote.regularMarketChange || 0,
      dailyChangePercent: quote.regularMarketChangePercent || 0,
      volume: quote.regularMarketVolume || 0,
      lastUpdated: new Date().toLocaleTimeString('en-IN')
    };
  }

  private getETFName(symbol: string): string {
    const names: { [key: string]: string } = {
      'NIFTYBEES': 'Nippon India ETF Nifty BeES',
      'JUNIORBEES': 'Nippon India ETF Junior BeES',
      'BANKBEES': 'Nippon India ETF Bank BeES',
      'GOLDBEES': 'Nippon India ETF Gold BeES',
      'LIQUIDBEES': 'Nippon India ETF Liquid BeES'
    };
    return names[symbol] || symbol;
  }
}

// Finnhub Provider (Free tier: 60 calls/minute)
class FinnhubProvider implements MarketDataProvider {
  name = 'Finnhub';
  isConnected = false;
  private apiKey: string;
  private baseUrl = 'https://finnhub.io/api/v1';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.isConnected = !!apiKey;
  }

  async getETFData(symbols: string[]): Promise<ETF[]> {
    const data: ETF[] = [];
    
    for (const symbol of symbols) {
      try {
        const response = await axios.get(`${this.baseUrl}/quote`, {
          params: {
            symbol: `${symbol}.BO`,
            token: this.apiKey
          }
        });

        if (response.data) {
          data.push(this.transformFinnhubData(symbol, response.data));
        }
      } catch (error) {
        console.error(`Error fetching Finnhub data for ${symbol}:`, error);
      }
    }
    
    return data;
  }

  private transformFinnhubData(symbol: string, data: any): ETF {
    return {
      symbol,
      name: this.getETFName(symbol),
      currentPrice: data.c, // Current price
      previousClose: data.pc, // Previous close
      dailyChange: data.c - data.pc,
      dailyChangePercent: ((data.c - data.pc) / data.pc) * 100,
      volume: 0, // Finnhub doesn't provide volume in quote endpoint
      lastUpdated: new Date().toLocaleTimeString('en-IN')
    };
  }

  private getETFName(symbol: string): string {
    const names: { [key: string]: string } = {
      'NIFTYBEES': 'Nippon India ETF Nifty BeES',
      'JUNIORBEES': 'Nippon India ETF Junior BeES',
      'BANKBEES': 'Nippon India ETF Bank BeES',
      'GOLDBEES': 'Nippon India ETF Gold BeES',
      'LIQUIDBEES': 'Nippon India ETF Liquid BeES'
    };
    return names[symbol] || symbol;
  }
}

// Market Data Service with fallback providers
export class MarketDataService {
  private providers: MarketDataProvider[] = [];
  private currentProviderIndex = 0;

  constructor() {
    // Initialize providers based on available API keys
    const alphaVantageKey = import.meta.env.VITE_ALPHA_VANTAGE_API_KEY;
    const finnhubKey = import.meta.env.VITE_FINNHUB_API_KEY;

    if (alphaVantageKey) {
      this.providers.push(new AlphaVantageProvider(alphaVantageKey));
    }
    
    if (finnhubKey) {
      this.providers.push(new FinnhubProvider(finnhubKey));
    }
    
    // Yahoo Finance is always available (no API key required)
    this.providers.push(new YahooFinanceProvider());
    
    console.log(`Initialized ${this.providers.length} market data providers`);
  }

  async getRealTimeETFData(symbols: string[]): Promise<ETF[]> {
    for (let i = 0; i < this.providers.length; i++) {
      const provider = this.providers[this.currentProviderIndex];
      
      try {
        console.log(`Fetching data from ${provider.name}...`);
        const data = await provider.getETFData(symbols);
        
        if (data.length > 0) {
          return data;
        }
      } catch (error) {
        console.error(`Provider ${provider.name} failed:`, error);
      }
      
      // Try next provider
      this.currentProviderIndex = (this.currentProviderIndex + 1) % this.providers.length;
    }
    
    throw new Error('All market data providers failed');
  }

  getAvailableProviders(): string[] {
    return this.providers.map(p => p.name);
  }

  getCurrentProvider(): string {
    return this.providers[this.currentProviderIndex]?.name || 'None';
  }
}

// Export singleton instance
export const marketDataService = new MarketDataService();
