import firebaseConfig from '../../firebase-applet-config.json';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;
let initialized = false;
let activeMeasurementId: string | null = null;

function resolveMeasurementId(): string | null {
  const envId = (import.meta.env.VITE_GA_MEASUREMENT_ID ?? '').trim();
  if (GA_ID_PATTERN.test(envId)) {
    return envId.toUpperCase();
  }
  const firebaseId = (firebaseConfig.measurementId ?? '').trim();
  if (GA_ID_PATTERN.test(firebaseId)) {
    return firebaseId.toUpperCase();
  }
  return null;
}

export function initAnalytics(): boolean {
  if (initialized || typeof window === 'undefined' || typeof document === 'undefined') {
    return Boolean(activeMeasurementId);
  }

  const measurementId = resolveMeasurementId();
  initialized = true;

  if (!measurementId) {
    return false;
  }

  activeMeasurementId = measurementId;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    anonymize_ip: true,
    send_page_view: true,
  });

  const existingScript = document.querySelector(
    `script[src^="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}"]`
  );
  if (!existingScript) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  return true;
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || !activeMeasurementId || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', eventName, params ?? {});
}
