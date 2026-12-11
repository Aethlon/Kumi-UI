/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MemoryPanel } from "./memory-panel"
import Example from "./examples/memory-panel"

const GROUPS = [
  {
    category: "Preferences",
    items: [{ id: "p1", text: "Prefers matte surfaces.", time: "2D AGO" }],
  },
  {
    category: "Projects",
    items: [{ id: "pr1", text: "Atlas repo shell.", time: "5H AGO" }],
  },
]

const Story = () => <Example />

describe("memory-panel", () => {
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

describe("MemoryPanel interactions", () => {
  it("pauses saving in words when the master switch goes off", () => {
    const { container } = render(<MemoryPanel groups={GROUPS} />)
    const root = container.querySelector('[data-slot="memory-panel"]')
    expect(screen.getByText(/Saving new memories/i)).toBeTruthy()
    fireEvent.click(screen.getByRole("switch", { name: "Remembering" }))
    expect(screen.getByText(/Paused — not saving/i)).toBeTruthy()
    expect(root?.getAttribute("data-remembered")).toBe("false")
  })

  it("forgets a row into the undo tray and restores it on undo", () => {
    render(<MemoryPanel groups={GROUPS} />)
    fireEvent.click(screen.getByRole("button", { name: /Forget memory: Prefers matte surfaces/i }))
    expect(screen.queryByText("Prefers matte surfaces.")).toBeTruthy()
    expect(screen.getByText(/REMOVED · 1/i)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Undo forgetting: Prefers matte surfaces/i }))
    expect(screen.queryByText(/REMOVED · 1/i)).toBeNull()
    expect(screen.getAllByText("Prefers matte surfaces.").length).toBeGreaterThan(0)
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/LAST CHANGE \/ SAVING/i)).toBeTruthy()
  })
})
