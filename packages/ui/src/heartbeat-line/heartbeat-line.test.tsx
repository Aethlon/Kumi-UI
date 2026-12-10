import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { HeartbeatLine } from "./heartbeat-line"

afterEach(cleanup)

describe("HeartbeatLine", () => {
  it("renders a sweeping trace by default", () => {
    const { container } = render(<HeartbeatLine />)
    expect(container.querySelector('[data-slot="heartbeat-line"]')).toBeTruthy()
    expect(screen.getByRole("img", { name: "Heartbeat trace" })).toBeTruthy()
    expect(container.querySelector("[data-heartbeat-sweep]")).toBeTruthy()
    expect(container.querySelector('[data-slot="heartbeat-line"]')?.getAttribute("data-beats")).toBe("3")
  })

  it("renders statically when animated is false and clamps beats", () => {
    const { container } = render(<HeartbeatLine animated={false} beats={99} tone="sky" />)
    expect(container.querySelector("[data-heartbeat-sweep]")).toBeNull()
    expect(container.querySelector('[data-slot="heartbeat-line"]')?.getAttribute("data-beats")).toBe("6")
    expect(container.querySelector('[data-slot="heartbeat-line"]')?.getAttribute("data-tone")).toBe("sky")
  })
})

describe("HeartbeatLine example", () => {
  it("changes beats and holds the sweep", async () => {
    const { default: Example } = await import("./examples/heartbeat-line")
    const { container } = render(<Example />)
    expect(screen.getByText(/3 BEATS/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Change beats" }))
    expect(screen.getByText(/4 BEATS/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Hold trace" }))
    expect(container.querySelector("[data-heartbeat-sweep]")).toBeNull()
  })
})
