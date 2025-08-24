import React from 'react';
import { TradingConfig } from '../types/trading';
import { Settings, TrendingUp, TrendingDown, AlertTriangle, Target } from 'lucide-react';

interface QuickTradeControlsProps {
  config: TradingConfig;
  onUpdateConfig: (config: TradingConfig) => void;
  onOpenSettings: () => void;
}

export function QuickTradeControls({ config, onUpdateConfig, onOpenSettings }: QuickTradeControlsProps) {
  const handlePercentageChange = (field: keyof TradingConfig, value: number) => {
    onUpdateConfig({
      ...config,
      [field]: value
    });
  };

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Quick Trading Controls</h2>
        <button
          onClick={onOpenSettings}
          className="flex items-center px-3 py-1 text-sm text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <Settings className="w-4 h-4 mr-1" />
          Advanced Settings
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Buy Threshold */}
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-center space-x-2 mb-3">
            <TrendingDown className="w-5 h-5 text-blue-600" />
            <h3 className="text-sm font-medium text-blue-900">Buy Threshold</h3>
          </div>
          
          <div className="mb-2">
            <div className="flex items-center space-x-2">
              <input
                type="number"
                step="0.1"
                min="0.1"
                max="10"
                value={config.buyThreshold}
                onChange={(e) => handlePercentageChange('buyThreshold', Number(e.target.value))}
                className="w-16 px-2 py-1 text-sm border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-blue-700">%</span>
            </div>
          </div>
          
          <div className="text-xs text-blue-700">
            <div className="mb-1">Auto buy if opening price is</div>
            <div className="font-medium">{config.buyThreshold}% below prev close</div>
            <div className="mt-1 text-blue-600">
              Example: ₹100 → Buy ≤ ₹{(100 * (1 - config.buyThreshold / 100)).toFixed(2)}
            </div>
          </div>
        </div>

        {/* Sell Target */}
        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
          <div className="flex items-center space-x-2 mb-3">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h3 className="text-sm font-medium text-green-900">Sell Target</h3>
          </div>
          
          <div className="mb-2">
            <div className="flex items-center space-x-2">
              <input
                type="number"
                step="0.1"
                min="1"
                max="20"
                value={config.sellTarget}
                onChange={(e) => handlePercentageChange('sellTarget', Number(e.target.value))}
                className="w-16 px-2 py-1 text-sm border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <span className="text-sm font-medium text-green-700">%</span>
            </div>
          </div>
          
          <div className="text-xs text-green-700">
            <div className="mb-1">Auto sell when price reaches</div>
            <div className="font-medium">{config.sellTarget}% profit from buy price</div>
            <div className="mt-1 text-green-600">
              Example: Buy ₹99 → Sell ≥ ₹{(99 * (1 + config.sellTarget / 100)).toFixed(2)}
            </div>
          </div>
        </div>

        {/* Alert Threshold */}
        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
          <div className="flex items-center space-x-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="text-sm font-medium text-red-900">Loss Alert</h3>
          </div>
          
          <div className="mb-2">
            <div className="flex items-center space-x-2">
              <input
                type="number"
                step="0.1"
                min="1"
                max="10"
                value={config.lossAlertThreshold}
                onChange={(e) => handlePercentageChange('lossAlertThreshold', Number(e.target.value))}
                className="w-16 px-2 py-1 text-sm border border-red-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <span className="text-sm font-medium text-red-700">%</span>
            </div>
          </div>
          
          <div className="text-xs text-red-700">
            <div className="mb-1">Alert when price drops</div>
            <div className="font-medium">{config.lossAlertThreshold}% below buy price</div>
            <div className="mt-1 text-red-600">
              Example: Buy ₹99 → Alert ≤ ₹{(99 * (1 - config.lossAlertThreshold / 100)).toFixed(2)}
            </div>
          </div>
        </div>

        {/* Portfolio Info */}
        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
          <div className="flex items-center space-x-2 mb-3">
            <Target className="w-5 h-5 text-purple-600" />
            <h3 className="text-sm font-medium text-purple-900">Portfolio</h3>
          </div>
          
          <div className="text-xs text-purple-700">
            <div className="mb-2">
              <div className="text-lg font-bold text-purple-900">
                ₹{config.portfolioValue.toLocaleString()}
              </div>
              <div className="text-purple-600">Total Value</div>
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Max per trade:</span>
                <span className="font-medium">₹{(config.portfolioValue * config.maxPositionSize / 100).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Position size:</span>
                <span className="font-medium">{config.maxPositionSize}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Current Rules Summary */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
        <h4 className="text-sm font-medium text-gray-900 mb-2">🔄 Active Trading Rules</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-gray-700">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span>Buy when open is {config.buyThreshold}% below prev close</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Sell at {config.sellTarget}% profit from buy price</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <span>Alert at {config.lossAlertThreshold}% loss from buy price</span>
          </div>
        </div>
        <div className="mt-2 text-xs text-gray-600">
          Portfolio: ₹{config.portfolioValue.toLocaleString()} | Max Positions: {config.maxSimultaneousPositions} | Priority Buying: {config.priorityBuyingEnabled ? 'ON' : 'OFF'}
        </div>
      </div>
    </div>
  );
}