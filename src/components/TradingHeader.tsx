import React from 'react';
import { Activity, Play, Pause, RefreshCw, Settings } from 'lucide-react';

interface TradingHeaderProps {
  isRunning: boolean;
  isMarketOpen: boolean;
  lastUpdate: Date;
  onToggleTrading: () => void;
  onRefresh: () => void;
  onOpenSettings: () => void;
}

export function TradingHeader({ 
  isRunning, 
  isMarketOpen, 
  lastUpdate, 
  onToggleTrading, 
  onRefresh,
  onOpenSettings
}: TradingHeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Activity className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">ETF Trading Dashboard</h1>
              <p className="text-sm text-gray-600">Automated BeES ETF Trading System</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 ml-8">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${isMarketOpen ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className="text-sm font-medium">
                {isMarketOpen ? 'Market Open' : 'Market Closed'}
              </span>
            </div>
            
            <div className="text-sm text-gray-600">
              Last Update: {lastUpdate.toLocaleTimeString('en-IN')}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onRefresh}
            className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </button>
          
          <button
            onClick={onToggleTrading}
            className={`inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              isRunning 
                ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500' 
                : 'bg-green-600 hover:bg-green-700 focus:ring-green-500'
            }`}
          >
            {isRunning ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isRunning ? 'Stop Trading' : 'Start Trading'}
          </button>
          
          <button 
            onClick={onOpenSettings}
            className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}