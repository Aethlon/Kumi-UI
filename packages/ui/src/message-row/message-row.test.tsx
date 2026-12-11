import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MessageRow } from "./message-row"
import { messageRowVariants } from "./message-row.variants"
import Example from "./examples/message-row"

describe("MessageRow", () => {
  it("renders author, time, bubble text and footer", () => {
    const { container } = render(
      <MessageRow author="Assistant" time="08:41" footer="1.2s">
        Scored chunks
      </MessageRow>,
    )
    expect(container.querySelector('[data-slot="message-row"]')?.getAttribute("data-align")).toBe("start")
    expect(screen.getByText("Assistant")).toBeTruthy()
    expect(screen.getByText("08:41")).toBeTruthy()
    expect(screen.getByText("Scored chunks")).toBeTruthy()
    expect(screen.getByText("1.2s")).toBeTruthy()
  })

  it("aligns end rows and accepts a custom avatar", () => {
    const { container } = render(
      <MessageRow align="end" author="You" avatar={<span data-testid="custom-avatar">JK</span>}>
        End turn
      </MessageRow>,
    )
    expect(container.querySelector('[data-slot="message-row"]')?.getAttribute("data-align")).toBe("end")
    expect(screen.getByTestId("custom-avatar")).toBeTruthy()
  })

  it("exposes variants", () => {
    expect(messageRowVariants({ variant: "compact" })).toContain("gap-1")
  })

  it("reports footer presence and truncates a long author instead of overflowing", () => {
    const { container } = render(
      <MessageRow author="A very long sender name for narrow screens" time="08:41" footer="read">
        Body
      </MessageRow>,
    )
    const root = container.querySelector('[data-slot="message-row"]')
    expect(root?.getAttribute("data-has-footer")).toBe("true")
    expect(screen.getByText("A very long sender name for narrow screens").className).toContain("truncate")
    expect(screen.getByText("08:41").className).toContain("tabular-nums")
  })
})

describe("MessageRowExample", () => {
  it("starts start-aligned and hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(container.querySelector('[data-slot="message-row"]')?.getAttribute("data-align")).toBe("start")
    expect(screen.getByText(/Indexed the handbook/)).toBeTruthy()
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
