import { useState, type ComponentType } from "react"

import {
  ArrowDownIcon,
  GitCommitIcon,
  PackageIcon,
  PencilSimpleIcon,
  PlusIcon,
  TagIcon,
  UsersIcon,
  type IconProps,
} from "@kumi/icons"

import {
  CHANGELOG_RELEASES,
  COMPONENT_CREDITS,
  CURRENT_VERSION,
  type ChangelogRelease,
} from "../changelog-data"
import { ContributorAvatar, githubIdFor } from "../ContributorAvatar"

/*
 * Changelog — release history derived from git by
 * tooling/scripts/build-changelog.mjs (npm run changelog). Each release is
 * one commit (this repo has no version tags yet): what components it added,
 * what it changed, which areas it touched, and who authored it.
 */

const VISIBLE_SLUGS = 24

const COMPONENT_TOTAL = Object.keys(COMPONENT_CREDITS).length
const CONTRIBUTOR_TOTAL = new Set(
  CHANGELOG_RELEASES.flatMap((release) => release.contributors),
).size

function StatCell({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: ComponentType<IconProps>
  label: string
  value: string
  hint: string
}) {
  return (
    <div className="min-w-0 bg-background p-5">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon size={16} weight="light" aria-hidden />
        <p className="text-xs font-normal">{label}</p>
      </div>
      <p className="mt-3 truncate font-dotmatrix text-2xl text-foreground tabular-nums">
        {value}
      </p>
      <p className="mt-1 text-xs font-normal text-muted-foreground">{hint}</p>
    </div>
  )
}

function SlugChips({ slugs }: { slugs: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Components">
      {slugs.map((slug) => (
        <li key={slug}>
          <span className="inline-flex max-w-full items-center rounded-md border border-border/35 bg-muted px-2 py-1 font-dotmatrix text-[0.7rem] break-words text-foreground">
            {slug}
          </span>
        </li>
      ))}
    </ul>
  )
}

function ExpandButton({
  label,
  expanded,
  onClick,
}: {
  label: string
  expanded: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-expanded={expanded}
      onClick={onClick}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border/35 bg-card px-4 text-sm font-normal text-foreground transition-colors duration-150 hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <ArrowDownIcon
        size={16}
        weight="light"
        aria-hidden
        className={expanded ? "rotate-180" : undefined}
      />
      {label}
    </button>
  )
}

/**
 * Collapsible slug list. Starts open (trimmed to VISIBLE_SLUGS) for additions
 * and closed for changes, so a release like the 860-component batch stays
 * scannable while every name remains one tap away.
 */
function ExpandableSlugs({
  slugs,
  initiallyOpen,
  closedLabel,
}: {
  slugs: string[]
  initiallyOpen: boolean
  closedLabel: string
}) {
  const [open, setOpen] = useState(initiallyOpen)
  const [showAll, setShowAll] = useState(false)
  const trimmed = !showAll && slugs.length > VISIBLE_SLUGS

  if (!open) {
    return (
      <ExpandButton label={closedLabel} expanded={false} onClick={() => setOpen(true)} />
    )
  }

  return (
    <div className="grid gap-3">
      <SlugChips slugs={trimmed ? slugs.slice(0, VISIBLE_SLUGS) : slugs} />
      {trimmed ? (
        <div>
          <ExpandButton
            label={`+${slugs.length - VISIBLE_SLUGS} more`}
            expanded={false}
            onClick={() => setShowAll(true)}
          />
        </div>
      ) : slugs.length > VISIBLE_SLUGS || !initiallyOpen ? (
        <div>
          <ExpandButton
            label="Show less"
            expanded={true}
            onClick={() => {
              setShowAll(false)
              if (!initiallyOpen) setOpen(false)
            }}
          />
        </div>
      ) : null}
    </div>
  )
}

function ReleaseSection({ release }: { release: ChangelogRelease }) {
  const authors = release.contributors.length > 0 ? release.contributors : [release.author]

  return (
    <section aria-label={release.subject} className="border-t border-border/35 pt-10">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {release.date}
        </p>
        <span aria-hidden className="text-muted-foreground">
          ·
        </span>
        <p className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
          <GitCommitIcon size={14} weight="light" aria-hidden />
          {release.id}
        </p>
      </div>

      <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {release.subject}
      </h2>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-sm font-normal text-muted-foreground">by</span>
        {authors.map((contributor) => (
          <span key={contributor} className="inline-flex items-center gap-1.5">
            <ContributorAvatar name={contributor} size={18} />
            <span className="text-sm font-normal text-foreground">{contributor}</span>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
              @{githubIdFor(contributor)}
            </span>
          </span>
        ))}
      </div>

      <div className="mt-8 grid gap-8">
        {release.added.length > 0 ? (
          <div>
            <h3 className="flex items-center gap-2 text-sm font-normal text-foreground">
              <PlusIcon size={16} weight="light" aria-hidden className="text-brand" />
              Added
              <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {release.added.length}
              </span>
            </h3>
            <div className="mt-4">
              <ExpandableSlugs
                slugs={release.added}
                initiallyOpen={true}
                closedLabel={`Show ${release.added.length} added`}
              />
            </div>
          </div>
        ) : null}

        {release.changed.length > 0 ? (
          <div>
            <h3 className="flex items-center gap-2 text-sm font-normal text-foreground">
              <PencilSimpleIcon
                size={16}
                weight="light"
                aria-hidden
                className="text-muted-foreground"
              />
              Changed
              <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {release.changed.length}
              </span>
            </h3>
            <div className="mt-4">
              <ExpandableSlugs
                slugs={release.changed}
                initiallyOpen={false}
                closedLabel={`Show ${release.changed.length} changed components`}
              />
            </div>
          </div>
        ) : null}

        {release.notes.length > 0 ? (
          <ul className="grid gap-2" aria-label="Other areas touched">
            {release.notes.map((note) => (
              <li
                key={note}
                className="flex gap-2.5 text-sm font-normal text-muted-foreground"
              >
                <span
                  aria-hidden
                  className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-muted-foreground/60"
                />
                {note}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}

export function Changelog() {
  return (
    <article className="pb-24">
      <header>
        <p className="text-micro">Release history</p>
        <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tighter text-foreground sm:text-5xl">
          Changelog
        </h1>
        <p className="mt-5 max-w-[62ch] text-base leading-relaxed font-normal text-muted-foreground sm:text-lg">
          Every release, derived from git history — the components each change
          added, the ones it touched, the areas around them, and who shipped
          it.
        </p>
        <p className="mt-6 font-dotmatrix text-xs tracking-wide text-muted-foreground">
          v{CURRENT_VERSION} · {CHANGELOG_RELEASES.length} releases · generated
          from git log
        </p>
        <div aria-hidden className="mt-10 h-px w-full bg-border/40" />
      </header>

      <div
        className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border/35 bg-border/35 lg:grid-cols-4"
        aria-label="Library totals"
      >
        <StatCell
          icon={TagIcon}
          label="Current version"
          value={`v${CURRENT_VERSION}`}
          hint="Root package.json"
        />
        <StatCell
          icon={PackageIcon}
          label="Components"
          value={String(COMPONENT_TOTAL)}
          hint="Credited in git history"
        />
        <StatCell
          icon={UsersIcon}
          label="Contributors"
          value={String(CONTRIBUTOR_TOTAL)}
          hint="Unique git authors"
        />
        <StatCell
          icon={GitCommitIcon}
          label="Releases"
          value={String(CHANGELOG_RELEASES.length)}
          hint="Newest first, below"
        />
      </div>

      {CHANGELOG_RELEASES.length === 0 ? (
        <p className="mt-16 text-sm font-normal text-muted-foreground">
          No releases yet. Run <code className="font-dotmatrix">npm run changelog</code> after
          the first commit.
        </p>
      ) : (
        <div className="mt-16 flex flex-col gap-14">
          {CHANGELOG_RELEASES.map((release) => (
            <ReleaseSection key={release.id} release={release} />
          ))}
        </div>
      )}

      <p className="mt-20 border-t border-border/35 pt-6 text-xs font-normal text-muted-foreground">
        Component credits come from git authorship: every file touched under{" "}
        <code className="font-dotmatrix">packages/ui/src/&lt;slug&gt;/</code> credits its
        author to that component. Regenerate this page and the generated section of{" "}
        <code className="font-dotmatrix">CHANGELOG.md</code> with{" "}
        <code className="font-dotmatrix">npm run changelog</code>.
      </p>
    </article>
  )
}
