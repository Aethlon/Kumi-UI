/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ReadReceipts } from "./read-receipts"
import Example from "./examples/read-receipts"

const Story = () => <Example />

describe("read-receipts", () => {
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

describe("ReadReceipts", () => {
  it("prints the status word beside the tick so colour is never the only signal", () => {
    const { container, rerender } = render(
      <ReadReceipts status="sent" time="14:02" />
    )
    const root = container.querySelector('[data-slot="read-receipts"]') as HTMLElement
    expect(root.getAttribute("data-status")).toBe("sent")
    expect(root.getAttribute("aria-label")).toContain("Message sent")
    expect(screen.getByText("sent")).toBeTruthy()
    expect(screen.getByText("14:02").className).toContain("tabular-nums")

    rerender(<ReadReceipts status="seen" time="14:06" seenBy={["Maya Chen", "Jon Park"]} />)
    expect(root.getAttribute("data-status")).toBe("seen")
    expect(root.getAttribute("aria-label")).toContain("Message seen by Maya Chen, Jon Park")
    expect(screen.getByText("seen")).toBeTruthy()
    // The seen tick carries the brand signal; the printed word above carries the meaning.
    expect(container.querySelector("svg.text-brand")).toBeTruthy()
  })

  it("caps the avatar stack and shows the overflow count", () => {
    const { container } = render(
      <ReadReceipts
        status="seen"
        seenBy={["Ana Ruiz", "Sam Lee", "Maya Chen", "Jon Park"]}
        maxAvatars={2}
      />
    )
    expect(container.textContent).toContain("+2")
  })

  it("transitions status state in place when the prop changes", () => {
    const { container, rerender } = render(<ReadReceipts status="delivered" />)
    expect(screen.getByText("delivered")).toBeTruthy()
    rerender(<ReadReceipts status="seen" />)
    expect(container.querySelector('[data-slot="read-receipts"]')?.getAttribute("data-status")).toBe(
      "seen"
    )
    expect(screen.getByText("seen")).toBeTruthy()
  })

  it("example stays on the static seen state under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static"
    )
    expect(screen.getByText("seen")).toBeTruthy()
  })
})
