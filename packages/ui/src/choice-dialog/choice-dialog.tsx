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
import { RadioGroup, RadioGroupItem } from "../radio-group/radio-group"

import {
  choiceDialogOptionVariants,
  choiceDialogVariants,
  type ChoiceDialogVariantProps,
} from "./choice-dialog.variants"
import type { ChoiceDialogProps } from "./choice-dialog.types"

function ChoiceDialog({
  open,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Choose option",
  title,
  description,
  meta,
  options,
  value,
  defaultValue,
  onValueChange,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  size,
  className,
}: ChoiceDialogProps & ChoiceDialogVariantProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlledOpen = open !== undefined
  const isOpen = isControlledOpen ? open : uncontrolledOpen
  const [uncontrolledValue, setUncontrolledValue] = React.useState(
    defaultValue ?? ""
  )
  const isControlledValue = value !== undefined
  const selectedValue = isControlledValue ? value : uncontrolledValue
  const groupId = React.useId()

  const handleOpenChange = (next: boolean) => {
    if (!isControlledOpen) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  const handleValueChange = (next: unknown) => {
    const nextValue = typeof next === "string" ? next : ""
    if (!isControlledValue) setUncontrolledValue(nextValue)
    onValueChange?.(nextValue)
  }

  return (
    <Dialog open={isOpen} onOpenChange={(next) => handleOpenChange(next)}>
      {triggerLabel !== null ? (
        <DialogTrigger render={<Button variant="outline" />}>
          {triggerLabel}
        </DialogTrigger>
      ) : null}
      <DialogContent
        data-slot="choice-dialog"
        className={cn(choiceDialogVariants({ size }), className)}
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
        <RadioGroup
          value={selectedValue}
          onValueChange={handleValueChange}
          aria-label={typeof title === "string" ? title : "Choices"}
        >
          {options.map((option) => {
            const optionId = `${groupId}-${option.value}`
            return (
              <label
                key={option.value}
                htmlFor={optionId}
                data-slot="choice-dialog-option"
                className={cn(choiceDialogOptionVariants())}
              >
                <RadioGroupItem
                  id={optionId}
                  value={option.value}
                  disabled={option.disabled}
                  className="mt-0.5"
                />
                <span className="grid min-w-0 gap-0.5">
                  <span className="text-sm font-normal">{option.label}</span>
                  {option.description ? (
                    <span className="text-xs font-normal text-muted-foreground">
                      {option.description}
                    </span>
                  ) : null}
                </span>
              </label>
            )
          })}
        </RadioGroup>
        <DialogFooter>
          <DialogClose
            render={<Button variant="ghost" />}
            onClick={() => onCancel?.()}
          >
            {cancelLabel}
          </DialogClose>
          <Button
            disabled={selectedValue.length === 0}
            onClick={() => {
              onConfirm?.(selectedValue)
              handleOpenChange(false)
            }}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { ChoiceDialog }
