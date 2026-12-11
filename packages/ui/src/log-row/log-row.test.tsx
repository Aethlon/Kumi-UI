import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LogRow } from "./log-row"
import { logRowLevelVariants, logRowVariants } from "./log-row.variants"
import Example from "./examples/log-row"

describe("LogRow", () => {
  it("renders time, level and message", () => {
    const { container } = render(<LogRow time="08:42:03" level="warn" message="retrying request" />)
    const row = container.querySelector('[data-slot="log-row"]')
    expect(row?.getAttribute("data-level")).toBe("warn")
    expect(screen.getByText("08:42:03")).toBeTruthy()
    expect(screen.getByText("retrying request")).toBeTruthy()
    expect(row?.className).toContain("hover:bg-accent/60")
  })

  it("highlights matches and wraps when asked", () => {
    const { container } = render(<LogRow level="error" message="retry retry failed" highlight="retry" wrap />)
    const marks = container.querySelectorAll("mark")
    expect(marks.length).toBe(2)
    expect(container.querySelector('[data-slot="log-row"]')?.getAttribute("data-highlighted")).toBe("true")
    expect(container.querySelector("span[class*='whitespace-pre-wrap']")).toBeTruthy()
    expect(screen.getByText("error").className).toContain("text-rx-rose")
  })

  it("exposes token-only variants", () => {
    expect(logRowVariants({ variant: "quiet" })).toContain("hover:bg-transparent")
    expect(logRowLevelVariants({ level: "success" })).toContain("text-rx-emerald")
  })
})

describe("LogRowExample", () => {
  it("renders all severity levels", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("success")).toBeTruthy()
    expect(screen.getByText("debug")).toBeTruthy()
    expect(container.querySelectorAll("mark").length).toBeGreaterThan(0)
    expect(screen.getByText(/Highlight on/)).toBeTruthy()
  })

  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
