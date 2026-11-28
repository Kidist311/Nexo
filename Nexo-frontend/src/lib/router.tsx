import { useEffect, useState } from "react";

export interface RouteInfo {
  path: string;
  query: URLSearchParams;
}

export function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  return withSlash.length > 1 && withSlash.endsWith("/") ? withSlash.slice(0, -1) : withSlash;
}

function readRoute(): RouteInfo {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [path, queryString = ""] = raw.split("?");
  return { path: normalizePath(path), query: new URLSearchParams(queryString) };
}

export function navigate(to: string, options?: { replace?: boolean }) {
  const target = `#${normalizePath(to)}`;
  if (window.location.hash === target) return;
  if (options?.replace) window.history.replaceState(null, "", target);
  else window.location.hash = target;
  // Dispatch immediately so guards see the new route in the same React update as
  // authentication changes (for example, sign-out followed by navigation).
  const EventConstructor = typeof HashChangeEvent === "function" ? HashChangeEvent : Event;
  window.dispatchEvent(new EventConstructor("hashchange"));
}

export function useRoute(): RouteInfo {
  const [route, setRoute] = useState<RouteInfo>(readRoute);
  useEffect(() => {
    const onChange = () => setRoute(readRoute());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

/** Matches a path pattern such as /developer/problems/:id and returns its params. */
export function matchPath(pattern: string, path: string): Record<string, string> | null {
  const patternParts = normalizePath(pattern).split("/").filter(Boolean);
  const pathParts = normalizePath(path).split("/").filter(Boolean);
  if (patternParts.length !== pathParts.length) return null;
  const params: Record<string, string> = {};
  for (let index = 0; index < patternParts.length; index += 1) {
    const expected = patternParts[index];
    const actual = pathParts[index];
    if (expected.startsWith(":")) {
      try {
        params[expected.slice(1)] = decodeURIComponent(actual);
      } catch {
        params[expected.slice(1)] = actual;
      }
    } else if (expected !== actual) {
      return null;
    }
  }
  return params;
}

export function Redirect({ to }: { to: string }) {
  useEffect(() => {
    navigate(to, { replace: true });
  }, [to]);
  return null;
}

export function routeTo(path: string, query?: Record<string, string>): string {
  const search = query
    ? Object.entries(query)
        .filter(([, value]) => Boolean(value))
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
        .join("&")
    : "";
  return `${normalizePath(path)}${search ? `?${search}` : ""}`;
}
