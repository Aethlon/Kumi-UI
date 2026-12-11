import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BundleSizeCard } from "./bundle-size-card"
import { BundleSizeCardExample } from "./examples/bundle-size-card"

describe("BundleSizeCard", () => {
  it("renders total, gzip badge, and per-file meters", () => {
    render(
      <BundleSizeCard
        totalKb={904}
        gzipKb={286}
        files={[{ name: "main.js", sizeKb: 312, gzipKb: 96 }]}
      />,
    )
    expect(screen.getByText("904 KB")).toBeTruthy()
    expect(screen.getByText(/GZIP 286 KB/)).toBeTruthy()
    expect(screen.getByRole("meter", { name: /main\.js/ })).toBeTruthy()
  })

  it("shows an empty state without files", () => {
    const { container } = render(<BundleSizeCard totalKb={184} />)
    expect(container.querySelector('[data-slot="bundle-size-card"]')).toBeTruthy()
    expect(screen.getByText(/No per-file breakdown/)).toBeTruthy()
  })

  it("prefers raw sizes when preferGzip is false", () => {
    const { container } = render(
      <BundleSizeCard
        totalKb={904}
        gzipKb={286}
        files={[{ name: "main.js", sizeKb: 312, gzipKb: 96 }]}
        preferGzip={false}
      />,
    )
    expect(container.querySelector('[data-slot="bundle-size-card"]')?.getAttribute("data-size-mode")).toBe("raw")
    expect(screen.getByRole("meter", { name: /main\.js/ }).getAttribute("aria-valuetext")).toContain("312 KB")
  })

  it("living example starts in gzip mode, stays static under reduced motion, and hands over on pointer interaction", () => {
    const { container } = render(<BundleSizeCardExample />)
    const card = container.querySelector('[data-slot="bundle-size-card"]')
    expect(card?.getAttribute("data-size-mode")).toBe("gzip")
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
