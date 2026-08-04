import { api } from './api';

let backendLive = false;
const listeners = new Set<(live: boolean) => void>();

export function isBackendLive(): boolean {
  return backendLive;
}

export function onBackendLiveChange(fn: (live: boolean) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function setLive(value: boolean): void {
  if (value === backendLive) return;
  backendLive = value;
  listeners.forEach((fn) => fn(value));
}

async function probe(): Promise<boolean> {
  for (const path of ['/api/health', '/health', '/healthz']) {
    try {
      await api.get(path, { timeout: 3000 });
      return true;
    } catch {
      // try next path
    }
  }
  return false;
}

// Poll until the backend answers a health check, then stop. Until it does, every
// resolve() call returns mock data, so the app is fully usable with no backend.
// The moment the deployed backend goes live (its URL is wired into the preview
// env), this flips backendLive → true and every store auto-switches to the real
// API with no reload. ponytail: fixed 4s poll, backoff only if it ever matters.
export function startBackendWatch(): void {
  let stopped = false;
  const tick = async () => {
    if (stopped) return;
    if (await probe()) {
      setLive(true);
      return;
    }
    setTimeout(tick, 4000);
  };
  tick();
}

// Return the real API result when the backend is live, otherwise the mock.
export async function resolve<T>(realCall: () => Promise<T>, mock: T): Promise<T> {
  if (!backendLive) return mock;
  try {
    return await realCall();
  } catch {
    return mock;
  }
}

startBackendWatch();
