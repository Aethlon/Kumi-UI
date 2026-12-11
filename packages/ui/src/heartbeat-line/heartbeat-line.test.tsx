import { cleanup, fireEvent, render, screen } from "@testing-library/react"
// jsdom reports prefers-reduced-motion, so the living example starts static.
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
    expect(screen.getByText(/3 beats, sweeping/)).toBeTruthy()
    expect(container.querySelector("path")?.className.baseVal).toContain("transition-opacity")
    expect(container.querySelector("path")?.className.baseVal).toContain("ease-[var(--ease-smooth)]")
  })

  it("renders statically when animated is false and clamps beats", () => {
    const { container } = render(<HeartbeatLine animated={false} beats={99} tone="sky" />)
    expect(container.querySelector("[data-heartbeat-sweep]")).toBeNull()
    expect(container.querySelector('[data-slot="heartbeat-line"]')?.getAttribute("data-beats")).toBe("6")
    expect(container.querySelector('[data-slot="heartbeat-line"]')?.getAttribute("data-tone")).toBe("sky")
  })
})

describe("HeartbeatLine example", () => {
  it("autoplays in reduced-motion static state and hands over on interaction", async () => {
    const { default: Example } = await import("./examples/heartbeat-line")
    const { container } = render(<Example />)
    expect(screen.getByText(/3 BEATS/)).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage).toBeTruthy()
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(container.querySelector("[data-heartbeat-sweep]")).toBeTruthy()
    expect(screen.queryByRole("button")).toBeNull()
  })
})
