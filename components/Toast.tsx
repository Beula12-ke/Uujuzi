"use client";
import React, { createContext, useContext, useState } from "react";
import { CheckCircle2, AlertCircle, Info } from "lucide-react";

type Toast = { id: number; text: string; kind: "success" | "error" | "info" };
const Ctx = createContext<{ toast: (text: string, kind?: Toast["kind"]) => void }>({ toast: () => {} });

export function useToast() { return useContext(Ctx); }

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);

  function toast(text: string, kind: Toast["kind"] = "info") {
    const id = Date.now();
    setItems((t) => [...t, { id, text, kind }]);
    setTimeout(() => setItems((t) => t.filter((x) => x.id !== id)), 3500);
  }

  return (
    <Ctx.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
        {items.map((t) => (
          <div key={t.id} className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold shadow-lg ${
            t.kind === "success" ? "bg-[#1F7A70] text-white" :
            t.kind === "error" ? "bg-[#B91C1C] text-white" : "bg-[#1E1B18] text-white"
          }`}>
            {t.kind === "success" ? <CheckCircle2 className="h-4 w-4" /> :
             t.kind === "error" ? <AlertCircle className="h-4 w-4" /> : <Info className="h-4 w-4" />}
            {t.text}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
