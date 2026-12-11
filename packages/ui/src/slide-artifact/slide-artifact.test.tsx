/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SlideArtifact } from "./slide-artifact"
import Example from "./examples/slide-artifact"

const Story = () => <Example />

const SLIDES = [
  { title: "The grid at a glance", body: "128 relays live across three regions this week." },
  { title: "What agents need next", body: "Shared memory so runs can pick up where they left off." },
  { title: "Rollout", body: "Open the fleet to the first workspace cohort on Friday." },
]

describe("slide-artifact", () => {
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

  it("advances to the next slide with Next and disables Prev at the start", () => {
    render(<SlideArtifact title="Grid launch brief" slides={SLIDES} />)
    expect(screen.getByText("The grid at a glance")).toBeTruthy()
    expect(screen.getByText("1 / 3")).toBeTruthy()
    expect((screen.getByRole("button", { name: /prev/i }) as HTMLButtonElement).disabled).toBe(true)

    fireEvent.click(screen.getByRole("button", { name: /next/i }))
    expect(screen.getByText("What agents need next")).toBeTruthy()
    expect(screen.getByText("2 / 3")).toBeTruthy()
  })

  it("reports controlled index changes through onActiveIndexChange", () => {
    const onActiveIndexChange = vi.fn()
    render(
      <SlideArtifact
        title="Grid launch brief"
        slides={SLIDES}
        activeIndex={2}
        onActiveIndexChange={onActiveIndexChange}
      />,
    )
    expect(screen.getByText("Rollout")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /prev/i }))
    expect(onActiveIndexChange).toHaveBeenCalledWith(1)
  })
})
