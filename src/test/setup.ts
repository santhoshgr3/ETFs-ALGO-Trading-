import '@testing-library/jest-dom';

// Mock environment variables
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

// Mock WebSocket
global.WebSocket = class WebSocket {
  constructor(url: string) {
    setTimeout(() => {
      this.onopen?.(new Event('open'));
    }, 100);
  }
  onopen: ((event: Event) => void) | null = null;
  onclose: ((event: CloseEvent) => void) | null = null;
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: Event) => void) | null = null;
  send() {}
  close() {}
  readyState = 1;
  CONNECTING = 0;
  OPEN = 1;
  CLOSING = 2;
  CLOSED = 3;
};

// Mock Notification API
Object.defineProperty(window, 'Notification', {
  writable: true,
  value: class Notification {
    static permission = 'granted';
    static requestPermission = () => Promise.resolve('granted');
    constructor(title: string, options?: NotificationOptions) {
      // Mock implementation
    }
    close() {}
  },
});

// Mock localStorage
const localStorageMock = {
  getItem: (key: string): string | null => {
    return window.localStorage.getItem(key);
  },
  setItem: (key: string, value: string): void => {
    window.localStorage.setItem(key, value);
  },
  removeItem: (key: string): void => {
    window.localStorage.removeItem(key);
  },
  clear: (): void => {
    window.localStorage.clear();
  },
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock fetch
global.fetch = async (url: string, init?: RequestInit) => {
  return new Response(JSON.stringify({}), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
