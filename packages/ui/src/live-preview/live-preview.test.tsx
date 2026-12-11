import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LivePreview } from "./live-preview"
import Example from "./examples/live-preview"

describe("LivePreview", () => {
  it("renders children in the frame when no src is given", () => {
    render(
      <LivePreview title="Draft">
        <p>Draft content</p>
      </LivePreview>,
    )
    expect(screen.getByText("Draft content")).toBeTruthy()
    expect(screen.queryByText("NOTHING TO PREVIEW")).toBeNull()
  })

  it("toggles the device and the frame width follows", () => {
    const { container } = render(<LivePreview title="Draft" srcDoc="<p>hi</p>" />)

    const mobile = screen.getByRole("button", { name: "Mobile" })
    expect(mobile.getAttribute("aria-pressed")).toBe("false")
    expect(mobile.className).toContain("min-h-11")
    expect(mobile.className).toContain("active:scale-[0.98]")

    fireEvent.click(mobile)

    expect(mobile.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "Desktop" }).getAttribute("aria-pressed")).toBe("false")
    const frame = container.querySelector("iframe")
    expect(frame?.getAttribute("style") ?? "").toContain("390px")
  })

  it("announces the loading state in words", () => {
    render(<LivePreview title="Draft" srcDoc="<p>hi</p>" />)
    expect(screen.getByRole("status").textContent).toContain("Loading preview")
  })

  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="live-preview"]')).toBeTruthy()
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
})
