export const GOOGLE_ADS_ID = "AW-741204157";

export const QUOTE_CONVERSION_SEND_TO = "AW-741204157/cnV-CPGzo_EaEL3Bt-EC";

type GtagArgs = unknown[];

declare global {
  interface Window {
    dataLayer?: GtagArgs[];
    gtag?: (...args: GtagArgs) => void;
  }
}

/** Fires the quote-lead conversion once. No-ops when the Google tag has not loaded. */
export function trackQuoteConversion(): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", "conversion", {
    send_to: QUOTE_CONVERSION_SEND_TO,
    value: 1.0,
    currency: "USD",
  });
}
