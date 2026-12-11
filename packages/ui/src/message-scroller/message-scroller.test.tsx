import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "./message-scroller"
import Example from "./examples/message-scroller"

describe("MessageScroller", () => {
  it("renders the viewport stack with a 44px jump button that eases, never springs", () => {
    const { container } = render(
      <MessageScrollerProvider defaultScrollPosition="start" autoScroll={false}>
        <MessageScroller className="h-48">
          <MessageScrollerViewport>
            <MessageScrollerContent>
              <MessageScrollerItem messageId="1">
                <p>First event</p>
              </MessageScrollerItem>
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>,
    )
    expect(container.querySelector('[data-slot="message-scroller"]')).toBeTruthy()
    expect(screen.getByText("First event")).toBeTruthy()
    const button = container.querySelector('[data-slot="message-scroller-button"]')
    expect(button?.className).toContain("size-11")
    expect(button?.className).toContain("data-[active=true]:ease-[var(--ease-smooth)]")
    expect(button?.className).not.toContain("ease-[var(--ease-spring)]")
    expect(button?.className).toContain("motion-reduce:transition-none")
  })
})

describe("message-scroller example", () => {
  it("renders its canonical example events", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
    expect(screen.getByText(/telemetry frame received/)).toBeTruthy()
    // Test setup reports reduced motion, so the loop is static there.
    expect(screen.getByText(/(live|static) · 4 events/)).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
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

  it("hands over permanently on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
