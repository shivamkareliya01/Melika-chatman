import { useCallback, useSyncExternalStore } from "react";

const KEY = "mc-saved-homes";
const EVENT = "mc-saved-homes-change";
const EMPTY: readonly string[] = [];

let cache: readonly string[] = EMPTY;
let cacheRaw: string | null = null;

function read(): readonly string[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cache = Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Saved homes live in this browser only; no account needed. */
export function useSavedHomes() {
  const saved = useSyncExternalStore(subscribe, read, () => EMPTY);

  const toggle = useCallback((id: string) => {
    const current = read();
    const next = current.includes(id) ? current.filter((v) => v !== id) : [...current, id];
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable: nothing to persist */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { saved, isSaved: (id: string) => saved.includes(id), toggle };
}
