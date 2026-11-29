"use client";

import Link from "next/link";
import { Cookie, Settings2, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { type Locale, defaultLocale, isLocale } from "@/lib/content";

type ConsentState = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  savedAt: string;
  version: 1;
};

const consentKey = "dos-gringos-cookie-consent-v1";

const copy = {
  nl: {
    title: "Cookievoorkeuren",
    body:
      "Wij gebruiken noodzakelijke opslag om je keuze te bewaren. Analytische en marketingcookies worden alleen geplaatst als je daarvoor toestemming geeft.",
    necessary: "Noodzakelijk",
    necessaryText: "Altijd actief. Nodig voor beveiliging, basiswerking en het bewaren van je cookievoorkeur.",
    analytics: "Analytisch",
    analyticsText: "Helpt later om bezoekstatistieken te meten. Momenteel zijn er geen analytics actief.",
    marketing: "Marketing",
    marketingText: "Voor advertenties of externe tracking. Momenteel zijn er geen marketingcookies actief.",
    accept: "Alles accepteren",
    reject: "Weigeren",
    save: "Voorkeuren opslaan",
    settings: "Instellen",
    close: "Sluiten",
    policy: "Cookiebeleid"
  },
  en: {
    title: "Cookie preferences",
    body:
      "We use necessary storage to remember your choice. Analytics and marketing cookies are only placed if you consent.",
    necessary: "Necessary",
    necessaryText: "Always active. Needed for security, basic functionality and saving your cookie preference.",
    analytics: "Analytics",
    analyticsText: "May later help measure visits. No analytics are currently active.",
    marketing: "Marketing",
    marketingText: "For advertising or external tracking. No marketing cookies are currently active.",
    accept: "Accept all",
    reject: "Reject",
    save: "Save preferences",
    settings: "Settings",
    close: "Close",
    policy: "Cookie policy"
  }
} satisfies Record<Locale, Record<string, string>>;

function getLocaleFromPath() {
  if (typeof window === "undefined") {
    return defaultLocale;
  }

  const segment = window.location.pathname.split("/").filter(Boolean)[0];
  return isLocale(segment) ? segment : defaultLocale;
}

function readStoredConsent() {
  try {
    const stored = window.localStorage.getItem(consentKey);
    return stored ? (JSON.parse(stored) as ConsentState) : null;
  } catch {
    return null;
  }
}

function writeStoredConsent(consent: ConsentState) {
  window.localStorage.setItem(consentKey, JSON.stringify(consent));
  window.dispatchEvent(
    new CustomEvent("dos-gringos-cookie-consent-updated", {
      detail: consent
    })
  );
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const locale = getLocaleFromPath();
  const labels = copy[locale];
  const policyHref = `/${locale}/cookies`;

  useEffect(() => {
    const animationFrame = window.requestAnimationFrame(() => {
      const stored = readStoredConsent();

      if (stored) {
        setAnalytics(stored.analytics);
        setMarketing(stored.marketing);
        setVisible(false);
      } else {
        setVisible(true);
      }
    });

    const openPreferences = () => {
      const latest = readStoredConsent();
      setAnalytics(Boolean(latest?.analytics));
      setMarketing(Boolean(latest?.marketing));
      setExpanded(true);
      setVisible(true);
    };

    window.addEventListener("dos-gringos-open-cookie-settings", openPreferences);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener(
        "dos-gringos-open-cookie-settings",
        openPreferences
      );
    };
  }, []);

  const saveConsent = (next: { analytics: boolean; marketing: boolean }) => {
    writeStoredConsent({
      necessary: true,
      analytics: next.analytics,
      marketing: next.marketing,
      savedAt: new Date().toISOString(),
      version: 1
    });
    setAnalytics(next.analytics);
    setMarketing(next.marketing);
    setVisible(false);
    setExpanded(false);
  };

  const categories = useMemo(
    () => [
      {
        key: "necessary",
        title: labels.necessary,
        text: labels.necessaryText,
        checked: true,
        disabled: true,
        onChange: undefined
      },
      {
        key: "analytics",
        title: labels.analytics,
        text: labels.analyticsText,
        checked: analytics,
        disabled: false,
        onChange: setAnalytics
      },
      {
        key: "marketing",
        title: labels.marketing,
        text: labels.marketingText,
        checked: marketing,
        disabled: false,
        onChange: setMarketing
      }
    ],
    [analytics, labels, marketing]
  );

  if (!visible) {
    return null;
  }

  return (
    <div
      aria-labelledby="cookie-consent-title"
      aria-modal="false"
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:px-5 sm:pb-5"
      role="dialog"
    >
      <div className="mx-auto max-w-5xl border border-[#352b20]/[0.18] bg-[#fff7e6] p-4 text-[#241f19] shadow-[0_24px_80px_-28px_rgba(36,31,25,0.62)] sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-start">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f4c350]">
                <Cookie aria-hidden="true" className="h-5 w-5" />
              </span>
              <h2
                className="text-xl font-black leading-tight"
                id="cookie-consent-title"
              >
                {labels.title}
              </h2>
            </div>
            <p className="mt-3 max-w-3xl text-sm font-bold leading-6 text-[#675b49]">
              {labels.body}{" "}
              <Link
                className="text-[#b23722] underline underline-offset-4"
                href={policyHref}
              >
                {labels.policy}
              </Link>
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:justify-end">
            <Button
              onClick={() => saveConsent({ analytics: true, marketing: true })}
              size="sm"
              type="button"
            >
              {labels.accept}
            </Button>
            <Button
              onClick={() => saveConsent({ analytics: false, marketing: false })}
              size="sm"
              type="button"
              variant="secondary"
            >
              {labels.reject}
            </Button>
            <Button
              onClick={() => setExpanded((value) => !value)}
              size="sm"
              type="button"
              variant="ghost"
            >
              <Settings2 aria-hidden="true" className="h-4 w-4" />
              {labels.settings}
            </Button>
            {readStoredConsent() ? (
              <button
                aria-label={labels.close}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#352b20]/[0.18] transition hover:bg-[#f4c350]/[0.28]"
                onClick={() => setVisible(false)}
                type="button"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>

        {expanded ? (
          <div className="mt-5 grid gap-3 border-t border-[#352b20]/[0.12] pt-5">
            {categories.map((category) => (
              <label
                className="grid gap-3 border border-[#352b20]/[0.12] bg-white/60 p-4 sm:grid-cols-[1fr_auto] sm:items-center"
                key={category.key}
              >
                <span>
                  <span className="block text-base font-black">
                    {category.title}
                  </span>
                  <span className="mt-1 block text-sm font-bold leading-6 text-[#675b49]">
                    {category.text}
                  </span>
                </span>
                <input
                  checked={category.checked}
                  className="h-6 w-6 accent-[#b23722]"
                  disabled={category.disabled}
                  onChange={(event) =>
                    category.onChange?.(event.currentTarget.checked)
                  }
                  type="checkbox"
                />
              </label>
            ))}
            <div>
              <Button
                onClick={() => saveConsent({ analytics, marketing })}
                type="button"
              >
                {labels.save}
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function CookieSettingsButton({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      className={className}
      onClick={() =>
        window.dispatchEvent(new Event("dos-gringos-open-cookie-settings"))
      }
      type="button"
    >
      {children}
    </button>
  );
}
