/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ResizablePanelGroup } from "./resizable-panels"
import Example from "./examples/resizable-panels"

const Story = () => <Example />

describe("resizable-panels", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("exposes a 44px separator handle with a printed valuetext and keyboard resize", () => {
    render(
      <ResizablePanelGroup panels={[<span key="a">Files</span>, <span key="b">Editor</span>]} />,
    )
    const separator = screen.getByRole("separator", { name: "Resize panels" })
    expect(separator.className).toContain("w-11")
    expect(separator.className).toContain("focus-visible:ring-3")
    expect(separator.getAttribute("aria-valuenow")).toBe("50")
    expect(separator.getAttribute("aria-valuetext")).toBe("50 percent")
    fireEvent.keyDown(separator, { key: "ArrowRight" })
    expect(separator.getAttribute("aria-valuenow")).toBe("52")
    fireEvent.keyDown(separator, { key: "Home" })
    expect(separator.getAttribute("aria-valuenow")).toBe("15")
  })

  it("supports controlled split via onSplitChange", () => {
    const onSplitChange = vi.fn()
    render(
      <ResizablePanelGroup
        split={30}
        onSplitChange={onSplitChange}
        panels={[<span key="a">Files</span>, <span key="b">Editor</span>]}
      />,
    )
    const separator = screen.getByRole("separator", { name: "Resize panels" })
    expect(separator.getAttribute("aria-valuenow")).toBe("30")
    fireEvent.keyDown(separator, { key: "ArrowLeft" })
    expect(onSplitChange).toHaveBeenCalledWith(28)
  })

  it("example readout shows the split and hands over on interaction", () => {
    const { container } = render(<Example />)
    const loop = container.querySelector("[data-autoplay]") as HTMLElement
    expect(loop.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText("SPLIT / 50%")).toBeTruthy()
    fireEvent.keyDown(screen.getByRole("separator", { name: "Resize panels" }), {
      key: "ArrowRight",
    })
    expect(screen.getByText("SPLIT / 52%")).toBeTruthy()
    expect(loop.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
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
