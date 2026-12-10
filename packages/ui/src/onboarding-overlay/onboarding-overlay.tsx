"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { Sparkle } from "@phosphor-icons/react"

import { CheckIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import type { OnboardingOverlayProps } from "./onboarding-overlay.types"
import {
  onboardingOverlayVariants,
  type OnboardingOverlayVariantProps,
} from "./onboarding-overlay.variants"

function OnboardingOverlay({
  title,
  description,
  eyebrow,
  highlights,
  primaryActionLabel = "Get started",
  onPrimaryAction,
  secondaryActionLabel,
  onSecondaryAction,
  closeLabel = "Dismiss welcome",
  onDismiss,
  open,
  defaultOpen = true,
  variant = "default",
  size = "md",
  className,
}: OnboardingOverlayProps & OnboardingOverlayVariantProps) {
  const titleId = React.useId()
  const descriptionId = React.useId()
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen

  const dismiss = () => {
    if (open === undefined) setInternalOpen(false)
    onDismiss?.()
  }

  const handleOpenChange = (next: boolean) => {
    if (next) return
    if (open === undefined) setInternalOpen(false)
    onDismiss?.()
  }

  const handlePrimary = () => {
    onPrimaryAction?.()
    dismiss()
  }

  const handleSecondary = () => {
    onSecondaryAction?.()
    dismiss()
  }

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={handleOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop
          data-slot="onboarding-overlay"
          className="fixed inset-0 z-40 bg-background/85 data-open:s02-overlay-in data-closed:s02-overlay-out motion-reduce:animate-none"
        />
        <DialogPrimitive.Popup
          data-slot="onboarding-overlay-panel"
          aria-labelledby={titleId}
          aria-describedby={description ? descriptionId : undefined}
          className={cn(
            onboardingOverlayVariants({ variant, size }),
            "fixed inset-0 z-50 m-auto h-fit max-h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] overflow-y-auto overscroll-contain pb-[max(1.25rem,env(safe-area-inset-bottom))] outline-none sm:max-h-[calc(100%-2rem)]",
            className
          )}
        >
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={closeLabel}
            className="absolute top-3 right-3 size-11 text-muted-foreground hover:text-foreground"
            onClick={dismiss}
          >
            <XIcon aria-hidden />
          </Button>
          <div className="s02-list-in flex flex-col items-start gap-3">
            <span
              aria-hidden
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-2xl border border-border/35 bg-muted text-brand",
                variant === "brand" && "border-brand/45"
              )}
            >
              <Sparkle size={20} weight="light" />
            </span>
            <div className="flex flex-col gap-1.5">
              {eyebrow ? (
                <p className="font-dotmatrix text-[0.6875rem] tracking-wide text-brand uppercase">
                  {eyebrow}
                </p>
              ) : null}
              <p id={titleId} className="text-base font-normal text-foreground">
                {title}
              </p>
              {description ? (
                <p id={descriptionId} className="text-sm font-normal text-muted-foreground">
                  {description}
                </p>
              ) : null}
            </div>
            {highlights?.length ? (
              <ul className="flex flex-col gap-2">
                {highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-2 text-sm font-normal text-foreground"
                  >
                    <CheckIcon aria-hidden className="shrink-0 text-rx-emerald" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-1 flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              {secondaryActionLabel ? (
                <Button variant="ghost" size="sm" className="min-h-11" onClick={handleSecondary}>
                  {secondaryActionLabel}
                </Button>
              ) : null}
              <Button size="sm" className="min-h-11" onClick={handlePrimary}>
                {primaryActionLabel}
              </Button>
            </div>
          </div>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { OnboardingOverlay }
