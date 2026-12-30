// Extend Window with globals injected by Google Tag Manager / Consent Mode
interface Window {
  /** Solo existe en las páginas con <Analytics /> (no en el dashboard). */
  gtag?(...args: unknown[]): void;
  dataLayer: unknown[];
}
