import Script from "next/script";
import { gaId } from "@/lib/site";

/** Turns analytics off for a page where it is already running, after an opt-out. */
export function stopAnalytics() {
  // Official GA switch: gtag.js checks it before sending anything,
  // including when GTM loads GA4 with this same ID.
  if (gaId) (window as unknown as Record<string, unknown>)[`ga-disable-${gaId}`] = true;

  // GA sets its cookies on the root domain, so try the host and each parent domain.
  const labels = window.location.hostname.split(".");
  const domains = labels.map((_, i) => `; domain=${labels.slice(i).join(".")}`);
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^_(ga|gid|gat)/.test(name)) continue;
    for (const domain of ["", ...domains]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}

/**
 * GA4 (gtag.js) by default, or Google Tag Manager if NEXT_PUBLIC_GTM_ID is set
 * (GA4 is then skipped — configure it as a tag inside GTM to avoid double-counting).
 *
 * Rendered by src/components/CookieConsent.tsx on every visit unless the visitor has
 * opted out in the cookie notice — don't render this directly elsewhere, or the opt-out
 * would be ignored. The privacy policy describes this behaviour; keep both in sync.
 */
export function Analytics() {
  // Keeps local development visits out of the real analytics property.
  if (process.env.NODE_ENV !== "production") return null;

  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <>
      {gtmId && (
        <>
          <Script id="gtm-init" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      )}

      {gaId && !gtmId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          {/* Ad signals off: the privacy policy says data is not used for advertising. */}
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('js',new Date());gtag('config','${gaId}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}
          </Script>
        </>
      )}
    </>
  );
}
