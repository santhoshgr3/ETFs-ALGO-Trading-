import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { useTradingEngine } from './hooks/useTradingEngine';
import { Navigation } from './components/Navigation';
import { TradingHeader } from './components/TradingHeader';
import { TradingSettings } from './components/TradingSettings';
import { QuickTradeControls } from './components/QuickTradeControls';
import { SearchAndFilter } from './components/SearchAndFilter';
import { ETFList } from './components/ETFList';
import { ActivePositions } from './components/ActivePositions';
import { NegativePositions } from './components/NegativePositions';
import { AlertsPanel } from './components/AlertsPanel';
import { MarketReport } from './components/MarketReport';
import { AnalysisReports } from './components/AnalysisReports';
import { TradingAccounts } from './components/TradingAccounts';
import { ETFListPage } from './components/ETFListPage';
import { ETFDetailsPage } from './components/ETFDetailsPage';
import { NewsAnalysisPage } from './components/NewsAnalysisPage';
import { SearchEnginesPage } from './components/SearchEnginesPage';
import { AccountDetailsPage } from './components/AccountDetailsPage';
import { ActivePositionsPage } from './components/ActivePositionsPage';
import { NegativePositionsPage } from './components/NegativePositionsPage';
import { ProfitsPage } from './components/ProfitsPage';
import { StocksPage } from './components/StocksPage';
import { StockDetailsPage } from './components/StockDetailsPage';
import { AccountsPage } from './components/AccountsPage';

function Dashboard() {
  const [showSettings, setShowSettings] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const {
    etfs,
    positions,
    alerts,
    config,
    lastUpdate,
    isRunning,
    isMarketOpen,
    searchTerm,
    selectedETFs,
    accounts,
    selectedAccounts,
    report,
    updateMarketData,
    toggleTrading,
    clearAlerts,
    resetPositions,
    setConfig,
    setSearchTerm,
    setSelectedETFs,
    setSelectedAccounts,
    setAccounts
  } = useTradingEngine();

  const handleTriggerAlert = (position: any) => {
    // Simulate sending alert
    console.log(`Alert triggered for ${position.symbol}`);
    // In real implementation, this would send email/WhatsApp notifications
  };

  return (
    <>
      <TradingHeader
        isRunning={isRunning}
        isMarketOpen={isMarketOpen}
        lastUpdate={lastUpdate}
        onToggleTrading={toggleTrading}
        onRefresh={updateMarketData}
        onOpenSettings={() => setShowSettings(true)}
      />
      
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Market Report */}
        <div className="mb-6">
          <MarketReport report={report} />
        </div>

        {/* Quick Trading Controls */}
        <QuickTradeControls
          config={config}
          onUpdateConfig={setConfig}
          onOpenSettings={() => setShowSettings(true)}
        />

        {/* Trading Accounts */}
        <div className="mb-6">
          <TradingAccounts
            accounts={accounts}
            selectedAccounts={selectedAccounts}
            onAccountChange={setSelectedAccounts}
            onUpdateAccounts={setAccounts}
          />
        </div>

        {/* Search and Filter */}
        <div className="mb-6">
          <SearchAndFilter
            searchTerm={searchTerm}
            selectedETFs={selectedETFs}
            onSearchChange={setSearchTerm}
            onETFSelectionChange={setSelectedETFs}
          />
        </div>
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div>
            <ETFList etfs={etfs} />
          </div>
          
          <div>
            <ActivePositions positions={positions} />
          </div>
          
          <div>
            <NegativePositions 
              positions={positions} 
              lossThreshold={config.lossAlertThreshold}
              onTriggerAlert={handleTriggerAlert}
            />
          </div>
        </div>

        {/* Alerts Panel */}
        <div className="mb-6">
          <AlertsPanel alerts={alerts} onClearAlerts={clearAlerts} />
        </div>

        {/* Analysis Reports */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() => setShowAnalysis(!showAnalysis)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {showAnalysis ? 'Hide' : 'Show'} Analysis & Reports
            </button>
          </div>
          
          {showAnalysis && (
            <AnalysisReports etfs={etfs} positions={positions} />
          )}
        </div>

        {/* Debug Panel (Paper Trading Mode) */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-yellow-800">Paper Trading Mode</h3>
              <p className="text-xs text-yellow-700 mt-1">
                This is a simulation for testing purposes. No real trades are executed.
              </p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={resetPositions}
                className="px-3 py-1 text-xs bg-yellow-200 text-yellow-800 rounded hover:bg-yellow-300"
              >
                Reset Portfolio
              </button>
              <button
                onClick={clearAlerts}
                className="px-3 py-1 text-xs bg-yellow-200 text-yellow-800 rounded hover:bg-yellow-300"
              >
                Clear Alerts
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      <TradingSettings
        config={config}
        onUpdateConfig={setConfig}
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </>
  );
}

function App() {
  const {
    positions,
    config,
    accounts
  } = useTradingEngine();

  const handleTriggerAlert = (position: any) => {
    console.log(`Alert triggered for ${position.symbol}`);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navigation />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/stocks" element={<StocksPage />} />
          <Route path="/stock/:symbol" element={<StockDetailsPage />} />
          <Route path="/etfs" element={<ETFListPage />} />
          <Route path="/etf/:symbol" element={<ETFDetailsPage />} />
          <Route 
            path="/account/:accountId" 
            element={<AccountDetailsPage accounts={accounts} positions={positions} />} 
          />
          <Route 
            path="/positions" 
            element={<ActivePositionsPage positions={positions} />} 
          />
          <Route 
            path="/negatives" 
            element={
              <NegativePositionsPage 
                positions={positions} 
                lossThreshold={config.lossAlertThreshold} 
                onTriggerAlert={handleTriggerAlert} 
              />
            } 
          />
          <Route 
            path="/profits" 
            element={<ProfitsPage positions={positions} />} 
          />
          <Route path="/news" element={<NewsAnalysisPage />} />
          <Route path="/search" element={<SearchEnginesPage />} />
          <Route path="/accounts" element={<AccountsPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;