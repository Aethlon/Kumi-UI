import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ModelBenchmarkCard } from "./model-benchmark-card"
import Example from "./examples/model-benchmark-card"

describe("ModelBenchmarkCard", () => {
  it("ranks models, marks the best and exposes meter values", () => {
    const { container } = render(
      <ModelBenchmarkCard
        models={[
          { name: "relay-mini", score: 0.81 },
          { name: "kumi-reasoner-2", score: 0.94 },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="model-benchmark-card"]')).toBeTruthy()
    expect(screen.getByText("BEST")).toBeTruthy()
    const meters = screen.getAllByRole("meter")
    expect(meters[0]?.getAttribute("aria-valuenow")).toBe("94")
    expect(meters[0]?.getAttribute("aria-label")).toContain("kumi-reasoner-2")
    expect(meters[1]?.getAttribute("aria-valuenow")).toBe("81")
  })

  it("keeps aria references resolvable in the example", () => {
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

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
