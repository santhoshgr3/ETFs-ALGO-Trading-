import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, BarChart3, TrendingUp, Search, Newspaper, Home, TrendingDown, Trophy, Users, Building2 } from 'lucide-react';

export function Navigation() {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/stocks', icon: Building2, label: 'Indian Stocks' },
    { path: '/etfs', icon: BarChart3, label: 'ETF Analysis' },
    { path: '/positions', icon: TrendingUp, label: 'Active Positions' },
    { path: '/negatives', icon: TrendingDown, label: 'Negative Positions' },
    { path: '/profits', icon: Trophy, label: 'Profits' },
    { path: '/news', icon: Newspaper, label: 'News Analysis' },
    { path: '/search', icon: Search, label: 'AI Search' },
    { path: '/accounts', icon: Users, label: 'Accounts' },
  ];

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Activity className="w-8 h-8 text-blue-400" />
            <span className="text-xl font-bold">ETF Trading Pro</span>
          </div>
          
          <div className="flex space-x-1">
            {navItems.map(({ path, icon: Icon, label }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === path
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}