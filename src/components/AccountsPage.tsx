import React, { useState } from 'react';
import { useTradingEngine } from '../hooks/useTradingEngine';
import { TradingAccounts } from './TradingAccounts';
import { QuickTradeControls } from './QuickTradeControls';
import { TradingSettings } from './TradingSettings';
import { 
  Users, 
  Settings,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity,
  CreditCard,
  Plus
} from 'lucide-react';

export function AccountsPage() {
  const [showSettings, setShowSettings] = useState(false);
  
  const {
    accounts,
    selectedAccounts,
    positions,
    config,
    setConfig,
    setSelectedAccounts,
    setAccounts
  } = useTradingEngine();

  const totalPortfolioValue = accounts.reduce((sum, acc) => sum + acc.totalValue, 0);
  const totalDailyPL = accounts.reduce((sum, acc) => sum + acc.dailyPL, 0);
  const totalPositions = positions.length;
  const activeAccounts = accounts.filter(acc => acc.isActive).length;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Trading Accounts</h1>
              <p className="text-gray-600">Manage your trading accounts and portfolio allocation</p>
            </div>
            <button
              onClick={() => setShowSettings(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <Settings className="w-4 h-4 mr-2" />
              Trading Settings
            </button>
          </div>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Portfolio Value</p>
                <p className="text-2xl font-bold text-gray-900">₹{totalPortfolioValue.toLocaleString()}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Daily P&L</p>
                <p className={`text-2xl font-bold ${totalDailyPL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {totalDailyPL >= 0 ? '+' : ''}₹{totalDailyPL.toLocaleString()}
                </p>
              </div>
              {totalDailyPL >= 0 ? (
                <TrendingUp className="w-8 h-8 text-green-600" />
              ) : (
                <TrendingDown className="w-8 h-8 text-red-600" />
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Positions</p>
                <p className="text-2xl font-bold text-blue-600">{totalPositions}</p>
              </div>
              <Activity className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Accounts</p>
                <p className="text-2xl font-bold text-purple-600">{activeAccounts}/{accounts.length}</p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Quick Trading Controls */}
        <QuickTradeControls
          config={config}
          onUpdateConfig={setConfig}
          onOpenSettings={() => setShowSettings(true)}
        />

        {/* Trading Accounts Component */}
        <div className="mb-6">
          <TradingAccounts
            accounts={accounts}
            selectedAccounts={selectedAccounts}
            onAccountChange={setSelectedAccounts}
            onUpdateAccounts={setAccounts}
          />
        </div>

        {/* Account Management */}
        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Account Management</h2>
            <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500">
              <Plus className="w-4 h-4 mr-2" />
              Add Account
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Account Types */}
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center space-x-2 mb-3">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <h3 className="font-medium text-blue-900">Paper Trading</h3>
              </div>
              <p className="text-sm text-blue-800 mb-3">
                Risk-free virtual trading for strategy testing
              </p>
              <div className="text-sm text-blue-700">
                <div>• Virtual capital: ₹1,00,000</div>
                <div>• No real money risk</div>
                <div>• Perfect for beginners</div>
              </div>
            </div>

            <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
              <div className="flex items-center space-x-2 mb-3">
                <Activity className="w-5 h-5 text-orange-600" />
                <h3 className="font-medium text-orange-900">Demo Account</h3>
              </div>
              <p className="text-sm text-orange-800 mb-3">
                Simulated real market conditions
              </p>
              <div className="text-sm text-orange-700">
                <div>• Real market data</div>
                <div>• Practice strategies</div>
                <div>• Risk management training</div>
              </div>
            </div>

            <div className="bg-red-50 rounded-lg p-4 border border-red-200">
              <div className="flex items-center space-x-2 mb-3">
                <DollarSign className="w-5 h-5 text-red-600" />
                <h3 className="font-medium text-red-900">Live Trading</h3>
              </div>
              <p className="text-sm text-red-800 mb-3">
                Real money trading with actual brokers
              </p>
              <div className="text-sm text-red-700">
                <div>• Real capital required</div>
                <div>• Actual profit/loss</div>
                <div>• Full market access</div>
              </div>
            </div>
          </div>
        </div>

        {/* Account Statistics */}
        <div className="mt-6 bg-gray-50 rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Portfolio Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-medium text-gray-700 mb-3">Account Distribution</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Paper Trading:</span>
                  <span className="font-medium">{accounts.filter(a => a.accountType === 'PAPER').length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Demo Accounts:</span>
                  <span className="font-medium">{accounts.filter(a => a.accountType === 'DEMO').length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Live Trading:</span>
                  <span className="font-medium">{accounts.filter(a => a.accountType === 'LIVE').length}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-700 mb-3">Performance Metrics</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Total Return:</span>
                  <span className={`font-medium ${totalDailyPL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {((totalDailyPL / totalPortfolioValue) * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Active Trades:</span>
                  <span className="font-medium">{positions.filter(p => p.unrealizedPL !== 0).length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Win Rate:</span>
                  <span className="font-medium">
                    {positions.length > 0 ? 
                      ((positions.filter(p => p.unrealizedPL > 0).length / positions.length) * 100).toFixed(1) 
                      : 0}%
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-700 mb-3">Risk Management</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Max Position Size:</span>
                  <span className="font-medium">{config.maxPositionSize}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Stop Loss:</span>
                  <span className="font-medium">{config.stopLossEnabled ? 'Enabled' : 'Disabled'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Alert Threshold:</span>
                  <span className="font-medium">{config.lossAlertThreshold}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trading Settings Modal */}
      <TradingSettings
        config={config}
        onUpdateConfig={setConfig}
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </div>
  );
}