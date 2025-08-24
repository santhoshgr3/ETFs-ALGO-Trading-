import React from 'react';
import { Position } from '../types/trading';
import { AlertTriangle, Bell, TrendingDown } from 'lucide-react';

interface NegativePositionsProps {
  positions: Position[];
  lossThreshold: number;
  onTriggerAlert: (position: Position) => void;
}

export function NegativePositions({ positions, lossThreshold, onTriggerAlert }: NegativePositionsProps) {
  const negativePositions = positions.filter(pos => pos.unrealizedPLPercent <= -lossThreshold);

  if (negativePositions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Negatives</h2>
        </div>
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingDown className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">All Positions Healthy</h3>
          <p className="text-gray-600">No positions below {lossThreshold}% threshold</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Negatives</h2>
          <div className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
            {negativePositions.length} Alert{negativePositions.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>
      
      <div className="divide-y divide-gray-200">
        {negativePositions.map((position) => (
          <div key={position.id} className="p-6 bg-red-50 hover:bg-red-100 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-red-200 rounded-full flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-red-700" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{position.symbol}</h3>
                    <p className="text-xs text-gray-600 truncate max-w-xs">{position.name}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm">
                <div className="text-right">
                  <div className="text-xs text-gray-500">Entry</div>
                  <div className="font-semibold text-gray-900">₹{position.entryPrice.toFixed(2)}</div>
                </div>
                
                <div className="text-right">
                  <div className="text-xs text-gray-500">Current</div>
                  <div className="font-semibold text-gray-900">₹{position.currentPrice.toFixed(2)}</div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-1 font-semibold text-red-600">
                    <TrendingDown className="w-4 h-4" />
                    <span>{position.unrealizedPLPercent.toFixed(2)}%</span>
                  </div>
                  <div className="text-xs text-red-600">
                    -₹{Math.abs(position.unrealizedPL).toFixed(2)}
                  </div>
                </div>
                
                <button
                  onClick={() => onTriggerAlert(position)}
                  disabled={position.alertTriggered}
                  className={`inline-flex items-center px-3 py-1 rounded text-xs font-medium ${
                    position.alertTriggered
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-red-600 text-white hover:bg-red-700'
                  }`}
                >
                  <Bell className="w-3 h-3 mr-1" />
                  {position.alertTriggered ? 'Sent' : 'Alert'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}