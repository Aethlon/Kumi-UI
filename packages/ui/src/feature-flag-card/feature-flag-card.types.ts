import type * as React from "react"

export interface FeatureFlagEnvironment {
  /** Environment name shown as a badge, e.g. "production". */
  env: string
  enabled: boolean
  /** Optional rollout percentage for this environment, 0-100. */
  rollout?: number
}

export interface FeatureFlagCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Human flag name. */
  name?: string
  /** Stable dotmatrix flag key. */
  flagKey?: string
  description?: string
  environments?: FeatureFlagEnvironment[]
  /** Controlled master state. Internal state otherwise. */
  enabled?: boolean
  defaultEnabled?: boolean
  onEnabledChange?: (enabled: boolean) => void
  onEnvironmentChange?: (env: FeatureFlagEnvironment, enabled: boolean) => void
}
