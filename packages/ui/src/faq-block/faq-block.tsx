import * as React from "react"

import { cn } from "@kumi/utils"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../accordion/accordion"
import { faqBlockItemVariants, faqBlockVariants, type FaqBlockVariantProps } from "./faq-block.variants"
import type { FaqBlockProps } from "./faq-block.types"

function FaqBlock({
  className,
  variant,
  items = [],
  eyebrow,
  title = "Frequently asked questions",
  description,
  mode = "single",
  value,
  defaultValue,
  onValueChange,
  disabled,
  showCount = true,
  footer,
  emptyMessage = "No questions yet.",
  id,
  ...props
}: FaqBlockProps & FaqBlockVariantProps) {
  const headingId = `${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}-faq-title`
  const countLabel = `${String(items.length).padStart(2, "0")} ${
    items.length === 1 ? "question" : "questions"
  }`

  return (
    <section
      data-slot="faq-block"
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn(faqBlockVariants({ variant }), className)}
      {...props}
    >
      {eyebrow || title || description || (showCount && items.length > 0) ? (
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            {eyebrow ? (
              <p
                data-slot="faq-block-eyebrow"
                className="font-dotmatrix text-xs tracking-wider text-brand uppercase"
              >
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2
                id={headingId}
                data-slot="faq-block-title"
                className="text-xl font-semibold text-balance text-foreground sm:text-2xl"
              >
                {title}
              </h2>
            ) : null}
            {description ? (
              <p
                data-slot="faq-block-description"
                className="max-w-prose text-sm font-normal leading-relaxed text-muted-foreground"
              >
                {description}
              </p>
            ) : null}
          </div>
          {showCount && items.length > 0 ? (
            <span
              data-slot="faq-block-count"
              className="shrink-0 pt-1 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase"
            >
              {countLabel}
            </span>
          ) : null}
        </div>
      ) : null}

      {items.length > 0 ? (
        <Accordion
          multiple={mode === "multiple"}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          onValueChange={(nextValue) => onValueChange?.(nextValue)}
          className="s02-list-in border-t border-border/35 motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100"
        >
          {items.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              disabled={item.disabled}
              className={faqBlockItemVariants()}
            >
              <AccordionTrigger className="min-h-11 gap-4 rounded-lg px-2 text-base transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100">
                <span className="min-w-0">{item.question}</span>
              </AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <div
          data-slot="faq-block-empty"
          className="rounded-lg border border-dashed border-border/35 bg-muted/30 px-4 py-6 text-center text-sm font-normal text-muted-foreground"
        >
          {emptyMessage}
        </div>
      )}

      {footer ? (
        <div
          data-slot="faq-block-footer"
          className="flex flex-wrap items-center gap-3 text-sm font-normal text-muted-foreground"
        >
          {footer}
        </div>
      ) : null}
    </section>
  )
}

export { FaqBlock }
