import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  Trophy, 
  DollarSign, 
  Target,
  Calendar,
  ArrowLeft,
  BarChart3,
  PieChart,
  Activity,
  Star
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Position } from '../types/trading';

interface ProfitsPageProps {
  positions: Position[];
}

export function ProfitsPage({ positions }: ProfitsPageProps) {
  const navigate = useNavigate();
  const [timeframe, setTimeframe] = useState<'all' | '30d' | '7d'>('all');

  const profitablePositions = positions.filter(pos => pos.unrealizedPL > 0);
  const totalProfit = profitablePositions.reduce((sum, pos) => sum + pos.unrealizedPL, 0);
  const totalInvested = profitablePositions.reduce((sum, pos) => sum + (pos.entryPrice * pos.quantity), 0);
  const averageProfit = profitablePositions.length > 0 ? totalProfit / profitablePositions.length : 0;
  const profitMargin = totalInvested > 0 ? (totalProfit / totalInvested) * 100 : 0;

  // Top performers
  const topPerformers = [...profitablePositions]
    .sort((a, b) => b.unrealizedPLPercent - a.unrealizedPLPercent)
    .slice(0, 5);

  const biggestGainers = [...profitablePositions]
    .sort((a, b) => b.unrealizedPL - a.unrealizedPL)
    .slice(0, 5);

  // Generate performance chart data
  const performanceData = profitablePositions.map(pos => ({
    symbol: pos.symbol,
    profit: pos.unrealizedPL,
    profitPercent: pos.unrealizedPLPercent,
    invested: pos.entryPrice * pos.quantity,
    currentValue: pos.currentPrice * pos.quantity
  }));

  // Monthly performance (mock data)
  const monthlyPerformance = [
    { month: 'Jan', profit: 2500, positions: 3 },
    { month: 'Feb', profit: 1800, positions: 4 },
    { month: 'Mar', profit: 3200, positions: 5 },
    { month: 'Apr', profit: 2100, positions: 4 },
    { month: 'May', profit: 4500, positions: 6 },
    { month: 'Jun', profit: 3800, positions: 5 }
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
              <h1 className="text-2xl font-bold text-gray-900">Profits & Performance</h1>
              <p className="text-gray-600">Track your winning positions and overall performance</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {['all', '30d', '7d'].map((period) => (
              <button
                key={period}
                onClick={() => setTimeframe(period as any)}
                className={`px-3 py-1 text-sm font-medium rounded-lg transition-colors ${
                  timeframe === period
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {period === 'all' ? 'All Time' : period.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-gradient-to-r from-green-400 to-green-600 rounded-lg p-4 text-white shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-xs">Total Profits</p>
                <p className="text-2xl font-bold">₹{totalProfit.toLocaleString()}</p>
              </div>
              <Trophy className="w-6 h-6 text-green-200" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Winning Positions</p>
                <p className="text-2xl font-bold text-green-600">{profitablePositions.length}</p>
              </div>
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Average Profit</p>
                <p className="text-2xl font-bold text-gray-900">₹{averageProfit.toLocaleString()}</p>
              </div>
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Profit Margin</p>
                <p className="text-2xl font-bold text-purple-600">{profitMargin.toFixed(1)}%</p>
              </div>
              <Target className="w-6 h-6 text-purple-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Best Performer</p>
                <p className="text-lg font-bold text-yellow-600">
                  {topPerformers[0]?.symbol || 'None'}
                </p>
                <p className="text-xs text-yellow-600">
                  {topPerformers[0]?.unrealizedPLPercent.toFixed(1)}%
                </p>
              </div>
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        {/* Performance Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Monthly Performance */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Performance</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#666" fontSize={12} />
                  <YAxis stroke="#666" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                    formatter={(value) => [`₹${value}`, 'Profit']}
                  />
                  <Bar dataKey="profit" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Position Performance */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Position Profits Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData.slice(0, 8)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="symbol" stroke="#666" fontSize={12} />
                  <YAxis stroke="#666" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                    formatter={(value) => [`₹${value}`, 'Profit']}
                  />
                  <Line
                    type="monotone"
                    dataKey="profit"
                    stroke="#10B981"
                    strokeWidth={3}
                    dot={{ fill: '#10B981', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Top Performers and Biggest Gainers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Top Performers by % */}
          <div className="bg-white rounded-lg shadow border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">🏆 Top Performers by %</h3>
              <p className="text-sm text-gray-600">Best percentage gains</p>
            </div>
            <div className="divide-y divide-gray-200">
              {topPerformers.map((position, index) => (
                <div key={position.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                        <span className="text-yellow-700 font-bold text-xs">#{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{position.symbol}</h4>
                        <p className="text-sm text-gray-600">{position.quantity} units</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        +{position.unrealizedPLPercent.toFixed(2)}%
                      </div>
                      <div className="text-sm text-gray-600">
                        +₹{position.unrealizedPL.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Biggest Gainers by Amount */}
          <div className="bg-white rounded-lg shadow border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">💰 Biggest Gainers by Amount</h3>
              <p className="text-sm text-gray-600">Highest absolute profits</p>
            </div>
            <div className="divide-y divide-gray-200">
              {biggestGainers.map((position, index) => (
                <div key={position.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-700 font-bold text-xs">#{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{position.symbol}</h4>
                        <p className="text-sm text-gray-600">{position.quantity} units</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        +₹{position.unrealizedPL.toFixed(2)}
                      </div>
                      <div className="text-sm text-gray-600">
                        +{position.unrealizedPLPercent.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All Profitable Positions */}
        <div className="bg-white rounded-lg shadow border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">All Profitable Positions</h3>
          </div>
          
          {profitablePositions.length === 0 ? (
            <div className="p-12 text-center">
              <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Profitable Positions Yet</h3>
              <p className="text-gray-600">Keep trading to see your winning positions here!</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {profitablePositions.map((position) => (
                <div key={position.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-green-600" />
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">{position.symbol}</h4>
                        <div className="flex items-center space-x-3 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(position.entryDate).toLocaleDateString('en-IN')}</span>
                          </div>
                          <span>•</span>
                          <span>{position.quantity} units @ ₹{position.entryPrice.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-8">
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Current Value</p>
                        <p className="text-lg font-semibold text-gray-900">
                          ₹{(position.currentPrice * position.quantity).toLocaleString()}
                        </p>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Invested</p>
                        <p className="text-lg font-semibold text-gray-700">
                          ₹{(position.entryPrice * position.quantity).toLocaleString()}
                        </p>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Profit</p>
                        <div className="flex items-center space-x-1 text-green-600">
                          <TrendingUp className="w-4 h-4" />
                          <div>
                            <p className="text-lg font-bold">+₹{position.unrealizedPL.toFixed(2)}</p>
                            <p className="text-sm">+{position.unrealizedPLPercent.toFixed(2)}%</p>
                          </div>
                        </div>
                      </div>

                      {/* Profit Progress */}
                      <div className="text-right min-w-[100px]">
                        <p className="text-sm text-gray-500 mb-1">To 5% Target</p>
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ 
                              width: `${Math.min(100, (position.unrealizedPLPercent / 5) * 100)}%` 
                            }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {position.unrealizedPLPercent >= 5 
                            ? 'Target reached!' 
                            : `${(5 - position.unrealizedPLPercent).toFixed(1)}% to go`
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profit Summary */}
        {profitablePositions.length > 0 && (
          <div className="mt-6 bg-green-50 rounded-lg border border-green-200 p-6">
            <h3 className="text-lg font-semibold text-green-900 mb-4">🎯 Profit Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-green-700 text-sm">Total Invested (Profitable)</p>
                <p className="text-2xl font-bold text-green-900">₹{totalInvested.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-green-700 text-sm">Current Value</p>
                <p className="text-2xl font-bold text-green-900">₹{(totalInvested + totalProfit).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-green-700 text-sm">Total Profits</p>
                <p className="text-2xl font-bold text-green-600">₹{totalProfit.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-green-700 text-sm">Overall Return</p>
                <p className="text-2xl font-bold text-green-600">{profitMargin.toFixed(2)}%</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}