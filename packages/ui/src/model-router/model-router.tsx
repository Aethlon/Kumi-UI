import * as React from "react"
import { useReducedMotion } from "motion/react"

import { SegmentedControl } from "../segmented-control/segmented-control"
import { cn } from "@kumi/utils"

type ModelRouterProfileId = "cost" | "balanced" | "quality"

interface ModelRouterModel {
  name: string
  /** 0–1 base (balanced) share of gateway traffic. */
  share: number
  color?: string
  /** Mono price shown under the model, e.g. "$1.25 / 1M". */
  price?: string
}

interface ModelRouterProfiles {
  /** Per-profile shares aligned by index with `models`; normalized before use. */
  cost?: number[]
  balanced?: number[]
  quality?: number[]
}

const PALETTE = [
  "var(--brand)",
  "var(--rx-sky)",
  "var(--rx-violet)",
  "var(--rx-emerald)",
  "var(--rx-amber)",
  "var(--rx-rose)",
]

const PROFILE_OPTIONS: { value: ModelRouterProfileId; label: string }[] = [
  { value: "cost", label: "Cost" },
  { value: "balanced", label: "Balanced" },
  { value: "quality", label: "Quality" },
]

const WIDTH = 620
const GATEWAY_X = 132
const END_X = 432
const LABEL_X = 448

function clampShare(value: number) {
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0
}

function normalizeShares(values: number[]) {
  const clamped = values.map((value) => Math.max(0, Number.isFinite(value) ? value : 0))
  const total = clamped.reduce((sum, value) => sum + value, 0)
  if (total <= 0) return clamped.map(() => (clamped.length > 0 ? 1 / clamped.length : 0))
  return clamped.map((value) => value / total)
}

/*
 * Internal presets recompute the split from model order (cheapest first):
 * Cost front-loads early models, Quality back-loads late models, and
 * Balanced keeps the models' own shares. Explicit `profiles` win over these.
 */
function presetShares(
  count: number,
  profile: ModelRouterProfileId,
  base: number[],
) {
  if (count <= 1) return base
  if (profile === "balanced") return base
  const weights = Array.from({ length: count }, (_, index) =>
    profile === "cost"
      ? Math.pow(count - index, 1.6)
      : Math.pow(index + 1, 1.6),
  )
  return normalizeShares(weights)
}

function cubicPoint(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  t: number,
) {
  const u = 1 - t
  return (
    u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3
  )
}

/*
 * ModelRouter — gateway traffic split. One curve per model, width by share,
 * with small streak dots travelling the curve (CSS motion path, staggered
 * negative delays; static midpoint dots under prefers-reduced-motion). The
 * Cost / Balanced / Quality segmented control recomputes the shares.
 */
function ModelRouter({
  models,
  profiles,
  profile,
  defaultProfile = "balanced",
  onProfileChange,
  title = "Model router",
  gatewayLabel = "Gateway",
  className,
}: {
  models: ModelRouterModel[]
  profiles?: ModelRouterProfiles
  profile?: ModelRouterProfileId
  defaultProfile?: ModelRouterProfileId
  onProfileChange?: (profile: ModelRouterProfileId) => void
  title?: string
  gatewayLabel?: string
  className?: string
}) {
  const [internalProfile, setInternalProfile] =
    React.useState<ModelRouterProfileId>(defaultProfile)
  const [hovered, setHovered] = React.useState<number | null>(null)
  const reduceMotion = useReducedMotion()

  const activeProfile = profile ?? internalProfile

  function selectProfile(next: string) {
    const nextProfile = next as ModelRouterProfileId
    if (profile === undefined) setInternalProfile(nextProfile)
    onProfileChange?.(nextProfile)
  }

  const baseShares = normalizeShares(models.map((model) => clampShare(model.share)))
  const override = profiles?.[activeProfile]
  const shares =
    override && override.length === models.length
      ? normalizeShares(override)
      : presetShares(models.length, activeProfile, baseShares)

  const height = Math.max(236, models.length * 52 + 48)
  const centerY = height / 2
  const padY = 34
  const endYs = models.map((_model, index) =>
    models.length <= 1
      ? centerY
      : padY + (index * (height - padY * 2)) / (models.length - 1),
  )

  const routes = models.map((model, index) => {
    const share = shares[index] ?? 0
    const endY = endYs[index] ?? centerY
    const controlOffset = Math.max(90, Math.abs(endY - centerY) * 0.55)
    const d = `M ${GATEWAY_X} ${centerY} C ${GATEWAY_X + controlOffset} ${centerY}, ${END_X - controlOffset} ${endY}, ${END_X} ${endY}`
    const dotCount = share >= 0.3 ? 3 : share >= 0.12 ? 2 : 1
    return {
      model,
      index,
      share,
      endY,
      d,
      color: model.color ?? PALETTE[index % PALETTE.length],
      width: 1.5 + share * 9,
      dotCount,
      controlOffset,
    }
  })

  const summary = routes
    .map((route) => `${route.model.name} ${Math.round(route.share * 100)}%`)
    .join(", ")

  return (
    <div
      data-slot="model-router"
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <style>{`
        @keyframes kumi-route-travel {
          from { offset-distance: 0%; }
          to { offset-distance: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .kumi-route-dot { animation: none !important; offset-distance: 50% !important; }
        }
      `}</style>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-baseline gap-3">
          <p className="text-sm font-normal text-foreground">{title}</p>
          <p className="font-dotmatrix text-xs text-muted-foreground">
            {models.length} MODELS
          </p>
        </div>
        <SegmentedControl
          size="sm"
          className="ml-auto"
          options={PROFILE_OPTIONS}
          value={activeProfile}
          onValueChange={selectProfile}
        />
      </div>

      {models.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">
          No models routed yet.
        </p>
      ) : (
        <svg
          viewBox={`0 0 ${WIDTH} ${height}`}
          role="img"
          aria-label={`${title} (${activeProfile}): ${summary}`}
          className="h-auto w-full"
          onMouseLeave={() => setHovered(null)}
        >
          {routes.map((route) => {
            const dimmed = hovered !== null && hovered !== route.index
            const lit = hovered === route.index
            return (
              <g
                key={`${route.model.name}-${route.index}`}
                opacity={dimmed ? 0.25 : 1}
                className="transition-opacity duration-200 ease-[var(--ease-snappy)]"
              >
                <path
                  d={route.d}
                  fill="none"
                  stroke={route.color}
                  strokeWidth={route.width}
                  strokeLinecap="round"
                  opacity={lit ? 0.95 : 0.55}
                >
                  <title>
                    {route.model.name}: {Math.round(route.share * 100)}%
                    {route.model.price ? ` · ${route.model.price}` : ""}
                  </title>
                </path>
                <path
                  d={route.d}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={16}
                  tabIndex={0}
                  onMouseEnter={() => setHovered(route.index)}
                  onFocus={() => setHovered(route.index)}
                  onBlur={() => setHovered(null)}
                />
              </g>
            )
          })}

          {routes.map((route) =>
            Array.from({ length: route.dotCount }, (_, dotIndex) => {
              if (reduceMotion) {
                const t = route.dotCount === 1 ? 0.5 : 0.3 + dotIndex * 0.2
                const x = cubicPoint(
                  GATEWAY_X,
                  GATEWAY_X + route.controlOffset,
                  END_X - route.controlOffset,
                  END_X,
                  t,
                )
                const y = cubicPoint(
                  centerY,
                  centerY,
                  route.endY,
                  route.endY,
                  t,
                )
                return (
                  <circle
                    key={`${route.model.name}-dot-${dotIndex}`}
                    cx={x}
                    cy={y}
                    r={3}
                    fill={route.color}
                  />
                )
              }
              return (
                <circle
                  key={`${route.model.name}-dot-${dotIndex}`}
                  r={3}
                  fill={route.color}
                  className="kumi-route-dot"
                  style={
                    {
                      offsetPath: `path("${route.d}")`,
                      animationName: "kumi-route-travel",
                      animationDuration: `${2.8 + route.index * 0.45}s`,
                      animationTimingFunction: "linear",
                      animationIterationCount: "infinite",
                      animationDelay: `${-dotIndex * 0.95 - route.index * 0.4}s`,
                    } as React.CSSProperties
                  }
                />
              )
            }),
          )}

          <rect
            x={18}
            y={centerY - 27}
            width={104}
            height={54}
            rx={12}
            fill="var(--muted)"
          />
          <circle cx={36} cy={centerY - 11} r={3} fill="var(--brand)" />
          <text
            x={70}
            y={centerY + 4}
            textAnchor="middle"
            fill="var(--foreground)"
            fontSize={12}
            letterSpacing={1.5}
            style={{ fontFamily: "var(--font-dotmatrix)" }}
          >
            {gatewayLabel.toUpperCase()}
          </text>
          <text
            x={70}
            y={centerY + 18}
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize={8}
            letterSpacing={1.5}
            style={{ fontFamily: "var(--font-dotmatrix)" }}
          >
            {activeProfile.toUpperCase()}
          </text>

          {routes.map((route) => (
            <g key={`${route.model.name}-label-${route.index}`}>
              <circle cx={END_X + 6} cy={route.endY} r={4} fill={route.color} />
              <text
                x={LABEL_X}
                y={route.endY - 1}
                fill="var(--foreground)"
                fontSize={13}
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {route.model.name}
              </text>
              <text
                x={LABEL_X}
                y={route.endY + 13}
                fill="var(--muted-foreground)"
                fontSize={10}
                style={{ fontFamily: "var(--font-dotmatrix)" }}
              >
                {route.model.price
                  ? `${route.model.price} · ${Math.round(route.share * 100)}%`
                  : `${Math.round(route.share * 100)}%`}
              </text>
            </g>
          ))}
        </svg>
      )}

      <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {activeProfile} split · {summary}
      </p>
    </div>
  )
}

export { ModelRouter }
export type {
  ModelRouterModel,
  ModelRouterProfileId,
  ModelRouterProfiles,
}
