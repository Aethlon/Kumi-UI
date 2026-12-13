import { useState } from "react"

import { AvatarHatIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

/* Display-name -> GitHub username for avatar resolution. GitHub serves
   <user>.png for any account; unknown names fall back to initials. */
const GITHUB_IDS: Record<string, string> = {
  jenithpaul: "jenithpaul-2",
  "jenithpaul-2": "jenithpaul-2",
}

export function githubIdFor(name: string): string {
  return GITHUB_IDS[name.trim().toLowerCase()] ?? name.trim()
}

export function ContributorAvatar({
  name,
  size = 20,
  className,
}: {
  name: string
  size?: number
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  const id = githubIdFor(name)

  if (failed || !id) {
    return (
      <span
        aria-hidden
        className={cn("shrink-0 overflow-hidden rounded-full ring-1 ring-border/40", className)}
        style={{ width: size, height: size }}
      >
        <AvatarHatIcon size={size} weight="light" className="h-full w-full" preserveAspectRatio="xMidYMid slice" />
      </span>
    )
  }

  return (
    <img
      src={`https://github.com/${id}.png?size=64`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn("shrink-0 rounded-full ring-1 ring-border/40", className)}
      style={{ width: size, height: size }}
    />
  )
}
