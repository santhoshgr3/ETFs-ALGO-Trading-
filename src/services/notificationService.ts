import { TradeAlert } from '../types/trading';

export interface NotificationProvider {
  name: string;
  send(message: string, priority: 'HIGH' | 'MEDIUM' | 'LOW'): Promise<boolean>;
}

// Email Notification Provider
class EmailProvider implements NotificationProvider {
  name = 'Email';
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async send(message: string, priority: 'HIGH' | 'MEDIUM' | 'LOW'): Promise<boolean> {
    try {
      // Using a service like SendGrid, Mailgun, or similar
      const response = await fetch('https://api.sendgrid.v3/mail/send', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          personalizations: [{
            to: [{ email: 'your-email@example.com' }],
            subject: `Trading Alert - ${priority} Priority`
          }],
          from: { email: 'noreply@yourdomain.com' },
          content: [{
            type: 'text/plain',
            value: message
          }]
        })
      });

      return response.ok;
    } catch (error) {
      console.error('Email notification failed:', error);
      return false;
    }
  }
}

// WhatsApp Business API Provider
class WhatsAppProvider implements NotificationProvider {
  name = 'WhatsApp';
  private apiKey: string;
  private phoneNumber: string;

  constructor(apiKey: string, phoneNumber: string) {
    this.apiKey = apiKey;
    this.phoneNumber = phoneNumber;
  }

  async send(message: string, priority: 'HIGH' | 'MEDIUM' | 'LOW'): Promise<boolean> {
    try {
      // Using WhatsApp Business API
      const response = await fetch('https://graph.facebook.com/v17.0/YOUR_PHONE_NUMBER_ID/messages', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: this.phoneNumber,
          type: 'text',
          text: {
            body: `🤖 TRADING BOT ALERT\\n\\n${message}\\n\\nPriority: ${priority}`
          }
        })
      });

      return response.ok;
    } catch (error) {
      console.error('WhatsApp notification failed:', error);
      return false;
    }
  }
}

// Telegram Bot Provider
class TelegramProvider implements NotificationProvider {
  name = 'Telegram';
  private botToken: string;
  private chatId: string;

  constructor(botToken: string, chatId: string) {
    this.botToken = botToken;
    this.chatId = chatId;
  }

  async send(message: string, priority: 'HIGH' | 'MEDIUM' | 'LOW'): Promise<boolean> {
    try {
      const emoji = priority === 'HIGH' ? '🚨' : priority === 'MEDIUM' ? '📊' : '💼';
      const formattedMessage = `${emoji} *TRADING ALERT*\\n\\n${message}\\n\\n_Priority: ${priority}_`;

      const response = await fetch(`https://api.telegram.org/bot${this.botToken}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          chat_id: this.chatId,
          text: formattedMessage,
          parse_mode: 'Markdown'
        })
      });

      return response.ok;
    } catch (error) {
      console.error('Telegram notification failed:', error);
      return false;
    }
  }
}

// Browser Push Notification Provider
class BrowserPushProvider implements NotificationProvider {
  name = 'Browser Push';

  async send(message: string, priority: 'HIGH' | 'MEDIUM' | 'LOW'): Promise<boolean> {
    try {
      if (!('Notification' in window)) {
        console.warn('Browser does not support notifications');
        return false;
      }

      if (Notification.permission === 'granted') {
        const notification = new Notification(`Trading Alert - ${priority}`, {
          body: message,
          icon: '/favicon.ico',
          badge: '/favicon.ico'
        });

        // Auto close after 10 seconds for non-high priority
        if (priority !== 'HIGH') {
          setTimeout(() => notification.close(), 10000);
        }

        return true;
      } else if (Notification.permission === 'default') {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          return this.send(message, priority);
        }
      }

      return false;
    } catch (error) {
      console.error('Browser push notification failed:', error);
      return false;
    }
  }
}

// Main Notification Service
export class NotificationService {
  private providers: NotificationProvider[] = [];
  private isEnabled = true;

  constructor() {
    this.initializeProviders();
  }

  private initializeProviders() {
    // Always add browser notifications
    this.providers.push(new BrowserPushProvider());

    // Add other providers based on available credentials
    const emailKey = import.meta.env.VITE_EMAIL_SERVICE_API_KEY;
    if (emailKey) {
      this.providers.push(new EmailProvider(emailKey));
    }

    const whatsappKey = import.meta.env.VITE_WHATSAPP_API_KEY;
    const phoneNumber = import.meta.env.VITE_WHATSAPP_PHONE_NUMBER;
    if (whatsappKey && phoneNumber) {
      this.providers.push(new WhatsAppProvider(whatsappKey, phoneNumber));
    }

    const telegramToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const telegramChatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;
    if (telegramToken && telegramChatId) {
      this.providers.push(new TelegramProvider(telegramToken, telegramChatId));
    }
  }

  async sendAlert(alert: TradeAlert): Promise<void> {
    if (!this.isEnabled) return;

    const message = this.formatAlertMessage(alert);
    
    // Send notifications through all available providers
    const promises = this.providers.map(provider => 
      provider.send(message, alert.priority).catch(error => {
        console.error(`Notification failed for ${provider.name}:`, error);
        return false;
      })
    );

    const results = await Promise.all(promises);
    const successCount = results.filter(Boolean).length;
    
    console.log(`Notification sent via ${successCount}/${this.providers.length} providers`);
  }

  private formatAlertMessage(alert: TradeAlert): string {
    const timestamp = new Date(alert.timestamp).toLocaleString('en-IN');
    
    return `${alert.message}\\n\\nTime: ${timestamp}\\nType: ${alert.type}\\nSymbol: ${alert.symbol}`;
  }

  async sendCustomMessage(message: string, priority: 'HIGH' | 'MEDIUM' | 'LOW' = 'MEDIUM'): Promise<void> {
    if (!this.isEnabled) return;

    const promises = this.providers.map(provider => 
      provider.send(message, priority).catch(error => {
        console.error(`Custom notification failed for ${provider.name}:`, error);
        return false;
      })
    );

    await Promise.all(promises);
  }

  setEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
  }

  getProviders(): string[] {
    return this.providers.map(p => p.name);
  }

  async testNotifications(): Promise<void> {
    await this.sendCustomMessage(
      '🧪 Test notification from your ETF Trading Bot\\n\\nIf you receive this, notifications are working correctly!',
      'LOW'
    );
  }

  // Request browser notification permission
  async requestBrowserPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
}

// Export singleton instance
export const notificationService = new NotificationService();
