"use client"

import { useSyncExternalStore } from "react"

const noopSubscribe = () => () => {}

/** Current `window.location.search` ("" during server render / hydration). */
export function useLocationSearch() {
  return useSyncExternalStore(noopSubscribe, () => window.location.search, () => "")
}

/** A localStorage value that stays in sync across components and tabs. `undefined` on the server. */
export function useLocalStorage(key: string) {
  return useSyncExternalStore(
    (cb) => {
      const handler = (e: Event) => {
        if (!(e instanceof StorageEvent) || e.key === key) cb()
      }
      window.addEventListener("storage", handler)
      window.addEventListener("g8-storage", handler)
      return () => {
        window.removeEventListener("storage", handler)
        window.removeEventListener("g8-storage", handler)
      }
    },
    () => localStorage.getItem(key),
    () => undefined
  )
}

export function setLocalStorage(key: string, value: string) {
  localStorage.setItem(key, value)
  window.dispatchEvent(new Event("g8-storage"))
}
