import React from 'react';
import { MarketReport as ReportType } from '../types/trading';
import { TrendingUp, TrendingDown, Activity, AlertCircle, Calendar } from 'lucide-react';

interface MarketReportProps {
  report: ReportType;
}

export function MarketReport({ report }: MarketReportProps) {
  const getSentimentColor = (sentiment: ReportType['marketSentiment']) => {
    switch (sentiment) {
      case 'POSITIVE':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'NEGATIVE':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Market Report</h2>
          <span className="text-sm text-gray-600">{report.date}</span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">₹{report.totalPortfolioValue.toLocaleString()}</div>
            <div className="text-xs text-gray-600">Portfolio Value</div>
          </div>
          
          <div className="text-center">
            <div className={`text-2xl font-bold ${report.dailyPL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {report.dailyPL >= 0 ? '+' : ''}₹{report.dailyPL.toLocaleString()}
            </div>
            <div className="text-xs text-gray-600">Daily P&L</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{report.activePositions}</div>
            <div className="text-xs text-gray-600">Active Positions</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{report.alerts}</div>
            <div className="text-xs text-gray-600">Today's Alerts</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-gray-700">Top Performer</span>
            </div>
            <div className="text-lg font-semibold text-gray-900">{report.topPerformer}</div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingDown className="w-4 h-4 text-red-600" />
              <span className="text-sm font-medium text-gray-700">Worst Performer</span>
            </div>
            <div className="text-lg font-semibold text-gray-900">{report.worstPerformer}</div>
          </div>
          
          <div className={`rounded-lg p-4 border ${getSentimentColor(report.marketSentiment)}`}>
            <div className="flex items-center space-x-2 mb-2">
              <Activity className="w-4 h-4" />
              <span className="text-sm font-medium">Market Sentiment</span>
            </div>
            <div className="text-lg font-semibold">{report.marketSentiment}</div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Paper Trading Mode Active</p>
              <p>
                📊 Monitoring 5 BeES ETFs with automated trading rules
                <br />
                💰 Paper trading with ₹1,00,000 virtual capital
                <br />
                ⏰ Updates every 3 hours during market hours (9:15 AM - 3:30 PM IST)
                <br />
                🎯 Auto Buy: -1% from prev close | Auto Sell: +5% profit | Alert: -3% loss
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}