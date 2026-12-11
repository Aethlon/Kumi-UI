/* Smoke test over the canonical example plus slot and scroll-containment
   assertions (never animation timing). */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Conversation } from "./conversation"
import Example from "./examples/conversation"

const Story = () => <Example />

describe("conversation", () => {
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

  it("renders header, scrolling content and composer slots", () => {
    render(
      <Conversation header={<p>Thread header</p>} composer={<p>Composer row</p>}>
        <p>First message</p>
      </Conversation>,
    )
    expect(screen.getByText("Thread header")).toBeTruthy()
    expect(screen.getByText("First message")).toBeTruthy()
    expect(screen.getByText("Composer row")).toBeTruthy()
  })

  it("contains overscroll in the scroll region and respects the safe area at the composer", () => {
    const { container } = render(<Story />)
    const content = container.querySelector('[data-slot="conversation-content"]')
    expect(content?.className).toContain("overscroll-contain")
    expect(container.innerHTML).toContain("env(safe-area-inset-bottom)")
  })

  it("staggers content entrance with the list treatment", () => {
    const { container } = render(<Story />)
    expect(container.querySelector('[data-slot="conversation-content"] .s02-list-in')).toBeTruthy()
  })
})
