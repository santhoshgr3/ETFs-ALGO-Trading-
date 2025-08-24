import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TradingAccount } from '../types/trading';
import { 
  CreditCard, 
  TrendingUp, 
  TrendingDown, 
  RefreshCw, 
  Settings,
  Eye,
  EyeOff,
  Users,
  Plus,
  Activity
} from 'lucide-react';

interface TradingAccountsProps {
  accounts: TradingAccount[];
  selectedAccounts: string[];
  onAccountChange: (accountIds: string[]) => void;
  onUpdateAccounts: (accounts: TradingAccount[]) => void;
}

export function TradingAccounts({ 
  accounts, 
  selectedAccounts, 
  onAccountChange,
  onUpdateAccounts 
}: TradingAccountsProps) {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(true);
  const [showBalances, setShowBalances] = useState(true);
  const [showAccountSelector, setShowAccountSelector] = useState(false);

  // Define activeAccount as the first selected account
  const activeAccount = selectedAccounts[0];

  const currentAccounts = accounts.filter(acc => selectedAccounts.includes(acc.id));
  
  const getAccountTypeColor = (type: TradingAccount['accountType']) => {
    switch (type) {
      case 'LIVE': return 'bg-red-100 text-red-800 border-red-200';
      case 'PAPER': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatBalance = (amount: number) => {
    if (!showBalances) return '••••••';
    return `₹${amount.toLocaleString()}`;
  };

  const totalPortfolioValue = accounts.reduce((sum, acc) => sum + acc.totalValue, 0);
  const totalDailyPL = accounts.reduce((sum, acc) => sum + acc.dailyPL, 0);

  const handleAccountToggle = (accountId: string) => {
    if (selectedAccounts.includes(accountId)) {
      // Unselect account (but keep at least one selected)
      if (selectedAccounts.length > 1) {
        onAccountChange(selectedAccounts.filter(id => id !== accountId));
      }
    } else {
      // Select account
      onAccountChange([...selectedAccounts, accountId]);
    }
  };

  const selectAllAccounts = () => {
    onAccountChange(accounts.map(acc => acc.id));
  };

  const clearAllAccounts = () => {
    onAccountChange(['1']); // Keep paper trading account as minimum
  };

  const handleAccountSelectorClose = () => {
    setShowAccountSelector(false);
  };

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Trading Accounts</h2>
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
              {accounts.length} Accounts
            </span>
            <div className="flex items-center space-x-2">
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                {selectedAccounts.length} Selected
              </span>
              <button
              onClick={() => setShowAccountSelector(!showAccountSelector)}
              className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full hover:bg-green-200 transition-colors"
            >
                Select Trading Accounts
            </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowBalances(!showBalances)}
              className="text-gray-400 hover:text-gray-600"
              title={showBalances ? 'Hide balances' : 'Show balances'}
            >
              {showBalances ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-gray-400 hover:text-gray-600"
            >
              <RefreshCw className={`w-4 h-4 ${!isExpanded ? 'rotate-180' : ''} transition-transform`} />
            </button>
          </div>
        </div>

        {/* Active Account Selector */}
        {showAccountSelector && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-900">Select Accounts for Trading</h3>
              <div className="flex space-x-2">
                <button
                  onClick={selectAllAccounts}
                  className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200"
                >
                  Select All
                </button>
                <button
                  onClick={clearAllAccounts}
                  className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded hover:bg-gray-200"
                >
                  Clear All
                </button>
                <button
                  onClick={handleAccountSelectorClose}
                  className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200"
                >
                  Done
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {accounts.map((account) => (
                <div
                  key={account.id}
                  onClick={() => handleAccountToggle(account.id)}
                  className={`p-3 text-left rounded-lg border transition-all cursor-pointer ${
                    selectedAccounts.includes(account.id)
                      ? 'border-green-500 bg-green-50 ring-2 ring-green-200'
                      : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <input
                      type="checkbox"
                      checked={selectedAccounts.includes(account.id)}
                      onChange={() => handleAccountToggle(account.id)}
                      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                    />
                    <span className="font-medium text-gray-900">{account.name}</span>
                    {selectedAccounts.includes(account.id) && (
                      <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                        SELECTED
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm text-gray-600">
                    <div>{account.broker} • {account.accountNumber}</div>
                    <div className="mt-1">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getAccountTypeColor(account.accountType)}`}>
                        {account.accountType}
                      </span>
                      <span className="ml-2 font-medium">
                        {formatBalance(account.balance)}
                      </span>
                    </div>
                  </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Portfolio Summary */}
        <div className="grid grid-cols-4 gap-4 mt-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-600 mb-1">Total Portfolio</div>
            <div className="text-lg font-bold text-gray-900">
              {formatBalance(totalPortfolioValue)}
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-600 mb-1">Daily P&L</div>
            <div className={`text-lg font-bold ${
              totalDailyPL >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {showBalances ? `${totalDailyPL >= 0 ? '+' : ''}₹${totalDailyPL.toLocaleString()}` : '••••••'}
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-600 mb-1">Selected Accounts</div>
            <div className="text-sm font-bold text-blue-600">
              {currentAccounts.length} of {accounts.length}
            </div>
            <div className="text-xs text-blue-500">
              {currentAccounts.map(acc => acc.name.split(' ')[0]).join(', ')}
            </div>
          </div>
          
          <div className="bg-green-50 rounded-lg p-3 border border-green-200">
            <div className="text-xs text-green-700 mb-1">Trading Status</div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-bold text-green-600">Ready to Trade</span>
            </div>
            <div className="text-xs text-green-600">
              Orders → {selectedAccounts.length} Account{selectedAccounts.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="p-6">
          <div className="space-y-4">
            {accounts.map((account) => (
              <div
                key={account.id}
                onClick={() => navigate(`/account/${account.id}`)}
                className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                  selectedAccounts.includes(account.id)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      account.id === activeAccount ? 'bg-blue-100' : 'bg-gray-100'
                    }`}>
                      <CreditCard className={`w-5 h-5 ${
                        account.id === activeAccount ? 'text-blue-600' : 'text-gray-600'
                      }`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{account.name}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <span>{account.broker}</span>
                        <span>•</span>
                        <span>{account.accountNumber}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getAccountTypeColor(account.accountType)}`}>
                      {account.accountType}
                    </span>
                    {selectedAccounts.includes(account.id) && (
                      <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center space-x-1">
                        <Activity className="w-3 h-3" />
                        <span>TRADING</span>
                      </div>
                    )}
                    {account.isActive && (
                      <div className="w-3 h-3 bg-green-500 rounded-full" title="Active" />
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Balance</div>
                    <div className="font-semibold text-gray-900">
                      {formatBalance(account.balance)}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Available</div>
                    <div className="font-semibold text-green-600">
                      {formatBalance(account.availableBalance)}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Total Value</div>
                    <div className="font-semibold text-gray-900">
                      {formatBalance(account.totalValue)}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Daily P&L</div>
                    <div className={`flex items-center space-x-1 font-semibold ${
                      account.dailyPL >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {account.dailyPL >= 0 ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span>
                        {showBalances 
                          ? `${account.dailyPL >= 0 ? '+' : ''}₹${account.dailyPL.toLocaleString()}`
                          : '••••••'
                        }
                      </span>
                    </div>
                  </div>
                </div>

                {account.positions && account.positions.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Active Positions</span>
                      <span className="font-medium text-gray-900">
                        {account.positions.length} position{account.positions.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                  <span>Last updated: {new Date(account.lastUpdated).toLocaleTimeString()}</span>
                  {selectedAccounts.includes(account.id) && (
                    <div className="flex items-center space-x-1 text-blue-600">
                      <Activity className="w-3 h-3" />
                      <span>Currently Active</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Add Account Button */}
          <div className="mt-4">
            <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors">
              <div className="flex items-center justify-center space-x-2">
                <Plus className="w-5 h-5" />
                <span>Add New Account</span>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}