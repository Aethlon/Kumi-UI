import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ResponseStream } from "./response-stream"
import Example from "./examples/response-stream"

describe("response-stream", () => {
  it("renders its canonical example and settles the stream", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="response-stream"]')).toBeTruthy()
    expect(container.querySelector('[data-state="done"]')).toBeTruthy()
  })

  it("queues and removes steering notes", () => {
    render(<ResponseStream text="Hello" initialState="done" />)
    const input = screen.getByRole("textbox", { name: "Steer the answer" })
    fireEvent.change(input, { target: { value: "narrow the scope" } })
    fireEvent.click(screen.getByRole("button", { name: /Queue note/ }))
    expect(screen.getByText("narrow the scope")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Remove steering note narrow the scope/ }))
    expect(screen.queryByText("narrow the scope")).toBeNull()
  })

  it("moves stopped → streaming → done through the controls", () => {
    render(<ResponseStream text="Hello" initialState="stopped" />)
    fireEvent.click(screen.getByRole("button", { name: /Resume/ }))
    expect(screen.getByRole("button", { name: /Replay/ })).toBeTruthy()
  })

  it("carries the state hue on its indicator and stages the failed notice", () => {
    const { container } = render(<ResponseStream text="Hello" initialState="failed" />)
    const dot = container.querySelector('[data-slot="response-state-dot"]') as HTMLElement
    expect(dot.className).toContain("bg-rx-rose")
    expect(screen.getByText(/Connection dropped/)).toBeTruthy()
    expect(screen.getByText("FAILED")).toBeTruthy()
  })
})
