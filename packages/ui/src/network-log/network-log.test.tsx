import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NetworkLog } from "./network-log"
import { networkLogVariants } from "./network-log.variants"
import Example from "./examples/network-log"

const ENTRIES = [
  { id: "e1", method: "GET", url: "/api/orders", status: 200, durationMs: 84, timestamp: "08:42:01", sizeBytes: 1024 },
  { id: "e2", method: "POST", url: "/api/checkout", status: 500, durationMs: 930, timestamp: "08:42:04", sizeBytes: 96 },
]

describe("NetworkLog", () => {
  it("renders rows with status tones and expands detail", () => {
    const { container } = render(<NetworkLog entries={ENTRIES} />)
    const toggle = screen.getByRole("button", { name: /\/api\/orders/ })
    const controlsId = toggle.getAttribute("aria-controls") as string
    const reveal = document.getElementById(controlsId) as HTMLElement
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(reveal.getAttribute("data-state")).toBe("closed")
    expect(reveal.className).toContain("[grid-template-rows:0fr]")
    expect(reveal.hasAttribute("inert")).toBe(true)

    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(reveal.getAttribute("data-state")).toBe("open")
    expect(reveal.className).toContain("[grid-template-rows:1fr]")
    expect(reveal.hasAttribute("inert")).toBe(false)
    expect(reveal.textContent).toContain("duration")
    expect(reveal.textContent).toContain("1.0 KB")
    expect(toggle.className).toContain("min-h-11")
    expect(reveal.parentElement?.getAttribute("data-expanded")).toBe("true")
    expect(container.querySelector("svg.rotate-90")).toBeTruthy()
  })

  it("filters by status class and pauses the live indicator", () => {
    const onSelectEntry = vi.fn()
    render(<NetworkLog entries={ENTRIES} onSelectEntry={onSelectEntry} />)
    fireEvent.click(screen.getByRole("button", { name: "5xx" }))
    expect(screen.queryByText("/api/orders")).toBeNull()
    expect(screen.getByText("/api/checkout")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Pause live log" }))
    expect(screen.getByText("PAUSED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /\/api\/checkout/ }))
    expect(onSelectEntry).toHaveBeenCalled()
  })

  it("example stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("/api/orders?limit=20")).toBeTruthy()
    expect(networkLogVariants()).toContain("bg-card")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
