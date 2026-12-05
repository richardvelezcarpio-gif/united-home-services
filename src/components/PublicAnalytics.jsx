import { Analytics } from "@vercel/analytics/react";
import { useLocation } from "react-router-dom";
import { origin, publicPaths } from "../seo.js";

const allowedPaths = new Set(publicPaths);

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

function beforeSend(event) {
  if (event.type !== "pageview") return null;

  const url = new URL(event.url, origin);
  const path = normalizePath(url.pathname);
  if (url.origin !== origin || !allowedPaths.has(path)) return null;

  return { type: "pageview", url: origin + path };
}

export default function PublicAnalytics() {
  const { pathname } = useLocation();
  const path = normalizePath(pathname);

  if (
    !import.meta.env.PROD ||
    typeof window === "undefined" ||
    window.location.origin !== origin ||
    !allowedPaths.has(path)
  ) {
    return null;
  }

  // Explicit paths disable automatic history tracking and omit query strings and fragments.
  return <Analytics route={path} path={path} beforeSend={beforeSend} />;
}
