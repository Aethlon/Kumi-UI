# Security review — Kumi docs/viewer site

> Scope: the static, hash-routed docs/viewer (`src/docs/`, `index.html`) as
> deployed to GitHub Pages, plus the `src/components/ui` surfaces the viewer
> demos. Reviewed 2026-12-09. Evidence is ripgrep output against `src/` at
> review time; line numbers will drift as other work lands.
>
> **Headline: no Critical/High findings for this deployment.** The site has
> no backend, auth, sessions, cookies, or user data, and makes no runtime
> network calls of its own. Remaining risk concentrates in (a) third-party
> runtime assets (fonts/texture), (b) framing/header protections GitHub
> Pages cannot provide, and (c) library components (`chart`, `live-preview`)
> whose safety depends on callers treating their inputs as trusted code.

## 1. Architecture & trust boundaries

- Single-page app; all routing state lives in `location.hash`
  (`src/docs/route.ts`). The hash never reaches the server, so no route
  value can become a server path, and `navigate()` only ever sets a
  same-page hash — there is no open-redirect surface.
- Static hosting on GitHub Pages (`actions/deploy-pages`). Pages serves
  files as-is and **cannot set custom response headers** (no `_headers`,
  no server config) — see §4.5.
- Trust boundary = the repo. Everything rendered (MDX guides, demos, code
  samples) is local source compiled at build time. Nothing fetched at
  runtime is parsed as code or markup (§5).
- No secrets, tokens, analytics, or form submissions exist in this app.
  The npm `file:` tarball self-dependency in `package.json` is a build
  concern, not a runtime one.

## 2. Grep evidence (reproducible)

Commands run against `src/` (ripgrep). Re-run before relying on counts.

| Pattern | Hits | Assessment |
|---|---|---|
| `dangerouslySetInnerHTML` | 2 lines: 1 code use + 1 comment | Code use is only `src/components/ui/chart.tsx:98` (`ChartStyle` `<style>`). The other hit is a comment in `markdown-renderer.tsx:6` stating it does **not** use it. See F1. |
| `eval(` / `new Function` / `Function(` | 0 | No dynamic code execution anywhere in `src/`. |
| `innerHTML` / `outerHTML` / `insertAdjacentHTML` / `document.write` / `window.open` / `location.href=` writes | 0 | No DOM-smuggling or ad-hoc navigation sinks. |
| `fetch(` / `XMLHttpRequest` / `WebSocket` / `EventSource` / clipboard `readText` | 0 | App makes no runtime data requests and never reads the clipboard. |
| `target=` (`_blank` links) | 4 sites, 3 files — **none in `src/docs/`** | `live-preview.tsx:166`, `markdown-renderer.tsx:34` (+ `rel` on :35), `source-card.tsx:45,106`. All carry `rel="noreferrer"`. See F4. |
| `navigator.clipboard.writeText` | 11 call sites | All inside click handlers, all wrapped in try/catch. See §4.4. |
| `<iframe` | 1 | `live-preview.tsx:176`, with `sandbox`. See F2. |

## 3. Findings

### F1 — `chart.tsx` injects generated CSS via `dangerouslySetInnerHTML` — Low (site) / Medium (library consumers)

`ChartStyle` builds a `<style>` string interpolating the chart `id`,
config keys, and color values, then sets it via `dangerouslySetInnerHTML`.
In this docs site every config is a static literal in local source, so
there is no attacker-controlled input. For **library consumers**, however,
`id`/key/color are interpolated unescaped: a value containing `</style>`
or `}` breaks out of the declaration. Treat `ChartConfig` as trusted
developer code, never feed it agent/LLM output or remote JSON verbatim.
Recommendation (component owners): validate `id` and keys against
`^[A-Za-z0-9_-]+$` and colors against a CSS-color allowlist/pattern before
interpolation.

### F2 — `live-preview` iframe: `allow-scripts allow-same-origin` — Medium (library) / Low (site)

`src/components/ui/live-preview.tsx:176-184` renders `src`/`srcDoc` props
in an iframe with `sandbox="allow-scripts allow-same-origin"`. That
combination lets framed content remove its own sandbox; for `srcDoc`
content (which inherits the embedder's origin) script can reach the
parent DOM — equivalent to XSS if the previewed HTML is untrusted.
The docs demos pass only static props, so site risk is Low. But this
component's purpose is previewing generated artifacts: **consumers must
treat `srcDoc`/`url` as trusted code**, or the component should drop
`allow-same-origin` for `srcDoc` previews. Owner decision; not changed
here (outside this review's file scope).

### F3 — Third-party runtime assets (fonts, texture) — Low–Medium

The deployed CSS pulls from three external origins at runtime:

| Origin | File | Purpose | Risk |
|---|---|---|---|
| `fonts.googleapis.com` / `fonts.gstatic.com` | `src/index.css:1` (`@import`) | Inter font CSS + files | Privacy (IP/UA to Google), availability. No SRI possible on font CSS (response varies); nothing here is code-executed, but a compromised stylesheet is a styling/tracking vector. |
| `cdn.jsdelivr.net/gh/anomalyco/openmono@dev/...woff2` | `src/styles/system02.css:9,16` | OpenMono `@font-face` | **Mutable branch ref `@dev`** — jsDelivr serves branch head, so upstream branch moves silently change what production loads. Pin to a commit SHA immediately; self-host for production. |
| `www.transparenttextures.com/patterns/stardust.png` | `src/styles/system02.css:519` | Decorative background image | Availability/privacy; a CSS background cannot use SRI. Inline as data-URI or self-host. |

Mitigations already present: the new `<meta name="referrer">` in
`index.html` (`strict-origin-when-cross-origin`) limits what these
requests leak (origin only, cross-origin), and woff2/image bytes are not
executed as script. Recommendation: self-host Inter + OpenMono +
texture, then a header CSP (§4.6) can lock origins down. Not done in
this pass per scope.

### F4 — `target="_blank"` without explicit `noopener` — Informational

All four `_blank` sites (§2) already set `rel="noreferrer"`. Modern
browsers implicitly apply `noopener` to `_blank` links, and `noreferrer`
additionally strips the `Referer`, so `window.opener` abuse is not
practically exploitable today. For defense-in-depth (older engines,
linters, explicitness), owners should add the `noopener` token:
`rel="noreferrer noopener"` in `live-preview.tsx`, `markdown-renderer.tsx`,
and both `source-card.tsx` anchors. **No fixes were needed in scope**:
`src/docs/DemoFrame.tsx` and `src/docs/Viewer.tsx` contain no
`target="_blank"` links at all (verified by grep).

### F5 — Clickjacking: no framing protection possible on GitHub Pages — Low

GitHub Pages cannot emit `X-Frame-Options` or CSP headers, and per spec
a `<meta http-equiv="Content-Security-Policy">` does **not** honor
`frame-ancestors` (header-only directive) — so there is honestly no
in-page way to stop this site being framed. Impact is Low: no
authenticated actions, no sensitive forms; worst case is UI-redress
confusion or a framed "phishing lookalike" of public docs. If the site
ever fronts sensitive actions or moves to a host/CDN that can set
headers, add:

```
Content-Security-Policy: frame-ancestors 'self';
X-Frame-Options: SAMEORIGIN
```

(`'none'`/`DENY` if embedding is never legitimate.)

### F6 — No Content-Security-Policy — Informational (deliberate)

No CSP meta was added to `index.html`, deliberately: a meta CSP strict
enough to matter would break Google Fonts CSS, jsDelivr fonts, the
texture image, and the inline `<style>`/style attributes React and
`ChartStyle` generate — while still not delivering `frame-ancestors`.
A half-broken CSP that gets loosened with `'unsafe-inline'` everywhere
buys little. The right move is a **header** CSP after self-hosting
assets (F3), e.g. for a future header-capable host:

```
Content-Security-Policy: default-src 'self'; script-src 'self';
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net;
  img-src 'self' data: https://www.transparenttextures.com;
  connect-src 'self'; object-src 'none'; base-uri 'self';
  frame-ancestors 'none';
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: DENY
```

Note `style-src … 'unsafe-inline'` stays until inline styles/`ChartStyle`
are refactored; `script-src 'self'` is achievable now (build emits no
inline scripts).

## 4. Controls that are working

### 4.1 Markdown rendering never touches innerHTML

`src/components/ui/markdown-renderer.tsx` is a safe-subset parser: all
text renders as React nodes (auto-escaped), and link targets are
restricted by regex to `https?://…` or `#fragment` — `javascript:` URLs
cannot be produced. External links get `rel="noreferrer"` (F4).

### 4.2 MDX is build-time trusted code

`src/docs/pages/MdxDoc.tsx` loads `src/docs/mdx/*.mdx` via eager
`import.meta.glob` — compiled to components at build, never fetched or
compiled at runtime. Residual risk, stated plainly: **MDX files are
code**. If community MDX is ever accepted, it must be reviewed like
code (PR review, no runtime compilation service, no `eval`). The custom
`a` component spreads props onto anchors, so an MDX author controls
hrefs — acceptable only under that same trusted-author rule.

### 4.3 Hash router

Route strings are only ever (a) matched against known literals/Map
lookups and (b) rendered as escaped React text (e.g. the new 404 view
echoes the unknown path as text). Unknown routes now render an explicit
404 instead of silently falling back to Overview. No `eval`, no URL
construction from input, no redirects.

### 4.4 Clipboard: gesture-only writes, no reads

All 11 `writeText` sites (§2) run inside click handlers (copy buttons,
install command, code blocks) and swallow failures. There are no
`readText` calls and nothing copies without a user gesture.

### 4.5 `index.html` hardening added in this pass

- `<meta name="referrer" content="strict-origin-when-cross-origin">`
  (also covers the F3 external requests).
- `<meta name="theme-color" content="#09090b">`, description, and
  minimal Open Graph tags.
- No CSP meta — see F6 for why.

### 4.6 Supply chain (build)

`package-lock.json` is committed and CI uses `npm ci` (`.github/workflows/ci.yml`),
so builds are reproducible from the lockfile. Residuals: npm audit /
Dependabot cadence is an operations habit, not yet evidenced in-repo;
the registry workflow publishes `public/r/*.json` to Pages — those are
static JSON consumed as data by shadcn tooling, keep them data-only.

## 5. Prioritized recommendations

1. **Pin jsDelivr OpenMono to a commit SHA** (F3) — one-line change, removes mutable-branch risk. Owner: styles.
2. **Self-host fonts + texture** for production, then add the header
   CSP/X-Frame-Options/Referrer-Policy set (F3/F5/F6) if/when hosting
   moves off raw GitHub Pages (or a CDN fronts the custom domain).
3. **Add `noopener`** to the four `_blank` sites (F4) — trivial, owners
   of `components/ui`.
4. **`ChartStyle` input validation** (F1) and **sandbox decision for
   `live-preview`** (F2) — library-level hardening before these
   components are fed generated/untrusted content.
5. **MDX contribution rule**: treat `.mdx` PRs as code review (F2/§4.2).
6. Consider mirroring this file to `.github/SECURITY.md` so GitHub
   surfaces it on the Security tab (this review lives at `docs/SECURITY.md`
   per task scope).
