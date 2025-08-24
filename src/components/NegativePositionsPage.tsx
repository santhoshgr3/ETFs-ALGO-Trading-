import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingDown, 
  AlertTriangle, 
  Bell, 
  Search, 
  ArrowLeft,
  Activity,
  Target,
  Calendar
} from 'lucide-react';
import { Position } from '../types/trading';

interface NegativePositionsPageProps {
  positions: Position[];
  lossThreshold: number;
  onTriggerAlert: (position: Position) => void;
}

export function NegativePositionsPage({ positions, lossThreshold, onTriggerAlert }: NegativePositionsPageProps) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'loss' | 'symbol' | 'date' | 'value'>('loss');

  const negativePositions = positions
    .filter(pos => pos.unrealizedPL < 0)
    .filter(pos => 
      searchTerm === '' || 
      pos.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pos.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'loss':
          return a.unrealizedPL - b.unrealizedPL; // Most negative first
        case 'symbol':
          return a.symbol.localeCompare(b.symbol);
        case 'date':
          return new Date(b.entryDate).getTime() - new Date(a.entryDate).getTime();
        case 'value':
          return (b.currentPrice * b.quantity) - (a.currentPrice * a.quantity);
        default:
          return 0;
      }
    });

  const criticalPositions = negativePositions.filter(pos => pos.unrealizedPLPercent <= -lossThreshold);
  const totalLoss = negativePositions.reduce((sum, pos) => sum + pos.unrealizedPL, 0);
  const totalValue = negativePositions.reduce((sum, pos) => sum + (pos.currentPrice * pos.quantity), 0);
  const averageLoss = negativePositions.length > 0 ? totalLoss / negativePositions.length : 0;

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
              <h1 className="text-2xl font-bold text-gray-900">Negative Positions</h1>
              <p className="text-gray-600">Positions below break-even requiring attention</p>
            </div>
          </div>
        </div>

        {/* Alert Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-red-700">Losing Positions</p>
                <p className="text-2xl font-bold text-red-600">{negativePositions.length}</p>
              </div>
              <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
          </div>

          <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-orange-700">Critical Alerts</p>
                <p className="text-2xl font-bold text-orange-600">{criticalPositions.length}</p>
                <p className="text-xs text-orange-600">Below {lossThreshold}% threshold</p>
              </div>
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-700">Total Unrealized Loss</p>
                <p className="text-2xl font-bold text-red-600">₹{Math.abs(totalLoss).toLocaleString()}</p>
              </div>
              <Activity className="w-6 h-6 text-gray-600" />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-700">Average Loss</p>
                <p className="text-2xl font-bold text-red-600">₹{Math.abs(averageLoss).toLocaleString()}</p>
              </div>
              <TrendingDown className="w-6 h-6 text-gray-600" />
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
                placeholder="Search negative positions..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            
            <div className="flex space-x-2">
              {[
                { key: 'loss', label: 'Loss Amount' },
                { key: 'symbol', label: 'Symbol' },
                { key: 'date', label: 'Date' },
                { key: 'value', label: 'Value' }
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setSortBy(key as any)}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                    sortBy === key 
                      ? 'bg-red-100 text-red-700 border border-red-300' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Risk Assessment */}
        {criticalPositions.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-6 h-6 text-red-600 mt-0.5" />
              <div>
                <h3 className="text-lg font-medium text-red-800 mb-2">⚠️ Risk Alert</h3>
                <p className="text-red-700 mb-3">
                  You have <strong>{criticalPositions.length}</strong> position{criticalPositions.length > 1 ? 's' : ''} 
                  that have dropped more than {lossThreshold}% below your entry price.
                </p>
                <div className="text-sm text-red-600">
                  <p>• Consider reviewing these positions for potential stop-loss execution</p>
                  <p>• Evaluate if dollar-cost averaging is appropriate</p>
                  <p>• Monitor news and technical indicators for recovery signs</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Positions List */}
        <div className="bg-white rounded-lg shadow border border-gray-200">
          {negativePositions.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingDown className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">All Positions Healthy! 🎉</h3>
              <p className="text-gray-600">No positions are currently below their entry price</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {negativePositions.map((position) => {
                const isCritical = position.unrealizedPLPercent <= -lossThreshold;
                
                return (
                  <div 
                    key={position.id} 
                    className={`p-6 transition-colors ${
                      isCritical ? 'bg-red-50 hover:bg-red-100' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          isCritical ? 'bg-red-200' : 'bg-red-100'
                        }`}>
                          {isCritical ? (
                            <AlertTriangle className="w-6 h-6 text-red-700" />
                          ) : (
                            <TrendingDown className="w-6 h-6 text-red-600" />
                          )}
                        </div>
                        
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="text-lg font-semibold text-gray-900">{position.symbol}</h3>
                            {isCritical && (
                              <span className="bg-red-200 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
                                CRITICAL
                              </span>
                            )}
                          </div>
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
                          <p className="text-xs text-gray-500">
                            {((position.currentPrice - position.entryPrice) / position.entryPrice * 100).toFixed(1)}% from entry
                          </p>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Position Value</p>
                          <p className="text-lg font-semibold text-gray-900">
                            ₹{(position.currentPrice * position.quantity).toLocaleString()}
                          </p>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Stop Loss Level</p>
                          <div className="flex items-center space-x-1">
                            <Target className="w-4 h-4 text-orange-600" />
                            <p className="text-lg font-semibold text-orange-600">
                              ₹{(position.entryPrice * (1 - lossThreshold / 100)).toFixed(2)}
                            </p>
                          </div>
                          <p className="text-xs text-orange-600">
                            -{lossThreshold}% threshold
                          </p>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Unrealized Loss</p>
                          <div className="flex items-center space-x-1 text-red-600">
                            <TrendingDown className="w-4 h-4" />
                            <div>
                              <p className="text-lg font-bold">
                                -₹{Math.abs(position.unrealizedPL).toFixed(2)}
                              </p>
                              <p className="text-sm">
                                ({position.unrealizedPLPercent.toFixed(2)}%)
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Alert Button */}
                        <div className="text-right">
                          <button
                            onClick={() => onTriggerAlert(position)}
                            disabled={position.alertTriggered}
                            className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                              position.alertTriggered
                                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                : isCritical
                                ? 'bg-red-600 text-white hover:bg-red-700'
                                : 'bg-orange-600 text-white hover:bg-orange-700'
                            }`}
                          >
                            <Bell className="w-4 h-4 mr-1" />
                            {position.alertTriggered ? 'Alert Sent' : 'Send Alert'}
                          </button>
                          
                          {isCritical && (
                            <p className="text-xs text-red-600 mt-1 text-center">
                              Consider stop loss
                            </p>
                          )}
                        </div>

                        {/* Loss Severity Indicator */}
                        <div className="text-right min-w-[80px]">
                          <p className="text-sm text-gray-500 mb-1">Severity</p>
                          <div className="w-16 bg-gray-200 rounded-full h-3">
                            <div
                              className={`h-3 rounded-full ${
                                Math.abs(position.unrealizedPLPercent) > 5
                                  ? 'bg-red-500'
                                  : Math.abs(position.unrealizedPLPercent) > 2
                                  ? 'bg-orange-500'
                                  : 'bg-yellow-500'
                              }`}
                              style={{ 
                                width: `${Math.min(100, Math.abs(position.unrealizedPLPercent) * 10)}%` 
                              }}
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {Math.abs(position.unrealizedPLPercent) > 5 
                              ? 'High' 
                              : Math.abs(position.unrealizedPLPercent) > 2 
                              ? 'Medium' 
                              : 'Low'
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Action Recommendations */}
        {negativePositions.length > 0 && (
          <div className="mt-6 bg-blue-50 rounded-lg border border-blue-200 p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">💡 Recommended Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <h4 className="font-medium text-blue-900 mb-2">Review & Analyze</h4>
                <p className="text-sm text-blue-800">
                  Check recent news and technical indicators for each losing position to understand the decline.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <h4 className="font-medium text-blue-900 mb-2">Consider Dollar Cost Averaging</h4>
                <p className="text-sm text-blue-800">
                  If fundamentals remain strong, consider averaging down on quality positions.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <h4 className="font-medium text-blue-900 mb-2">Set Stop Loss</h4>
                <p className="text-sm text-blue-800">
                  Implement stop-loss orders to limit further downside on high-risk positions.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}