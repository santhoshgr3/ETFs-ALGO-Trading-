import clsx, { ClassValue } from 'classnames';

/**
 * Utility function for conditional class names
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Format currency to Indian Rupees
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format percentage with proper decimals
 */
export function formatPercentage(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format large numbers with abbreviations (K, M, B)
 */
export function formatNumber(num: number): string {
  if (num >= 1e9) {
    return (num / 1e9).toFixed(1) + 'B';
  }
  if (num >= 1e6) {
    return (num / 1e6).toFixed(1) + 'M';
  }
  if (num >= 1e3) {
    return (num / 1e3).toFixed(1) + 'K';
  }
  return num.toString();
}

/**
 * Format date for Indian locale
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Format time for Indian locale
 */
export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

/**
 * Format date and time
 */
export function formatDateTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Calculate percentage change
 */
export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
}

/**
 * Generate a random ID
 */
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

/**
 * Sleep/delay function
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => void>(
  func: T,
  wait: number,
  immediate = false
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return function executedFunction(...args: Parameters<T>) {
    const later = function () {
      timeout = null;
      if (!immediate) func(...args);
    };
    const callNow = immediate && !timeout;
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func(...args);
  };
}

/**
 * Throttle function
 */
export function throttle<T extends (...args: any[]) => void>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Clamp a number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Check if market is currently open (Indian stock market)
 */
export function isMarketOpen(): boolean {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  
  // Market is closed on weekends
  if (day === 0 || day === 6) {
    return false;
  }
  
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentTime = hours * 60 + minutes;
  
  // Market hours: 9:15 AM to 3:30 PM IST
  const marketOpen = 9 * 60 + 15; // 555 minutes
  const marketClose = 15 * 60 + 30; // 930 minutes
  
  return currentTime >= marketOpen && currentTime <= marketClose;
}

/**
 * Get time until market opens/closes
 */
export function getMarketTimeInfo(): {
  isOpen: boolean;
  timeUntilChange: string;
  nextAction: 'opens' | 'closes';
} {
  const now = new Date();
  const day = now.getDay();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentTime = hours * 60 + minutes;
  
  const marketOpen = 9 * 60 + 15; // 9:15 AM
  const marketClose = 15 * 60 + 30; // 3:30 PM
  
  if (day === 0 || day === 6) {
    // Weekend - calculate time until Monday 9:15 AM
    const daysUntilMonday = day === 0 ? 1 : 2;
    const timeUntilMonday = (daysUntilMonday * 24 * 60) + marketOpen - currentTime;
    const hours = Math.floor(timeUntilMonday / 60);
    const mins = timeUntilMonday % 60;
    return {
      isOpen: false,
      timeUntilChange: `${hours}h ${mins}m`,
      nextAction: 'opens',
    };
  }
  
  if (currentTime < marketOpen) {
    // Before market opens
    const timeUntilOpen = marketOpen - currentTime;
    const hours = Math.floor(timeUntilOpen / 60);
    const mins = timeUntilOpen % 60;
    return {
      isOpen: false,
      timeUntilChange: `${hours}h ${mins}m`,
      nextAction: 'opens',
    };
  }
  
  if (currentTime >= marketOpen && currentTime <= marketClose) {
    // Market is open
    const timeUntilClose = marketClose - currentTime;
    const hours = Math.floor(timeUntilClose / 60);
    const mins = timeUntilClose % 60;
    return {
      isOpen: true,
      timeUntilChange: `${hours}h ${mins}m`,
      nextAction: 'closes',
    };
  }
  
  // After market closes - calculate time until next day's open
  const timeUntilNextOpen = (24 * 60) + marketOpen - currentTime;
  const hours = Math.floor(timeUntilNextOpen / 60);
  const mins = timeUntilNextOpen % 60;
  return {
    isOpen: false,
    timeUntilChange: `${hours}h ${mins}m`,
    nextAction: 'opens',
  };
}

/**
 * Safe JSON parse with fallback
 */
export function safeJsonParse<T>(str: string, fallback: T): T {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'absolute';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const success = document.execCommand('copy');
      textArea.remove();
      return success;
    }
  } catch {
    return false;
  }
}
