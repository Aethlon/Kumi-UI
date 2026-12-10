import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EnvironmentView } from "./environment-view"
import type { EnvironmentVariable } from "./environment-view.types"
import { environmentViewVariants } from "./environment-view.variants"
import Example from "./examples/environment-view"

const VARIABLES: EnvironmentVariable[] = [
  { key: "NODE_ENV", value: "production" },
  { key: "SANDBOX_TOKEN", value: "sbx_secret_123", secret: true },
]

describe("EnvironmentView", () => {
  it("renders plain values and masks secrets by default", () => {
    render(<EnvironmentView variables={VARIABLES} />)
    expect(screen.getByText(/production/)).toBeTruthy()
    expect(screen.getByText(/••••••••/)).toBeTruthy()
    expect(screen.queryByText(/sbx_secret_123/)).toBeNull()
    expect(screen.getByText("secret")).toBeTruthy()
  })

  it("reveals a secret only from its toggle", () => {
    render(<EnvironmentView variables={VARIABLES} />)
    fireEvent.click(screen.getByRole("button", { name: "Reveal SANDBOX_TOKEN" }))
    expect(screen.getByText(/sbx_secret_123/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Hide SANDBOX_TOKEN" }))
    expect(screen.queryByText(/sbx_secret_123/)).toBeNull()
  })

  it("copies via onCopy and shows the copied state", () => {
    const onCopy = vi.fn()
    render(<EnvironmentView variables={VARIABLES} onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy SANDBOX_TOKEN" }))
    expect(onCopy).toHaveBeenCalledWith("SANDBOX_TOKEN", "sbx_secret_123")
    expect(screen.getByRole("button", { name: "SANDBOX_TOKEN copied" })).toBeTruthy()
  })

  it("shows the empty label", () => {
    render(<EnvironmentView variables={[]} />)
    expect(screen.getByText("No environment variables set.")).toBeTruthy()
  })

  it("supports the quiet variant", () => {
    expect(environmentViewVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("animates the mask swap and the action glyphs", () => {
    const { container } = render(<EnvironmentView variables={VARIABLES} />)
    expect(container.querySelector('[data-state="masked"]')?.className).toContain("s02-reveal")
    fireEvent.click(screen.getByRole("button", { name: "Reveal SANDBOX_TOKEN" }))
    expect(container.querySelector('[data-state="revealed"]')?.className).toContain("s02-reveal")
    fireEvent.click(screen.getByRole("button", { name: "Copy SANDBOX_TOKEN" }))
    expect(container.querySelectorAll("span.s02-check-pop").length).toBeGreaterThan(0)
  })

  it("staggers the list and keeps 44px action targets", () => {
    const { container } = render(<EnvironmentView variables={VARIABLES} />)
    const list = container.querySelector("ul")
    expect(list?.className).toContain("s02-list-in")
    expect(list?.className).toContain("motion-reduce:[&>*]:animate-none")
    expect(screen.getByRole("button", { name: "Copy NODE_ENV" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Reveal SANDBOX_TOKEN" }).className).toContain("min-w-11")
    const secretRow = container.querySelector('[data-secret="true"]')
    expect(secretRow?.querySelector('[class*="rx-amber"]')).toBeTruthy()
  })

  it("reveals the empty state with motion", () => {
    render(<EnvironmentView variables={[]} />)
    expect(screen.getByText("No environment variables set.").className).toContain("s02-reveal")
  })

  it("example reports the last copied key", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Copy NODE_ENV" }))
    expect(screen.getByText(/COPIED \/ NODE_ENV/)).toBeTruthy()
  })
})
