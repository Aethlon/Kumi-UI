/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MemoryCard } from "./memory-card"
import Example from "./examples/memory-card"

const Story = () => <Example />

describe("memory-card", () => {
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
})

describe("MemoryCard interactions", () => {
  it("renders the type word and reports edit and forget with 44px targets", () => {
    const onEdit = vi.fn()
    const onForget = vi.fn()
    const { container } = render(
      <MemoryCard
        text="Prefers matte surfaces."
        type="semantic"
        source="settings"
        updated="2D AGO"
        onEdit={onEdit}
        onForget={onForget}
      />,
    )
    expect(screen.getByText("SEMANTIC")).toBeTruthy()
    expect(container.querySelector('[data-slot="memory-card"]')?.getAttribute("data-type")).toBe(
      "semantic",
    )
    const edit = screen.getByRole("button", { name: "Edit memory" })
    const forget = screen.getByRole("button", { name: "Forget memory" })
    expect(edit.className).toContain("min-h-11")
    expect(forget.className).toContain("min-w-11")
    fireEvent.click(edit)
    fireEvent.click(forget)
    expect(onEdit).toHaveBeenCalledTimes(1)
    expect(onForget).toHaveBeenCalledTimes(1)
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/MEMORY 1 OF 3/i)).toBeTruthy()
  })
})
