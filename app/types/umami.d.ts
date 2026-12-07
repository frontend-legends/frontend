// Umami tracker (script in nuxt.config.ts app.head); undefined if blocked or not loaded yet
declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string | number>) => void };
  }
}

export {};
