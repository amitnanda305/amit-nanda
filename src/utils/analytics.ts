declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const GTM_ID = import.meta.env.VITE_GTM_ID as string | undefined;

/** Injects Google Tag Manager dynamically when VITE_GTM_ID is configured. */
export function initGtm(): void {
  if (!GTM_ID || typeof document === 'undefined') return;
  if (
    document.getElementById('gtm-loader') ||
    document.querySelector('script[src*="googletagmanager.com/gtm.js"]')
  ) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

  const script = document.createElement('script');
  script.id = 'gtm-loader';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
  document.head.appendChild(script);
}

/** Pushes structured events to window.dataLayer for GTM & GA4 triggers. */
export function trackEvent(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
