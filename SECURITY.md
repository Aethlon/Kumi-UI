# Security

Import and trust boundaries for this monorepo are defined in [architecture/package-boundaries.md](./architecture/package-boundaries.md) — production packages never import from `apps/`, and lower layers never import upward.
