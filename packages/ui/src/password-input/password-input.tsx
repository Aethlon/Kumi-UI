import * as React from "react"
import { EyeIcon as Eye, EyeSlashIcon as EyeSlash } from "@kumi/icons"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../input-group/input-group"
import { cn } from "@kumi/utils"

function PasswordInput({
  className,
  addonClassName,
  visible: visibleProp,
  defaultVisible = false,
  onVisibleChange,
  ...props
}: Omit<React.ComponentProps<typeof InputGroupInput>, "type"> & {
  addonClassName?: string
  /** Controlled visibility. Pair with `onVisibleChange`; uncontrolled when omitted. */
  visible?: boolean
  defaultVisible?: boolean
  onVisibleChange?: (visible: boolean) => void
}) {
  const [internalVisible, setInternalVisible] = React.useState(defaultVisible)
  const visible = visibleProp ?? internalVisible

  function toggleVisible() {
    const next = !visible
    if (visibleProp === undefined) setInternalVisible(next)
    onVisibleChange?.(next)
  }

  // Gradient fill + ring + corners on focus-within are inherited from InputGroup; aria-invalid (via props below) suppresses them there.
  return (
    <InputGroup className={cn("min-h-11 max-w-sm sm:min-h-9", className)}>
      <InputGroupInput type={visible ? "text" : "password"} {...props} />
      <InputGroupAddon align="inline-end" className={addonClassName}>
        <InputGroupButton
          size="icon-xs"
          className="size-11 touch-manipulation transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.94] motion-reduce:transition-none sm:size-8"
          onClick={toggleVisible}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          data-visible={visible || undefined}
        >
          <span
            key={visible ? "visible" : "hidden"}
            className="s02-pop-in flex"
            style={{ animationDuration: "150ms" }}
          >
            {visible ? (
              <EyeSlash size={16} weight="light" aria-hidden="true" />
            ) : (
              <Eye size={16} weight="light" aria-hidden="true" />
            )}
          </span>
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}

export { PasswordInput }
