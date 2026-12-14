"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type Choice = "granted" | "denied";
type GoogleTag = (...args: unknown[]) => void;

const measurementId = "G-H8552T6BNK";
const disableKey = `ga-disable-${measurementId}` as const;
const storageKey = "feddy-analytics-consent";
const changeEvent = "feddy-analytics-consent-change";
const publicPages = new Set([
  "/", "/kurzy", "/cennik", "/o-nas", "/kontakt", "/skolky-skoly",
  "/letny-tabor", "/vianocny-vecierok",
]);
const advertisingConsent = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;

let currentTabChoice: Choice | undefined;

function getServerChoice() {
  return undefined;
}

function readChoice(): Choice | null {
  if (currentTabChoice) return currentTabChoice;

  try {
    const saved = window.localStorage.getItem(storageKey);
    return saved === "granted" || saved === "denied" ? saved : null;
  } catch {
    return null;
  }
}

function subscribeToChoice(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) onChange();
  }

  window.addEventListener(changeEvent, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(storageKey, choice);
    currentTabChoice = undefined;
  } catch {
    currentTabChoice = choice;
  }

  window.dispatchEvent(new Event(changeEvent));
}

function removeAnalyticsCookies() {
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = `${name}=; Max-Age=0; Path=/`;
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=plavaniepresov.sk`;
    }
  }
}

export default function AnalyticsConsent() {
  const pathname = usePathname();
  const choice = useSyncExternalStore(subscribeToChoice, readChoice, getServerChoice);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const tag = useRef<GoogleTag | null>(null);
  const lastPage = useRef<string | null>(null);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const banner = useRef<HTMLElement>(null);

  useEffect(() => {
    if (settingsOpen) banner.current?.focus();
  }, [settingsOpen]);

  useEffect(() => {
    if (choice === undefined) return;

    const browser = window as Window & {
      dataLayer?: IArguments[];
      [disableKey]?: boolean;
    };
    const production = /^(www\.)?plavaniepresov\.sk$/.test(browser.location.hostname);
    const publicPage = publicPages.has(pathname) || /^\/kurzy\/[a-z\d-]+$/.test(pathname);
    browser[disableKey] = !production || choice !== "granted" || !publicPage;

    if (choice !== "granted") {
      tag.current?.("consent", "update", { ...advertisingConsent, analytics_storage: "denied" });
      if (choice === "denied") removeAnalyticsCookies();
    }
    if (browser[disableKey]) {
      lastPage.current = null;
      return;
    }

    const pageLocation = browser.location.origin + pathname;

    if (!tag.current) {
      const dataLayer = browser.dataLayer ??= [];
      tag.current = function () {
        // The Google tag consumes queued commands as arguments objects.
        // eslint-disable-next-line prefer-rest-params
        dataLayer.push(arguments);
      };
      tag.current("consent", "default", { ...advertisingConsent, analytics_storage: "denied" });
      tag.current("js", new Date());
      tag.current("set", { page_location: pageLocation, page_referrer: "" });
      tag.current("consent", "update", { ...advertisingConsent, analytics_storage: "granted" });
      tag.current("config", measurementId, {
        // Keep Enhanced Measurement off in GA4 to avoid automatic events with full URLs.
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      script.referrerPolicy = "no-referrer";
      document.head.appendChild(script);
    } else {
      tag.current("set", { page_location: pageLocation, page_referrer: "" });
      tag.current("consent", "update", { ...advertisingConsent, analytics_storage: "granted" });
    }

    if (lastPage.current !== pageLocation) {
      tag.current("event", "page_view", { page_location: pageLocation, page_referrer: "" });
      lastPage.current = pageLocation;
    }
  }, [choice, pathname]);

  function choose(nextChoice: Choice) {
    if (nextChoice === "denied") {
      const browser = window as Window & { [disableKey]?: boolean };
      browser[disableKey] = true;
    }

    saveChoice(nextChoice);
    if (settingsOpen) settingsButton.current?.focus();
    setSettingsOpen(false);
  }

  return (
    <>
      <button
        ref={settingsButton}
        type="button"
        aria-expanded={settingsOpen || choice === null}
        onClick={() => setSettingsOpen(true)}
        className="text-left transition hover:text-white hover:underline"
      >
        Nastavenia merania
      </button>

      {(settingsOpen || choice === null) && (
        <section
          ref={banner}
          tabIndex={-1}
          aria-labelledby="analytics-consent-heading"
          className="fixed inset-x-0 bottom-0 z-[60] max-h-[85dvh] overflow-y-auto border-t border-sky-900 bg-[#071b55] text-white shadow-2xl"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="analytics-consent-heading" className="text-base font-bold">Môžeme merať návštevnosť?</h2>
              <p className="mt-1 text-sm leading-6 text-sky-100">
                S vaším súhlasom použijeme Google Analytics, aby sme zistili, ktoré stránky návštevníci využívajú, a mohli web zlepšovať.{" "}
                <Link
                  href="/ochrana-osobnych-udajov#meranie-navstevnosti"
                  onClick={() => setSettingsOpen(false)}
                  className="font-semibold underline underline-offset-4"
                >
                  Viac o meraní
                </Link>
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm font-bold">
              <button type="button" onClick={() => choose("denied")} className="rounded-full border border-white/60 px-5 py-2.5 hover:bg-white/10">
                Nie, ďakujem
              </button>
              <button type="button" onClick={() => choose("granted")} className="rounded-full bg-white px-5 py-2.5 text-[#071b55] hover:bg-sky-100">
                Súhlasím
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
