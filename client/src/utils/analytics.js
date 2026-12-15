const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || '';
const GTM_ID = import.meta.env.VITE_GTM_ID?.trim() || '';

let isInitialized = false;
let lastTrackedPageView = '';

const hasTrackingOptOut = () => {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return true;
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return true;
  try {
    if (window.localStorage?.getItem('garuda_analytics_consent') === 'denied') return true;
  } catch {
    // Ignore storage access errors
  }
  return false;
};

export const initAnalytics = () => {
  if (
    isInitialized ||
    typeof window === 'undefined' ||
    typeof document === 'undefined' ||
    hasTrackingOptOut()
  ) {
    return;
  }
  isInitialized = true;

  if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function gtag() {
        window.dataLayer.push(arguments);
      };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { send_page_view: false, anonymize_ip: true });

    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(gaScript);
  }

  if (GTM_ID) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
    document.head.appendChild(gtmScript);
  }
};

export const trackPageView = (path, title) => {
  if (typeof window === 'undefined' || hasTrackingOptOut()) return;

  const key = `${path}|${title}`;
  if (lastTrackedPageView === key) return;
  lastTrackedPageView = key;

  if (GA_ID && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title,
    });
  }

  if (GTM_ID && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: 'virtual_page_view',
      page_path: path,
      page_title: title,
    });
  }
};

export const trackEvent = (eventName, params = {}) => {
  if (typeof window === 'undefined' || hasTrackingOptOut()) return;

  if (GA_ID && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }

  if (GTM_ID && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...params,
    });
  }
};
