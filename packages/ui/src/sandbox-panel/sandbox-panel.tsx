import { ShieldCheckIcon as ShieldCheck } from "@kumi/icons"

import { AgentStatusPill, AgentSurfaceHeader, AgentTelemetryStrip } from "../agent-ui"
import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

import type { SandboxNetwork, SandboxPanelProps } from "./sandbox-panel.types"
import { sandboxPanelVariants, type SandboxPanelVariantProps } from "./sandbox-panel.variants"

const NETWORK_LABEL: Record<SandboxNetwork, string> = {
  isolated: "Isolated — no egress",
  restricted: "Restricted egress",
  open: "Open network",
}

const NETWORK_TONE: Record<SandboxNetwork, string> = {
  isolated: "text-rx-emerald ring-rx-emerald/25",
  restricted: "text-rx-amber ring-rx-amber/25",
  open: "text-rx-rose ring-rx-rose/25",
}

const PROFILES: SandboxNetwork[] = ["isolated", "restricted", "open"]

function SandboxPanel({
  name = "Sandbox",
  environment = "ephemeral",
  status = "running",
  cpuLimit = "2 CPU",
  memoryLimit = "4 GiB",
  diskLimit = "10 GiB",
  timeoutMinutes = 30,
  network = "isolated",
  allowedTools = [],
  onNetworkChange,
  className,
  variant,
  size,
  ...props
}: SandboxPanelProps & SandboxPanelVariantProps) {
  return (
    <section
      data-slot="sandbox-panel"
      data-network={network}
      aria-label={`${name} sandbox panel`}
      className={cn(sandboxPanelVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={
          <ShieldCheck
            size={16}
            weight="light"
            className="text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            aria-hidden
          />
        }
        title={name}
        subtitle={environment}
        right={
          <span
            key={status}
            className="inline-flex motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            <AgentStatusPill status={status} />
          </span>
        }
      />

      <AgentTelemetryStrip
        className="s02-list-in"
        cells={[
          { label: "CPU limit", value: cpuLimit },
          { label: "Memory", value: memoryLimit },
          { label: "Disk", value: diskLimit },
          { label: "Timeout", value: `${timeoutMinutes} min` },
        ]}
      />

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Network</span>
          <Badge
            variant="outline"
            className={cn(
              "font-dotmatrix text-[0.65rem] ring-1 transition-[color,background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              NETWORK_TONE[network],
            )}
          >
            <span
              key={network}
              className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            >
              {NETWORK_LABEL[network]}
            </span>
          </Badge>
        </div>
        {onNetworkChange ? (
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Network profile">
            {PROFILES.map((profile) => {
              const selected = profile === network
              return (
                <button
                  key={profile}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onNetworkChange(profile)}
                  className={cn(
                    "min-h-8 rounded-lg px-2.5 py-1 font-dotmatrix text-[0.65rem] tracking-wide uppercase transition-[background-color,color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] max-sm:min-h-11",
                    selected ? "bg-muted text-foreground shadow-[var(--shadow-surface)]" : "bg-muted/40 text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                  )}
                >
                  {profile}
                </button>
              )
            })}
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
          Allowed tools ({allowedTools.length})
        </span>
        {allowedTools.length > 0 ? (
          <div className="s02-list-in flex flex-wrap gap-1">
            {allowedTools.map((tool) => (
              <Badge key={tool} variant="secondary" className="font-dotmatrix text-[0.65rem]">
                <span
                  key={tool}
                  className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
                >
                  {tool}
                </span>
              </Badge>
            ))}
          </div>
        ) : (
          <p className="text-xs font-normal text-muted-foreground motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none">
            No tools granted — compute only.
          </p>
        )}
      </div>
    </section>
  )
}

export { SandboxPanel }
