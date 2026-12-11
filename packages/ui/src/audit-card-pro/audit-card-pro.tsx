import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  FingerprintIcon as Fingerprint,
  TriangleAlertIcon as Warning,
} from "@kumi/icons"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { auditCardProVariants, type AuditCardProVariantProps } from "./audit-card-pro.variants"
import type { AuditCardProProps, AuditStatus } from "./audit-card-pro.types"

const STATUS_META: Record<AuditStatus, { label: string; badgeClass: string }> = {
  recorded: {
    label: "Recorded",
    badgeClass: "border-border/35 bg-muted/50 text-muted-foreground",
  },
  verified: {
    label: "Verified",
    badgeClass: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald",
  },
  flagged: {
    label: "Flagged",
    badgeClass: "border-rx-rose/30 bg-rx-rose/15 text-rx-rose",
  },
}

function initialsFor(actor: AuditCardProProps["actor"]) {
  if (actor.initials) return actor.initials.slice(0, 2).toUpperCase()
  return actor.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function AuditCardPro({
  actor,
  action,
  target,
  timestamp,
  hash,
  status = "recorded",
  location,
  defaultVerified = false,
  onVerifyChange,
  className,
  variant,
  size,
  ...props
}: AuditCardProProps & AuditCardProVariantProps) {
  const [verified, setVerified] = React.useState(defaultVerified || status === "verified")
  const meta = verified ? STATUS_META.verified : STATUS_META[status]

  function toggleVerified() {
    setVerified((prev) => {
      const next = !prev
      onVerifyChange?.(next)
      return next
    })
  }

  return (
    <div
      data-slot="audit-card-pro"
      data-status={verified ? "verified" : status}
      className={cn(auditCardProVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <Avatar size="sm" className="size-9 shrink-0 rounded-lg">
          {actor.avatarSrc ? <AvatarImage src={actor.avatarSrc} alt="" className="rounded-lg" /> : null}
          <AvatarFallback className="rounded-lg bg-muted font-dotmatrix text-xs text-foreground">
            {initialsFor(actor)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">
            <span className="font-normal">{actor.name}</span>
            <span className="text-muted-foreground"> · {action}</span>
          </p>
          {target ? (
            <p className="mt-0.5 truncate text-xs font-normal text-muted-foreground">{target}</p>
          ) : null}
          {actor.role ? (
            <p className="mt-0.5 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
              {actor.role}
            </p>
          ) : null}
        </div>
        <Badge
          variant="outline"
          className={cn(
            "shrink-0 font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            meta.badgeClass,
          )}
        >
          {meta.label.toUpperCase()}
        </Badge>
      </div>

      <dl className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/25 pt-3">
        <div className="flex min-w-0 items-center gap-1.5">
          <Fingerprint size={14} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <dt className="sr-only">Entry hash</dt>
          <dd className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">{hash}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Recorded at</dt>
          <dd className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">{timestamp}</dd>
        </div>
        {location ? (
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Location</dt>
            <dd className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">{location}</dd>
          </div>
        ) : null}
      </dl>

      {status !== "flagged" ? (
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant={verified ? "secondary" : "outline"}
            aria-pressed={verified}
            onClick={toggleVerified}
            className="min-h-11 gap-1.5 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-9"
          >
            {verified ? (
              <CheckCircle
                key="verified"
                size={14}
                weight="light"
                aria-hidden
                className="s02-check-pop text-rx-emerald"
              />
            ) : (
              <Fingerprint size={14} weight="light" aria-hidden />
            )}
            {verified ? "Verified" : "Verify hash"}
          </Button>
          <span
            key={verified ? "verified" : "unverified"}
            aria-live="polite"
            className="s02-overlay-in font-dotmatrix text-[0.65rem] text-muted-foreground"
          >
            {verified ? "CHAIN INTACT" : "UNVERIFIED ENTRY"}
          </span>
        </div>
      ) : (
        <p className="flex items-center gap-1.5 text-xs font-normal text-foreground">
          <Warning size={14} weight="light" aria-hidden className="shrink-0 text-rx-rose" />
          Flagged for review — verification is disabled.
        </p>
      )}
    </div>
  )
}

export { AuditCardPro }
