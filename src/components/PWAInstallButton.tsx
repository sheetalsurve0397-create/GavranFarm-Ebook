import { WifiOff, X } from "lucide-react";
import { useState } from "react";
import { useOnlineStatus, usePWAInstall } from "../hooks/use-pwa-offline";

export function OfflineStatusBadge() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <span
      role="status"
      aria-live="polite"
      className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/60 bg-[#78350F]/80 px-3 py-1 text-xs font-bold text-[#FDE047] shadow-xs"
    >
      <WifiOff className="size-3.5 shrink-0" aria-hidden="true" />
      <span>📴 ऑफलाइन मोड सुरू</span>
    </span>
  );
}

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  // Suppress install prompt when already running in standalone app mode
  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome !== "unavailable") {
        return;
      }
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-[#FDE047]/70 bg-[#F59E0B] px-2 py-1 text-xs font-extrabold text-[#133322] shadow transition hover:bg-[#FCD34D] sm:rounded-lg sm:px-3.5 sm:py-1.5 sm:text-sm"
      >
        <span className="sm:hidden">📲 सेव्ह करा</span>
        <span className="hidden sm:inline">📲 होम स्क्रीनवर सेव्ह करा (ऑफलाइन वाचण्यासाठी)</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border-2 border-[#E5D9C3] bg-[#FAF8F2] p-6 text-[#133322] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              aria-label="बंद करा"
              className="absolute right-3 top-3 rounded-lg p-1.5 text-[#4A5D52] transition hover:bg-[#E5D9C3]/50 hover:text-[#133322]"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <h3 id="pwa-install-guide-title" className="pr-8 text-lg font-extrabold text-[#133322]">
              📲 होम स्क्रीनवर ई-बुक ॲप सेव्ह करा
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3D5245]">
              सर्व 15 धडे व चित्रे तुमच्या फोनमध्ये ऑफलाइन वाचनासाठी सेव्ह झाली आहेत. इंटरनेटशिवाय थेट उघडण्यासाठी:
            </p>

            {isIOS ? (
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm font-medium text-[#133322]">
                <li>
                  Safari ब्राउझरच्या खालच्या किंवा वरच्या बारमधील <strong>Share (शेअर ⬆️)</strong> बटणावर
                  टॅप करा.
                </li>
                <li>
                  खाली स्क्रोल करून <strong>Add to Home Screen (होम स्क्रीनवर जोडा)</strong> निवडा आणि{" "}
                  <strong>Add</strong> दाबा.
                </li>
              </ol>
            ) : (
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm font-medium text-[#133322]">
                <li>
                  Chrome किंवा ब्राउझरच्या वरच्या उजव्या कोपऱ्यातील <strong>⋮ मेनू</strong> बटणावर टॅप करा.
                </li>
                <li>
                  <strong>Install App</strong> किंवा{" "}
                  <strong>Add to Home screen (होम स्क्रीनवर जोडा)</strong> वर टॅप करा.
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full cursor-pointer rounded-xl bg-[#15803D] py-2.5 text-sm font-bold text-white transition hover:bg-[#14532D]"
            >
              समजले, बंद करा ✓
            </button>
          </div>
        </div>
      )}
    </>
  );
}
