declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type GtagEventName =
  | 'click_consultar_agenda'
  | 'click_instagram_direct'
  | 'generate_lead';

export function trackGtagEvent(eventName: GtagEventName): void {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName);
  }
}
