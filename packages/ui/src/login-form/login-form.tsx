import * as React from "react"
import { ArrowRightIcon as ArrowRight, CircleCheckIcon as CheckCircle } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import { Input } from "../input/input"
import { Label } from "../label/label"
import { PasswordInput } from "../password-input/password-input"
import { loginFormVariants, type LoginFormVariantProps } from "./login-form.variants"
import type { LoginFormProps } from "./login-form.types"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type LoginErrors = { email?: string; password?: string }

function LoginForm({
  onSubmit,
  forgotHref = "#forgot-password",
  forgotLabel = "Forgot password?",
  submitLabel = "Sign in",
  defaultEmail = "",
  defaultPassword = "",
  defaultRemember = true,
  variant,
  className,
  children,
  ...props
}: LoginFormProps & LoginFormVariantProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const emailId = `${uid}-email`
  const passwordId = `${uid}-password`
  const rememberId = `${uid}-remember`

  const [email, setEmail] = React.useState(defaultEmail)
  const [password, setPassword] = React.useState(defaultPassword)
  const [remember, setRemember] = React.useState(defaultRemember)
  const [errors, setErrors] = React.useState<LoginErrors>({})
  const [submitted, setSubmitted] = React.useState(false)

  function validate(): LoginErrors {
    const next: LoginErrors = {}
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = "Enter a valid email address."
    }
    if (password.length === 0) {
      next.password = "Enter your password."
    }
    return next
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSubmitted(true)
    onSubmit?.({ email: email.trim(), password, remember })
  }

  if (submitted) {
    return (
      <div
        data-slot="login-form"
        data-state="success"
        className={cn("flex w-full min-w-0 flex-col gap-4 text-sm font-normal", className)}
      >
        <div data-slot="login-form-success" data-open={true} className="s02-dialog-in flex flex-col items-center gap-2 py-4 text-center motion-reduce:animate-none">
          <span className="s02-check-pop inline-flex motion-reduce:animate-none">
            <CheckCircle size={32} weight="light" aria-hidden className="text-rx-emerald" />
          </span>
          <p className="text-base font-normal text-foreground">Welcome back</p>
          <p className="text-sm font-normal text-muted-foreground">
            Signed in as{" "}
            <span className="font-dotmatrix text-xs text-foreground">{email.trim()}</span>
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSubmitted(false)
              setPassword("")
              setErrors({})
            }}
            className="pointer-coarse:min-h-11 mt-1 active:scale-[0.98]"
          >
            Use a different account
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form
      data-slot="login-form"
      noValidate
      onSubmit={handleSubmit}
      className={cn(loginFormVariants({ variant }), className)}
      {...props}
    >
      <div className="flex flex-col gap-4">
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
          <div
            data-slot="login-form-email-feedback"
            data-open={errors.email ? true : undefined}
            data-closed={!errors.email ? true : undefined}
            aria-hidden={!errors.email || undefined}
            inert={!errors.email || undefined}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              errors.email ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              {errors.email ? (
                <p id={`${emailId}-error`} role="alert" className="flex items-center gap-1.5 text-xs font-normal text-destructive">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
                  {errors.email}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor={passwordId}>Password</Label>
          <PasswordInput
            id={passwordId}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
              setPassword(event.target.value)
              setErrors((current) => ({ ...current, password: undefined }))
            }}
            aria-invalid={errors.password ? true : undefined}
            aria-describedby={errors.password ? `${passwordId}-error` : undefined}
            className="w-full max-w-none"
          />
          <div
            data-slot="login-form-password-feedback"
            data-open={errors.password ? true : undefined}
            data-closed={!errors.password ? true : undefined}
            aria-hidden={!errors.password || undefined}
            inert={!errors.password || undefined}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              errors.password ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              {errors.password ? (
                <p id={`${passwordId}-error`} role="alert" className="flex items-center gap-1.5 text-xs font-normal text-destructive">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
                  {errors.password}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex min-h-11 flex-wrap items-center justify-between gap-2">
          <span className="flex min-h-11 items-center gap-2">
            <Checkbox
              id={rememberId}
              checked={remember}
              onCheckedChange={(checked) => setRemember(checked)}
            />
            <Label htmlFor={rememberId} className="normal-case">
              Remember me
            </Label>
          </span>
          <a
            href={forgotHref}
            className="inline-flex min-h-11 items-center text-xs font-normal text-muted-foreground underline-offset-4 outline-none transition-[color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98]"
          >
            {forgotLabel}
          </a>
        </div>

        {children}

        <Button type="submit" className="pointer-coarse:min-h-11 w-full gap-1.5 active:scale-[0.98]">
          {submitLabel}
          <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
        </Button>
      </div>
    </form>
  )
}

export { LoginForm }
