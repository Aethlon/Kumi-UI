import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LogoStrip, LogoStripItem } from "./logo-strip"
import Example from "./examples/logo-strip"

describe("LogoStrip", () => {
  it("renders the example logos with the trusted-by label", () => {
    const { container } = render(<Example />)
    const strip = container.querySelector('[data-slot="logo-strip"]')
    expect(strip?.getAttribute("data-variant")).toBe("default")
    expect(strip?.getAttribute("aria-label")).toBe("Trusted by operators at")
    expect(container.querySelectorAll('[data-slot="logo-strip-item"]')).toHaveLength(6)
    expect(screen.getByRole("button", { name: "Aethlon" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("Selected / Aethlon")).toBeTruthy()
  })

  it("selects a logo tile and toggles the framed surface", () => {
    const { container } = render(<Example />)
    const helios = screen.getByRole("button", { name: "Helios" })
    fireEvent.click(helios)
    expect(helios.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("Selected / Helios")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Framed band" }))
    const strip = container.querySelector('[data-slot="logo-strip"]')
    expect(strip?.getAttribute("data-variant")).toBe("framed")
  })

  it("falls back to initials when a logo has no mark", () => {
    render(<LogoStrip logos={[{ id: "kv", name: "Kepler Ventures" }]} />)
    expect(screen.getByText("KV")).toBeTruthy()
    expect(screen.getByText("Kepler Ventures")).toBeTruthy()
  })

  it("renders a declarative LogoStripItem as a toggle button", () => {
    render(<LogoStripItem name="Solo" />)
    const item = screen.getByRole("button", { name: /Solo/ })
    expect(item.getAttribute("aria-pressed")).toBe("false")
    expect(screen.getByText("S")).toBeTruthy()
  })

  it("staggers the tiles in and keeps a pressed state on the controls", () => {
    const { container } = render(<Example />)
    const row = container.querySelector(".s02-list-in")
    expect(row).toBeTruthy()
    const tile = screen.getByRole("button", { name: "Helios" })
    expect(tile.className).toContain("motion-safe:active:scale-[0.98]")
  })

  it("parks the living example under reduced motion and hands it over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")

    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
