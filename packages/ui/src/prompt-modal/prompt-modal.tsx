"use client"

import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog/dialog"
import { Input } from "../input/input"
import { Label } from "../label/label"

import { promptModalVariants, type PromptModalVariantProps } from "./prompt-modal.variants"
import type { PromptModalProps } from "./prompt-modal.types"

function PromptModal({
  open,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Rename relay",
  title,
  description,
  meta,
  label = "Name",
  placeholder,
  defaultValue = "",
  type = "text",
  required = true,
  submitLabel = "Save",
  cancelLabel = "Cancel",
  onSubmit,
  onCancel,
  size,
  className,
}: PromptModalProps & PromptModalVariantProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : uncontrolledOpen
  const [value, setValue] = React.useState(defaultValue)
  const inputId = React.useId()

  React.useEffect(() => {
    if (isOpen) setValue(defaultValue)
  }, [isOpen, defaultValue])

  const handleOpenChange = (next: boolean) => {
    if (!isControlled) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  const isSubmitDisabled = required && value.trim().length === 0

  return (
    <Dialog open={isOpen} onOpenChange={(next) => handleOpenChange(next)}>
      {triggerLabel !== null ? (
        <DialogTrigger render={<Button variant="outline" />}>
          {triggerLabel}
        </DialogTrigger>
      ) : null}
      <DialogContent
        data-slot="prompt-modal"
        className={cn(promptModalVariants({ size }), className)}
      >
        <form
          data-slot="prompt-modal-form"
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            if (isSubmitDisabled) return
            onSubmit?.(value)
            handleOpenChange(false)
          }}
        >
          <DialogHeader>
            <DialogTitle className="pr-8">{title}</DialogTitle>
            {description ? (
              <DialogDescription>{description}</DialogDescription>
            ) : null}
            {meta ? (
              <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
                {meta}
              </p>
            ) : null}
          </DialogHeader>
          <div className="grid gap-2">
            <Label htmlFor={inputId}>{label}</Label>
            <Input
              id={inputId}
              type={type}
              value={value}
              placeholder={placeholder}
              required={required}
              className="max-sm:min-h-11"
              onChange={(event) => setValue(event.target.value)}
            />
          </div>
          <DialogFooter>
            <DialogClose
              render={<Button type="button" variant="ghost" />}
              onClick={() => onCancel?.()}
            >
              {cancelLabel}
            </DialogClose>
            <Button type="submit" disabled={isSubmitDisabled}>
              {submitLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export { PromptModal }
