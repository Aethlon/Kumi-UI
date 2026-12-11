import * as React from "react"

import { LoginForm } from "@kumi/ui/login-form"

const STEPS = [
  { email: "", password: "", word: "empty" },
  { email: "miko@workspace.com", password: "correct horse", word: "ready to sign in" },
  { email: "not-an-email", password: "correct horse", word: "check the email" },
]

export default function LoginFormDemo() {
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)
  const [signedIn, setSignedIn] = React.useState("")

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2600)
    return () => window.clearInterval(id)
  }, [handed, paused])

  const current = STEPS[step]

  return (
    <div
      className="grid w-full max-w-sm gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDownCapture={() => setHanded(true)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <LoginForm
        key={step}
        defaultEmail={current.email}
        defaultPassword={current.password}
        onSubmit={(values) => {
          setHanded(true)
          setSignedIn(values.email)
        }}
      />
      <p aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
        <span
          aria-hidden
          className={
            "size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none " +
            (signedIn ? "bg-rx-emerald" : step === 2 ? "bg-rx-amber" : "bg-brand")
          }
        />
        {signedIn ? `signed in as ${signedIn}` : current.word}
      </p>
    </div>
  )
}
