import * as React from "react"

import { cn } from "@kumi/utils"

import {
  featureBlockCellVariants,
  featureBlockGridVariants,
  featureBlockIconVariants,
  featureBlockVariants,
  type FeatureBlockVariantProps,
} from "./feature-block.variants"
import type { FeatureBlockItem, FeatureBlockProps } from "./feature-block.types"

function FeatureBlockCell({ icon, title, description }: FeatureBlockItem) {
  return (
    <>
      {icon ? (
        <span aria-hidden="true" data-slot="feature-block-icon" className={featureBlockIconVariants()}>
          {icon}
        </span>
      ) : null}
      <div className="flex flex-col gap-1.5">
        <h3
          data-slot="feature-block-cell-title"
          className="text-base font-normal text-foreground"
        >
          {title}
        </h3>
        {description ? (
          <p
            data-slot="feature-block-cell-description"
            className="text-sm font-normal leading-relaxed text-muted-foreground"
          >
            {description}
          </p>
        ) : null}
      </div>
    </>
  )
}

function FeatureBlock({
  className,
  eyebrow,
  title,
  description,
  features,
  columns,
  gridClassName,
  children,
  ...props
}: FeatureBlockProps & FeatureBlockVariantProps) {
  const headingId = React.useId().replace(/:/g, "")
  const hasHeader = eyebrow !== undefined || title !== undefined || description !== undefined
  const hasGrid = (features !== undefined && features.length > 0) || children !== undefined

  return (
    <section
      data-slot="feature-block"
      aria-labelledby={title !== undefined ? headingId : undefined}
      className={cn(featureBlockVariants(), className)}
      {...props}
    >
      {hasHeader ? (
        <div data-slot="feature-block-header" className="flex flex-col gap-3">
          {eyebrow ? (
            <p
              data-slot="feature-block-eyebrow"
              className="font-dotmatrix text-xs tracking-widest text-brand uppercase"
            >
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <h2
              id={headingId}
              data-slot="feature-block-title"
              className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              {title}
            </h2>
          ) : null}
          {description ? (
            <p
              data-slot="feature-block-description"
              className="max-w-2xl text-base font-normal leading-relaxed text-muted-foreground"
            >
              {description}
            </p>
          ) : null}
        </div>
      ) : null}

      {hasGrid ? (
        <ul
          data-slot="feature-block-grid"
          className={cn(featureBlockGridVariants({ columns }), "s02-list-in motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100", gridClassName)}
        >
          {children !== undefined
            ? children
            : features?.map((feature, index) => (
                <li
                  key={feature.id ?? (typeof feature.title === "string" ? feature.title : index)}
                  data-slot="feature-block-cell"
                  className={featureBlockCellVariants()}
                >
                  <FeatureBlockCell {...feature} />
                </li>
              ))}
        </ul>
      ) : null}
    </section>
  )
}

export { FeatureBlock }
