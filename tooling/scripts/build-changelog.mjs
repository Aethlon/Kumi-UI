#!/usr/bin/env node
/*
 * Generates apps/docs/src/changelog-data.ts and the generated section of
 * CHANGELOG.md from git history.
 *
 *   node tooling/scripts/build-changelog.mjs   (or: npm run changelog)
 *
 * Release derivation:
 * - If version tags exist, one release per tag range (plus an "Unreleased"
 *   group for commits after the newest tag, when any exist).
 * - Otherwise, one release per commit, newest first in the output.
 *
 * A component slug is "added" in the first release where it appears in the
 * history (walking oldest -> newest) and "changed" in every later release
 * that touches it. Two layouts exist in this repo's history, so both map to
 * slugs: the current packages/ui/src/<slug>/ folders and the pre-monorepo
 * flat files src/components/ui/<slug>.tsx (before commit 24c070c7). Without
 * the legacy mapping the initial library would credit nobody and the
 * monorepo refactor would look like ~298 brand-new components.
 *
 * Contributor credits come from a single `git log --name-only` pass over all
 * history: every touched file under a component path credits its author
 * (git author display name) to that slug.
 *
 * Deterministic: sorted output everywhere, no timestamps besides git's.
 * Dependencies: node built-ins only.
 */

import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const ROOT = process.cwd()
const DATA_PATH = join(ROOT, "apps/docs/src/changelog-data.ts")
const CHANGELOG_PATH = join(ROOT, "CHANGELOG.md")
const MARKER_START = "<!-- changelog:generated:start -->"
const MARKER_END = "<!-- changelog:generated:end -->"
const MAX_BUFFER = 64 * 1024 * 1024

function git(args) {
  return execFileSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: MAX_BUFFER,
  })
}

function lines(text) {
  return text.split("\n").filter((line) => line.trim().length > 0)
}

/**
 * Maps a repo path to a component slug, or null when the path is not a
 * component file. Current layout requires a folder segment
 * (packages/ui/src/<slug>/<file>) so loose shared files directly under
 * packages/ui/src/ (index.ts, motion.ts, agent-ui.tsx, ...) never become
 * slugs.
 */
function slugForPath(path) {
  const folder = path.match(/^packages\/ui\/src\/([^/]+)\//)
  if (folder) return folder[1]
  const legacy = path.match(/^src\/components\/ui\/([^/]+)\.(?:tsx?|jsx?)$/)
  if (legacy) return legacy[1]
  return null
}

// Non-component areas worth a release-note bullet, matched in order.
const AREA_RULES = [
  [/^packages\/tokens\//, "Design tokens"],
  [/^packages\/icons\//, "Icons (@kumi/icons)"],
  [/^packages\/hooks\//, "Hooks (@kumi/hooks)"],
  [/^packages\/utils\//, "Utilities (@kumi/utils)"],
  [/^packages\/blocks\//, "Blocks"],
  [/^packages\/registry\//, "Registry package"],
  [/^apps\/docs\/src\/pages\//, "Docs pages"],
  [/^apps\/docs\//, "Docs app"],
  [/^\.opencode\/skills\//, "Project skills"],
  [/^docs\//, "Documentation"],
  [/^tests\//, "Tests"],
  [/^tooling\//, "Tooling"],
  [/^registry\.json$/, "Registry"],
]

function areaForPath(path) {
  if (slugForPath(path)) return null
  if (path.startsWith("packages/ui/src/")) return "Shared UI core"
  for (const [pattern, label] of AREA_RULES) {
    if (pattern.test(path)) return label
  }
  if (/^[^/]+\.(?:config\.[^/]+|json)$/.test(path) && !path.includes("/")) {
    return "Build & repo configuration"
  }
  return null
}

/** All commits, oldest first: { hash, author, date, subject }. */
function listCommits() {
  const raw = git([
    "log",
    "--reverse",
    "--format=%H%x1f%an%x1f%ad%x1f%s",
    "--date=short",
  ])
  return lines(raw).map((line) => {
    const [hash, author, date, subject] = line.split("\x1f")
    return {
      hash: (hash ?? "").trim(),
      author: (author ?? "").trim(),
      date: (date ?? "").trim(),
      subject: (subject ?? "").trim(),
    }
  })
}

/** Tags newest first: { name, commit }. Empty when the repo has no tags. */
function listTags() {
  const raw = git([
    "for-each-ref",
    "refs/tags",
    "--sort=-creatordate",
    "--format=%(refname:short)",
  ])
  return lines(raw)
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => ({
      name,
      commit: git(["rev-list", "-n", "1", name]).trim(),
    }))
}

/** Paths touched by one commit (rename sources and destinations included). */
function diffPaths(hash) {
  const raw = git([
    "diff-tree",
    "--root",
    "--no-commit-id",
    "-r",
    "--name-status",
    "-M",
    hash,
  ])
  const paths = []
  for (const line of lines(raw)) {
    const parts = line.split("\t")
    // Status is the first field; the remaining fields are paths
    // (two for renames/copies: source, then destination).
    for (const path of parts.slice(1)) {
      const trimmed = path.trim()
      if (trimmed) paths.push(trimmed)
    }
  }
  return paths
}

/**
 * Splits history into release groups (oldest first). Each group is
 * { id, label, commits } where commits are the commit objects in the range.
 */
function releaseGroups(commits, tags) {
  if (tags.length === 0) {
    return commits.map((commit) => ({
      id: commit.hash.slice(0, 7),
      label: `${commit.date} \u00b7 ${commit.hash.slice(0, 7)}`,
      commits: [commit],
    }))
  }

  const indexByHash = new Map(commits.map((commit, index) => [commit.hash, index]))
  const groups = []
  // Tag ranges, oldest tag first; each range ends at its tag commit and
  // starts just after the next-older tag (or at the root commit).
  for (let i = tags.length - 1; i >= 0; i -= 1) {
    const tag = tags[i]
    const end = indexByHash.get(tag.commit)
    if (end === undefined) continue
    const older = tags[i + 1]
    const start =
      older && indexByHash.has(older.commit) ? indexByHash.get(older.commit) + 1 : 0
    groups.push({
      id: tag.name,
      label: tag.name,
      commits: commits.slice(start, end + 1),
    })
  }
  // Commits after the newest tag form an unreleased group.
  const newest = tags[0]
  const newestIndex = newest ? indexByHash.get(newest.commit) : undefined
  if (newestIndex !== undefined && newestIndex < commits.length - 1) {
    groups.push({
      id: "unreleased",
      label: "Unreleased",
      commits: commits.slice(newestIndex + 1),
    })
  }
  return groups.filter((group) => group.commits.length > 0)
}

/** Single `git log --name-only` pass: slug -> sorted unique author names. */
function componentCredits() {
  const raw = git(["log", "--root", "-M", "--format=%x1f%an", "--name-only"])
  const bySlug = new Map()
  let author = null
  for (const line of raw.split("\n")) {
    if (line.startsWith("\x1f")) {
      author = line.slice(1).trim() || null
      continue
    }
    const path = line.trim()
    if (!path || !author) continue
    const slug = slugForPath(path)
    if (!slug) continue
    if (!bySlug.has(slug)) bySlug.set(slug, new Set())
    bySlug.get(slug).add(author)
  }
  const credits = {}
  for (const slug of [...bySlug.keys()].sort()) {
    credits[slug] = [...bySlug.get(slug)].sort()
  }
  return credits
}

function buildReleases(groups) {
  const seen = new Set()
  const firstSeen = {}
  const releases = []
  for (const group of groups) {
    const touched = new Set()
    const areaFiles = new Map()
    const contributors = new Set()
    for (const commit of group.commits) {
      contributors.add(commit.author)
      for (const path of diffPaths(commit.hash)) {
        const slug = slugForPath(path)
        if (slug) {
          if (!seen.has(slug) && !(slug in firstSeen)) firstSeen[slug] = commit.date
          touched.add(slug)
          continue
        }
        const area = areaForPath(path)
        if (area) {
          if (!areaFiles.has(area)) areaFiles.set(area, new Set())
          areaFiles.get(area).add(path)
        }
      }
    }
    const added = [...touched].filter((slug) => !seen.has(slug)).sort()
    const changed = [...touched].filter((slug) => seen.has(slug)).sort()
    for (const slug of touched) seen.add(slug)

    const notes = [...areaFiles.entries()]
      .map(([label, files]) => ({ label, count: files.size }))
      .sort((a, b) => a.label.localeCompare(b.label))
      .map(({ label, count }) => `${label}: ${count} file${count === 1 ? "" : "s"}`)

    const newestCommit = group.commits[group.commits.length - 1]
    releases.push({
      id: group.id,
      label: group.label,
      date: newestCommit.date,
      subject: newestCommit.subject,
      author: newestCommit.author,
      added,
      changed,
      notes,
      contributors: [...contributors].sort(),
    })
  }
  // Newest first.
  return { releases: releases.reverse(), firstSeen }
}

/**
 * Unreleased group from the working tree (`git status --porcelain`): new
 * component folders not yet in HEAD-land are "added", touched existing slugs
 * are "changed". Returns null when the tree is clean. Also credits the
 * configured git user on the touched slugs so component pages show the
 * contributor line before the first commit lands.
 */
function unreleasedRelease(releases, credits) {
  const raw = git(["status", "--porcelain"])
  const seen = new Set(releases.flatMap((release) => release.added))
  const added = new Set()
  const changed = new Set()
  const areaFiles = new Map()
  for (const line of lines(raw)) {
    let path = line.slice(3).trim()
    if (path.includes(" -> ")) path = path.split(" -> ").pop().trim()
    path = path.replace(/^"|"$/g, "")
    if (!path) continue
    const slug = slugForPath(path)
    if (slug) {
      if (seen.has(slug)) changed.add(slug)
      else added.add(slug)
      continue
    }
    const area = areaForPath(path)
    if (area) {
      if (!areaFiles.has(area)) areaFiles.set(area, new Set())
      areaFiles.get(area).add(path)
    }
  }
  if (added.size === 0 && changed.size === 0 && areaFiles.size === 0) return null

  let author = "Unreleased contributor"
  try {
    author = git(["config", "user.name"]).trim() || author
  } catch {
    /* keep fallback */
  }
  for (const slug of [...added, ...changed]) {
    if (!credits[slug]) credits[slug] = []
    if (!credits[slug].includes(author)) credits[slug].push(author)
    credits[slug].sort()
  }
  if (credits && Object.keys(credits).length) {
    const sorted = {}
    for (const slug of Object.keys(credits).sort()) sorted[slug] = credits[slug]
    for (const slug of Object.keys(credits)) delete credits[slug]
    Object.assign(credits, sorted)
  }

  const notes = [...areaFiles.entries()]
    .map(([label, files]) => ({ label, count: files.size }))
    .sort((a, b) => a.label.localeCompare(b.label))
    .map(({ label, count }) => `${label}: ${count} file${count === 1 ? "" : "s"}`)

  return {
    id: "unreleased",
    label: "Unreleased",
    date: new Date().toISOString().slice(0, 10),
    subject: "Unreleased changes in working tree",
    author,
    added: [...added].sort(),
    changed: [...changed].sort(),
    notes,
    contributors: [author],
  }
}

function currentVersion() {
  try {
    const pkg = JSON.parse(
      readFileSync(join(ROOT, "package.json"), "utf8"),
    )
    return typeof pkg.version === "string" && pkg.version ? pkg.version : "0.0.0"
  } catch {
    return "0.0.0"
  }
}

function renderDataFile(releases, credits, version, createdAt) {
  const header = [
    "// Generated by tooling/scripts/build-changelog.mjs — do not edit by hand.",
    "// Rerun `npm run changelog` to regenerate from git history.",
    "",
    "export interface ChangelogRelease {",
    "  id: string",
    "  label: string",
    "  date: string",
    "  subject: string",
    "  author: string",
    "  added: string[]",
    "  changed: string[]",
    "  notes: string[]",
    "  contributors: string[]",
    "}",
    "",
    `export const CURRENT_VERSION: string = ${JSON.stringify(version)}`,
    "",
    "export const CHANGELOG_RELEASES: ChangelogRelease[] = ",
  ].join("\n")
  return (
    header +
    JSON.stringify(releases, null, 2) +
    "\n\nexport const COMPONENT_CREDITS: Record<string, string[]> = " +
    JSON.stringify(credits, null, 2) +
    "\n\nexport const COMPONENT_CREATED_AT: Record<string, string> = " +
    JSON.stringify(createdAt, null, 2) +
    "\n"
  )
}

function renderMarkdownSection(releases) {
  const out = [
    MARKER_START,
    "",
    "## Release history (generated)",
    "",
    "> Generated from git history by `npm run changelog`",
    "> (`tooling/scripts/build-changelog.mjs`). Do not edit between the",
    "> markers \u2014 rerun the script instead.",
    "",
  ]
  for (const release of releases) {
    out.push(
      `### ${release.date} \u00b7 ${release.id} \u2014 ${release.subject}`,
      "",
      `- Contributors: ${release.contributors.join(", ") || release.author}`,
      `- Added ${release.added.length} component${release.added.length === 1 ? "" : "s"} \u00b7 changed ${release.changed.length}`,
    )
    for (const note of release.notes) out.push(`- ${note}`)
    out.push("")
  }
  out.push(MARKER_END)
  return out.join("\n")
}

function updateChangelogMd(section) {
  const existing = existsSync(CHANGELOG_PATH)
    ? readFileSync(CHANGELOG_PATH, "utf8")
    : "# Changelog\n\nAll notable changes to this project will be documented in this file.\n"
  const start = existing.indexOf(MARKER_START)
  const end = existing.indexOf(MARKER_END)
  let next
  if (start !== -1 && end !== -1 && end > start) {
    next =
      existing.slice(0, start) +
      section +
      existing.slice(end + MARKER_END.length)
  } else {
    // First run: insert the generated block before the first existing
    // release section (or at the end), keeping all existing content.
    const boundary = existing.indexOf("\n## ")
    next =
      boundary === -1
        ? `${existing.replace(/\n*$/, "\n")}\n${section}\n`
        : `${existing.slice(0, boundary + 1)}${section}\n\n${existing.slice(boundary + 1)}`
  }
  writeFileSync(CHANGELOG_PATH, next.endsWith("\n") ? next : `${next}\n`)
}

function main() {
  const commits = listCommits()
  const tags = listTags()
  const groups = releaseGroups(commits, tags)
  const { releases, firstSeen } = buildReleases(groups)
  const credits = componentCredits()
  const unreleased = unreleasedRelease(releases, credits)
  if (unreleased) releases.unshift(unreleased)
  const createdAt = { ...firstSeen }
  if (unreleased) {
    for (const slug of unreleased.added) createdAt[slug] ??= unreleased.date
  }
  const sortedCreated = {}
  for (const slug of Object.keys(createdAt).sort()) sortedCreated[slug] = createdAt[slug]
  const version = currentVersion()

  writeFileSync(DATA_PATH, renderDataFile(releases, credits, version, sortedCreated))
  updateChangelogMd(renderMarkdownSection(releases))

  const totalAdded = releases.reduce((sum, r) => sum + r.added.length, 0)
  console.log(
    [
      `changelog: ${commits.length} commits, ${tags.length} tags, ${releases.length} releases`,
      `added slugs across history: ${totalAdded}`,
      `component credits: ${Object.keys(credits).length} slugs`,
      `wrote ${DATA_PATH}`,
      `updated ${CHANGELOG_PATH}`,
    ].join("\n"),
  )
}

main()
