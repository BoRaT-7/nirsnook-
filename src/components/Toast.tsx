"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { CircleCheck, Heart } from "lucide-react";

type ToastMsg = { id: number; text: string; icon: "check" | "heart" };
const ToastCtx = createContext<(text: string, icon?: ToastMsg["icon"]) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMsg[]>([]);
  const nextId = useRef(1);

  const push = useCallback((text: string, icon: ToastMsg["icon"] = "check") => {
    const id = nextId.current++;
    setToasts((t) => [...t.slice(-2), { id, text, icon }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[100] flex flex-col items-center gap-2 px-4" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-toast flex items-center gap-2 rounded-full bg-cocoa px-5 py-2.5 text-sm text-white shadow-card"
          >
            {t.icon === "heart" ? (
              <Heart className="size-4 fill-heart text-heart" />
            ) : (
              <CircleCheck className="size-4 text-gold" />
            )}
            {t.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export const useToast = () => useContext(ToastCtx);
