import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  TrendingUp, 
  TrendingDown, 
  Volume2, 
  BarChart3,
  Filter,
  Star,
  Eye,
  ArrowUpDown,
  Building2,
  DollarSign
} from 'lucide-react';
import { useTradingEngine } from '../hooks/useTradingEngine';
import { QuickTradeControls } from './QuickTradeControls';
import { TradingSettings } from './TradingSettings';

interface Stock {
  symbol: string;
  name: string;
  sector: string;
  industry: string;
  currentPrice: number;
  previousClose: number;
  dailyChange: number;
  dailyChangePercent: number;
  volume: number;
  marketCap: number;
  pe: number;
  dayHigh: number;
  dayLow: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
  index: string;
  lastUpdated: string;
}

// Comprehensive Indian stock data
const INDIAN_STOCKS: Stock[] = [
  // Nifty 50 Stocks
  { symbol: 'RELIANCE', name: 'Reliance Industries Ltd', sector: 'Oil & Gas', industry: 'Refineries', currentPrice: 2485.50, previousClose: 2465.20, dailyChange: 20.30, dailyChangePercent: 0.82, volume: 1250000, marketCap: 1680000000000, pe: 28.5, dayHigh: 2498.75, dayLow: 2470.15, fiftyTwoWeekHigh: 2750.00, fiftyTwoWeekLow: 2220.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'TCS', name: 'Tata Consultancy Services', sector: 'IT', industry: 'Software Services', currentPrice: 3865.25, previousClose: 3845.80, dailyChange: 19.45, dailyChangePercent: 0.51, volume: 985000, marketCap: 1420000000000, pe: 29.8, dayHigh: 3875.90, dayLow: 3840.20, fiftyTwoWeekHigh: 4150.00, fiftyTwoWeekLow: 3200.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd', sector: 'Financial Services', industry: 'Private Bank', currentPrice: 1685.75, previousClose: 1672.40, dailyChange: 13.35, dailyChangePercent: 0.80, volume: 2100000, marketCap: 1280000000000, pe: 19.2, dayHigh: 1692.50, dayLow: 1668.30, fiftyTwoWeekHigh: 1750.00, fiftyTwoWeekLow: 1350.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'INFY', name: 'Infosys Ltd', sector: 'IT', industry: 'Software Services', currentPrice: 1845.60, previousClose: 1832.75, dailyChange: 12.85, dailyChangePercent: 0.70, volume: 1650000, marketCap: 765000000000, pe: 27.4, dayHigh: 1852.30, dayLow: 1829.40, fiftyTwoWeekHigh: 1980.00, fiftyTwoWeekLow: 1450.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'ICICIBANK', name: 'ICICI Bank Ltd', sector: 'Financial Services', industry: 'Private Bank', currentPrice: 1265.80, previousClose: 1258.25, dailyChange: 7.55, dailyChangePercent: 0.60, volume: 1850000, marketCap: 890000000000, pe: 16.8, dayHigh: 1272.40, dayLow: 1255.60, fiftyTwoWeekHigh: 1350.00, fiftyTwoWeekLow: 980.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'HINDUNILVR', name: 'Hindustan Unilever Ltd', sector: 'FMCG', industry: 'Consumer Goods', currentPrice: 2385.25, previousClose: 2392.80, dailyChange: -7.55, dailyChangePercent: -0.32, volume: 750000, marketCap: 560000000000, pe: 58.6, dayHigh: 2398.50, dayLow: 2378.90, fiftyTwoWeekHigh: 2650.00, fiftyTwoWeekLow: 2100.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'ITC', name: 'ITC Ltd', sector: 'FMCG', industry: 'Tobacco & Consumer Goods', currentPrice: 485.60, previousClose: 482.35, dailyChange: 3.25, dailyChangePercent: 0.67, volume: 3200000, marketCap: 605000000000, pe: 26.9, dayHigh: 488.75, dayLow: 481.20, fiftyTwoWeekHigh: 520.00, fiftyTwoWeekLow: 395.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'SBIN', name: 'State Bank of India', sector: 'Financial Services', industry: 'Public Bank', currentPrice: 825.45, previousClose: 818.70, dailyChange: 6.75, dailyChangePercent: 0.82, volume: 4500000, marketCap: 735000000000, pe: 12.5, dayHigh: 832.80, dayLow: 816.25, fiftyTwoWeekHigh: 912.00, fiftyTwoWeekLow: 600.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel Ltd', sector: 'Telecom', industry: 'Telecommunications', currentPrice: 1685.30, previousClose: 1672.85, dailyChange: 12.45, dailyChangePercent: 0.74, volume: 1200000, marketCap: 925000000000, pe: 45.8, dayHigh: 1692.50, dayLow: 1668.40, fiftyTwoWeekHigh: 1850.00, fiftyTwoWeekLow: 900.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'KOTAKBANK', name: 'Kotak Mahindra Bank', sector: 'Financial Services', industry: 'Private Bank', currentPrice: 1785.25, previousClose: 1778.90, dailyChange: 6.35, dailyChangePercent: 0.36, volume: 980000, marketCap: 355000000000, pe: 15.2, dayHigh: 1792.60, dayLow: 1775.30, fiftyTwoWeekHigh: 1942.00, fiftyTwoWeekLow: 1600.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  
  // Nifty Next 50
  { symbol: 'ADANIPORTS', name: 'Adani Ports & SEZ', sector: 'Infrastructure', industry: 'Port & Airport', currentPrice: 1285.75, previousClose: 1278.40, dailyChange: 7.35, dailyChangePercent: 0.57, volume: 1850000, marketCap: 278000000000, pe: 35.4, dayHigh: 1292.80, dayLow: 1275.20, fiftyTwoWeekHigh: 1650.00, fiftyTwoWeekLow: 980.00, index: 'Nifty Next 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'BAJFINANCE', name: 'Bajaj Finance Ltd', sector: 'Financial Services', industry: 'NBFC', currentPrice: 6845.60, previousClose: 6798.25, dailyChange: 47.35, dailyChangePercent: 0.70, volume: 425000, marketCap: 425000000000, pe: 28.9, dayHigh: 6875.30, dayLow: 6789.50, fiftyTwoWeekHigh: 8050.00, fiftyTwoWeekLow: 5500.00, index: 'Nifty Next 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'PIDILITIND', name: 'Pidilite Industries Ltd', sector: 'Chemicals', industry: 'Specialty Chemicals', currentPrice: 3185.40, previousClose: 3165.80, dailyChange: 19.60, dailyChangePercent: 0.62, volume: 285000, marketCap: 155000000000, pe: 78.5, dayHigh: 3198.75, dayLow: 3158.90, fiftyTwoWeekHigh: 3450.00, fiftyTwoWeekLow: 2650.00, index: 'Nifty Next 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  
  // Mid Cap Stocks
  { symbol: 'ZOMATO', name: 'Zomato Ltd', sector: 'Consumer Services', industry: 'Online Food Delivery', currentPrice: 285.45, previousClose: 278.90, dailyChange: 6.55, dailyChangePercent: 2.35, volume: 8500000, marketCap: 252000000000, pe: -45.8, dayHigh: 289.60, dayLow: 276.25, fiftyTwoWeekHigh: 298.25, fiftyTwoWeekLow: 48.75, index: 'Nifty Midcap 100', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'PAYTM', name: 'One97 Communications', sector: 'Financial Services', industry: 'Fintech', currentPrice: 945.25, previousClose: 932.80, dailyChange: 12.45, dailyChangePercent: 1.33, volume: 2850000, marketCap: 608000000000, pe: -28.5, dayHigh: 952.90, dayLow: 928.40, fiftyTwoWeekHigh: 2150.00, fiftyTwoWeekLow: 440.05, index: 'Nifty Midcap 100', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  
  // Small Cap & Others
  { symbol: 'SUZLON', name: 'Suzlon Energy Ltd', sector: 'Power', industry: 'Renewable Energy', currentPrice: 68.45, previousClose: 65.80, dailyChange: 2.65, dailyChangePercent: 4.03, volume: 15600000, marketCap: 93500000000, pe: 85.2, dayHigh: 69.75, dayLow: 65.25, fiftyTwoWeekHigh: 85.20, fiftyTwoWeekLow: 8.90, index: 'Nifty Smallcap 100', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'IRCTC', name: 'Indian Railway Catering', sector: 'Consumer Services', industry: 'Travel & Tourism', currentPrice: 785.60, previousClose: 772.35, dailyChange: 13.25, dailyChangePercent: 1.72, volume: 1250000, marketCap: 628000000000, pe: 48.9, dayHigh: 792.80, dayLow: 769.50, fiftyTwoWeekHigh: 1278.00, fiftyTwoWeekLow: 650.00, index: 'Nifty Midcap 100', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  
  // Pharma Stocks
  { symbol: 'SUNPHARMA', name: 'Sun Pharmaceutical', sector: 'Healthcare', industry: 'Pharmaceuticals', currentPrice: 1785.40, previousClose: 1772.85, dailyChange: 12.55, dailyChangePercent: 0.71, volume: 985000, marketCap: 428000000000, pe: 38.4, dayHigh: 1794.75, dayLow: 1768.20, fiftyTwoWeekHigh: 1850.00, fiftyTwoWeekLow: 1050.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'DRREDDY', name: 'Dr Reddys Laboratories', sector: 'Healthcare', industry: 'Pharmaceuticals', currentPrice: 1285.75, previousClose: 1278.25, dailyChange: 7.50, dailyChangePercent: 0.59, volume: 425000, marketCap: 213000000000, pe: 22.8, dayHigh: 1292.60, dayLow: 1275.40, fiftyTwoWeekHigh: 1420.00, fiftyTwoWeekLow: 4850.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  
  // Auto Stocks
  { symbol: 'MARUTI', name: 'Maruti Suzuki India', sector: 'Automobile', industry: 'Passenger Cars', currentPrice: 11850.25, previousClose: 11785.60, dailyChange: 64.65, dailyChangePercent: 0.55, volume: 285000, marketCap: 358000000000, pe: 28.5, dayHigh: 11875.90, dayLow: 11765.30, fiftyTwoWeekHigh: 13680.00, fiftyTwoWeekLow: 9250.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
  { symbol: 'TATAMOTORS', name: 'Tata Motors Ltd', sector: 'Automobile', industry: 'Commercial Vehicles', currentPrice: 785.45, previousClose: 778.90, dailyChange: 6.55, dailyChangePercent: 0.84, volume: 4850000, marketCap: 288000000000, pe: 45.2, dayHigh: 792.80, dayLow: 775.25, fiftyTwoWeekHigh: 1179.00, fiftyTwoWeekLow: 600.00, index: 'Nifty 50', lastUpdated: new Date().toLocaleTimeString('en-IN') },
];

export function StocksPage() {
  const navigate = useNavigate();
  const [stocks, setStocks] = useState<Stock[]>(INDIAN_STOCKS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>('ALL');
  const [selectedIndex, setSelectedIndex] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'symbol' | 'price' | 'change' | 'volume' | 'marketCap'>('marketCap');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');
  const [showSettings, setShowSettings] = useState(false);
  
  // Get trading engine for controls
  const { config, setConfig } = useTradingEngine();

  useEffect(() => {
    // Auto-refresh stock prices every 30 seconds
    const interval = setInterval(() => {
      setStocks(prevStocks => 
        prevStocks.map(stock => ({
          ...stock,
          // Simulate price changes
          currentPrice: stock.currentPrice * (1 + (Math.random() - 0.5) * 0.02),
          lastUpdated: new Date().toLocaleTimeString('en-IN')
        }))
      );
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const sectors = [...new Set(stocks.map(stock => stock.sector))];
  const indices = [...new Set(stocks.map(stock => stock.index))];

  const filteredStocks = stocks
    .filter(stock => {
      const matchesSearch = 
        stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        stock.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        stock.sector.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesSector = selectedSector === 'ALL' || stock.sector === selectedSector;
      const matchesIndex = selectedIndex === 'ALL' || stock.index === selectedIndex;
      
      return matchesSearch && matchesSector && matchesIndex;
    })
    .sort((a, b) => {
      let aVal: any, bVal: any;
      
      switch (sortBy) {
        case 'price':
          aVal = a.currentPrice;
          bVal = b.currentPrice;
          break;
        case 'change':
          aVal = a.dailyChangePercent;
          bVal = b.dailyChangePercent;
          break;
        case 'volume':
          aVal = a.volume;
          bVal = b.volume;
          break;
        case 'marketCap':
          aVal = a.marketCap;
          bVal = b.marketCap;
          break;
        default:
          aVal = a.symbol;
          bVal = b.symbol;
      }

      if (typeof aVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
    });

  const handleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const formatMarketCap = (value: number) => {
    if (value >= 1e12) return `₹${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `₹${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `₹${(value / 1e6).toFixed(2)}M`;
    return `₹${value.toLocaleString()}`;
  };

  const gainers = stocks.filter(s => s.dailyChangePercent > 0).length;
  const losers = stocks.filter(s => s.dailyChangePercent < 0).length;
  const unchanged = stocks.filter(s => s.dailyChangePercent === 0).length;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Indian Stock Market</h1>
          <p className="text-gray-600">Complete listing of Indian stocks across all indices</p>
        </div>

        {/* Quick Trading Controls */}
        <QuickTradeControls
          config={config}
          onUpdateConfig={setConfig}
          onOpenSettings={() => setShowSettings(true)}
        />

        {/* Market Overview */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Stocks</p>
                <p className="text-2xl font-bold text-gray-900">{stocks.length}</p>
              </div>
              <Building2 className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Gainers</p>
                <p className="text-2xl font-bold text-green-600">{gainers}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Losers</p>
                <p className="text-2xl font-bold text-red-600">{losers}</p>
              </div>
              <TrendingDown className="w-8 h-8 text-red-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Unchanged</p>
                <p className="text-2xl font-bold text-gray-600">{unchanged}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-gray-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Sectors</p>
                <p className="text-2xl font-bold text-purple-600">{sectors.length}</p>
              </div>
              <Filter className="w-8 h-8 text-purple-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Indices</p>
                <p className="text-2xl font-bold text-orange-600">{indices.length}</p>
              </div>
              <Eye className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search stocks by symbol, name, or sector..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-3">
              <select
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ALL">All Sectors</option>
                {sectors.map(sector => (
                  <option key={sector} value={sector}>{sector}</option>
                ))}
              </select>

              <select
                value={selectedIndex}
                onChange={(e) => setSelectedIndex(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ALL">All Indices</option>
                {indices.map(index => (
                  <option key={index} value={index}>{index}</option>
                ))}
              </select>

              <button
                onClick={() => setViewMode(viewMode === 'table' ? 'grid' : 'table')}
                className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <BarChart3 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sort Options */}
          <div className="flex flex-wrap gap-2 mt-3">
            {[
              { key: 'symbol', label: 'Symbol' },
              { key: 'price', label: 'Price' },
              { key: 'change', label: 'Change' },
              { key: 'volume', label: 'Volume' },
              { key: 'marketCap', label: 'Market Cap' }
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => handleSort(key as typeof sortBy)}
                className={`flex items-center px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                  sortBy === key 
                    ? 'bg-blue-100 text-blue-700 border border-blue-300' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {label}
                {sortBy === key && (
                  <ArrowUpDown className="w-3 h-3 ml-1" />
                )}
                {sortBy === key && (sortOrder === 'asc' ? ' ↑' : ' ↓')}
              </button>
            ))}
          </div>
        </div>

        {/* Stocks Table */}
        <div className="bg-white rounded-lg shadow border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Stock Listings ({filteredStocks.length} stocks)
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Change</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Volume</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Market Cap</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">P/E</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Index</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredStocks.map((stock) => (
                  <tr 
                    key={stock.symbol} 
                    onClick={() => navigate(`/stock/${stock.symbol}`)}
                    className="hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-700 font-bold text-xs">
                            {stock.symbol.substring(0, 2)}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{stock.symbol}</div>
                          <div className="text-xs text-blue-600 hover:text-blue-800">Click for details →</div>
                          <div className="text-sm text-gray-600 truncate max-w-xs">{stock.name}</div>
                          <div className="text-xs text-gray-500">{stock.sector}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="font-semibold text-gray-900">₹{stock.currentPrice.toFixed(2)}</div>
                      <div className="text-xs text-gray-500">
                        H: ₹{stock.dayHigh.toFixed(2)} L: ₹{stock.dayLow.toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className={`font-semibold ${
                        stock.dailyChangePercent >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stock.dailyChangePercent >= 0 ? '+' : ''}₹{stock.dailyChange.toFixed(2)}
                      </div>
                      <div className={`text-sm ${
                        stock.dailyChangePercent >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stock.dailyChangePercent >= 0 ? '+' : ''}{stock.dailyChangePercent.toFixed(2)}%
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-1">
                        <Volume2 className="w-4 h-4 text-gray-400" />
                        <span className="font-medium">{(stock.volume / 1000).toFixed(0)}K</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="font-semibold text-gray-900">
                        {formatMarketCap(stock.marketCap)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 text-xs font-medium rounded ${
                        stock.pe > 0 
                          ? stock.pe < 15 
                            ? 'bg-green-100 text-green-800' 
                            : stock.pe < 25 
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {stock.pe > 0 ? stock.pe.toFixed(1) : 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        stock.index === 'Nifty 50' 
                          ? 'bg-blue-100 text-blue-800'
                          : stock.index === 'Nifty Next 50'
                            ? 'bg-green-100 text-green-800'
                            : stock.index === 'Nifty Midcap 100'
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-gray-100 text-gray-800'
                      }`}>
                        {stock.index}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* No Results */}
          {filteredStocks.length === 0 && (
            <div className="p-12 text-center">
              <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Stocks Found</h3>
              <p className="text-gray-600">Try adjusting your search criteria or filters</p>
            </div>
          )}
        </div>

        {/* Market Summary */}
        <div className="mt-6 bg-blue-50 rounded-lg border border-blue-200 p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">📊 Market Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-blue-700 text-sm">Total Market Cap</p>
              <p className="text-2xl font-bold text-blue-900">
                {formatMarketCap(stocks.reduce((sum, stock) => sum + stock.marketCap, 0))}
              </p>
            </div>
            <div className="text-center">
              <p className="text-green-700 text-sm">Best Performer</p>
              <p className="text-lg font-bold text-green-600">
                {stocks.sort((a, b) => b.dailyChangePercent - a.dailyChangePercent)[0]?.symbol}
              </p>
              <p className="text-sm text-green-600">
                +{stocks.sort((a, b) => b.dailyChangePercent - a.dailyChangePercent)[0]?.dailyChangePercent.toFixed(2)}%
              </p>
            </div>
            <div className="text-center">
              <p className="text-red-700 text-sm">Worst Performer</p>
              <p className="text-lg font-bold text-red-600">
                {stocks.sort((a, b) => a.dailyChangePercent - b.dailyChangePercent)[0]?.symbol}
              </p>
              <p className="text-sm text-red-600">
                {stocks.sort((a, b) => a.dailyChangePercent - b.dailyChangePercent)[0]?.dailyChangePercent.toFixed(2)}%
              </p>
            </div>
            <div className="text-center">
              <p className="text-purple-700 text-sm">Most Active</p>
              <p className="text-lg font-bold text-purple-600">
                {stocks.sort((a, b) => b.volume - a.volume)[0]?.symbol}
              </p>
              <p className="text-sm text-purple-600">
                {((stocks.sort((a, b) => b.volume - a.volume)[0]?.volume || 0) / 1000000).toFixed(1)}M vol
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Trading Settings Modal */}
      <TradingSettings
        config={config}
        onUpdateConfig={setConfig}
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </div>
  );
}