import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { ContextMeter } from "./context-meter"

afterEach(cleanup)

describe("ContextMeter", () => {
  it("renders an accessible progressbar with formatted counts", () => {
    const { container } = render(<ContextMeter used={68400} total={128000} />)
    const bar = screen.getByRole("progressbar", { name: "Context" })
    expect(bar.getAttribute("aria-valuenow")).toBe("53")
    expect(bar.getAttribute("aria-valuemin")).toBe("0")
    expect(bar.getAttribute("aria-valuemax")).toBe("100")
    expect(container.textContent).toContain("68.4K / 128K")
    expect(container.textContent).toContain("53%")
  })

  it("moves through ok, warning and critical states with hued fills", () => {
    const { container, rerender } = render(<ContextMeter used={40000} total={128000} />)
    const root = () => container.querySelector('[data-slot="context-meter"]')

    expect(root()?.getAttribute("data-state")).toBe("ok")
    expect(root()?.getAttribute("data-percent")).toBe("31")
    expect(container.querySelector(".bg-brand")).toBeTruthy()

    rerender(<ContextMeter used={102000} total={128000} />)
    expect(root()?.getAttribute("data-state")).toBe("warning")
    expect(container.querySelector(".bg-rx-amber")).toBeTruthy()

    rerender(<ContextMeter used={120000} total={128000} />)
    expect(root()?.getAttribute("data-state")).toBe("critical")
    expect(container.querySelector(".bg-rx-rose")).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-valuetext")).toBe("94%, critical")
  })

  it("tiles labelled segments and keeps the width tween reduced-motion safe", () => {
    const { container } = render(
      <ContextMeter
        used={20000}
        total={100000}
        segments={[
          { label: "Files", tokens: 12000, color: "var(--rx-sky)" },
          { label: "Memory", tokens: 8000, color: "var(--brand)" },
        ]}
      />,
    )
    expect(screen.getByText("Files")).toBeTruthy()
    expect(screen.getByText("12K")).toBeTruthy()
    const files = container.querySelector('[title="Files: 12K"]')
    expect(files?.className).toContain("transition-[width]")
    expect(files?.className).toContain("motion-reduce:transition-none")
    expect(container.querySelector('[title="Memory: 8K"]')).toBeTruthy()
    expect(container.querySelector('[aria-hidden="true"].size-2')).toBeTruthy()
  })
})
