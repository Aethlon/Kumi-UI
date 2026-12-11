import * as React from "react"
import { StarIcon as Star } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import {
  testimonialBlockCardVariants,
  testimonialBlockGridVariants,
  testimonialBlockVariants,
} from "./testimonial-block.variants"
import type { Testimonial, TestimonialBlockProps } from "./testimonial-block.types"

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function clampRating(rating: number | undefined) {
  if (typeof rating !== "number" || !Number.isFinite(rating)) return undefined
  return Math.max(0, Math.min(5, Math.round(rating)))
}

function StarRow({ rating, name }: { rating: number; name: string }) {
  return (
    <div
      data-slot="testimonial-block-stars"
      role="img"
      aria-label={`${rating} out of 5 stars from ${name}`}
      className="flex items-center gap-0.5"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={14}
          weight={index < rating ? "fill" : "light"}
          aria-hidden
          className={index < rating ? "text-rx-amber" : "text-muted-foreground/40"}
        />
      ))}
    </div>
  )
}

function TestimonialCard({
  testimonial,
  highlighted,
}: {
  testimonial: Testimonial
  highlighted: boolean
}) {
  const rating = clampRating(testimonial.rating)
  const showBadge = highlighted || Boolean(testimonial.tag)

  return (
    <figure
      data-slot="testimonial-block-card"
      data-testimonial-id={testimonial.id}
      data-highlighted={highlighted ? true : undefined}
      className={cn(testimonialBlockCardVariants({ highlighted }))}
    >
      {rating !== undefined || showBadge ? (
        <div className="flex items-start justify-between gap-3">
          {rating !== undefined ? (
            <StarRow rating={rating} name={testimonial.name} />
          ) : (
            <span aria-hidden="true" />
          )}
          {highlighted ? (
            <Badge
              variant="secondary"
              className="shrink-0 bg-brand/10 font-dotmatrix text-[0.65rem] text-brand uppercase hover:bg-brand/15"
            >
              Featured
            </Badge>
          ) : testimonial.tag ? (
            <Badge
              variant="secondary"
              className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase"
            >
              {testimonial.tag}
            </Badge>
          ) : null}
        </div>
      ) : null}

      <blockquote className="flex-1 text-base leading-relaxed font-normal text-foreground">
        <p>{`\u201C${testimonial.quote}\u201D`}</p>
      </blockquote>

      <figcaption className="flex items-center gap-3 border-t border-border/35 pt-4">
        <Avatar size="lg">
          {testimonial.avatarSrc ? (
            <AvatarImage src={testimonial.avatarSrc} alt="" />
          ) : null}
          <AvatarFallback className="font-dotmatrix text-xs">
            {initials(testimonial.name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">{testimonial.name}</p>
          <p className="truncate text-xs font-normal text-muted-foreground">
            {testimonial.role}
          </p>
        </div>
      </figcaption>
    </figure>
  )
}

function TestimonialBlock({
  testimonials,
  eyebrow,
  title,
  description,
  highlightedId,
  layout,
  columns,
  children,
  className,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: TestimonialBlockProps) {
  const generatedHeadingId = React.useId().replaceAll(":", "")
  const headingId = title && !ariaLabelledBy ? generatedHeadingId : undefined

  const ratings = (testimonials ?? []).flatMap((testimonial) => {
    const rating = testimonial.rating
    return typeof rating === "number" && Number.isFinite(rating) ? [rating] : []
  })
  const average =
    ratings.length > 0 ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length : undefined

  const hasHeader = Boolean(eyebrow || title || description) || average !== undefined
  const hasTestimonials = (testimonials?.length ?? 0) > 0

  return (
    <section
      data-slot="testimonial-block"
      aria-labelledby={ariaLabelledBy ?? headingId}
      className={cn(testimonialBlockVariants, className)}
      {...props}
    >
      {hasHeader ? (
        <header
          data-slot="testimonial-block-header"
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div className="flex min-w-0 max-w-xl flex-col gap-2">
            {eyebrow ? (
              <Badge
                variant="outline"
                className="w-fit font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
              >
                {eyebrow}
              </Badge>
            ) : null}
            {title ? (
              <h2
                id={headingId}
                className="text-2xl font-semibold tracking-tight text-balance text-foreground"
              >
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="text-sm font-normal text-muted-foreground">{description}</p>
            ) : null}
          </div>
          {average !== undefined ? (
            <p
              data-slot="testimonial-block-summary"
              className="font-dotmatrix text-xs text-muted-foreground tabular-nums"
            >
              {`${average.toFixed(1)} AVG \u00B7 ${ratings.length} ${ratings.length === 1 ? "RATING" : "RATINGS"}`}
            </p>
          ) : null}
        </header>
      ) : null}

      {hasTestimonials ? (
        <ul
          data-slot="testimonial-block-grid"
          className={cn("s02-list-in", testimonialBlockGridVariants({ layout, columns }))}
        >
          {(testimonials ?? []).map((testimonial) => (
            <li key={testimonial.id} className="flex">
              <TestimonialCard
                testimonial={testimonial}
                highlighted={highlightedId !== undefined && testimonial.id === highlightedId}
              />
            </li>
          ))}
        </ul>
      ) : children ? (
        <div data-slot="testimonial-block-body">{children}</div>
      ) : (
        <div
          data-slot="testimonial-block-empty"
          className="rounded-2xl border border-border/35 bg-background/85 px-5 py-8 text-center text-sm font-normal text-muted-foreground"
        >
          No testimonials yet.
        </div>
      )}
    </section>
  )
}

export { TestimonialBlock }
