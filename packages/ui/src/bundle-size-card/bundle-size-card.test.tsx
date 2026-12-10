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

  it("toggles between gzip and raw sizes in the example", () => {
    render(<BundleSizeCardExample />)
    expect(screen.getByRole("button", { name: "Gzipped sizes" }).getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: "Raw sizes" }))
    expect(screen.getByRole("button", { name: "Raw sizes" }).getAttribute("aria-pressed")).toBe("true")
  })
})
