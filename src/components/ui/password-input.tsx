import * as React from "react"
import { Eye, EyeSlash } from "@phosphor-icons/react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { cn } from "@/lib/utils"

function PasswordInput({
  className,
  addonClassName,
  ...props
}: Omit<React.ComponentProps<typeof InputGroupInput>, "type"> & {
  addonClassName?: string
}) {
  const [visible, setVisible] = React.useState(false)

  // Gradient fill + ring + corners on focus-within are inherited from InputGroup; aria-invalid (via props below) suppresses them there.
  return (
    <InputGroup className={cn("max-w-sm", className)}>
      <InputGroupInput type={visible ? "text" : "password"} {...props} />
      <InputGroupAddon align="inline-end" className={addonClassName}>
        <InputGroupButton
          size="icon-xs"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
        >
          {visible ? (
            <EyeSlash size={16} weight="light" />
          ) : (
            <Eye size={16} weight="light" />
          )}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}

export { PasswordInput }
