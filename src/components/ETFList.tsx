import React, { useState } from 'react';
import { ETF } from '../types/trading';
import { TrendingUp, TrendingDown, Volume2 } from 'lucide-react';

interface ETFListProps {
  etfs: ETF[];
}

export function ETFList({ etfs }: ETFListProps) {
  const [sortBy, setSortBy] = useState<'symbol' | 'price' | 'change'>('symbol');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const sortedETFs = [...etfs].sort((a, b) => {
    let aVal, bVal;
    
    switch (sortBy) {
      case 'price':
        aVal = a.currentPrice;
        bVal = b.currentPrice;
        break;
      case 'change':
        aVal = a.dailyChangePercent;
        bVal = b.dailyChangePercent;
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

  const handleSort = (field: 'symbol' | 'price' | 'change') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">All ETFs</h2>
        <div className="flex space-x-2 mt-2">
          <button
            onClick={() => handleSort('symbol')}
            className={`px-3 py-1 text-xs font-medium rounded-full ${
              sortBy === 'symbol' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
            }`}
          >
            Symbol {sortBy === 'symbol' && (sortOrder === 'asc' ? '↑' : '↓')}
          </button>
          <button
            onClick={() => handleSort('price')}
            className={`px-3 py-1 text-xs font-medium rounded-full ${
              sortBy === 'price' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
            }`}
          >
            Price {sortBy === 'price' && (sortOrder === 'asc' ? '↑' : '↓')}
          </button>
          <button
            onClick={() => handleSort('change')}
            className={`px-3 py-1 text-xs font-medium rounded-full ${
              sortBy === 'change' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
            }`}
          >
            Change {sortBy === 'change' && (sortOrder === 'asc' ? '↑' : '↓')}
          </button>
        </div>
      </div>
      
      <div className="divide-y divide-gray-200">
        {sortedETFs.map((etf) => (
          <div key={etf.symbol} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-700 font-semibold text-sm">
                        {etf.symbol.substring(0, 2)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{etf.symbol}</h3>
                    <p className="text-xs text-gray-600 truncate max-w-xs">{etf.name}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm">
                <div className="text-right">
                  <div className="font-semibold text-gray-900">₹{etf.currentPrice.toFixed(2)}</div>
                  <div className="text-xs text-gray-500">Prev: ₹{etf.previousClose.toFixed(2)}</div>
                </div>
                
                <div className="text-right">
                  <div className={`flex items-center space-x-1 font-semibold ${
                    etf.dailyChangePercent >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {etf.dailyChangePercent >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span>{etf.dailyChangePercent.toFixed(2)}%</span>
                  </div>
                  <div className={`text-xs ${
                    etf.dailyChange >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {etf.dailyChange >= 0 ? '+' : ''}₹{etf.dailyChange.toFixed(2)}
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Volume2 className="w-4 h-4" />
                    <span className="text-xs">{(etf.volume / 1000).toFixed(0)}K</span>
                  </div>
                  <div className="text-xs text-gray-500">{etf.lastUpdated}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}