"use client";

import { useEffect, useState } from "react";

type GoogleFcCallback = Record<string, () => void> | (() => void);

declare global {
  interface Window {
    googlefc?: {
      callbackQueue?: { push: (callback: GoogleFcCallback) => unknown };
      showRevocationMessage?: () => void;
    };
    __tcfapi?: (
      command: string,
      version: number,
      callback: (
        data: { gdprApplies?: boolean; listenerId?: number } | null,
        success: boolean
      ) => void,
      parameter?: unknown
    ) => void;
  }
}

function onConsentApiReady(callback: () => void) {
  const googlefc = (window.googlefc = window.googlefc || {});
  const queue = (googlefc.callbackQueue =
    googlefc.callbackQueue || ([] as GoogleFcCallback[]));
  queue.push({ CONSENT_API_READY: callback });
}

interface ConsentSettingsButtonProps {
  className?: string;
  /** Text shown before the button, only when consent settings are available. */
  prefix?: string;
  suffix?: string;
  wrapperClassName?: string;
}

export function ConsentSettingsButton({
  className = "",
  prefix,
  suffix,
  wrapperClassName,
}: ConsentSettingsButtonProps) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let active = true;
    onConsentApiReady(() => {
      if (!active) return;
      window.__tcfapi?.("addEventListener", 2, (data, success) => {
        if (!success || !data) return;
        if (active && data.gdprApplies) setAvailable(true);
        if (data.listenerId !== undefined) {
          window.__tcfapi?.(
            "removeEventListener",
            2,
            () => {},
            data.listenerId
          );
        }
      });
    });
    return () => {
      active = false;
    };
  }, []);

  if (!available) return null;

  const button = (
    <button
      type="button"
      className={className}
      onClick={() => {
        onConsentApiReady(() => window.googlefc?.showRevocationMessage?.());
      }}
    >
      Privatlivs- og cookieindstillinger
    </button>
  );

  if (!prefix && !suffix && !wrapperClassName) return button;
  return (
    <p className={wrapperClassName}>
      {prefix}
      {button}
      {suffix}
    </p>
  );
}
