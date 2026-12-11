import * as React from "react"
import { ArrowRightIcon as ArrowRight, CircleCheckIcon as CheckCircle } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import { Input } from "../input/input"
import { Label } from "../label/label"
import { PasswordInput } from "../password-input/password-input"
import { signupFormVariants, type SignupFormVariantProps } from "./signup-form.variants"
import type { SignupFormProps } from "./signup-form.types"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const STRENGTH_LABELS = ["Too weak", "Weak", "Fair", "Good", "Strong"] as const
const STRENGTH_BAR = ["bg-muted", "bg-rx-rose", "bg-rx-amber", "bg-brand", "bg-rx-emerald"] as const

function passwordStrength(password: string): number {
  let score = 0
  if (password.length >= 8) score += 1
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1
  if (/\d/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1
  return score
}

type SignupErrors = {
  name?: string
  email?: string
  password?: string
  confirm?: string
  terms?: string
}

/** Inline field message that reveals/collapses with a grid-rows tween instead
 *  of snapping in or out when validation state changes. */
function FieldMessage({ id, message }: { id: string; message?: string }) {
  const open = Boolean(message)
  return (
    <div
      data-slot="signup-form-message"
      data-open={open || undefined}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
        open ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
      )}
    >
      <div className="min-h-0 overflow-hidden">
        {message ? (
          <p id={id} role="alert" className="text-xs font-normal text-destructive">
            {message}
          </p>
        ) : (
          <span aria-hidden className="block text-xs">&nbsp;</span>
        )}
      </div>
    </div>
  )
}

function SignupForm({
  onSubmit,
  termsHref = "#terms",
  submitLabel = "Create account",
  variant,
  className,
  children,
  ...props
}: SignupFormProps & SignupFormVariantProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const nameId = `${uid}-name`
  const emailId = `${uid}-email`
  const passwordId = `${uid}-password`
  const confirmId = `${uid}-confirm`
  const termsId = `${uid}-terms`

  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [confirm, setConfirm] = React.useState("")
  const [terms, setTerms] = React.useState(false)
  const [errors, setErrors] = React.useState<SignupErrors>({})
  const [submitted, setSubmitted] = React.useState(false)

  const strength = passwordStrength(password)

  function validate(): SignupErrors {
    const next: SignupErrors = {}
    if (!name.trim()) next.name = "Enter your name."
    if (!EMAIL_PATTERN.test(email.trim())) next.email = "Enter a valid email address."
    if (password.length < 8) next.password = "Use at least 8 characters."
    if (confirm !== password) next.confirm = "Passwords do not match."
    if (!terms) next.terms = "Accept the terms to continue."
    return next
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSubmitted(true)
    onSubmit?.({ name: name.trim(), email: email.trim(), password })
  }

  function restart() {
    setSubmitted(false)
    setName("")
    setEmail("")
    setPassword("")
    setConfirm("")
    setTerms(false)
    setErrors({})
  }

  if (submitted) {
    return (
      <div
        data-slot="signup-form"
        data-state="success"
        className={cn("s02-pop-in flex w-full min-w-0 flex-col gap-4 text-sm font-normal", className)}
      >
        <div className="flex flex-col items-center gap-2 py-4 text-center">
          <CheckCircle size={32} weight="light" aria-hidden className="s02-check-pop text-rx-emerald" />
          <p className="text-base font-normal text-foreground">Account created</p>
          <p className="text-sm font-normal text-muted-foreground">
            Welcome, {name.trim()}. We sent a confirmation to{" "}
            <span className="font-dotmatrix text-xs text-foreground">{email.trim()}</span>
          </p>
          <Button type="button" variant="ghost" size="sm" onClick={restart} className="mt-1">
            Create another account
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form
      data-slot="signup-form"
      noValidate
      onSubmit={handleSubmit}
      className={cn(signupFormVariants({ variant }), className)}
      {...props}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={nameId}>Full name</Label>
          <Input
            id={nameId}
            type="text"
            autoComplete="name"
            placeholder="Miko Kato"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              setErrors((current) => ({ ...current, name: undefined }))
            }}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${nameId}-error` : undefined}
          />
          <FieldMessage id={`${nameId}-error`} message={errors.name} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor={emailId}>Email</Label>
          <Input
            id={emailId}
            type="email"
            autoComplete="email"
            placeholder="you@workspace.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setErrors((current) => ({ ...current, email: undefined }))
            }}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${emailId}-error` : undefined}
          />
          <FieldMessage id={`${emailId}-error`} message={errors.email} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor={passwordId}>Password</Label>
          <PasswordInput
            id={passwordId}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={password}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
              setPassword(event.target.value)
              setErrors((current) => ({ ...current, password: undefined }))
            }}
            aria-invalid={errors.password ? true : undefined}
            aria-describedby={`${passwordId}-strength${errors.password ? ` ${passwordId}-error` : ""}`}
            className="w-full max-w-none"
          />
          <div className="flex items-center gap-2">
            <div
              id={`${passwordId}-strength`}
              role="progressbar"
              aria-label="Password strength"
              aria-valuemin={0}
              aria-valuemax={4}
              aria-valuenow={strength}
              aria-valuetext={STRENGTH_LABELS[strength]}
              data-strength={strength}
              className="flex min-w-0 flex-1 gap-1"
            >
              {[0, 1, 2, 3].map((segment) => (
                <span
                  key={segment}
                  aria-hidden
                  className={cn(
                    "h-1 flex-1 rounded-full transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    segment < strength ? STRENGTH_BAR[strength] : "bg-muted",
                  )}
                />
              ))}
            </div>
            <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
              {STRENGTH_LABELS[strength]}
            </span>
          </div>
          <FieldMessage id={`${passwordId}-error`} message={errors.password} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor={confirmId}>Confirm password</Label>
          <PasswordInput
            id={confirmId}
            autoComplete="new-password"
            placeholder="Repeat your password"
            value={confirm}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
              setConfirm(event.target.value)
              setErrors((current) => ({ ...current, confirm: undefined }))
            }}
            aria-invalid={errors.confirm ? true : undefined}
            aria-describedby={errors.confirm ? `${confirmId}-error` : undefined}
            className="w-full max-w-none"
          />
          <FieldMessage id={`${confirmId}-error`} message={errors.confirm} />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="flex items-start gap-2">
            <Checkbox
              id={termsId}
              checked={terms}
              onCheckedChange={(checked) => {
                setTerms(checked)
                setErrors((current) => ({ ...current, terms: undefined }))
              }}
              aria-invalid={errors.terms ? true : undefined}
            />
            <Label htmlFor={termsId} className="items-start leading-relaxed normal-case">
              I agree to the{" "}
              <a
                href={termsHref}
                className="underline underline-offset-4 outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                terms
              </a>{" "}
              and privacy policy
            </Label>
          </span>
          <FieldMessage id={`${termsId}-error`} message={errors.terms} />
        </div>

        {children}

        <Button type="submit" className="w-full gap-1.5">
          {submitLabel}
          <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
        </Button>
      </div>
    </form>
  )
}

export { SignupForm }
