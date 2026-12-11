import * as React from "react"

import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { RadioGroup, RadioGroupItem } from "../radio-group/radio-group"
import {
  planPickerVariants,
  planPickerCardVariants,
  type PlanPickerVariantProps,
} from "./plan-picker.variants"
import type { PlanPickerProps } from "./plan-picker.types"

function PlanPicker({
  id, label = "Plan", plans, value, defaultValue = "", onValueChange,
  disabled, className, variant, size,
}: PlanPickerProps & PlanPickerVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const selectedPlan = plans.find((p) => p.value === current)

  function select(next: string, planDisabled?: boolean) {
    if (disabled || planDisabled || next === current) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <div data-slot="plan-picker" className={cn(planPickerVariants({ variant, size }), className)}>
      <RadioGroup
        id={id}
        aria-label={label}
        value={current}
        disabled={disabled}
        onValueChange={(next) => select(String(next))}
        className="grid gap-3 sm:grid-cols-3"
      >
        {plans.map((plan) => {
          const isSelected = plan.value === current
          const planDisabled = disabled || plan.disabled
          return (
            <div
              key={plan.value}
              data-slot="plan-picker-card"
              data-selected={isSelected || undefined}
              data-disabled={planDisabled || undefined}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("[data-slot=radio-group-item]")) return
                select(plan.value, plan.disabled)
              }}
              className={cn(
                planPickerCardVariants({ selected: isSelected }),
                planDisabled && "cursor-not-allowed opacity-50",
              )}
            >
              <span className="flex w-full items-start justify-between gap-2">
                <span className="grid gap-0.5">
                  <span className="text-sm font-normal text-foreground">{plan.title}</span>
                  {plan.description ? (
                    <span className="text-sm font-normal text-muted-foreground">{plan.description}</span>
                  ) : null}
                </span>
                <RadioGroupItem
                  value={plan.value}
                  disabled={planDisabled}
                  aria-label={plan.title}
                  className="mt-0.5 shrink-0"
                />
              </span>
              {plan.badge ? (
                <span className="w-fit rounded-full bg-brand/10 px-2 py-0.5 font-dotmatrix text-xs text-brand">
                  {plan.badge}
                </span>
              ) : null}
              {plan.price !== undefined ? (
                <span className="flex items-baseline gap-1">
                  <span className="font-dotmatrix text-lg text-foreground">
                    {typeof plan.price === "number" ? `$${plan.price}` : plan.price}
                  </span>
                  {plan.period ? (
                    <span className="font-dotmatrix text-xs text-muted-foreground">{plan.period}</span>
                  ) : null}
                </span>
              ) : null}
              {plan.features && plan.features.length > 0 ? (
                <span className="grid gap-1">
                  {plan.features.map((feature) => (
                    <span key={feature} className="flex items-start gap-1.5 text-sm font-normal text-muted-foreground">
                      <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-brand" />
                      <span>{feature}</span>
                    </span>
                  ))}
                </span>
              ) : null}
            </div>
          )
        })}
      </RadioGroup>
      {selectedPlan ? (
        <p
          key={current}
          role="status"
          data-slot="plan-picker-readout"
          className="s02-pop-in w-fit font-dotmatrix text-xs text-muted-foreground"
          style={{ animationDuration: "200ms" }}
        >
          SELECTED: {selectedPlan.title.toUpperCase()}
          {selectedPlan.price !== undefined
            ? ` · ${typeof selectedPlan.price === "number" ? `$${selectedPlan.price}` : selectedPlan.price}`
            : ""}
        </p>
      ) : null}
    </div>
  )
}

export { PlanPicker }
