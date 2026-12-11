/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { UsageMeter } from "./usage-meter"
import Example from "./examples/usage-meter"

const Story = () => <Example />

const SEGMENTS = [
  { label: "Runs", tokens: 512_000 },
  { label: "Search", tokens: 214_000 },
  { label: "Embeddings", tokens: 118_000 },
  { label: "Other", tokens: 38_000 },
]

describe("usage-meter", () => {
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

  it("renders percent, progressbar values and the segment legend", () => {
    render(<UsageMeter title="Growth" total={882_000} limit={1_000_000} segments={SEGMENTS} daily={[]} />)
    const bar = screen.getByRole("progressbar")
    expect(bar.getAttribute("aria-valuenow")).toBe("88")
    expect(bar.getAttribute("aria-valuemax")).toBe("100")
    expect(screen.getByText("Runs")).toBeTruthy()
    expect(screen.getByText("512K")).toBeTruthy()
    expect(screen.getByText("Search")).toBeTruthy()
  })

  it("flags the near-limit warning only above 85%", () => {
    const { container, rerender } = render(
      <UsageMeter title="Growth" total={500_000} limit={1_000_000} segments={[]} daily={[]} />,
    )
    const root = container.querySelector('[data-slot="usage-meter"]')
    expect(root?.getAttribute("data-warning")).toBeNull()
    expect(screen.queryByText("Near limit")).toBeNull()

    rerender(<UsageMeter title="Growth" total={882_000} limit={1_000_000} segments={[]} daily={[]} />)
    expect(root?.getAttribute("data-warning")).toBe("true")
    expect(screen.getByText("Near limit")).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("88")
  })

  it("renders the living example at the near-limit rung", () => {
    render(<Example />)
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("88")
    expect(screen.getByText("Near limit")).toBeTruthy()
    expect(screen.getByText("Runs")).toBeTruthy()
  })
})
