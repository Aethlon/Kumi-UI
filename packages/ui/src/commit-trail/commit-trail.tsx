import { cn } from "@kumi/utils"

export interface CommitTrailCommit {
  hash: string
  message: string
  author: string
  time: string
  tag?: "feat" | "fix" | "chore" | (string & {})
  additions?: number
  deletions?: number
}

function tagClassName(tag: string) {
  switch (tag.toLowerCase()) {
    case "feat":
      return "bg-brand/10 text-brand"
    case "fix":
      return "bg-rx-amber/10 text-rx-amber"
    case "chore":
      return "bg-muted text-muted-foreground"
    default:
      return "bg-muted text-muted-foreground"
  }
}

/* CommitTrail — newest commit gets the brand node; earlier ones stay muted,
   with hashes/meta in the data face. */
function CommitTrail({
  commits,
  className,
}: {
  commits: CommitTrailCommit[]
  className?: string
}) {
  return (
    <div
      data-slot="commit-trail"
      className={cn(
        "w-full max-w-xl rounded-2xl bg-card px-5 py-5 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      {commits.length === 0 ? (
        <p className="py-6 text-center text-sm font-normal text-muted-foreground">
          No commits yet.
        </p>
      ) : (
        <ol
          className={cn(
            "s02-list-in relative flex flex-col",
            "after:absolute after:top-2 after:bottom-2 after:left-[5px] after:w-px",
            "after:bg-[linear-gradient(to_bottom,transparent,var(--border)_14%,var(--border)_86%,transparent)]",
          )}
        >
          {commits.map((commit, index) => {
            const isLatest = index === 0
            return (
              <li
                key={`${commit.hash}-${index}`}
                className="relative flex gap-4 pb-6 last:pb-0"
              >
                <span
                  aria-hidden
                  data-latest={isLatest}
                  className={cn(
                    "relative z-10 mt-1 size-[11px] shrink-0 rounded-full border-2 border-card transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    isLatest
                      ? "s02-breathe bg-brand motion-reduce:animate-none"
                      : "bg-muted-foreground/40",
                  )}
                />
                <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="shrink-0 rounded-md bg-muted px-1.5 py-0.5 font-dotmatrix text-xs text-foreground">
                    {commit.hash}
                  </span>

                  {commit.tag ? (
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2 py-0.5 font-dotmatrix text-xs transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                        tagClassName(commit.tag),
                      )}
                    >
                      {commit.tag}
                    </span>
                  ) : null}

                  <span className="min-w-0 text-sm font-normal text-foreground">
                    {commit.message}
                  </span>

                  {commit.additions !== undefined ||
                  commit.deletions !== undefined ? (
                    <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap">
                      {commit.additions !== undefined ? (
                        <span className="text-rx-emerald">
                          +{commit.additions}
                        </span>
                      ) : null}{" "}
                      {commit.deletions !== undefined ? (
                        <span className="text-rx-rose">
                          −{commit.deletions}
                        </span>
                      ) : null}
                    </span>
                  ) : null}

                  <span className="ml-auto shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">
                    {commit.author} · {commit.time}
                  </span>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export { CommitTrail }
