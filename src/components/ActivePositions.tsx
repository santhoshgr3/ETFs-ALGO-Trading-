import React from 'react';
import { Position } from '../types/trading';
import { Calendar, TrendingUp, TrendingDown } from 'lucide-react';

interface ActivePositionsProps {
  positions: Position[];
}

export function ActivePositions({ positions }: ActivePositionsProps) {
  const totalValue = positions.reduce((sum, pos) => sum + (pos.currentPrice * pos.quantity), 0);
  const totalPL = positions.reduce((sum, pos) => sum + pos.unrealizedPL, 0);

  if (positions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Active Buys</h2>
        </div>
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Positions</h3>
          <p className="text-gray-600">Start trading to see your active positions here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Active Buys</h2>
          <div className="text-right">
            <div className="text-sm font-semibold text-gray-900">₹{totalValue.toFixed(2)}</div>
            <div className={`text-xs font-medium ${
              totalPL >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {totalPL >= 0 ? '+' : ''}₹{totalPL.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
      
      <div className="divide-y divide-gray-200">
        {positions.map((position) => (
          <div key={position.id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-700 font-semibold text-sm">
                        {position.symbol.substring(0, 2)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{position.symbol}</h3>
                    <div className="flex items-center space-x-2 text-xs text-gray-600">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(position.entryDate).toLocaleDateString('en-IN')}</span>
                      <span>•</span>
                      <span>{position.quantity} units</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm">
                <div className="text-right">
                  <div className="text-xs text-gray-500">Entry</div>
                  <div className="font-semibold text-gray-900">₹{position.entryPrice.toFixed(2)}</div>
                  <div className="text-xs text-gray-500">{position.quantity} units</div>
                </div>
                
                <div className="text-right">
                  <div className="text-xs text-gray-500">Current</div>
                  <div className="font-semibold text-gray-900">₹{position.currentPrice.toFixed(2)}</div>
                  <div className="text-xs text-gray-500">₹{(position.quantity * position.currentPrice).toFixed(0)} total</div>
                </div>
                
                <div className="text-right">
                  <div className="text-xs text-gray-500">Target</div>
                  <div className="font-semibold text-green-600">₹{(position.entryPrice * 1.05).toFixed(2)}</div>
                  <div className="text-xs text-gray-500">+5% auto sell</div>
                </div>
                
                <div className="text-right">
                  <div className={`flex items-center space-x-1 font-semibold ${
                    position.unrealizedPLPercent >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {position.unrealizedPLPercent >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span>{position.unrealizedPLPercent.toFixed(2)}%</span>
                  </div>
                  <div className={`text-xs ${
                    position.unrealizedPL >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {position.unrealizedPL >= 0 ? '+' : ''}₹{position.unrealizedPL.toFixed(2)}
                  </div>
                </div>

                {position.alertTriggered && (
                  <div className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-medium">
                    Alert Sent
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}