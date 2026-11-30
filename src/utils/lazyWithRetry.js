import { lazy } from "react";

const RELOAD_STORAGE_KEY = "packyatra_chunk_reload_at";
const RELOAD_COOLDOWN_MS = 10000;

export function lazyWithRetry(importer) {
  return lazy(async () => {
    try {
      return await importer();
    } catch (firstError) {
      await new Promise((resolve) => setTimeout(resolve, 250));
      try {
        return await importer();
      } catch (retryError) {
        const message = String(retryError?.message || retryError || "");
        const isChunkOrModuleFetchError =
          retryError?.name === "ChunkLoadError" ||
          /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(
            message
          );

        if (isChunkOrModuleFetchError && typeof window !== "undefined") {
          try {
            const lastReload = Number(sessionStorage.getItem(RELOAD_STORAGE_KEY) || "0");
            const now = Date.now();
            if (!lastReload || now - lastReload > RELOAD_COOLDOWN_MS) {
              sessionStorage.setItem(RELOAD_STORAGE_KEY, String(now));
              window.location.reload();
              return new Promise(() => {});
            }
          } catch {
            // Ignore storage access failures and fall through to ErrorBoundary
          }
        }

        throw retryError || firstError;
      }
    }
  });
}
