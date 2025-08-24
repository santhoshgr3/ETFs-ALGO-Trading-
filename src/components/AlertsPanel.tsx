import React from 'react';
import { TradeAlert } from '../types/trading';
import { Bell, TrendingUp, TrendingDown, AlertTriangle, X } from 'lucide-react';

interface AlertsPanelProps {
  alerts: TradeAlert[];
  onClearAlerts: () => void;
}

export function AlertsPanel({ alerts, onClearAlerts }: AlertsPanelProps) {
  const getAlertIcon = (type: TradeAlert['type']) => {
    switch (type) {
      case 'BUY':
        return <TrendingUp className="w-4 h-4" />;
      case 'SELL':
        return <TrendingDown className="w-4 h-4" />;
      case 'LOSS_ALERT':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Bell className="w-4 h-4" />;
    }
  };

  const getAlertColor = (type: TradeAlert['type']) => {
    switch (type) {
      case 'BUY':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'SELL':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'LOSS_ALERT':
        return 'bg-red-50 border-red-200 text-red-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const recentAlerts = alerts.slice(0, 10);

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Recent Alerts</h2>
          {alerts.length > 0 && (
            <button
              onClick={onClearAlerts}
              className="text-sm text-gray-600 hover:text-gray-900 flex items-center space-x-1"
            >
              <X className="w-4 h-4" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        {recentAlerts.length === 0 ? (
          <div className="p-8 text-center">
            <Bell className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Alerts</h3>
            <p className="text-gray-600">Trading alerts will appear here</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="p-4">
                <div className={`flex items-start space-x-3 p-3 rounded-lg border ${getAlertColor(alert.type)}`}>
                  <div className="flex-shrink-0 pt-1">
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-medium bg-white bg-opacity-60 px-2 py-1 rounded">
                        {alert.symbol}
                      </span>
                      <span className="text-xs text-gray-600">
                        {new Date(alert.timestamp).toLocaleTimeString('en-IN')}
                      </span>
                    </div>
                    <p className="text-sm mt-1">{alert.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}