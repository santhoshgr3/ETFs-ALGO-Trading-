import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Search, 
  Filter,
  ArrowLeft,
  Target,
  Activity,
  DollarSign
} from 'lucide-react';
import { Position } from '../types/trading';

interface ActivePositionsPageProps {
  positions: Position[];
}

export function ActivePositionsPage({ positions }: ActivePositionsPageProps) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'symbol' | 'profit' | 'date' | 'value'>('profit');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const filteredPositions = positions
    .filter(pos => 
      pos.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pos.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let aVal, bVal;
      
      switch (sortBy) {
        case 'profit':
          aVal = a.unrealizedPL;
          bVal = b.unrealizedPL;
          break;
        case 'date':
          aVal = new Date(a.entryDate).getTime();
          bVal = new Date(b.entryDate).getTime();
          break;
        case 'value':
          aVal = a.currentPrice * a.quantity;
          bVal = b.currentPrice * b.quantity;
          break;
        default:
          aVal = a.symbol;
          bVal = b.symbol;
      }

      if (typeof aVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal as string) : (bVal as string).localeCompare(aVal);
      }
      
      return sortOrder === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });

  const totalValue = positions.reduce((sum, pos) => sum + (pos.currentPrice * pos.quantity), 0);
  const totalPL = positions.reduce((sum, pos) => sum + pos.unrealizedPL, 0);
  const totalPLPercent = totalValue > 0 ? (totalPL / (totalValue - totalPL)) * 100 : 0;
  const winningPositions = positions.filter(pos => pos.unrealizedPL > 0);
  const losingPositions = positions.filter(pos => pos.unrealizedPL < 0);

  const handleSort = (field: 'symbol' | 'profit' | 'date' | 'value') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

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
              <h1 className="text-2xl font-bold text-gray-900">Active Positions</h1>
              <p className="text-gray-600">All your current holdings and investments</p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Total Positions</p>
                <p className="text-2xl font-bold text-gray-900">{positions.length}</p>
              </div>
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Total Value</p>
                <p className="text-2xl font-bold text-gray-900">₹{totalValue.toLocaleString()}</p>
              </div>
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Total P&L</p>
                <p className={`text-2xl font-bold ${totalPL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {totalPL >= 0 ? '+' : ''}₹{totalPL.toLocaleString()}
                </p>
              </div>
              {totalPL >= 0 ? (
                <TrendingUp className="w-6 h-6 text-green-600" />
              ) : (
                <TrendingDown className="w-6 h-6 text-red-600" />
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Winners</p>
                <p className="text-2xl font-bold text-green-600">{winningPositions.length}</p>
              </div>
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Losers</p>
                <p className="text-2xl font-bold text-red-600">{losingPositions.length}</p>
              </div>
              <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        {/* Search and Sort */}
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search positions by symbol or name..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div className="flex space-x-2">
              {[
                { key: 'profit', label: 'P&L' },
                { key: 'value', label: 'Value' },
                { key: 'symbol', label: 'Symbol' },
                { key: 'date', label: 'Date' }
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => handleSort(key as any)}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                    sortBy === key 
                      ? 'bg-blue-100 text-blue-700 border border-blue-300' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {label} {sortBy === key && (sortOrder === 'asc' ? '↑' : '↓')}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Positions List */}
        <div className="bg-white rounded-lg shadow border border-gray-200">
          {filteredPositions.length === 0 ? (
            <div className="p-12 text-center">
              <Activity className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Positions</h3>
              <p className="text-gray-600">Start trading to see your positions here</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredPositions.map((position) => (
                <div key={position.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        position.unrealizedPL >= 0 ? 'bg-green-100' : 'bg-red-100'
                      }`}>
                        <span className={`font-bold text-sm ${
                          position.unrealizedPL >= 0 ? 'text-green-700' : 'text-red-700'
                        }`}>
                          {position.symbol.substring(0, 3)}
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{position.symbol}</h3>
                        <div className="flex items-center space-x-3 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(position.entryDate).toLocaleDateString('en-IN')}</span>
                          </div>
                          <span>•</span>
                          <span>{position.quantity} units</span>
                          <span>•</span>
                          <span>Entry: ₹{position.entryPrice.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-8">
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Current Price</p>
                        <p className="text-lg font-semibold text-gray-900">₹{position.currentPrice.toFixed(2)}</p>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Position Value</p>
                        <p className="text-lg font-semibold text-gray-900">
                          ₹{(position.currentPrice * position.quantity).toLocaleString()}
                        </p>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Target (5%)</p>
                        <div className="flex items-center space-x-1">
                          <Target className="w-4 h-4 text-green-600" />
                          <p className="text-lg font-semibold text-green-600">
                            ₹{(position.entryPrice * 1.05).toFixed(2)}
                          </p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Unrealized P&L</p>
                        <div className={`flex items-center space-x-1 ${
                          position.unrealizedPL >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {position.unrealizedPL >= 0 ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          <div>
                            <p className="text-lg font-bold">
                              {position.unrealizedPL >= 0 ? '+' : ''}₹{position.unrealizedPL.toFixed(2)}
                            </p>
                            <p className="text-sm">
                              ({position.unrealizedPL >= 0 ? '+' : ''}{position.unrealizedPLPercent.toFixed(2)}%)
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Progress to Target */}
                      <div className="text-right min-w-[100px]">
                        <p className="text-sm text-gray-500 mb-1">To Target</p>
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              position.unrealizedPLPercent >= 5
                                ? 'bg-green-500'
                                : position.unrealizedPLPercent >= 0
                                ? 'bg-yellow-500'
                                : 'bg-red-500'
                            }`}
                            style={{ 
                              width: `${Math.min(100, Math.max(0, ((position.unrealizedPLPercent + 10) / 15) * 100))}%` 
                            }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {Math.max(0, 5 - position.unrealizedPLPercent).toFixed(1)}% to go
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary Footer */}
        {positions.length > 0 && (
          <div className="mt-6 bg-blue-50 rounded-lg border border-blue-200 p-4">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">Portfolio Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-blue-700">Total Investment</p>
                  <p className="text-xl font-bold text-blue-900">₹{(totalValue - totalPL).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-blue-700">Current Value</p>
                  <p className="text-xl font-bold text-blue-900">₹{totalValue.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-blue-700">Total Returns</p>
                  <p className={`text-xl font-bold ${totalPL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {totalPL >= 0 ? '+' : ''}₹{totalPL.toLocaleString()} ({totalPLPercent.toFixed(2)}%)
                  </p>
                </div>
                <div>
                  <p className="text-blue-700">Win Rate</p>
                  <p className="text-xl font-bold text-blue-900">
                    {((winningPositions.length / positions.length) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}