import { useEffect, useState } from "react"

/*
 * Minimal hash router for the component viewer.
 * Routes (path after "#/"):
 *   ""                    → overview
 *   "tokens"              → design tokens
 *   "installation"        → installation guide
 *   "theming"             → theming guide
 *   "create"              → theme generator
 *   "showcase"            → full-viewport gallery (bypasses the viewer shell)
 *   "components/<slug>"   → one component demo
 *   "docs/<slug>"         → MDX guide
 *   anything else         → 404 view in Viewer (never a silent fallback)
 *
 * The hash is the only routing state: it never reaches the server, so
 * static hosting (GitHub Pages) can serve a single index.html for
 * every route, and no route value can become a server path or redirect.
 */

export interface ParsedRoute {
  /** Normalized path without the leading "#/", e.g. "components/button". "" means overview. */
  path: string
  /** `path` split on "/"; [] for overview. Raw values — slugs are plain ASCII kebab-case. */
  segments: string[]
}

function normalize(hash: string) {
  return hash.replace(/^#\/?/, "").replace(/\/+$/, "")
}

/** Parse a raw `location.hash` (or an already-normalized path) into path + segments. */
export function parseHash(hash: string): ParsedRoute {
  const path = normalize(hash)
  return { path, segments: path ? path.split("/") : [] }
}

export function navigate(path: string) {
  window.location.hash = `/${path.replace(/^\/+/, "")}`
}

export function useRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash).path)

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash).path)
    window.addEventListener("hashchange", onChange)
    return () => window.removeEventListener("hashchange", onChange)
  }, [])

  return route
}
