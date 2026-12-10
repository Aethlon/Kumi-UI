export interface OrganizationOption {
  /** Stable organization id. */
  id: string
  /** Display name shown in the trigger and menu. */
  name: string
  /** Short telemetry code shown in dotmatrix, e.g. `"AT-01"`. */
  code?: string
  /** Plan label shown in dotmatrix, e.g. `"PRO"`. */
  plan?: string
}

export interface OrganizationSwitcherProps {
  /** Organizations to offer. Defaults to a small built-in set. */
  organizations?: OrganizationOption[]
  /** Controlled active organization id. */
  value?: string
  /** Uncontrolled initial organization id. Defaults to the first option. */
  defaultValue?: string
  /** Fired with the chosen id and option. */
  onValueChange?: (id: string, organization: OrganizationOption) => void
  /** Accessible name of the trigger. Defaults to `"Switch organization"`. */
  label?: string
  disabled?: boolean
  id?: string
  className?: string
}
