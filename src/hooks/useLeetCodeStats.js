import { useCallback, useEffect, useRef, useState } from "react";
import {
  FALLBACK_LEETCODE_DATA,
  LEETCODE_USERNAME,
  fetchClientFallbackStats,
} from "../lib/leetcode";

const CACHE_KEY = `lc_live_cache_${LEETCODE_USERNAME}_v1`;
const POLL_INTERVAL_MS = 5 * 60 * 1000;
const STALE_ON_FOCUS_MS = 60 * 1000;

let sharedData = null;
let sharedStatus = "idle"; // "idle" | "syncing" | "live" | "cached"
let sharedError = null;
let inFlightPromise = null;
const listeners = new Set();

function readLocalCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.totalSolved === "number") {
      return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

function writeLocalCache(payload) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota/privacy mode errors
  }
}

function notifyListeners() {
  const snapshot = {
    data: sharedData || FALLBACK_LEETCODE_DATA,
    status: sharedStatus,
    error: sharedError,
  };
  listeners.forEach((cb) => cb(snapshot));
}

async function fetchLiveNow() {
  if (inFlightPromise) return inFlightPromise;

  sharedStatus = "syncing";
  sharedError = null;
  notifyListeners();

  inFlightPromise = (async () => {
    try {
      let payload = null;

      try {
        const res = await fetch(`/api/leetcode?username=${encodeURIComponent(LEETCODE_USERNAME)}`, {
          cache: "no-store",
          signal: AbortSignal.timeout(8000),
        });
        const contentType = res.headers.get("content-type") || "";
        if (res.ok && contentType.includes("application/json")) {
          const json = await res.json();
          if (json && typeof json.totalSolved === "number") {
            payload = json;
          }
        }
      } catch {
        // Fallback to browser-accessible LeetCode proxies
      }

      if (!payload) {
        payload = await fetchClientFallbackStats(LEETCODE_USERNAME);
      }

      sharedData = {
        ...FALLBACK_LEETCODE_DATA,
        ...payload,
        difficulty: {
          easy: payload.difficulty?.easy || FALLBACK_LEETCODE_DATA.difficulty.easy,
          medium: payload.difficulty?.medium || FALLBACK_LEETCODE_DATA.difficulty.medium,
          hard: payload.difficulty?.hard || FALLBACK_LEETCODE_DATA.difficulty.hard,
        },
        topics: payload.topics?.length ? payload.topics : FALLBACK_LEETCODE_DATA.topics,
        recentSubmissions: payload.recentSubmissions?.length
          ? payload.recentSubmissions
          : FALLBACK_LEETCODE_DATA.recentSubmissions,
      };
      sharedStatus = "live";
      sharedError = null;
      writeLocalCache(sharedData);
    } catch (err) {
      sharedError = err instanceof Error ? err.message : "Sync failed";
      sharedStatus = "cached";
    } finally {
      inFlightPromise = null;
      notifyListeners();
    }
  })();

  return inFlightPromise;
}

export function useLeetCodeStats() {
  const [state, setState] = useState(() => {
    if (!sharedData) {
      const cached = typeof window !== "undefined" ? readLocalCache() : null;
      if (cached) {
        sharedData = cached;
        sharedStatus = "cached";
      }
    }
    return {
      data: sharedData || FALLBACK_LEETCODE_DATA,
      status: sharedStatus,
      error: sharedError,
    };
  });

  const mountedRef = useRef(false);

  useEffect(() => {
    listeners.add(setState);

    if (!mountedRef.current) {
      mountedRef.current = true;
      if (!inFlightPromise && sharedStatus !== "live") {
        fetchLiveNow();
      }
    }

    const intervalId = setInterval(() => {
      if (document.visibilityState === "visible") {
        fetchLiveNow();
      }
    }, POLL_INTERVAL_MS);

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        const lastFetched = sharedData?.fetchedAt || 0;
        if (Date.now() - lastFetched > STALE_ON_FOCUS_MS) {
          fetchLiveNow();
        }
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      listeners.delete(setState);
      clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const refresh = useCallback(() => {
    return fetchLiveNow();
  }, []);

  return {
    data: state.data,
    status: state.status,
    isSyncing: state.status === "syncing",
    isLive: state.status === "live",
    error: state.error,
    refresh,
  };
}
