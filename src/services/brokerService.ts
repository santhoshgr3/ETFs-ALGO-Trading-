import { Position } from '../types/trading';

export interface OrderRequest {
  symbol: string;
  quantity: number;
  price: number;
  orderType: 'BUY' | 'SELL';
  productType: 'DELIVERY' | 'INTRADAY';
}

export interface OrderResponse {
  orderId: string;
  status: 'SUCCESS' | 'PENDING' | 'REJECTED';
  message: string;
  price?: number;
  quantity?: number;
}

export interface BrokerAPI {
  name: string;
  isConnected: boolean;
  connect(): Promise<boolean>;
  placeOrder(order: OrderRequest): Promise<OrderResponse>;
  getPositions(): Promise<Position[]>;
  getAccountBalance(): Promise<number>;
  disconnect(): void;
}

// Zerodha Kite API Integration
class ZerodhaKiteAPI implements BrokerAPI {
  name = 'Zerodha Kite';
  isConnected = false;
  private apiKey: string;
  private accessToken: string;
  private baseUrl = 'https://api.kite.trade';

  constructor(apiKey: string, accessToken: string) {
    this.apiKey = apiKey;
    this.accessToken = accessToken;
  }

  async connect(): Promise<boolean> {
    try {
      // Test connection by fetching profile
      const response = await fetch(`${this.baseUrl}/user/profile`, {
        headers: {
          'Authorization': `token ${this.apiKey}:${this.accessToken}`,
          'X-Kite-Version': '3'
        }
      });
      
      this.isConnected = response.ok;
      return this.isConnected;
    } catch (error) {
      console.error('Zerodha connection failed:', error);
      return false;
    }
  }

  async placeOrder(order: OrderRequest): Promise<OrderResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/orders/regular`, {
        method: 'POST',
        headers: {
          'Authorization': `token ${this.apiKey}:${this.accessToken}`,
          'X-Kite-Version': '3',
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          tradingsymbol: order.symbol,
          exchange: 'BSE',
          transaction_type: order.orderType,
          order_type: 'MARKET',
          quantity: order.quantity.toString(),
          product: order.productType,
          validity: 'DAY'
        })
      });

      const data = await response.json();
      
      if (data.status === 'success') {
        return {
          orderId: data.data.order_id,
          status: 'SUCCESS',
          message: 'Order placed successfully',
          price: order.price,
          quantity: order.quantity
        };
      } else {
        return {
          orderId: '',
          status: 'REJECTED',
          message: data.message || 'Order failed'
        };
      }
    } catch (error) {
      return {
        orderId: '',
        status: 'REJECTED',
        message: `Order failed: ${error}`
      };
    }
  }

  async getPositions(): Promise<Position[]> {
    try {
      const response = await fetch(`${this.baseUrl}/portfolio/positions`, {
        headers: {
          'Authorization': `token ${this.apiKey}:${this.accessToken}`,
          'X-Kite-Version': '3'
        }
      });

      const data = await response.json();
      
      if (data.status === 'success') {
        return data.data.net.map((pos: any) => ({
          id: `${pos.tradingsymbol}_${Date.now()}`,
          symbol: pos.tradingsymbol,
          name: pos.tradingsymbol,
          entryPrice: pos.average_price,
          currentPrice: pos.last_price,
          quantity: pos.quantity,
          entryDate: new Date().toISOString(),
          unrealizedPL: pos.pnl,
          unrealizedPLPercent: ((pos.last_price - pos.average_price) / pos.average_price) * 100,
          alertTriggered: false
        }));
      }
      
      return [];
    } catch (error) {
      console.error('Error fetching positions:', error);
      return [];
    }
  }

  async getAccountBalance(): Promise<number> {
    try {
      const response = await fetch(`${this.baseUrl}/user/margins`, {
        headers: {
          'Authorization': `token ${this.apiKey}:${this.accessToken}`,
          'X-Kite-Version': '3'
        }
      });

      const data = await response.json();
      
      if (data.status === 'success') {
        return data.data.equity.available.cash;
      }
      
      return 0;
    } catch (error) {
      console.error('Error fetching balance:', error);
      return 0;
    }
  }

  disconnect(): void {
    this.isConnected = false;
  }
}

// Angel One API Integration
class AngelOneAPI implements BrokerAPI {
  name = 'Angel One';
  isConnected = false;
  private apiKey: string;
  private clientId: string;
  private jwtToken: string = '';
  private baseUrl = 'https://apiconnect.angelbroking.com';

  constructor(apiKey: string, clientId: string) {
    this.apiKey = apiKey;
    this.clientId = clientId;
  }

  async connect(): Promise<boolean> {
    try {
      // Angel One requires authentication to get JWT token
      // This is a simplified example - actual implementation requires TOTP
      const response = await fetch(`${this.baseUrl}/rest/auth/angelbroking/user/v1/loginByPassword`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserType': 'USER',
          'X-SourceID': 'WEB',
          'X-ClientLocalIP': '127.0.0.1',
          'X-ClientPublicIP': '127.0.0.1',
          'X-MACAddress': '00:00:00:00:00:00',
          'X-PrivateKey': this.apiKey
        },
        body: JSON.stringify({
          clientcode: this.clientId,
          password: 'your_password', // This should be handled securely
          totp: 'your_totp' // TOTP from authenticator app
        })
      });

      const data = await response.json();
      
      if (data.status && data.data) {
        this.jwtToken = data.data.jwtToken;
        this.isConnected = true;
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Angel One connection failed:', error);
      return false;
    }
  }

  async placeOrder(order: OrderRequest): Promise<OrderResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/rest/secure/angelbroking/order/v1/placeOrder`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.jwtToken}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserType': 'USER',
          'X-SourceID': 'WEB',
          'X-ClientLocalIP': '127.0.0.1',
          'X-ClientPublicIP': '127.0.0.1',
          'X-MACAddress': '00:00:00:00:00:00',
          'X-PrivateKey': this.apiKey
        },
        body: JSON.stringify({
          variety: 'NORMAL',
          tradingsymbol: order.symbol,
          symboltoken: '99926000', // You need to get this from instrument master
          transactiontype: order.orderType,
          exchange: 'BSE',
          ordertype: 'MARKET',
          producttype: order.productType === 'DELIVERY' ? 'DELIVERY' : 'INTRADAY',
          duration: 'DAY',
          price: '0',
          squareoff: '0',
          stoploss: '0',
          quantity: order.quantity.toString()
        })
      });

      const data = await response.json();
      
      return {
        orderId: data.data?.orderid || '',
        status: data.status ? 'SUCCESS' : 'REJECTED',
        message: data.message || 'Order processed',
        price: order.price,
        quantity: order.quantity
      };
    } catch (error) {
      return {
        orderId: '',
        status: 'REJECTED',
        message: `Order failed: ${error}`
      };
    }
  }

  async getPositions(): Promise<Position[]> {
    try {
      const response = await fetch(`${this.baseUrl}/rest/secure/angelbroking/portfolio/v1/getPosition`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.jwtToken}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserType': 'USER',
          'X-SourceID': 'WEB',
          'X-ClientLocalIP': '127.0.0.1',
          'X-ClientPublicIP': '127.0.0.1',
          'X-MACAddress': '00:00:00:00:00:00',
          'X-PrivateKey': this.apiKey
        }
      });

      const data = await response.json();
      
      if (data.status && data.data) {
        return data.data.map((pos: any) => ({
          id: `${pos.tradingsymbol}_${Date.now()}`,
          symbol: pos.tradingsymbol,
          name: pos.tradingsymbol,
          entryPrice: parseFloat(pos.avgprice),
          currentPrice: parseFloat(pos.ltp),
          quantity: parseInt(pos.netqty),
          entryDate: new Date().toISOString(),
          unrealizedPL: parseFloat(pos.pnl),
          unrealizedPLPercent: ((parseFloat(pos.ltp) - parseFloat(pos.avgprice)) / parseFloat(pos.avgprice)) * 100,
          alertTriggered: false
        }));
      }
      
      return [];
    } catch (error) {
      console.error('Error fetching Angel One positions:', error);
      return [];
    }
  }

  async getAccountBalance(): Promise<number> {
    try {
      const response = await fetch(`${this.baseUrl}/rest/secure/angelbroking/user/v1/getRMS`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.jwtToken}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-UserType': 'USER',
          'X-SourceID': 'WEB',
          'X-ClientLocalIP': '127.0.0.1',
          'X-ClientPublicIP': '127.0.0.1',
          'X-MACAddress': '00:00:00:00:00:00',
          'X-PrivateKey': this.apiKey
        }
      });

      const data = await response.json();
      
      if (data.status && data.data) {
        return parseFloat(data.data.availablecash);
      }
      
      return 0;
    } catch (error) {
      console.error('Error fetching Angel One balance:', error);
      return 0;
    }
  }

  disconnect(): void {
    this.isConnected = false;
    this.jwtToken = '';
  }
}

// Broker Service to manage multiple brokers
export class BrokerService {
  private brokers: Map<string, BrokerAPI> = new Map();
  private activeBroker: string | null = null;

  constructor() {
    this.initializeBrokers();
  }

  private initializeBrokers() {
    // Initialize brokers based on available credentials
    const zerodhaKey = import.meta.env.VITE_ZERODHA_API_KEY;
    const zerodhaToken = import.meta.env.VITE_ZERODHA_ACCESS_TOKEN;
    
    if (zerodhaKey && zerodhaToken) {
      this.brokers.set('zerodha', new ZerodhaKiteAPI(zerodhaKey, zerodhaToken));
    }

    const angelKey = import.meta.env.VITE_ANGEL_ONE_API_KEY;
    const angelClientId = import.meta.env.VITE_ANGEL_ONE_CLIENT_ID;
    
    if (angelKey && angelClientId) {
      this.brokers.set('angel', new AngelOneAPI(angelKey, angelClientId));
    }
  }

  async connectBroker(brokerId: string): Promise<boolean> {
    const broker = this.brokers.get(brokerId);
    if (!broker) return false;

    const connected = await broker.connect();
    if (connected) {
      this.activeBroker = brokerId;
    }
    
    return connected;
  }

  getActiveBroker(): BrokerAPI | null {
    if (!this.activeBroker) return null;
    return this.brokers.get(this.activeBroker) || null;
  }

  getAvailableBrokers(): string[] {
    return Array.from(this.brokers.keys());
  }

  async placeOrder(order: OrderRequest): Promise<OrderResponse> {
    const broker = this.getActiveBroker();
    if (!broker || !broker.isConnected) {
      return {
        orderId: '',
        status: 'REJECTED',
        message: 'No active broker connection'
      };
    }

    return broker.placeOrder(order);
  }

  async getPositions(): Promise<Position[]> {
    const broker = this.getActiveBroker();
    if (!broker || !broker.isConnected) {
      return [];
    }

    return broker.getPositions();
  }

  async getAccountBalance(): Promise<number> {
    const broker = this.getActiveBroker();
    if (!broker || !broker.isConnected) {
      return 0;
    }

    return broker.getAccountBalance();
  }

  disconnectAll(): void {
    this.brokers.forEach(broker => broker.disconnect());
    this.activeBroker = null;
  }
}

// Export singleton instance
export const brokerService = new BrokerService();
