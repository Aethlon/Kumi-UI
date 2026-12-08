import { useEffect, useState } from "react"

import { GithubLogo } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadialProgress } from "@/components/ui/radial-progress"

const BULLETS = [
  "Agent orchestration across the relay grid",
  "Policy-bound tool execution, traced end to end",
  "Live telemetry on every run — matte, not glass",
]

function AuthScreen() {
  const [uptime, setUptime] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setUptime((value) => Math.min(value + 4, 72))
    }, 120)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="grid h-[480px] overflow-hidden rounded-2xl shadow-[var(--shadow-modal)] md:grid-cols-2">
      <div className="hidden flex-col justify-between bg-muted p-10 md:flex">
        <div>
          <p className="text-4xl font-semibold tracking-tighter text-foreground">
            KUMI
          </p>
          <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
            OPERATOR ACCESS / KUMI
          </p>
          <ul className="mt-10 grid gap-4">
            {BULLETS.map((bullet, index) => (
              <li
                key={bullet}
                className="flex items-start gap-3 font-normal text-sm text-muted-foreground"
              >
                <span className="font-dotmatrix text-xs text-muted-foreground/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {bullet}
              </li>
            ))}
          </ul>
        </div>
        <RadialProgress value={uptime} accent label="UPTIME" />
      </div>

      <div className="flex flex-col bg-card p-8 sm:p-10">
        <p className="text-micro">Sign in</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
          Access the grid
        </h3>
        <div className="mt-8 grid gap-5">
          <div className="grid gap-2">
            <Label htmlFor="auth-email">Email</Label>
            <Input
              id="auth-email"
              type="email"
              className="border-transparent"
              placeholder="operator@kumi.grid"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="auth-password">Passphrase</Label>
            <Input
              id="auth-password"
              type="password"
              className="border-transparent"
              placeholder="••••••••••••"
            />
          </div>
          <div className="flex items-center gap-3">
            <Checkbox id="auth-session" defaultChecked />
            <Label
              htmlFor="auth-session"
              className="font-sans text-sm font-normal normal-case tracking-normal text-muted-foreground"
            >
              Keep this session
            </Label>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <Button className="flex-1">Continue</Button>
          <Button variant="link" size="sm" className="text-muted-foreground">
            Forgot passphrase?
          </Button>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-border/40" />
          <span className="text-micro">or</span>
          <span className="h-px flex-1 bg-border/40" />
        </div>
        <Button
          variant="secondary"
          className="mt-6 w-full"
          data-icon="inline-start"
        >
          <GithubLogo weight="light" />
          Continue with GitHub
        </Button>
        <p className="mt-auto pt-8 font-dotmatrix text-xs text-muted-foreground">
          KUMI-02 / TLS 1.3
        </p>
      </div>
    </div>
  )
}

export { AuthScreen }
