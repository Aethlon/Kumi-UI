import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ApiCard } from "./api-card"
import Example from "./examples/api-card"

describe("api-card", () => {
  it("renders operation summary", () => {
    render(
      <ApiCard
        name="Create invoice"
        method="POST"
        path="/v1/invoices"
        description="Creates a draft invoice."
        version="v1.4"
        auth="Bearer"
        tags={["billing", "idempotent"]}
      />,
    )
    expect(screen.getByText("Create invoice")).toBeTruthy()
    expect(screen.getByText("POST")).toBeTruthy()
    expect(screen.getByText("/v1/invoices")).toBeTruthy()
    expect(screen.getByText("v1.4")).toBeTruthy()
    expect(screen.getByText(/Bearer/)).toBeTruthy()
    expect(screen.getByText("billing")).toBeTruthy()
  })

  it("fires onTry and onOpen", () => {
    const onTry = vi.fn()
    const onOpen = vi.fn()
    render(
      <ApiCard name="Op" method="GET" path="/v1/x" onTry={onTry} onOpen={onOpen} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Try it" }))
    fireEvent.click(screen.getByRole("button", { name: /Docs/ }))
    expect(onTry).toHaveBeenCalledTimes(1)
    expect(onOpen).toHaveBeenCalledTimes(1)
  })

  it("shows deprecated instead of stability", () => {
    const { container } = render(<ApiCard name="Old" method="GET" path="/v0/x" deprecated stability="beta" />)
    expect(screen.getByText("Deprecated")).toBeTruthy()
    expect(screen.queryByText("Beta")).toBeNull()
    expect(container.querySelector('[data-slot="api-card"]')?.getAttribute("data-stability")).toBe("deprecated")
    expect(container.querySelector('[data-slot="api-card"]')?.getAttribute("data-method")).toBe("GET")
  })

  it("living example starts on the first operation, stays static under reduced motion, and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("Create invoice")).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Try it" }))
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    fireEvent.click(screen.getByRole("button", { name: "Try it" }))
    expect(screen.getByText("Tried Create invoice")).toBeTruthy()
  })
})
