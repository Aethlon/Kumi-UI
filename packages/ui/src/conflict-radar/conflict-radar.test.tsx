/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/conflict-radar"

const Story = () => <Example />

describe("conflict-radar", () => {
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

  it("tracks resolution progress and merges the picks", () => {
    const { container } = render(<Story />)
    const progress = container.querySelector('[data-slot="conflict-progress"]') as HTMLElement
    expect(progress.getAttribute("aria-valuenow")).toBe("0")

    const merge = screen.getByRole("button", { name: "Merge" }) as HTMLButtonElement
    expect(merge.disabled).toBe(true)

    fireEvent.click(screen.getByRole("button", { name: /Cap exponential backoff/ }))
    expect(progress.getAttribute("aria-valuenow")).toBe("50")
    expect(screen.getByRole("button", { name: /Cap exponential backoff/ }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: /Cap exponential backoff/ }).querySelector(".s02-check-pop")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Assert jitter ceiling/ }))
    expect(progress.getAttribute("aria-valuenow")).toBe("100")
    expect(merge.disabled).toBe(false)

    fireEvent.click(merge)
    expect(screen.getByText(/MERGED 2 FILES/)).toBeTruthy()
  })

  it("stages conflict panels and keeps 44px choice targets", () => {
    const { container } = render(<Story />)
    const panels = Array.from(container.querySelectorAll(".s02-reveal")) as HTMLElement[]
    expect(panels[0]?.style.animationDelay).toBe("0ms")
    expect(panels[1]?.style.animationDelay).toBe("50ms")

    const choice = screen.getByRole("button", { name: /Cap exponential backoff/ })
    expect(choice.className).toContain("min-h-11")
    expect(choice.className).toContain("active:scale-[0.98]")

    const fill = container.querySelector('[data-slot="conflict-progress"] > span') as HTMLElement
    expect(fill.dataset.ready).toBe("true")
    expect(fill.className).toContain("motion-reduce:transition-none")
  })
})
