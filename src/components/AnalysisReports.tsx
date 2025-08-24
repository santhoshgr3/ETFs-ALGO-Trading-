import React, { useState } from 'react';
import { AnalysisData } from '../types/trading';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Target,
  Shield,
  Zap,
  Calendar,
  Download
} from 'lucide-react';

interface AnalysisReportsProps {
  etfs: any[];
  positions: any[];
}

export function AnalysisReports({ etfs, positions }: AnalysisReportsProps) {
  const [activeTab, setActiveTab] = useState<'technical' | 'performance' | 'risk' | 'forecast'>('technical');

  // Generate mock technical analysis data
  const generateTechnicalAnalysis = (): AnalysisData[] => {
    return etfs.map(etf => ({
      symbol: etf.symbol,
      technicalIndicators: {
        rsi: Math.random() * 100,
        sma20: etf.currentPrice * (0.98 + Math.random() * 0.04),
        sma50: etf.currentPrice * (0.96 + Math.random() * 0.08),
        volatility: Math.random() * 30,
        volume: etf.volume,
        support: etf.currentPrice * (0.95 + Math.random() * 0.03),
        resistance: etf.currentPrice * (1.02 + Math.random() * 0.06)
      },
      performance: {
        daily: etf.dailyChangePercent,
        weekly: (Math.random() - 0.5) * 10,
        monthly: (Math.random() - 0.5) * 20,
        ytd: (Math.random() - 0.5) * 40
      },
      recommendation: Math.random() > 0.6 ? 'BUY' : Math.random() > 0.3 ? 'HOLD' : 'SELL',
      confidence: Math.random() * 40 + 60
    }));
  };

  const technicalData = generateTechnicalAnalysis();

  const getRecommendationColor = (rec: string) => {
    switch (rec) {
      case 'BUY': return 'bg-green-100 text-green-800 border-green-200';
      case 'SELL': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const getRSILevel = (rsi: number) => {
    if (rsi > 70) return { level: 'Overbought', color: 'text-red-600' };
    if (rsi < 30) return { level: 'Oversold', color: 'text-green-600' };
    return { level: 'Neutral', color: 'text-gray-600' };
  };

  const tabs = [
    { id: 'technical', label: 'Technical Analysis', icon: BarChart3 },
    { id: 'performance', label: 'Performance', icon: TrendingUp },
    { id: 'risk', label: 'Risk Analysis', icon: Shield },
    { id: 'forecast', label: 'Forecast', icon: Zap }
  ];

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Analysis & Reports</h2>
          <button className="flex items-center px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Download className="w-4 h-4 mr-1" />
            Export
          </button>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex space-x-1 mt-4 bg-gray-100 p-1 rounded-lg">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="w-4 h-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {/* Technical Analysis Tab */}
        {activeTab === 'technical' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {technicalData.map(data => {
                const rsiInfo = getRSILevel(data.technicalIndicators.rsi);
                return (
                  <div key={data.symbol} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900">{data.symbol}</h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded border ${getRecommendationColor(data.recommendation)}`}>
                        {data.recommendation}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">RSI:</span>
                        <span className={`font-medium ${rsiInfo.color}`}>
                          {data.technicalIndicators.rsi.toFixed(1)} ({rsiInfo.level})
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600">SMA 20:</span>
                        <span className="font-medium">₹{data.technicalIndicators.sma20.toFixed(2)}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600">SMA 50:</span>
                        <span className="font-medium">₹{data.technicalIndicators.sma50.toFixed(2)}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600">Support:</span>
                        <span className="font-medium text-green-600">₹{data.technicalIndicators.support.toFixed(2)}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600">Resistance:</span>
                        <span className="font-medium text-red-600">₹{data.technicalIndicators.resistance.toFixed(2)}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600">Volatility:</span>
                        <span className="font-medium">{data.technicalIndicators.volatility.toFixed(1)}%</span>
                      </div>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">Confidence</span>
                        <span className="font-medium">{data.confidence.toFixed(0)}%</span>
                      </div>
                      <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{width: `${data.confidence}%`}}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Performance Tab */}
        {activeTab === 'performance' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {technicalData.filter(d => d.performance.daily > 0).length}
                </div>
                <div className="text-sm text-gray-600">Positive Today</div>
              </div>
              
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-600">
                  {technicalData.filter(d => d.performance.weekly > 0).length}
                </div>
                <div className="text-sm text-gray-600">Weekly Winners</div>
              </div>
              
              <div className="bg-purple-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {technicalData.filter(d => d.performance.monthly > 0).length}
                </div>
                <div className="text-sm text-gray-600">Monthly Gainers</div>
              </div>
              
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {Math.round(technicalData.reduce((sum, d) => sum + d.performance.ytd, 0) / technicalData.length)}%
                </div>
                <div className="text-sm text-gray-600">Avg YTD Return</div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium">ETF</th>
                    <th className="text-right py-3 px-4 font-medium">Daily</th>
                    <th className="text-right py-3 px-4 font-medium">Weekly</th>
                    <th className="text-right py-3 px-4 font-medium">Monthly</th>
                    <th className="text-right py-3 px-4 font-medium">YTD</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {technicalData.map(data => (
                    <tr key={data.symbol} className="hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{data.symbol}</td>
                      <td className={`py-3 px-4 text-right font-medium ${
                        data.performance.daily >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {data.performance.daily >= 0 ? '+' : ''}{data.performance.daily.toFixed(2)}%
                      </td>
                      <td className={`py-3 px-4 text-right font-medium ${
                        data.performance.weekly >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {data.performance.weekly >= 0 ? '+' : ''}{data.performance.weekly.toFixed(2)}%
                      </td>
                      <td className={`py-3 px-4 text-right font-medium ${
                        data.performance.monthly >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {data.performance.monthly >= 0 ? '+' : ''}{data.performance.monthly.toFixed(2)}%
                      </td>
                      <td className={`py-3 px-4 text-right font-medium ${
                        data.performance.ytd >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {data.performance.ytd >= 0 ? '+' : ''}{data.performance.ytd.toFixed(2)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Risk Analysis Tab */}
        {activeTab === 'risk' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-red-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Shield className="w-5 h-5 text-red-600" />
                  <h3 className="font-medium text-red-900">High Risk</h3>
                </div>
                <div className="space-y-2">
                  {technicalData
                    .filter(d => d.technicalIndicators.volatility > 20)
                    .map(etf => (
                      <div key={etf.symbol} className="flex justify-between text-sm">
                        <span>{etf.symbol}</span>
                        <span className="font-medium">{etf.technicalIndicators.volatility.toFixed(1)}%</span>
                      </div>
                    ))}
                </div>
              </div>

              <div className="bg-yellow-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Target className="w-5 h-5 text-yellow-600" />
                  <h3 className="font-medium text-yellow-900">Medium Risk</h3>
                </div>
                <div className="space-y-2">
                  {technicalData
                    .filter(d => d.technicalIndicators.volatility >= 10 && d.technicalIndicators.volatility <= 20)
                    .map(etf => (
                      <div key={etf.symbol} className="flex justify-between text-sm">
                        <span>{etf.symbol}</span>
                        <span className="font-medium">{etf.technicalIndicators.volatility.toFixed(1)}%</span>
                      </div>
                    ))}
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Activity className="w-5 h-5 text-green-600" />
                  <h3 className="font-medium text-green-900">Low Risk</h3>
                </div>
                <div className="space-y-2">
                  {technicalData
                    .filter(d => d.technicalIndicators.volatility < 10)
                    .map(etf => (
                      <div key={etf.symbol} className="flex justify-between text-sm">
                        <span>{etf.symbol}</span>
                        <span className="font-medium">{etf.technicalIndicators.volatility.toFixed(1)}%</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-4">Portfolio Risk Metrics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="text-gray-600">Portfolio Beta</div>
                  <div className="font-semibold text-lg">0.85</div>
                </div>
                <div>
                  <div className="text-gray-600">Sharpe Ratio</div>
                  <div className="font-semibold text-lg">1.2</div>
                </div>
                <div>
                  <div className="text-gray-600">Max Drawdown</div>
                  <div className="font-semibold text-lg text-red-600">-8.5%</div>
                </div>
                <div>
                  <div className="text-gray-600">VaR (95%)</div>
                  <div className="font-semibold text-lg text-red-600">-5.2%</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Forecast Tab */}
        {activeTab === 'forecast' && (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Calendar className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-medium text-blue-900">Next Day Forecast</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Expected Movers</h4>
                  <div className="space-y-3">
                    {technicalData.slice(0, 3).map(etf => (
                      <div key={etf.symbol} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          <span className="font-medium">{etf.symbol}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-green-600 font-medium">+2.5%</div>
                          <div className="text-xs text-gray-500">High confidence</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Potential Risks</h4>
                  <div className="space-y-3">
                    {technicalData.slice(3, 5).map(etf => (
                      <div key={etf.symbol} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <TrendingDown className="w-4 h-4 text-red-600" />
                          <span className="font-medium">{etf.symbol}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-red-600 font-medium">-1.8%</div>
                          <div className="text-xs text-gray-500">Medium confidence</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-6">
              <h3 className="text-lg font-medium text-purple-900 mb-4">Market Sentiment Analysis</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-1">68%</div>
                  <div className="text-sm text-gray-600">Positive News</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-600 mb-1">22%</div>
                  <div className="text-sm text-gray-600">Neutral</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-1">10%</div>
                  <div className="text-sm text-gray-600">Negative</div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-white rounded border border-purple-200">
                <div className="text-sm text-gray-700">
                  <strong>Key Headlines:</strong> RBI maintains repo rate, Banking sector shows strong Q4 results, 
                  Nifty 50 technical outlook remains bullish with resistance at 18,500 levels.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}