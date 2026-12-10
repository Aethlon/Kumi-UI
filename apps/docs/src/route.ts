import { useEffect, useState } from "react"

/*
 * Minimal path router for the component viewer.
 * Routes (window.location.pathname, without the leading "/"):
 *   ""                    → landing (overview)
 *   "components"          → component browse index
 *   "components/<slug>"   → one component preview
 *   "pages"               → full-page screens index
 *   "pages/<slug>"        → one full-page screen (e.g. "pages/auth")
 *   "tokens"              → design tokens
 *   "installation"        → installation guide
 *   "theming"             → theming guide
 *   "create"              → theme generator
 *   "showcase"            → legacy alias; Viewer redirects it to "components"
 *   "docs"                → MDX guide index
 *   "docs/<slug>"         → MDX guide
 *   anything else         → 404 view in Viewer (never a silent fallback)
 *
 * Pathname is the only routing state: Wrangler serves the SPA with a
 * single-page-application fallback, so every deep path returns index.html
 * and navigation stays client-side via history.pushState + popstate.
 *
 * The fragment is free again for in-page anchors (the skip link's "#main",
 * ComponentView's "#component-docs" jump). One exception: on first load a
 * legacy "#/…" hash URL is rewritten (replaceState, no extra history
 * entry) to its path equivalent, so old shared links keep working. The
 * rewrite runs inside useRoute's initial state — after module evaluation
 * — so other modules that snapshot the initial hash at import time still
 * see the original value.
 */

export interface ParsedRoute {
  /** Normalized path without the leading "/", e.g. "components/button". "" means landing. */
  path: string
  /** `path` split on "/"; [] for landing. Raw values — slugs are plain ASCII kebab-case. */
  segments: string[]
}

function normalize(raw: string) {
  let value = raw.trim()
  if (value.startsWith("#")) value = value.slice(1)
  value = value.split("?")[0]?.split("#")[0] ?? ""
  return value.replace(/^\/+/, "").replace(/\/+$/, "")
}

/** Parse a raw pathname (or legacy "#/…" / already-normalized path) into path + segments. */
export function parseHash(input: string): ParsedRoute {
  const path = normalize(input)
  return { path, segments: path ? path.split("/") : [] }
}

/* First-load legacy migration: "#/components/button" → "/components/button".
   Only "#/…" hashes qualify — plain anchors like "#main" are left alone. */
function migrateLegacyHash() {
  if (typeof window === "undefined") return
  const hash = window.location.hash
  if (!hash.startsWith("#/")) return
  const path = parseHash(hash).path
  try {
    const url = new URL(window.location.href)
    url.pathname = path ? `/${path}` : "/"
    url.hash = ""
    window.history.replaceState(window.history.state, "", url)
  } catch {
    /* history unavailable */
  }
}

function currentPath(): string {
  return parseHash(window.location.pathname).path
}

export function navigate(path: string) {
  const clean = parseHash(path).path
  const target = clean ? `/${clean}` : "/"
  if (window.location.pathname !== target) {
    // pushState does not fire popstate, so dispatch it ourselves; the
    // null state matches the stamp logic in Viewer (a fresh push arrives
    // unstamped, a back/forward arrival carries Viewer’s stamp).
    window.history.pushState(null, "", target)
  }
  window.dispatchEvent(new PopStateEvent("popstate", { state: null }))
}

export function useRoute() {
  const [route, setRoute] = useState(() => {
    migrateLegacyHash()
    return currentPath()
  })

  useEffect(() => {
    const onChange = () => setRoute(currentPath())
    window.addEventListener("popstate", onChange)
    return () => window.removeEventListener("popstate", onChange)
  }, [])

  return route
}
