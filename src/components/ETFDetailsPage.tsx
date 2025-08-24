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
  CandlestickChart,
  ReferenceLine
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
  AlertTriangle
} from 'lucide-react';
import { ETFDetailData, CandleData } from '../types/trading';
import { BASE_PRICES, ETF_NAMES } from '../data/etfData';

export function ETFDetailsPage() {
  const { symbol } = useParams<{ symbol: string }>();
  const navigate = useNavigate();
  const [etfData, setEtfData] = useState<ETFDetailData | null>(null);
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '3M' | '1Y'>('1M');
  const [chartType, setChartType] = useState<'line' | 'candle'>('candle');

  useEffect(() => {
    if (symbol) {
      generateETFDetailData(symbol);
    }
  }, [symbol]);

  const generateETFDetailData = (etfSymbol: string) => {
    const basePrice = BASE_PRICES[etfSymbol] || 100;
    const candleData = generateCandleData(basePrice, 30);
    
    const data: ETFDetailData = {
      symbol: etfSymbol,
      name: ETF_NAMES[etfSymbol] || etfSymbol,
      currentPrice: candleData[candleData.length - 1].close,
      previousClose: candleData[candleData.length - 2].close,
      dailyChange: candleData[candleData.length - 1].close - candleData[candleData.length - 2].close,
      dailyChangePercent: ((candleData[candleData.length - 1].close - candleData[candleData.length - 2].close) / candleData[candleData.length - 2].close) * 100,
      volume: Math.floor(Math.random() * 1000000) + 500000,
      marketCap: basePrice * 10000000,
      peRatio: 15 + Math.random() * 10,
      dividend: 2 + Math.random() * 3,
      beta: 0.8 + Math.random() * 0.4,
      fiftyTwoWeekHigh: Math.max(...candleData.map(d => d.high)) * 1.05,
      fiftyTwoWeekLow: Math.min(...candleData.map(d => d.low)) * 0.95,
      candleData,
      technicalIndicators: {
        rsi: Math.random() * 100,
        sma20: basePrice * (0.98 + Math.random() * 0.04),
        sma50: basePrice * (0.96 + Math.random() * 0.08),
        sma200: basePrice * (0.92 + Math.random() * 0.16),
        macd: (Math.random() - 0.5) * 2,
        bollingerBands: {
          upper: basePrice * 1.02,
          middle: basePrice,
          lower: basePrice * 0.98
        }
      },
      predictions: {
        nextDay: {
          price: basePrice * (1 + (Math.random() - 0.5) * 0.02),
          confidence: 65 + Math.random() * 25,
          direction: Math.random() > 0.5 ? 'UP' : 'DOWN'
        },
        nextWeek: {
          price: basePrice * (1 + (Math.random() - 0.5) * 0.08),
          confidence: 55 + Math.random() * 25,
          direction: Math.random() > 0.5 ? 'UP' : 'DOWN'
        },
        nextMonth: {
          price: basePrice * (1 + (Math.random() - 0.5) * 0.15),
          confidence: 45 + Math.random() * 25,
          direction: Math.random() > 0.5 ? 'UP' : 'DOWN'
        }
      }
    };

    setEtfData(data);
  };

  const generateCandleData = (basePrice: number, days: number): CandleData[] => {
    const data: CandleData[] = [];
    let currentPrice = basePrice;

    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(date.getDate() - (days - i));
      
      const volatility = 0.02;
      const change = (Math.random() - 0.5) * volatility;
      const open = currentPrice;
      const close = currentPrice * (1 + change);
      const high = Math.max(open, close) * (1 + Math.random() * 0.015);
      const low = Math.min(open, close) * (1 - Math.random() * 0.015);
      
      data.push({
        date: date.toISOString().split('T')[0],
        open: parseFloat(open.toFixed(2)),
        high: parseFloat(high.toFixed(2)),
        low: parseFloat(low.toFixed(2)),
        close: parseFloat(close.toFixed(2)),
        volume: Math.floor(Math.random() * 500000) + 100000
      });

      currentPrice = close;
    }

    return data;
  };

  const CustomCandlestick = ({ payload }: any) => {
    if (!payload || !payload.length) return null;
    
    const data = payload[0].payload;
    const isPositive = data.close >= data.open;
    
    return (
      <g>
        <rect
          x={payload[0].coordinate.x - 3}
          y={Math.min(data.open, data.close)}
          width={6}
          height={Math.abs(data.close - data.open)}
          fill={isPositive ? '#10B981' : '#EF4444'}
        />
        <line
          x1={payload[0].coordinate.x}
          y1={data.high}
          x2={payload[0].coordinate.x}
          y2={data.low}
          stroke={isPositive ? '#10B981' : '#EF4444'}
          strokeWidth={1}
        />
      </g>
    );
  };

  if (!etfData) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading ETF data...</p>
        </div>
      </div>
    );
  }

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
              <h1 className="text-2xl font-bold text-gray-900">{etfData.symbol}</h1>
              <p className="text-gray-600">{etfData.name}</p>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Current Price</p>
                <p className="text-lg font-bold text-gray-900">₹{etfData.currentPrice.toFixed(2)}</p>
              </div>
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Daily Change</p>
                <p className={`text-lg font-bold ${etfData.dailyChangePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {etfData.dailyChangePercent >= 0 ? '+' : ''}{etfData.dailyChangePercent.toFixed(2)}%
                </p>
              </div>
              {etfData.dailyChangePercent >= 0 ? (
                <TrendingUp className="w-5 h-5 text-green-600" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-600" />
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Volume</p>
                <p className="text-lg font-bold text-gray-900">{(etfData.volume / 1000).toFixed(0)}K</p>
              </div>
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">P/E Ratio</p>
                <p className="text-lg font-bold text-gray-900">{etfData.peRatio.toFixed(1)}</p>
              </div>
              <Activity className="w-5 h-5 text-purple-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">52W High</p>
                <p className="text-lg font-bold text-green-600">₹{etfData.fiftyTwoWeekHigh.toFixed(2)}</p>
              </div>
              <Target className="w-5 h-5 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">52W Low</p>
                <p className="text-lg font-bold text-red-600">₹{etfData.fiftyTwoWeekLow.toFixed(2)}</p>
              </div>
              <Target className="w-5 h-5 text-red-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Price Chart</h2>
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

              <div className="flex space-x-2 mb-4">
                <button
                  onClick={() => setChartType('candle')}
                  className={`px-3 py-1 text-xs font-medium rounded ${
                    chartType === 'candle'
                      ? 'bg-green-100 text-green-700 border border-green-300'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Candlestick
                </button>
                <button
                  onClick={() => setChartType('line')}
                  className={`px-3 py-1 text-xs font-medium rounded ${
                    chartType === 'line'
                      ? 'bg-blue-100 text-blue-700 border border-blue-300'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Line Chart
                </button>
              </div>

              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  {chartType === 'line' ? (
                    <LineChart data={etfData.candleData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="date" stroke="#666" fontSize={12} />
                      <YAxis stroke="#666" fontSize={12} domain={['dataMin - 2', 'dataMax + 2']} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px'
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="close"
                        stroke="#3B82F6"
                        strokeWidth={2}
                        dot={false}
                      />
                      <ReferenceLine
                        y={etfData.technicalIndicators.sma20}
                        stroke="#10B981"
                        strokeDasharray="5 5"
                        label="SMA 20"
                      />
                      <ReferenceLine
                        y={etfData.technicalIndicators.sma50}
                        stroke="#F59E0B"
                        strokeDasharray="5 5"
                        label="SMA 50"
                      />
                    </LineChart>
                  ) : (
                    <LineChart data={etfData.candleData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="date" stroke="#666" fontSize={12} />
                      <YAxis stroke="#666" fontSize={12} domain={['dataMin - 2', 'dataMax + 2']} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px'
                        }}
                        content={({ active, payload, label }) => {
                          if (active && payload && payload.length) {
                            const data = payload[0].payload;
                            return (
                              <div className="bg-white p-3 border border-gray-200 rounded shadow-lg">
                                <p className="text-sm font-medium mb-2">{label}</p>
                                <div className="space-y-1 text-xs">
                                  <div className="flex justify-between">
                                    <span>Open:</span>
                                    <span>₹{data.open}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>High:</span>
                                    <span>₹{data.high}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Low:</span>
                                    <span>₹{data.low}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Close:</span>
                                    <span>₹{data.close}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Volume:</span>
                                    <span>{(data.volume / 1000).toFixed(0)}K</span>
                                  </div>
                                </div>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Line type="monotone" dataKey="high" stroke="#10B981" strokeWidth={1} dot={false} />
                      <Line type="monotone" dataKey="low" stroke="#EF4444" strokeWidth={1} dot={false} />
                      <Line type="monotone" dataKey="close" stroke="#3B82F6" strokeWidth={2} dot={false} />
                    </LineChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Technical Indicators & Predictions */}
          <div className="space-y-6">
            {/* Technical Indicators */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Technical Indicators</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">RSI</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">{etfData.technicalIndicators.rsi.toFixed(1)}</span>
                    <div className={`px-2 py-1 text-xs rounded ${
                      etfData.technicalIndicators.rsi > 70 ? 'bg-red-100 text-red-800' :
                      etfData.technicalIndicators.rsi < 30 ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {etfData.technicalIndicators.rsi > 70 ? 'Overbought' :
                       etfData.technicalIndicators.rsi < 30 ? 'Oversold' : 'Neutral'}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">SMA 20</span>
                  <span className="text-sm font-medium">₹{etfData.technicalIndicators.sma20.toFixed(2)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">SMA 50</span>
                  <span className="text-sm font-medium">₹{etfData.technicalIndicators.sma50.toFixed(2)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">MACD</span>
                  <span className={`text-sm font-medium ${etfData.technicalIndicators.macd >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {etfData.technicalIndicators.macd.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Predictions */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Predictions</h3>
              <div className="space-y-4">
                {[
                  { period: 'Next Day', data: etfData.predictions.nextDay },
                  { period: 'Next Week', data: etfData.predictions.nextWeek },
                  { period: 'Next Month', data: etfData.predictions.nextMonth }
                ].map(({ period, data }) => (
                  <div key={period} className="p-3 bg-gray-50 rounded-lg">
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
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${data.confidence}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trading Signals */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Trading Signals</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-2 bg-green-50 rounded border border-green-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-sm font-medium text-green-800">Support Level</span>
                  </div>
                  <span className="text-sm font-medium text-green-600">
                    ₹{etfData.technicalIndicators.bollingerBands.lower.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between p-2 bg-red-50 rounded border border-red-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                    <span className="text-sm font-medium text-red-800">Resistance Level</span>
                  </div>
                  <span className="text-sm font-medium text-red-600">
                    ₹{etfData.technicalIndicators.bollingerBands.upper.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center justify-between p-2 bg-blue-50 rounded border border-blue-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-sm font-medium text-blue-800">Target Price</span>
                  </div>
                  <span className="text-sm font-medium text-blue-600">
                    ₹{(etfData.currentPrice * 1.05).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}