import { useState, useEffect } from 'react';
import { ETF, Position, TradeAlert, TradingConfig, MarketReport, TradingAccount } from '../types/trading';
import { generateETFData, isMarketOpen } from '../data/etfData';
import { marketDataService } from '../services/marketDataService';
import { brokerService, OrderRequest } from '../services/brokerService';
import { notificationService } from '../services/notificationService';

const DEFAULT_CONFIG: TradingConfig = {
  portfolioValue: 300000, // ₹3,00,000 paper trading amount
  buyThreshold: 1.0,
  sellTarget: 5.0, // 5% profit target
  lossAlertThreshold: 3.0,
  maxPositionSize: 10.0, // 10% of portfolio per trade
  maxSimultaneousPositions: 5, // Max 5 ETFs at once
  priorityBuyingEnabled: true, // Enable priority-based buying
  updateInterval: 3, // 3 hours during market hours
  enableDCA: false,
  dcaInterval: 6, // 6 hours for DCA
  dcaAmount: 5000, // ₹5,000 for each DCA purchase
  stopLossEnabled: false,
  stopLossPercent: 5.0
};

const DEMO_ACCOUNTS: TradingAccount[] = [
  {
    id: '1',
    name: 'Paper Trading Account',
    accountType: 'PAPER',
    balance: 100000,
    availableBalance: 90000,
    totalValue: 105000,
    dailyPL: 2500,
    totalPL: 5000,
    positions: [],
    isActive: true,
    broker: 'Virtual Broker',
    accountNumber: 'PAPER001',
    lastUpdated: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Zerodha Kite',
    accountType: 'DEMO',
    balance: 250000,
    availableBalance: 240000,
    totalValue: 248500,
    dailyPL: -1500,
    totalPL: -1500,
    positions: [],
    isActive: false,
    broker: 'Zerodha',
    accountNumber: 'ZD1234',
    lastUpdated: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Angel Broking',
    accountType: 'DEMO',
    balance: 150000,
    availableBalance: 145000,
    totalValue: 152500,
    dailyPL: 1200,
    totalPL: 2500,
    positions: [],
    isActive: false,
    broker: 'Angel One',
    accountNumber: 'AN5678',
    lastUpdated: new Date().toISOString()
  }
];
export function useTradingEngine() {
  const [etfs, setEtfs] = useState<ETF[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [alerts, setAlerts] = useState<TradeAlert[]>([]);
  const [config, setConfig] = useState<TradingConfig>(DEFAULT_CONFIG);
  const [accounts, setAccounts] = useState<TradingAccount[]>(DEMO_ACCOUNTS);
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>(['1']);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [isRunning, setIsRunning] = useState(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedETFs, setSelectedETFs] = useState<string[]>([]);

  // Initialize data
  useEffect(() => {
    const initialData = generateETFData();
    setEtfs(initialData);
    
    // Load saved positions and alerts from localStorage
    const savedPositions = localStorage.getItem('trading-positions');
    const savedAlerts = localStorage.getItem('trading-alerts');
    
    if (savedPositions) {
      setPositions(JSON.parse(savedPositions));
    }
    if (savedAlerts) {
      setAlerts(JSON.parse(savedAlerts));
    }
  }, []);

  // Auto-update data every 30 seconds when market is open
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      if (isMarketOpen()) {
        updateMarketData();
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [isRunning, positions]);

  // Save positions and alerts to localStorage
  useEffect(() => {
    localStorage.setItem('trading-positions', JSON.stringify(positions));
  }, [positions]);

  useEffect(() => {
    localStorage.setItem('trading-alerts', JSON.stringify(alerts));
  }, [alerts]);

  const updateMarketData = async () => {
    try {
      // Try to get real-time data first
      const isLiveTradingEnabled = import.meta.env.VITE_ENABLE_LIVE_TRADING === 'true';
      let newETFs: ETF[];

      if (isLiveTradingEnabled && isMarketOpen()) {
        try {
          console.log('Fetching real-time market data...');
          newETFs = await marketDataService.getRealTimeETFData([
            'NIFTYBEES', 'JUNIORBEES', 'BANKBEES', 'GOLDBEES', 'LIQUIDBEES'
          ]);
          console.log('Real-time data fetched successfully');
        } catch (error) {
          console.warn('Real-time data failed, falling back to simulated data:', error);
          newETFs = generateETFData();
        }
      } else {
        // Use simulated data for development/testing
        newETFs = generateETFData();
      }

      setEtfs(newETFs);
      setLastUpdate(new Date());

      // Check trading conditions
      if (isRunning) {
        await checkBuySignals(newETFs);
      }
      checkSellSignals(newETFs);
      checkAlertSignals(newETFs);
      
      // Check DCA opportunities
      if (config.enableDCA) {
        checkDCAOpportunities(newETFs);
      }
    } catch (error) {
      console.error('Market data update failed:', error);
    }
  };

  const checkBuySignals = (currentETFs: ETF[]) => {
    if (positions.length >= config.maxSimultaneousPositions) {
      return; // Don't buy if we're at position limit
    }

    const activeAccounts = accounts.filter(a => selectedAccounts.includes(a.id));
    if (activeAccounts.length === 0 || !activeAccounts.some(a => a.availableBalance >= 10000)) {
      return; // Don't buy if no active account or insufficient balance
    }

    currentETFs.forEach(etf => {
      // Buy Rule: Auto buy if opening price is 1% less than previous close
      const dropPercent = ((etf.previousClose - etf.currentPrice) / etf.previousClose) * 100;
      
      if (dropPercent >= config.buyThreshold) {
        // Check if we already have this ETF
        const existingPosition = positions.find(pos => pos.symbol === etf.symbol);
        if (!existingPosition) {
          executeBuy(etf);
        }
      }
    });
  };

  const checkDCAOpportunities = (currentETFs: ETF[]) => {
    positions.forEach(position => {
      const currentETF = currentETFs.find(etf => etf.symbol === position.symbol);
      if (!currentETF) return;

      // Check if it's time for DCA (simplified - check if position is older than DCA interval)
      const positionAge = Date.now() - new Date(position.entryDate).getTime();
      const dcaIntervalMs = config.dcaInterval * 60 * 60 * 1000;
      
      if (positionAge >= dcaIntervalMs && position.unrealizedPLPercent < -2) {
        executeDCA(currentETF, position);
      }
    });
  };

  const executeDCA = (etf: ETF, existingPosition: Position) => {
    const dcaQuantity = Math.floor(config.dcaAmount / etf.currentPrice);
    
    if (dcaQuantity > 0) {
      // Update existing position with averaged price
      const totalQuantity = existingPosition.quantity + dcaQuantity;
      const totalCost = (existingPosition.entryPrice * existingPosition.quantity) + (etf.currentPrice * dcaQuantity);
      const averagePrice = totalCost / totalQuantity;
      
      setPositions(prev => 
        prev.map(p => 
          p.id === existingPosition.id 
            ? { ...p, quantity: totalQuantity, entryPrice: averagePrice }
            : p
        )
      );
      
      // Update account balance
      updateAccountBalance(-dcaQuantity * etf.currentPrice);
      createAlert({
        symbol: etf.symbol,
        type: 'BUY',
        message: `📊 DCA [${accounts.find(a => a.id === activeAccount)?.name}]: Added ${dcaQuantity} units at ₹${etf.currentPrice} (avg: ₹${averagePrice.toFixed(2)})`,
        priority: 'MEDIUM'
      });
    }
  };


  const checkSellSignals = (currentETFs: ETF[]) => {
    const updatedPositions = positions.map(position => {
      const currentETF = currentETFs.find(etf => etf.symbol === position.symbol);
      if (!currentETF) return position;

      const updatedPosition = {
        ...position,
        currentPrice: currentETF.currentPrice,
        unrealizedPL: (currentETF.currentPrice - position.entryPrice) * position.quantity,
        unrealizedPLPercent: ((currentETF.currentPrice - position.entryPrice) / position.entryPrice) * 100
      };

      // Sell Rule: Sell when price reaches 5% profit from buy price
      if (updatedPosition.unrealizedPLPercent >= config.sellTarget) {
        executeSell(updatedPosition);
        return null; // Will be filtered out
      }

      // Check stop loss
      if (config.stopLossEnabled && updatedPosition.unrealizedPLPercent <= -config.stopLossPercent) {
        executeStopLoss(updatedPosition);
        return null; // Will be filtered out
      }

      return updatedPosition;
    }).filter(Boolean) as Position[];

    setPositions(updatedPositions);
  };

  const checkAlertSignals = (currentETFs: ETF[]) => {
    positions.forEach(position => {
      const currentETF = currentETFs.find(etf => etf.symbol === position.symbol);
      if (!currentETF) return;

      const lossPercent = ((currentETF.currentPrice - position.entryPrice) / position.entryPrice) * 100;
      
      // Alert Rule: Send notification if price drops 3% below buy price
      if (lossPercent <= -config.lossAlertThreshold && !position.alertTriggered) {
        createAlert({
          symbol: position.symbol,
          type: 'LOSS_ALERT',
          message: `🚨 LOSS ALERT [${accounts.find(a => a.id === activeAccount)?.name}]: ${position.symbol} down ${Math.abs(lossPercent).toFixed(2)}% from entry price ₹${position.entryPrice.toFixed(2)} → ₹${currentETF.currentPrice.toFixed(2)}`,
          priority: 'HIGH'
        });

        // Mark alert as triggered
        setPositions(prev => 
          prev.map(p => 
            p.id === position.id ? { ...p, alertTriggered: true } : p
          )
        );
      }
    });
  };

  const executeStopLoss = (position: Position) => {
    setPositions(prev => prev.filter(p => p.id !== position.id));
    updateAccountBalance(position.quantity * position.currentPrice);
    
    createAlert({
      symbol: position.symbol,
      type: 'SELL',
      message: `🛑 STOP LOSS [${accounts.find(a => a.id === activeAccount)?.name}]: Sold ${position.quantity} units of ${position.symbol} at ₹${position.currentPrice} (${position.unrealizedPLPercent.toFixed(2)}% loss)`,
      priority: 'HIGH'
    });
  };

  const executeBuy = async (etf: ETF) => {
    // Risk Control: Limit position size to 10% of portfolio value
    const positionValue = config.portfolioValue * (config.maxPositionSize / 100);
    const quantity = Math.floor(positionValue / etf.currentPrice);
    
    // Select account with highest available balance for this trade
    const activeAccounts = accounts.filter((a: TradingAccount) => selectedAccounts.includes(a.id));
    const selectedAccount = activeAccounts.reduce((prev: TradingAccount, current: TradingAccount) => 
      (current.availableBalance > prev.availableBalance) ? current : prev
    );
    
    if (quantity > 0) {
      // Check if live trading is enabled
      const isLiveTradingEnabled = import.meta.env.VITE_ENABLE_LIVE_TRADING === 'true';
      
      if (isLiveTradingEnabled && selectedAccount.accountType === 'LIVE') {
        try {
          // Place real order through broker
          const orderRequest: OrderRequest = {
            symbol: etf.symbol,
            quantity,
            price: etf.currentPrice,
            orderType: 'BUY',
            productType: 'DELIVERY'
          };

          const orderResponse = await brokerService.placeOrder(orderRequest);
          
          if (orderResponse.status === 'SUCCESS') {
            const newPosition: Position = {
              id: orderResponse.orderId,
              accountId: selectedAccount.id,
              symbol: etf.symbol,
              name: etf.name,
              entryPrice: orderResponse.price || etf.currentPrice,
              currentPrice: etf.currentPrice,
              quantity: orderResponse.quantity || quantity,
              entryDate: new Date().toISOString(),
              unrealizedPL: 0,
              unrealizedPLPercent: 0,
              alertTriggered: false
            };

            setPositions(prev => [...prev, newPosition]);
            updateAccountBalance(selectedAccount.id, -(orderResponse.quantity || quantity) * (orderResponse.price || etf.currentPrice));
            
            const alert = {
              symbol: etf.symbol,
              type: 'BUY' as const,
              message: `📈 LIVE BUY EXECUTED [${selectedAccount.name}]: ${orderResponse.quantity || quantity} units of ${etf.symbol} at ₹${(orderResponse.price || etf.currentPrice).toFixed(2)} (Order ID: ${orderResponse.orderId})`,
              priority: 'HIGH' as const
            };
            
            createAlert(alert);
            await notificationService.sendAlert({
              id: Date.now().toString(),
              timestamp: new Date().toISOString(),
              ...alert
            });
          } else {
            console.error('Order rejected:', orderResponse.message);
            createAlert({
              symbol: etf.symbol,
              type: 'BUY',
              message: `❌ BUY ORDER REJECTED [${selectedAccount.name}]: ${orderResponse.message}`,
              priority: 'HIGH'
            });
          }
        } catch (error) {
          console.error('Order placement failed:', error);
          createAlert({
            symbol: etf.symbol,
            type: 'BUY',
            message: `❌ BUY ORDER FAILED [${selectedAccount.name}]: ${error}`,
            priority: 'HIGH'
          });
        }
      } else {
        // Paper trading or demo mode
        const newPosition: Position = {
          id: Date.now().toString(),
          accountId: selectedAccount.id,
          symbol: etf.symbol,
          name: etf.name,
          entryPrice: etf.currentPrice,
          currentPrice: etf.currentPrice,
          quantity,
          entryDate: new Date().toISOString(),
          unrealizedPL: 0,
          unrealizedPLPercent: 0,
          alertTriggered: false
        };

        setPositions(prev => [...prev, newPosition]);
        updateAccountBalance(selectedAccount.id, -quantity * etf.currentPrice);
        
        const alert = {
          symbol: etf.symbol,
          type: 'BUY' as const,
          message: `📈 ${selectedAccount.accountType} BUY [${selectedAccount.name}]: ${quantity} units of ${etf.symbol} at ₹${etf.currentPrice.toFixed(2)} (Total: ₹${(quantity * etf.currentPrice).toFixed(2)}) - Target: ₹${(etf.currentPrice * 1.05).toFixed(2)} (+5%)`,
          priority: 'MEDIUM' as const
        };
        
        createAlert(alert);
        
        // Send notification for paper trading too (but lower priority)
        if (selectedAccount.accountType === 'PAPER') {
          await notificationService.sendAlert({
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            ...alert
          });
        }
      }
    }
  };

  const executeSell = (position: Position) => {
    setPositions(prev => prev.filter(p => p.id !== position.id));
    
    updateAccountBalance(position.accountId || selectedAccounts[0], position.quantity * position.currentPrice);
    const totalValue = position.quantity * position.currentPrice;
    const profit = position.unrealizedPL;
    const account = accounts.find(a => a.id === (position.accountId || selectedAccounts[0]));
    
    createAlert({
      symbol: position.symbol,
      type: 'SELL',
      message: `💰 SELL EXECUTED [${account?.name}]: ${position.quantity} units of ${position.symbol} at ₹${position.currentPrice.toFixed(2)} (Total: ₹${totalValue.toFixed(2)}) - Profit: ₹${profit.toFixed(2)} (+${position.unrealizedPLPercent.toFixed(2)}%)`,
      priority: 'MEDIUM'
    });
  };

  const updateAccountBalance = (accountId: string, amount: number) => {
    setAccounts(prev => prev.map(account => 
      account.id === accountId 
        ? { 
            ...account, 
            availableBalance: account.availableBalance + amount,
            lastUpdated: new Date().toISOString()
          }
        : account
    ));
  };

  const createAlert = (alertData: Omit<TradeAlert, 'id' | 'timestamp'>) => {
    const newAlert: TradeAlert = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...alertData
    };

    setAlerts(prev => [newAlert, ...prev.slice(0, 49)]); // Keep last 50 alerts
  };

  const generateReport = (): MarketReport => {
    const totalPortfolioValue = positions.reduce((sum, pos) => sum + (pos.currentPrice * pos.quantity), 0);
    const totalPL = positions.reduce((sum, pos) => sum + pos.unrealizedPL, 0);
    
    const sortedPositions = [...positions].sort((a, b) => b.unrealizedPLPercent - a.unrealizedPLPercent);
    
    return {
      date: new Date().toLocaleDateString('en-IN'),
      totalPortfolioValue,
      dailyPL: totalPL,
      activePositions: positions.length,
      alerts: alerts.filter(a => a.timestamp.startsWith(new Date().toISOString().split('T')[0])).length,
      topPerformer: sortedPositions[0]?.symbol || 'None',
      worstPerformer: sortedPositions[sortedPositions.length - 1]?.symbol || 'None',
      marketSentiment: totalPL > 0 ? 'POSITIVE' : totalPL < -1000 ? 'NEGATIVE' : 'NEUTRAL'
    };
  };

  const toggleTrading = () => {
    setIsRunning(!isRunning);
    if (!isRunning) {
      updateMarketData();
    }
  };

  const clearAlerts = () => {
    setAlerts([]);
  };

  const resetPositions = () => {
    setPositions([]);
    setAlerts([]);
  };

  const filteredETFs = etfs.filter(etf => 
    searchTerm === '' || 
    etf.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    etf.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return {
    etfs: filteredETFs,
    positions,
    alerts,
    config,
    lastUpdate,
    isRunning,
    searchTerm,
    selectedETFs,
    accounts,
    selectedAccounts,
    isMarketOpen: isMarketOpen(),
    report: generateReport(),
    updateMarketData,
    toggleTrading,
    clearAlerts,
    resetPositions,
    setConfig,
    setSearchTerm,
    setSelectedETFs,
    setSelectedAccounts,
    setAccounts
  };
}