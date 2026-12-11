/* Smoke test over the canonical example plus scroll-state assertions
   (never animation timing). */
import * as React from "react"

import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BackToTop } from "./back-to-top"
import Example from "./examples/back-to-top"

const Story = () => <Example />

const scrollToMock = vi.fn()

function ScrolledTarget({ threshold = 100 }: { threshold?: number }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const setRef = React.useCallback((node: HTMLDivElement | null) => {
    ref.current = node
    if (node) {
      Object.defineProperty(node, "scrollTo", { value: scrollToMock, configurable: true })
    }
  }, [])
  return (
    <>
      <div ref={setRef} data-testid="scroller" tabIndex={0}>
        content
      </div>
      <BackToTop target={ref} threshold={threshold} />
    </>
  )
}

describe("back-to-top", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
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

  it("stays hidden and out of the tab order until the threshold is crossed", () => {
    const { container } = render(<ScrolledTarget />)
    const button = container.querySelector('[data-slot="back-to-top"]') as HTMLElement
    expect(button.getAttribute("aria-hidden")).toBe("true")
    expect(button.getAttribute("tabindex")).toBe("-1")
    expect(button.className).toContain("opacity-0")

    const scroller = screen.getByTestId("scroller")
    Object.defineProperty(scroller, "scrollTop", { value: 240, configurable: true })
    fireEvent.scroll(scroller)
    expect(button.getAttribute("aria-hidden")).toBe("false")
    expect(button.getAttribute("tabindex")).toBe("0")
    expect(button.hasAttribute("data-visible")).toBe(true)
    expect(button.className).toContain("opacity-100")
  })

  it("tweens opacity and transform and respects the safe area", () => {
    const { container } = render(<ScrolledTarget />)
    const button = container.querySelector('[data-slot="back-to-top"]') as HTMLElement
    expect(button.className).toContain("transition-[opacity,transform]")
    expect(button.className).toContain("duration-300")
    expect(button.className).toContain("safe-area-inset-bottom")
  })

  it("scrolls the target back to the top on activation", () => {
    scrollToMock.mockClear()
    render(<ScrolledTarget />)
    const scroller = screen.getByTestId("scroller")
    Object.defineProperty(scroller, "scrollTop", { value: 240, configurable: true })
    fireEvent.scroll(scroller)
    fireEvent.click(screen.getByRole("button", { name: "Back to top", hidden: true }))
    expect(scrollToMock).toHaveBeenCalledTimes(1)
    expect(scrollToMock).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }))
  })
})
