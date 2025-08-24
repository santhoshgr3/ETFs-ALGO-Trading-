import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  CreditCard, 
  TrendingUp, 
  TrendingDown, 
  DollarSign,
  Calendar,
  Activity,
  BarChart3,
  PieChart,
  RefreshCw,
  Download,
  Settings,
  Bell,
  Eye,
  EyeOff
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Cell } from 'recharts';
import { Pie } from 'recharts';
import { TradingAccount, Position } from '../types/trading';

interface AccountDetailsPageProps {
  accounts: TradingAccount[];
  positions: Position[];
}

export function AccountDetailsPage({ accounts, positions }: AccountDetailsPageProps) {
  const { accountId } = useParams<{ accountId: string }>();
  const navigate = useNavigate();
  const [showBalances, setShowBalances] = useState(true);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'positions' | 'transactions' | 'analytics'>('overview');

  const account = accounts.find(acc => acc.id === accountId);
  const accountPositions = positions.filter(pos => pos.accountId === accountId || accountId === '1'); // Default to paper trading account

  // Generate mock performance data
  const [performanceData, setPerformanceData] = useState<any[]>([]);
  
  useEffect(() => {
    // Generate 30 days of performance data
    const data = [];
    let value = account?.balance || 100000;
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      // Simulate daily changes
      const change = (Math.random() - 0.5) * 0.02; // ±1% daily change
      value = value * (1 + change);
      
      data.push({
        date: date.toISOString().split('T')[0],
        value: Math.round(value),
        change: change * 100
      });
    }
    
    setPerformanceData(data);
  }, [account?.balance]);

  if (!account) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 mb-4">Account not found</div>
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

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

  const totalPositionValue = accountPositions.reduce((sum, pos) => sum + (pos.currentPrice * pos.quantity), 0);
  const totalPL = accountPositions.reduce((sum, pos) => sum + pos.unrealizedPL, 0);
  const totalPLPercent = totalPositionValue > 0 ? (totalPL / (totalPositionValue - totalPL)) * 100 : 0;

  const pieData = [
    { name: 'Available Cash', value: account.availableBalance, color: '#10B981' },
    { name: 'Invested', value: totalPositionValue, color: '#3B82F6' },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'positions', label: 'Positions', icon: BarChart3 },
    { id: 'transactions', label: 'Transactions', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: PieChart }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 bg-white rounded-lg border border-gray-300 hover:border-gray-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{account.name}</h1>
              <p className="text-gray-600">{account.broker} • {account.accountNumber}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowBalances(!showBalances)}
              className="p-2 text-gray-600 hover:text-gray-900 bg-white rounded-lg border border-gray-300 hover:border-gray-400"
            >
              {showBalances ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
            <button className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </button>
          </div>
        </div>

        {/* Account Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Account Balance</p>
                <p className="text-lg font-bold text-gray-900">{formatBalance(account.balance)}</p>
              </div>
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Available Cash</p>
                <p className="text-lg font-bold text-green-600">{formatBalance(account.availableBalance)}</p>
              </div>
              <CreditCard className="w-5 h-5 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Total Value</p>
                <p className="text-lg font-bold text-blue-600">{formatBalance(account.totalValue)}</p>
              </div>
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Daily P&L</p>
                <p className={`text-lg font-bold ${account.dailyPL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {showBalances ? `${account.dailyPL >= 0 ? '+' : ''}${formatBalance(Math.abs(account.dailyPL))}` : '••••••'}
                </p>
              </div>
              {account.dailyPL >= 0 ? (
                <TrendingUp className="w-5 h-5 text-green-600" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-600" />
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Active Positions</p>
                <p className="text-lg font-bold text-purple-600">{accountPositions.length}</p>
              </div>
              <Activity className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Account Status Badge */}
        <div className="mb-6">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getAccountTypeColor(account.accountType)}`}>
            <div className={`w-2 h-2 rounded-full mr-2 ${account.isActive ? 'bg-green-500' : 'bg-gray-400'}`} />
            {account.accountType} Account {account.isActive ? '(Active)' : '(Inactive)'}
          </span>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow border border-gray-200 mb-6">
          <div className="flex space-x-1 p-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as any)}
                className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedTab === tab.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {selectedTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Chart */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Portfolio Performance (30 Days)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" stroke="#666" fontSize={12} />
                    <YAxis stroke="#666" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px'
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Portfolio Allocation */}
            <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Portfolio Allocation</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: any) => [formatBalance(value), '']}
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px'
                      }}
                    />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center space-x-6 mt-4">
                {pieData.map((entry, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                    <span className="text-sm text-gray-600">{entry.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'positions' && (
          <div className="bg-white rounded-lg shadow border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Active Positions</h3>
            </div>
            
            {accountPositions.length === 0 ? (
              <div className="p-8 text-center">
                <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Positions</h3>
                <p className="text-gray-600">Start trading to see your positions here</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {accountPositions.map((position) => (
                  <div key={position.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-700 font-semibold text-sm">
                            {position.symbol.substring(0, 2)}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{position.symbol}</h4>
                          <p className="text-sm text-gray-600">{position.quantity} units • Entry: ₹{position.entryPrice.toFixed(2)}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900">
                          ₹{(position.currentPrice * position.quantity).toLocaleString()}
                        </div>
                        <div className={`text-sm font-medium ${
                          position.unrealizedPL >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {position.unrealizedPL >= 0 ? '+' : ''}₹{position.unrealizedPL.toFixed(2)} ({position.unrealizedPLPercent.toFixed(2)}%)
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {selectedTab === 'transactions' && (
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h3>
            <div className="text-center py-8 text-gray-500">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p>Transaction history will appear here</p>
              <p className="text-sm">All buy/sell orders and alerts will be tracked</p>
            </div>
          </div>
        )}

        {selectedTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Performance Metrics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Return</span>
                    <span className="font-medium">{formatBalance(account.totalPL)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Return %</span>
                    <span className={`font-medium ${totalPLPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {totalPLPercent.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Positions</span>
                    <span className="font-medium">{accountPositions.length}</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Risk Metrics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cash Allocation</span>
                    <span className="font-medium">{((account.availableBalance / account.totalValue) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Equity Allocation</span>
                    <span className="font-medium">{((totalPositionValue / account.totalValue) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Max Position Size</span>
                    <span className="font-medium">10%</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Trading Stats</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Winning Positions</span>
                    <span className="font-medium text-green-600">
                      {accountPositions.filter(p => p.unrealizedPL > 0).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Losing Positions</span>
                    <span className="font-medium text-red-600">
                      {accountPositions.filter(p => p.unrealizedPL < 0).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Win Rate</span>
                    <span className="font-medium">
                      {accountPositions.length > 0 
                        ? ((accountPositions.filter(p => p.unrealizedPL > 0).length / accountPositions.length) * 100).toFixed(1)
                        : 0}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}