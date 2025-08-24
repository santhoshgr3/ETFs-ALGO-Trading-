import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  TrendingUp, 
  TrendingDown, 
  Volume2, 
  BarChart3,
  Eye,
  Star,
  Filter
} from 'lucide-react';
import { ETF } from '../types/trading';
import { generateETFData } from '../data/etfData';

export function ETFListPage() {
  const navigate = useNavigate();
  const [etfs, setEtfs] = useState<ETF[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'symbol' | 'price' | 'change' | 'volume'>('symbol');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [filterBy, setFilterBy] = useState<'all' | 'gainers' | 'losers'>('all');

  useEffect(() => {
    const data = generateETFData();
    setEtfs(data);
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      const newData = generateETFData();
      setEtfs(newData);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const filteredETFs = etfs
    .filter(etf => {
      const matchesSearch = etf.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           etf.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilter = filterBy === 'all' ||
                           (filterBy === 'gainers' && etf.dailyChangePercent > 0) ||
                           (filterBy === 'losers' && etf.dailyChangePercent < 0);
      
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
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
        case 'volume':
          aVal = a.volume;
          bVal = b.volume;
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

  const handleSort = (field: 'symbol' | 'price' | 'change' | 'volume') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const handleETFClick = (symbol: string) => {
    navigate(`/etf/${symbol}`);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">ETF Analysis Center</h1>
          <p className="text-gray-600">Comprehensive analysis and detailed insights for all ETFs</p>
        </div>

        {/* Market Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total ETFs</p>
                <p className="text-2xl font-bold text-gray-900">{etfs.length}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Gainers</p>
                <p className="text-2xl font-bold text-green-600">
                  {etfs.filter(etf => etf.dailyChangePercent > 0).length}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Losers</p>
                <p className="text-2xl font-bold text-red-600">
                  {etfs.filter(etf => etf.dailyChangePercent < 0).length}
                </p>
              </div>
              <TrendingDown className="w-8 h-8 text-red-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Volume</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(etfs.reduce((sum, etf) => sum + etf.volume, 0) / etfs.length / 1000)}K
                </p>
              </div>
              <Volume2 className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search ETFs by symbol or name..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-2">
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value as any)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All ETFs</option>
                <option value="gainers">Gainers Only</option>
                <option value="losers">Losers Only</option>
              </select>
            </div>
          </div>

          {/* Sort Options */}
          <div className="flex space-x-2 mt-3">
            {[
              { key: 'symbol', label: 'Symbol' },
              { key: 'price', label: 'Price' },
              { key: 'change', label: 'Change' },
              { key: 'volume', label: 'Volume' }
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => handleSort(key as any)}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                  sortBy === key 
                    ? 'bg-blue-100 text-blue-700 border border-blue-300' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {label} {sortBy === key && (sortOrder === 'asc' ? '↑' : '↓')}
              </button>
            ))}
          </div>
        </div>

        {/* ETF Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredETFs.map((etf) => (
            <div
              key={etf.symbol}
              onClick={() => handleETFClick(etf.symbol)}
              className="bg-white rounded-lg shadow border border-gray-200 p-6 hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer group"
            >
              {/* ETF Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <span className="text-blue-700 font-bold text-sm">
                      {etf.symbol.substring(0, 3)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {etf.symbol}
                    </h3>
                    <p className="text-xs text-gray-500 truncate max-w-32">
                      {etf.name.split(' ').slice(0, 3).join(' ')}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle favorite toggle
                    }}
                    className="text-gray-400 hover:text-yellow-500 transition-colors"
                  >
                    <Star className="w-4 h-4" />
                  </button>
                  <Eye className="w-4 h-4 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>

              {/* Price Info */}
              <div className="mb-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-gray-900">
                    ₹{etf.currentPrice.toFixed(2)}
                  </span>
                  <div className="text-right">
                    <div className={`text-sm font-semibold ${
                      etf.dailyChangePercent >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {etf.dailyChangePercent >= 0 ? '+' : ''}{etf.dailyChangePercent.toFixed(2)}%
                    </div>
                    <div className={`text-xs ${
                      etf.dailyChange >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {etf.dailyChange >= 0 ? '+' : ''}₹{etf.dailyChange.toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Metrics */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Previous Close</span>
                  <span className="font-medium">₹{etf.previousClose.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Volume</span>
                  <span className="font-medium">{(etf.volume / 1000).toFixed(0)}K</span>
                </div>
              </div>

              {/* Performance Indicator */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                  <span>Performance</span>
                  <span>{etf.dailyChangePercent >= 0 ? 'Outperforming' : 'Underperforming'}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      etf.dailyChangePercent >= 0 ? 'bg-green-500' : 'bg-red-500'
                    }`}
                    style={{
                      width: `${Math.min(100, Math.abs(etf.dailyChangePercent) * 20)}%`
                    }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleETFClick(etf.symbol);
                  }}
                  className="flex-1 bg-blue-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  View Details
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle quick analysis
                  }}
                  className="px-3 py-2 border border-blue-600 text-blue-600 text-sm font-medium rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <BarChart3 className="w-4 h-4" />
                </button>
              </div>

              {/* Last Updated */}
              <div className="mt-3 text-xs text-gray-500 text-center">
                Updated: {etf.lastUpdated}
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredETFs.length === 0 && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-12 text-center">
            <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No ETFs Found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}