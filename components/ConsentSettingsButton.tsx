"use client";

declare global {
  interface Window {
    googlefc?: {
      callbackQueue?: Array<Record<string, () => void> | (() => void)>;
      showRevocationMessage?: () => void;
    };
  }
}

interface ConsentSettingsButtonProps {
  className?: string;
}

export function ConsentSettingsButton({
  className = "",
}: ConsentSettingsButtonProps) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        const googlefc = window.googlefc ?? (window.googlefc = {});
        googlefc.callbackQueue = googlefc.callbackQueue || [];
        googlefc.callbackQueue.push({
          CONSENT_API_READY: () => {
            googlefc.showRevocationMessage?.();
          },
        });
      }}
    >
      Privatlivs- og cookieindstillinger
    </button>
  );
}
