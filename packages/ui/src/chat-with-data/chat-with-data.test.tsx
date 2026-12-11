import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChatWithData } from "./chat-with-data"

afterEach(cleanup)

describe("ChatWithData", () => {
  it("renders a seeded turn with chart rows and confidence", () => {
    const { container } = render(
      <ChatWithData
        datasetLabel="sales_q4"
        defaultTurns={[
          {
            id: "t1",
            question: "Revenue trend?",
            answer: "Revenue grew each quarter.",
            rows: [
              { label: "Q1", value: 3.1, unit: "M" },
              { label: "Q4", value: 4.2, unit: "M" },
            ],
            confidence: 0.94,
          },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="chat-with-data"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="chat-data-rows"]')).toBeTruthy()
    expect(screen.getByText("Revenue grew each quarter.")).toBeTruthy()
    expect(screen.getByText("94% conf")).toBeTruthy()
    expect(screen.getByText("sales_q4")).toBeTruthy()
  })

  it("answers a submitted question with rows and reports it via onAsk", () => {
    const onAsk = vi.fn()
    render(<ChatWithData onAsk={onAsk} />)
    const input = screen.getByLabelText("Ask a question about the data")
    fireEvent.change(input, { target: { value: "How did revenue do?" } })
    fireEvent.click(screen.getByRole("button", { name: /Ask/ }))
    expect(onAsk).toHaveBeenCalledWith("How did revenue do?")
    expect(screen.getByText(/Revenue grew every quarter/)).toBeTruthy()
    expect(screen.getByText("Q4")).toBeTruthy()
  })

  it("staggers bar widths and fades new turns in", () => {
    const { container } = render(
      <ChatWithData
        defaultTurns={[
          {
            id: "t1",
            question: "Revenue trend?",
            answer: "Revenue grew each quarter.",
            rows: [
              { label: "Q1", value: 3.1, unit: "M" },
              { label: "Q4", value: 4.2, unit: "M" },
            ],
          },
        ]}
      />,
    )
    const bars = container.querySelectorAll('[data-slot="chat-data-bar"]')
    expect(bars).toHaveLength(2)
    expect((bars[1] as HTMLElement).style.transitionDelay).toBe("40ms")
    expect(container.querySelector('[data-slot="chat-data-turn"]')?.className).toContain(
      "s02-overlay-in",
    )
    expect(screen.getByLabelText("Ask a question about the data").className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: /Ask/ }).className).toContain("min-h-11")
  })

  it("keeps Ask disabled for an empty question", () => {
    render(<ChatWithData />)
    expect(screen.getByRole("button", { name: /Ask/ }).hasAttribute("disabled")).toBe(true)
  })
})

describe("ChatWithData example", () => {
  it("answers a follow-up question", async () => {
    const { default: Example } = await import("./examples/chat-with-data")
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="chat-data-turn"]')).toHaveLength(1)
    const input = screen.getByLabelText("Ask a question about the data")
    fireEvent.change(input, { target: { value: "What about churn?" } })
    fireEvent.click(screen.getByRole("button", { name: /Ask/ }))
    expect(screen.getByText(/Churn is concentrated/)).toBeTruthy()
    expect(screen.getByText("Starter")).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over",
    )
  })
})
