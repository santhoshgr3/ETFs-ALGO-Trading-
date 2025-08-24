import React, { useState } from 'react';
import { Search, Filter, X, Check } from 'lucide-react';
import { ETF_SYMBOLS } from '../data/etfData';

interface SearchAndFilterProps {
  searchTerm: string;
  selectedETFs: string[];
  onSearchChange: (term: string) => void;
  onETFSelectionChange: (etfs: string[]) => void;
}

export function SearchAndFilter({ 
  searchTerm, 
  selectedETFs, 
  onSearchChange, 
  onETFSelectionChange 
}: SearchAndFilterProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleETFSelection = (symbol: string) => {
    if (selectedETFs.includes(symbol)) {
      onETFSelectionChange(selectedETFs.filter(s => s !== symbol));
    } else {
      onETFSelectionChange([...selectedETFs, symbol]);
    }
  };

  const clearAllFilters = () => {
    onETFSelectionChange([]);
    onSearchChange('');
  };

  const selectAllETFs = () => {
    onETFSelectionChange(ETF_SYMBOLS);
  };

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
      <div className="flex items-center space-x-4">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search ETFs by symbol or name..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {searchTerm && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Button */}
        <div className="relative">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex items-center px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              selectedETFs.length > 0 
                ? 'bg-blue-50 border-blue-300 text-blue-700' 
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4 mr-2" />
            Filter ETFs
            {selectedETFs.length > 0 && (
              <span className="ml-2 bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded-full">
                {selectedETFs.length}
              </span>
            )}
          </button>

          {/* Filter Dropdown */}
          {isFilterOpen && (
            <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-gray-900">Select ETFs to Monitor</h3>
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex space-x-2 mb-3">
                  <button
                    onClick={selectAllETFs}
                    className="px-3 py-1 text-xs font-medium text-blue-700 bg-blue-100 hover:bg-blue-200 rounded"
                  >
                    Select All
                  </button>
                  <button
                    onClick={clearAllFilters}
                    className="px-3 py-1 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              <div className="max-h-60 overflow-y-auto">
                {ETF_SYMBOLS.map((symbol) => (
                  <label
                    key={symbol}
                    className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer"
                  >
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={selectedETFs.includes(symbol)}
                        onChange={() => toggleETFSelection(symbol)}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                        selectedETFs.includes(symbol)
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'border-gray-300'
                      }`}>
                        {selectedETFs.includes(symbol) && (
                          <Check className="w-3 h-3" />
                        )}
                      </div>
                    </div>
                    <div className="ml-3 flex-1">
                      <div className="text-sm font-medium text-gray-900">{symbol}</div>
                      <div className="text-xs text-gray-500">Nippon India ETF {symbol.replace('BEES', ' BeES')}</div>
                    </div>
                  </label>
                ))}
              </div>

              {selectedETFs.length === 0 && (
                <div className="p-4 text-center text-sm text-gray-500 border-t border-gray-200">
                  No filters applied - monitoring all ETFs
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Active Filters Display */}
      {(searchTerm || selectedETFs.length > 0) && (
        <div className="mt-3 flex items-center space-x-2 text-sm">
          <span className="text-gray-600">Active filters:</span>
          
          {searchTerm && (
            <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
              Search: "{searchTerm}"
              <button
                onClick={() => onSearchChange('')}
                className="ml-1 text-blue-600 hover:text-blue-800"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          
          {selectedETFs.length > 0 && (
            <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
              ETFs: {selectedETFs.length} selected
              <button
                onClick={() => onETFSelectionChange([])}
                className="ml-1 text-green-600 hover:text-green-800"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}