import React, { useState } from 'react';
import { TradingConfig } from '../types/trading';
import { Settings, Save, X, DollarSign, TrendingUp, AlertTriangle } from 'lucide-react';

interface TradingSettingsProps {
  config: TradingConfig;
  onUpdateConfig: (config: TradingConfig) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function TradingSettings({ config, onUpdateConfig, isOpen, onClose }: TradingSettingsProps) {
  const [localConfig, setLocalConfig] = useState<TradingConfig>(config);

  const handleSave = () => {
    onUpdateConfig(localConfig);
    onClose();
  };

  const handleReset = () => {
    setLocalConfig(config);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Settings className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Trading Settings</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Portfolio Settings */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="flex items-center text-lg font-medium text-gray-900 mb-4">
              <DollarSign className="w-5 h-5 mr-2 text-blue-600" />
              Portfolio Settings
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Portfolio Value (₹)
                </label>
                <input
                  type="number"
                  step="10000"
                  min="50000"
                  max="10000000"
                  value={localConfig.portfolioValue}
                  onChange={(e) => setLocalConfig({...localConfig, portfolioValue: Number(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Position Size (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="25"
                  value={localConfig.maxPositionSize}
                  onChange={(e) => setLocalConfig({...localConfig, maxPositionSize: Number(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Simultaneous Positions
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={localConfig.maxSimultaneousPositions}
                  onChange={(e) => setLocalConfig({...localConfig, maxSimultaneousPositions: Number(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">Maximum number of ETF positions to hold at once</p>
              </div>
              
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="priorityBuying"
                  checked={localConfig.priorityBuyingEnabled}
                  onChange={(e) => setLocalConfig({...localConfig, priorityBuyingEnabled: e.target.checked})}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="priorityBuying" className="text-sm font-medium text-gray-700">
                  Enable Priority-Based Buying
                </label>
              </div>
            </div>
          </div>

          {/* Trading Rules */}
          <div className="bg-green-50 rounded-lg p-4">
            <h3 className="flex items-center text-lg font-medium text-gray-900 mb-4">
              <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
              Auto Trading Rules
            </h3>
            
            <div className="mb-4 p-3 bg-white rounded border border-green-200">
              <h4 className="font-medium text-gray-900 mb-2">Current Rules Summary:</h4>
              <ul className="text-xs text-gray-700 space-y-1">
                <li>• <strong>Buy Rule:</strong> Auto buy if opening price is {localConfig.buyThreshold}% less than previous close</li>
                <li>• <strong>Sell Rule:</strong> Auto sell when price reaches {localConfig.sellTarget}% profit</li>
                <li>• <strong>Alert Rule:</strong> Send notification if price drops {localConfig.lossAlertThreshold}% below buy price</li>
                <li>• <strong>Risk Control:</strong> Max {localConfig.maxPositionSize}% of ₹{localConfig.portfolioValue.toLocaleString()} per trade</li>
              </ul>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">
                  📉 Buy Threshold (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={localConfig.buyThreshold}
                  onChange={(e) => setLocalConfig({...localConfig, buyThreshold: Number(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <p className="text-xs text-green-600 mt-1">Auto buy if open ≤ (prev close × (100-{localConfig.buyThreshold})/100)</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">
                  📈 Sell Target (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={localConfig.sellTarget}
                  onChange={(e) => setLocalConfig({...localConfig, sellTarget: Number(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <p className="text-xs text-green-600 mt-1">Auto sell when price ≥ (buy price × (100+{localConfig.sellTarget})/100)</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-green-700 mb-2">
                  🚨 Loss Alert (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={localConfig.lossAlertThreshold}
                  onChange={(e) => setLocalConfig({...localConfig, lossAlertThreshold: Number(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <p className="text-xs text-green-600 mt-1">Alert when price ≤ (buy price × (100-{localConfig.lossAlertThreshold})/100)</p>
              </div>
            </div>
          </div>

          {/* Risk Management */}
          <div className="bg-red-50 rounded-lg p-4">
            <h3 className="flex items-center text-lg font-medium text-gray-900 mb-4">
              <AlertTriangle className="w-5 h-5 mr-2 text-red-600" />
              Risk Management
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="stopLoss"
                  checked={localConfig.stopLossEnabled}
                  onChange={(e) => setLocalConfig({...localConfig, stopLossEnabled: e.target.checked})}
                  className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                />
                <label htmlFor="stopLoss" className="text-sm font-medium text-gray-700">
                  Enable Stop Loss
                </label>
                {localConfig.stopLossEnabled && (
                  <input
                    type="number"
                    step="0.1"
                    value={localConfig.stopLossPercent}
                    onChange={(e) => setLocalConfig({...localConfig, stopLossPercent: Number(e.target.value)})}
                    className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="%"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Dollar Cost Averaging */}
          <div className="bg-purple-50 rounded-lg p-4">
            <h3 className="flex items-center text-lg font-medium text-gray-900 mb-4">
              <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
              Dollar Cost Averaging
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="enableDCA"
                  checked={localConfig.enableDCA}
                  onChange={(e) => setLocalConfig({...localConfig, enableDCA: e.target.checked})}
                  className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                />
                <label htmlFor="enableDCA" className="text-sm font-medium text-gray-700">
                  Enable Dollar Cost Averaging
                </label>
              </div>
              
              {localConfig.enableDCA && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      DCA Interval (hours)
                    </label>
                    <input
                      type="number"
                      value={localConfig.dcaInterval}
                      onChange={(e) => setLocalConfig({...localConfig, dcaInterval: Number(e.target.value)})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      DCA Amount (₹)
                    </label>
                    <input
                      type="number"
                      value={localConfig.dcaAmount}
                      onChange={(e) => setLocalConfig({...localConfig, dcaAmount: Number(e.target.value)})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Update Frequency */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Update Frequency</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Update Interval (hours)
              </label>
              <input
                type="number"
                step="0.5"
                value={localConfig.updateInterval}
                onChange={(e) => setLocalConfig({...localConfig, updateInterval: Number(e.target.value)})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">How often to check for trading opportunities</p>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex justify-between">
          <button
            onClick={handleReset}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Reset
          </button>
          
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}