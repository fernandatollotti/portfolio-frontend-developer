"use client";

import { whatsappUrl } from "@/lib/whatsapp";

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
};

/**
 * Every WhatsApp link goes through here so clicks are counted. gtag/dataLayer only
 * exist after the visitor accepts cookies (see Analytics.tsx), so nothing is sent
 * without consent.
 */
export function WhatsAppLink({
  message,
  position,
  className,
  children,
  ...rest
}: {
  message?: string;
  /** Where the link sits on the page, e.g. "hero" — reported with the click. */
  position: string;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
}) {
  function trackClick() {
    const { gtag, dataLayer } = window as AnalyticsWindow;
    const params = { link_position: position, page_path: window.location.pathname };
    if (gtag) gtag("event", "whatsapp_click", params);
    else dataLayer?.push({ event: "whatsapp_click", ...params });
  }

  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackClick}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}
