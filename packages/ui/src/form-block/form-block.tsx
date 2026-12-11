import * as React from "react"
import { CheckIcon } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { formBlockVariants, type FormBlockVariantProps } from "./form-block.variants"
import type { FormBlockProps } from "./form-block.types"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function FormBlock({
  className,
  surface = "card",
  badgeLabel = "Newsletter",
  title,
  description,
  meta,
  showNameField = false,
  nameLabel = "Name",
  namePlaceholder = "Your name",
  emailLabel = "Email address",
  emailPlaceholder = "you@example.com",
  submitLabel = "Subscribe",
  hint,
  successMessage,
  defaultName = "",
  defaultEmail = "",
  validateEmail,
  onSubmitSuccess,
  disabled = false,
  children,
  ...props
}: FormBlockProps & FormBlockVariantProps) {
  const reactId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const headingId = `${reactId}-title`
  const nameId = `${reactId}-name`
  const emailId = `${reactId}-email`
  const hintId = `${reactId}-hint`
  const errorId = `${reactId}-error`

  const [name, setName] = React.useState(defaultName)
  const [email, setEmail] = React.useState(defaultEmail)
  const [error, setError] = React.useState<string | null>(null)
  const [submittedEmail, setSubmittedEmail] = React.useState<string | null>(null)
  const [errorNonce, setErrorNonce] = React.useState(0)
  const successRef = React.useRef<HTMLDivElement>(null)
  const wasSucceededRef = React.useRef(false)
  const succeeded = submittedEmail !== null

  // Move focus to the success readout when it replaces the form, and back to
  // the email field when the reset action brings the form back.
  React.useEffect(() => {
    if (succeeded) {
      wasSucceededRef.current = true
      successRef.current?.focus()
    } else if (wasSucceededRef.current) {
      wasSucceededRef.current = false
      document.getElementById(emailId)?.focus()
    }
  }, [succeeded, emailId])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedEmail = email.trim()
    const trimmedName = showNameField ? name.trim() : ""

    let validationError: string | null = null
    if (!trimmedEmail) {
      validationError = "Enter your email address."
    } else if (validateEmail) {
      validationError = validateEmail(trimmedEmail) ?? null
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      validationError = "Enter a valid email address, like you@example.com."
    }

    if (validationError) {
      setError(validationError)
      setErrorNonce((value) => value + 1)
      return
    }

    setError(null)
    setSubmittedEmail(trimmedEmail)
    onSubmitSuccess?.({
      email: trimmedEmail,
      ...(trimmedName ? { name: trimmedName } : {}),
    })
  }

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value)
    if (error) setError(null)
  }

  const handleReset = () => {
    setEmail(defaultEmail)
    setName(defaultName)
    setError(null)
    setSubmittedEmail(null)
  }

  return (
    <section
      data-slot="form-block"
      data-surface={surface}
      aria-labelledby={headingId}
      className={cn(formBlockVariants({ surface }), className)}
      {...props}
    >
      <div className="flex w-full max-w-xl flex-col items-center gap-4">
        {badgeLabel ? (
          <Badge data-slot="form-block-badge" variant="outline">
            {badgeLabel}
          </Badge>
        ) : null}

        <div className="grid gap-2.5">
          <h2
            id={headingId}
            data-slot="form-block-title"
            className="text-xl font-semibold tracking-tight text-balance text-foreground sm:text-2xl"
          >
            {title}
          </h2>
          {description ? (
            <p
              data-slot="form-block-description"
              className="mx-auto max-w-xl text-sm leading-relaxed font-normal text-pretty text-muted-foreground sm:text-base"
            >
              {description}
            </p>
          ) : null}
        </div>

        {children}

        {succeeded ? (
          <div
            ref={successRef}
            tabIndex={-1}
            role="status"
            data-slot="form-block-success"
            className="s02-pop-in flex w-full max-w-md flex-col items-center gap-3 rounded-xl border border-rx-emerald/30 bg-rx-emerald/[0.06] px-4 py-5 outline-none transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span
              aria-hidden
              className="s02-check-pop grid size-9 place-items-center rounded-full bg-rx-emerald/15 text-rx-emerald motion-reduce:animate-none"
            >
              <CheckIcon aria-hidden />
            </span>
            <p className="text-sm font-normal text-pretty text-foreground">
              {successMessage ??
                `You're on the list — we'll write to ${submittedEmail}.`}
            </p>
            <Badge
              variant="outline"
              className="border-rx-emerald/30 bg-rx-emerald/10 text-rx-emerald"
            >
              <CheckIcon aria-hidden />
              Subscribed
            </Badge>
            <p
              data-slot="form-block-readout"
              className="font-dotmatrix text-xs break-all text-muted-foreground"
            >
              SUBSCRIBED · {submittedEmail}
            </p>
            <Button type="button" variant="ghost" size="sm" className="min-h-11" onClick={handleReset}>
              Use a different email
            </Button>
          </div>
        ) : (
          <form
            data-slot="form-block-form"
            noValidate
            onSubmit={handleSubmit}
            className="grid w-full max-w-md gap-3 text-left"
          >
            {showNameField ? (
              <div data-slot="form-block-name-field" className="s02-pop-in grid gap-1.5 motion-reduce:animate-none">
                <label
                  htmlFor={nameId}
                  className="text-sm font-normal text-foreground"
                >
                  {nameLabel}
                </label>
                <Input
                  id={nameId}
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={namePlaceholder}
                  value={name}
                  disabled={disabled}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
            ) : null}

            <div data-slot="form-block-email-field" className="grid gap-1.5">
              <label htmlFor={emailId} className="text-sm font-normal text-foreground">
                {emailLabel}
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <Input
                  id={emailId}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder={emailPlaceholder}
                  value={email}
                  disabled={disabled}
                  required
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? errorId : hint ? hintId : undefined}
                  onChange={handleEmailChange}
                  className="flex-1"
                />
                <Button
                  type="submit"
                  size="lg"
                  disabled={disabled}
                  className="min-h-11 w-full sm:w-auto"
                >
                  {submitLabel}
                </Button>
              </div>
              {error ? (
                <p
                  key={errorNonce}
                  id={errorId}
                  data-slot="form-block-error"
                  role="alert"
                  className="s02-pop-in text-sm font-normal text-destructive motion-reduce:animate-none"
                >
                  {error}
                </p>
              ) : hint ? (
                <p
                  id={hintId}
                  data-slot="form-block-hint"
                  className="text-xs font-normal text-muted-foreground"
                >
                  {hint}
                </p>
              ) : null}
            </div>
          </form>
        )}

        {meta ? (
          <p
            data-slot="form-block-meta"
            className="font-dotmatrix text-xs text-muted-foreground"
          >
            {meta}
          </p>
        ) : null}
      </div>
    </section>
  )
}

export { FormBlock }
