"use client";

import { useEffect, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export default function PWAPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  useEffect(() => {
    if (showPrompt) {
      const timer = setTimeout(() => {
        setShowPrompt(false);
      }, 15000);
      return () => clearTimeout(timer);
    }
  }, [showPrompt]);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setShowPrompt(false);
    }
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-4 left-0 right-0 z-30 flex justify-center">
      <div className="bg-white border border-gray-200 shadow-lg rounded-lg px-4 py-3 flex items-center gap-3 max-w-md w-full mx-2">
        <img src="/icons/web-app-manifest-192x192.png" alt="LokalLens" className="w-10 h-10 rounded" />
        <div className="flex-1">
          <div className="font-semibold text-gray-900 text-sm mb-1">Install Aplikasi LokalLens</div>
          <div className="text-xs text-gray-500">Dapatkan pengalaman terbaik dengan menginstall aplikasi ke layar utama.</div>
        </div>
        <button
          onClick={handleInstall}
          className="bg-[#C1A36F] hover:bg-[#a88b5c] text-white text-xs font-semibold px-3 py-1.5 rounded transition-colors"
        >
          Install
        </button>
        <button
          onClick={() => setShowPrompt(false)}
          className="ml-2 text-gray-400 hover:text-gray-600"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
