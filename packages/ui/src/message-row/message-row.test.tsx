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
})

describe("MessageRowExample", () => {
  it("flips alignment from the button", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Align end" }))
    expect(container.querySelector('[data-slot="message-row"]')?.getAttribute("data-align")).toBe("end")
    expect(screen.getByText("Ship the top 10 to the console.")).toBeTruthy()
  })
})
