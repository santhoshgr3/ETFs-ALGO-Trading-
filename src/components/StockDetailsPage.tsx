import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { 
  ArrowLeft, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  DollarSign, 
  BarChart3,
  Target,
  Calendar,
  AlertTriangle,
  Building2,
  Users,
  Globe
} from 'lucide-react';

interface StockDetailData {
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
  eps: number;
  bookValue: number;
  dividend: number;
  dividendYield: number;
  beta: number;
  dayHigh: number;
  dayLow: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
  avgVolume: number;
  sharesOutstanding: number;
  index: string;
  chartData: any[];
  technicals: {
    rsi: number;
    sma20: number;
    sma50: number;
    sma200: number;
    support: number;
    resistance: number;
    macd: number;
  };
  fundamentals: {
    roe: number;
    roic: number;
    debtToEquity: number;
    currentRatio: number;
    quickRatio: number;
    revenueGrowth: number;
    profitGrowth: number;
  };
  predictions: {
    nextDay: { price: number; confidence: number; direction: 'UP' | 'DOWN' };
    nextWeek: { price: number; confidence: number; direction: 'UP' | 'DOWN' };
    nextMonth: { price: number; confidence: number; direction: 'UP' | 'DOWN' };
  };
}

// Mock stock database
const STOCK_DATABASE: { [key: string]: Partial<StockDetailData> } = {
  'RELIANCE': {
    name: 'Reliance Industries Ltd',
    sector: 'Oil & Gas',
    industry: 'Refineries',
    currentPrice: 2485.50,
    pe: 28.5,
    eps: 87.4,
    bookValue: 1250.0,
    dividend: 8.0,
    dividendYield: 0.32,
    index: 'Nifty 50'
  },
  'TCS': {
    name: 'Tata Consultancy Services',
    sector: 'IT',
    industry: 'Software Services',
    currentPrice: 3865.25,
    pe: 29.8,
    eps: 129.7,
    bookValue: 580.5,
    dividend: 25.0,
    dividendYield: 0.65,
    index: 'Nifty 50'
  },
  'HDFCBANK': {
    name: 'HDFC Bank Ltd',
    sector: 'Financial Services',
    industry: 'Private Bank',
    currentPrice: 1685.75,
    pe: 19.2,
    eps: 87.8,
    bookValue: 650.2,
    dividend: 19.0,
    dividendYield: 1.13,
    index: 'Nifty 50'
  },
  'INFY': {
    name: 'Infosys Ltd',
    sector: 'IT',
    industry: 'Software Services',
    currentPrice: 1845.60,
    pe: 27.4,
    eps: 67.4,
    bookValue: 420.8,
    dividend: 22.0,
    dividendYield: 1.19,
    index: 'Nifty 50'
  }
};

export function StockDetailsPage() {
  const { symbol } = useParams<{ symbol: string }>();
  const navigate = useNavigate();
  const [stockData, setStockData] = useState<StockDetailData | null>(null);
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '3M' | '1Y'>('1M');
  const [activeTab, setActiveTab] = useState<'overview' | 'technicals' | 'fundamentals' | 'news'>('overview');

  useEffect(() => {
    if (symbol) {
      generateStockDetailData(symbol);
    }
  }, [symbol]);

  const generateStockDetailData = (stockSymbol: string) => {
    const baseData = STOCK_DATABASE[stockSymbol];
    const basePrice = baseData?.currentPrice || 1000;
    
    // Generate chart data
    const chartData = [];
    let price = basePrice;
    
    for (let i = 30; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      const volatility = 0.025;
      const change = (Math.random() - 0.5) * volatility;
      price = price * (1 + change);
      
      chartData.push({
        date: date.toISOString().split('T')[0],
        price: parseFloat(price.toFixed(2)),
        volume: Math.floor(Math.random() * 2000000) + 500000
      });
    }

    const data: StockDetailData = {
      symbol: stockSymbol,
      name: baseData?.name || `${stockSymbol} Ltd`,
      sector: baseData?.sector || 'Technology',
      industry: baseData?.industry || 'Software',
      currentPrice: basePrice,
      previousClose: basePrice * (1 + (Math.random() - 0.5) * 0.02),
      dailyChange: basePrice * (Math.random() - 0.5) * 0.03,
      dailyChangePercent: (Math.random() - 0.5) * 3,
      volume: Math.floor(Math.random() * 5000000) + 1000000,
      marketCap: basePrice * 1000000000,
      pe: baseData?.pe || (15 + Math.random() * 30),
      eps: baseData?.eps || (basePrice / (baseData?.pe || 25)),
      bookValue: baseData?.bookValue || (basePrice * 0.4),
      dividend: baseData?.dividend || (5 + Math.random() * 20),
      dividendYield: baseData?.dividendYield || (Math.random() * 3),
      beta: 0.8 + Math.random() * 0.6,
      dayHigh: basePrice * 1.03,
      dayLow: basePrice * 0.97,
      fiftyTwoWeekHigh: basePrice * 1.4,
      fiftyTwoWeekLow: basePrice * 0.7,
      avgVolume: Math.floor(Math.random() * 3000000) + 1000000,
      sharesOutstanding: Math.floor(Math.random() * 1000) + 100,
      index: baseData?.index || 'Nifty 500',
      chartData,
      technicals: {
        rsi: Math.random() * 100,
        sma20: basePrice * (0.98 + Math.random() * 0.04),
        sma50: basePrice * (0.95 + Math.random() * 0.1),
        sma200: basePrice * (0.9 + Math.random() * 0.2),
        support: basePrice * 0.92,
        resistance: basePrice * 1.08,
        macd: (Math.random() - 0.5) * 5
      },
      fundamentals: {
        roe: 10 + Math.random() * 25,
        roic: 8 + Math.random() * 20,
        debtToEquity: Math.random() * 2,
        currentRatio: 1 + Math.random() * 2,
        quickRatio: 0.5 + Math.random() * 1.5,
        revenueGrowth: (Math.random() - 0.3) * 50,
        profitGrowth: (Math.random() - 0.3) * 60
      },
      predictions: {
        nextDay: {
          price: basePrice * (1 + (Math.random() - 0.5) * 0.03),
          confidence: 60 + Math.random() * 30,
          direction: Math.random() > 0.5 ? 'UP' : 'DOWN'
        },
        nextWeek: {
          price: basePrice * (1 + (Math.random() - 0.5) * 0.1),
          confidence: 55 + Math.random() * 25,
          direction: Math.random() > 0.5 ? 'UP' : 'DOWN'
        },
        nextMonth: {
          price: basePrice * (1 + (Math.random() - 0.5) * 0.2),
          confidence: 45 + Math.random() * 25,
          direction: Math.random() > 0.5 ? 'UP' : 'DOWN'
        }
      }
    };

    data.dailyChange = data.currentPrice - data.previousClose;
    data.dailyChangePercent = (data.dailyChange / data.previousClose) * 100;

    setStockData(data);
  };

  if (!stockData) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading stock data...</p>
        </div>
      </div>
    );
  }

  const formatMarketCap = (value: number) => {
    if (value >= 1e12) return `₹${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `₹${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `₹${(value / 1e6).toFixed(2)}M`;
    return `₹${value.toLocaleString()}`;
  };

  const getRSILevel = (rsi: number) => {
    if (rsi > 70) return { level: 'Overbought', color: 'text-red-600' };
    if (rsi < 30) return { level: 'Oversold', color: 'text-green-600' };
    return { level: 'Neutral', color: 'text-gray-600' };
  };

  const getIndexColor = (index: string) => {
    switch (index) {
      case 'Nifty 50': return 'bg-blue-100 text-blue-800';
      case 'Nifty Next 50': return 'bg-green-100 text-green-800';
      case 'Nifty Midcap 100': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'technicals', label: 'Technical Analysis', icon: BarChart3 },
    { id: 'fundamentals', label: 'Fundamentals', icon: Building2 },
    { id: 'news', label: 'News & Analysis', icon: Globe }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 bg-white rounded-lg border border-gray-300 hover:border-gray-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <div>
              <div className="flex items-center space-x-3">
                <h1 className="text-2xl font-bold text-gray-900">{stockData.symbol}</h1>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getIndexColor(stockData.index)}`}>
                  {stockData.index}
                </span>
              </div>
              <p className="text-gray-600">{stockData.name}</p>
              <p className="text-sm text-gray-500">{stockData.sector} • {stockData.industry}</p>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Current Price</p>
                <p className="text-lg font-bold text-gray-900">₹{stockData.currentPrice.toFixed(2)}</p>
              </div>
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Daily Change</p>
                <p className={`text-lg font-bold ${stockData.dailyChangePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {stockData.dailyChangePercent >= 0 ? '+' : ''}{stockData.dailyChangePercent.toFixed(2)}%
                </p>
              </div>
              {stockData.dailyChangePercent >= 0 ? (
                <TrendingUp className="w-5 h-5 text-green-600" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-600" />
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Market Cap</p>
                <p className="text-lg font-bold text-blue-600">{formatMarketCap(stockData.marketCap)}</p>
              </div>
              <Building2 className="w-5 h-5 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">P/E Ratio</p>
                <p className="text-lg font-bold text-gray-900">{stockData.pe.toFixed(1)}</p>
              </div>
              <Activity className="w-5 h-5 text-purple-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">52W High</p>
                <p className="text-lg font-bold text-green-600">₹{stockData.fiftyTwoWeekHigh.toFixed(2)}</p>
              </div>
              <Target className="w-5 h-5 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Volume</p>
                <p className="text-lg font-bold text-gray-900">{(stockData.volume / 1000000).toFixed(2)}M</p>
              </div>
              <BarChart3 className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow border border-gray-200 mb-6">
          <div className="flex space-x-1 p-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Price Chart */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Price Chart (30 Days)</h3>
                <div className="flex space-x-2">
                  {['1D', '1W', '1M', '3M', '1Y'].map((tf) => (
                    <button
                      key={tf}
                      onClick={() => setTimeframe(tf as any)}
                      className={`px-3 py-1 text-xs font-medium rounded ${
                        timeframe === tf
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stockData.chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" stroke="#666" fontSize={12} />
                    <YAxis stroke="#666" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px'
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Key Stats */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Statistics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Previous Close</span>
                    <span className="font-medium">₹{stockData.previousClose.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Day High</span>
                    <span className="font-medium text-green-600">₹{stockData.dayHigh.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Day Low</span>
                    <span className="font-medium text-red-600">₹{stockData.dayLow.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">52W Low</span>
                    <span className="font-medium">₹{stockData.fiftyTwoWeekLow.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg Volume</span>
                    <span className="font-medium">{(stockData.avgVolume / 1000000).toFixed(2)}M</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">EPS</span>
                    <span className="font-medium">₹{stockData.eps.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Book Value</span>
                    <span className="font-medium">₹{stockData.bookValue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Dividend</span>
                    <span className="font-medium">₹{stockData.dividend.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Div Yield</span>
                    <span className="font-medium">{stockData.dividendYield.toFixed(2)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Beta</span>
                    <span className="font-medium">{stockData.beta.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'technicals' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Technical Indicators</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">RSI (14)</span>
                  <div className="text-right">
                    <span className="font-medium">{stockData.technicals.rsi.toFixed(1)}</span>
                    <div className={`text-xs ${getRSILevel(stockData.technicals.rsi).color}`}>
                      {getRSILevel(stockData.technicals.rsi).level}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">SMA 20</span>
                  <span className="font-medium">₹{stockData.technicals.sma20.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">SMA 50</span>
                  <span className="font-medium">₹{stockData.technicals.sma50.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">SMA 200</span>
                  <span className="font-medium">₹{stockData.technicals.sma200.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">MACD</span>
                  <span className={`font-medium ${stockData.technicals.macd >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {stockData.technicals.macd.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Support & Resistance</h3>
              <div className="space-y-4">
                <div className="p-3 bg-green-50 rounded border border-green-200">
                  <div className="flex items-center justify-between">
                    <span className="text-green-800 font-medium">Support Level</span>
                    <span className="text-green-600 font-bold">₹{stockData.technicals.support.toFixed(2)}</span>
                  </div>
                </div>
                <div className="p-3 bg-red-50 rounded border border-red-200">
                  <div className="flex items-center justify-between">
                    <span className="text-red-800 font-medium">Resistance Level</span>
                    <span className="text-red-600 font-bold">₹{stockData.technicals.resistance.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'fundamentals' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Ratios</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">ROE</span>
                  <span className="font-medium">{stockData.fundamentals.roe.toFixed(2)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ROIC</span>
                  <span className="font-medium">{stockData.fundamentals.roic.toFixed(2)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Debt to Equity</span>
                  <span className="font-medium">{stockData.fundamentals.debtToEquity.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Current Ratio</span>
                  <span className="font-medium">{stockData.fundamentals.currentRatio.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quick Ratio</span>
                  <span className="font-medium">{stockData.fundamentals.quickRatio.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Growth Metrics</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Revenue Growth</span>
                  <span className={`font-medium ${stockData.fundamentals.revenueGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {stockData.fundamentals.revenueGrowth >= 0 ? '+' : ''}{stockData.fundamentals.revenueGrowth.toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Profit Growth</span>
                  <span className={`font-medium ${stockData.fundamentals.profitGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {stockData.fundamentals.profitGrowth >= 0 ? '+' : ''}{stockData.fundamentals.profitGrowth.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'news' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent News & Analysis</h3>
            <div className="text-center py-8 text-gray-500">
              <Globe className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p>News and analysis for {stockData.symbol} will appear here</p>
              <p className="text-sm">Company announcements, analyst reports, and market news</p>
            </div>
          </div>
        )}

        {/* AI Predictions */}
        <div className="mt-6 bg-purple-50 rounded-lg border border-purple-200 p-6">
          <h3 className="text-lg font-semibold text-purple-900 mb-4">🤖 AI Price Predictions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { period: 'Next Day', data: stockData.predictions.nextDay },
              { period: 'Next Week', data: stockData.predictions.nextWeek },
              { period: 'Next Month', data: stockData.predictions.nextMonth }
            ].map(({ period, data }) => (
              <div key={period} className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{period}</span>
                  <div className="flex items-center space-x-2">
                    {data.direction === 'UP' ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${
                      data.direction === 'UP' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      ₹{data.price.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Confidence</span>
                  <span>{data.confidence.toFixed(0)}%</span>
                </div>
                <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full"
                    style={{ width: `${data.confidence}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}