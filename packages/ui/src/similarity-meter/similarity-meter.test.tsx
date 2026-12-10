import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { SimilarityMeter } from "./similarity-meter"

afterEach(cleanup)

describe("SimilarityMeter", () => {
  it("renders a near-duplicate verdict with meter and ticks", () => {
    const { container } = render(
      <SimilarityMeter
        leftLabel="Refund policy v3"
        leftMeta="doc_4821"
        rightLabel="Refund policy v4 draft"
        rightMeta="doc_5190"
        score={0.92}
      />,
    )
    const root = container.querySelector('[data-slot="similarity-meter"]')
    expect(root).toBeTruthy()
    expect(root?.getAttribute("data-verdict")).toBe("near-duplicate")
    expect(root?.getAttribute("data-score")).toBe("92")
    expect(screen.getByText("92%")).toBeTruthy()
    expect(screen.getByText("Near duplicate")).toBeTruthy()
    expect(screen.getByText("score 0.92")).toBeTruthy()
    expect(
      screen.getByRole("progressbar", { name: /Similarity between Refund policy v3/ }),
    ).toBeTruthy()
  })

  it("maps mid and low scores to related and distinct verdicts", () => {
    const { container, rerender } = render(
      <SimilarityMeter leftLabel="A" rightLabel="B" score={0.64} />,
    )
    expect(container.querySelector('[data-slot="similarity-meter"]')?.getAttribute("data-verdict")).toBe("related")
    rerender(<SimilarityMeter leftLabel="A" rightLabel="B" score={0.18} />)
    expect(container.querySelector('[data-slot="similarity-meter"]')?.getAttribute("data-verdict")).toBe("distinct")
    expect(screen.getByText("18%")).toBeTruthy()
  })

  it("clamps out-of-range scores", () => {
    const { container } = render(<SimilarityMeter leftLabel="A" rightLabel="B" score={1.4} />)
    expect(container.querySelector('[data-slot="similarity-meter"]')?.getAttribute("data-score")).toBe("100")
  })
})

describe("SimilarityMeter example", () => {
  it("updates the meter from the range control", async () => {
    const { default: Example } = await import("./examples/similarity-meter")
    render(<Example />)
    expect(screen.getByText("82%")).toBeTruthy()
    expect(screen.getByText("Near duplicate")).toBeTruthy()
    fireEvent.change(screen.getByLabelText("Similarity percent"), {
      target: { value: "20" },
    })
    expect(screen.getByText("20%")).toBeTruthy()
    expect(screen.getByText("Distinct")).toBeTruthy()
  })
})
