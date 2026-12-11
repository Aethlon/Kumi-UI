import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EnvViewerPro } from "./env-viewer-pro"

const writeText = vi.fn(async (_text: string) => undefined)
const variables = [
  { key: "APP_ENV", value: "production", group: "app", description: "Runtime environment" },
  { key: "WEBHOOK_SECRET", value: "whsec_grid_42", secret: true, group: "app", description: "Signing secret" },
  { key: "DATABASE_URL", value: "postgres://db.internal/kumi", group: "data" },
]

describe("env-viewer-pro", () => {
  it("masks secret values by default", () => {
    render(<EnvViewerPro variables={variables} />)
    expect(screen.getByText("production")).toBeTruthy()
    expect(screen.queryByText("whsec_grid_42")).toBeNull()
    expect(screen.getByText("secret")).toBeTruthy()
  })

  it("reveals a secret on its toggle and hides it again", () => {
    render(<EnvViewerPro variables={variables} />)
    fireEvent.click(screen.getByRole("button", { name: "Reveal WEBHOOK_SECRET" }))
    expect(screen.getByText("whsec_grid_42")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Hide WEBHOOK_SECRET" }))
    expect(screen.queryByText("whsec_grid_42")).toBeNull()
  })

  it("reveals all secrets with Reveal all", () => {
    render(<EnvViewerPro variables={variables} />)
    fireEvent.click(screen.getByRole("button", { name: /Reveal all/ }))
    expect(screen.getByText("whsec_grid_42")).toBeTruthy()
  })

  it("copies KEY=value for a row", () => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    writeText.mockClear()
    render(<EnvViewerPro variables={variables} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy WEBHOOK_SECRET" }))
    expect(writeText).toHaveBeenCalledWith("WEBHOOK_SECRET=whsec_grid_42")
  })

  it("filters by group", () => {
    render(<EnvViewerPro variables={variables} />)
    fireEvent.click(screen.getByRole("button", { name: "data" }))
    expect(screen.getByText("DATABASE_URL")).toBeTruthy()
    expect(screen.queryByText("APP_ENV")).toBeNull()
  })

  it("exposes reveal state, touch targets, and the value fade state", () => {
    const { container } = render(<EnvViewerPro variables={variables} />)
    expect(container.querySelector('[class*="s02-overlay-in"]')).toBeTruthy()
    const reveal = screen.getByRole("button", { name: "Reveal WEBHOOK_SECRET" })
    expect(reveal.className).toContain("min-h-11")
    expect(reveal.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(reveal)
    expect(screen.getByRole("button", { name: "Hide WEBHOOK_SECRET" }).getAttribute("aria-pressed")).toBe("true")
    const copy = screen.getByRole("button", { name: "Copy WEBHOOK_SECRET" })
    expect(copy.className).toContain("min-h-11")
  })
})
