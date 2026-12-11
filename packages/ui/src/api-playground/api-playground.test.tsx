import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ApiPlayground } from "./api-playground"
import Example from "./examples/api-playground"

describe("api-playground", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="api-playground"]')).toBeTruthy()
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

  it("marks the selected method and sends with it", async () => {
    render(<ApiPlayground />)
    expect(screen.getByRole("button", { name: "GET" }).getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: "POST" }))
    expect(screen.getByRole("button", { name: "POST" }).getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: "Send" }))
    expect(await screen.findByText("200")).toBeTruthy()
    expect(screen.getByText("OK")).toBeTruthy()
    expect(screen.getByText(/"method": "POST"/)).toBeTruthy()
  })

  it("prints an Error word beside a failed status", async () => {
    render(
      <ApiPlayground
        onSend={async () => {
          throw new Error("upstream unavailable")
        }}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Send" }))
    expect(await screen.findByText("500")).toBeTruthy()
    expect(screen.getByText("Error")).toBeTruthy()
    expect(screen.getByText(/upstream unavailable/)).toBeTruthy()
  })

  it("reports controlled method changes without moving internally", () => {
    const onMethodChange = vi.fn()
    render(<ApiPlayground method="PUT" onMethodChange={onMethodChange} />)
    fireEvent.click(screen.getByRole("button", { name: "DELETE" }))
    expect(onMethodChange).toHaveBeenCalledWith("DELETE")
    expect(screen.getByRole("button", { name: "PUT" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("living example stays static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByRole("button", { name: "GET" }).getAttribute("aria-pressed")).toBe("true")
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
