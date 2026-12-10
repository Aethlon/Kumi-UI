import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/agent-timing"

describe("agent-timing", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("scrubs with the keyboard like the pointer, so hover is not the only path", () => {
    render(<Example />)
    const scrub = screen.getByRole("slider", { name: "Scrub signal timing" })
    expect(scrub.getAttribute("tabindex")).toBe("0")
    expect(scrub.getAttribute("aria-valuenow")).toBe("72")

    fireEvent.focus(scrub)
    fireEvent.keyDown(scrub, { key: "ArrowRight" })
    expect(scrub.getAttribute("aria-valuenow")).toBe("78")
    expect(screen.getByText("T + 78ms")).toBeTruthy()

    fireEvent.keyDown(scrub, { key: "End" })
    expect(scrub.getAttribute("aria-valuenow")).toBe("120")

    fireEvent.keyDown(scrub, { key: "Home" })
    expect(scrub.getAttribute("aria-valuenow")).toBe("0")

    fireEvent.blur(scrub)
    expect(scrub.getAttribute("aria-valuenow")).toBe("72")
  })

  it("carries kind hues on the legend and lane indicators, not on body text", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[class*="bg-rx-violet"]')).toBeTruthy()
    expect(container.querySelector('[class*="bg-rx-sky"]')).toBeTruthy()
    expect(container.querySelector('[class*="bg-muted-foreground"]')).toBeTruthy()
    expect(screen.getByText("HIGH · TOOL CALL")).toBeTruthy()
  })

  it("fades the waveform in once on mount", () => {
    const { container } = render(<Example />)
    const lane = container.querySelector("svg g[style]")
    expect(lane?.getAttribute("class")).toContain("animate-[s02-fade-in_240ms_var(--ease-snappy)]")
  })
})
