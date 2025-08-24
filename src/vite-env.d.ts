/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly DEV: boolean
  readonly PROD: boolean
  readonly VITE_ALPHA_VANTAGE_API_KEY: string
  readonly VITE_FINNHUB_API_KEY: string
  readonly VITE_YAHOO_FINANCE_API_KEY: string
  readonly VITE_ZERODHA_API_KEY: string
  readonly VITE_ZERODHA_API_SECRET: string
  readonly VITE_ZERODHA_ACCESS_TOKEN: string
  readonly VITE_ANGEL_ONE_API_KEY: string
  readonly VITE_ANGEL_ONE_CLIENT_ID: string
  readonly VITE_ANGEL_ONE_PASSWORD: string
  readonly VITE_UPSTOX_API_KEY: string
  readonly VITE_UPSTOX_API_SECRET: string
  readonly VITE_WHATSAPP_API_KEY: string
  readonly VITE_WHATSAPP_PHONE_NUMBER: string
  readonly VITE_EMAIL_SERVICE_API_KEY: string
  readonly VITE_TELEGRAM_BOT_TOKEN: string
  readonly VITE_TELEGRAM_CHAT_ID: string
  readonly VITE_ENVIRONMENT: string
  readonly VITE_ENABLE_LIVE_TRADING: string
  readonly VITE_WEBSOCKET_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
