import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { afterEach, describe, expect, it } from "vitest"

import { Portal } from "./portal"

afterEach(() => {
  cleanup()
  document.body.innerHTML = ""
})

describe("Portal", () => {
  it("renders children into document.body by default", () => {
    render(
      <div data-testid="origin">
        <Portal>
          <p>Portalled card</p>
        </Portal>
      </div>,
    )
    expect(screen.getByText("Portalled card")).toBeTruthy()
    expect(screen.getByTestId("origin").textContent).not.toContain("Portalled card")
    expect(document.body.textContent).toContain("Portalled card")
  })

  it("renders into an explicit container", () => {
    const host = document.createElement("section")
    host.id = "explicit-host"
    document.body.append(host)
    render(
      <Portal container={host}>
        <p>Inside explicit host</p>
      </Portal>,
    )
    expect(host.textContent).toContain("Inside explicit host")
  })

  it("resolves a target selector", () => {
    render(
      <>
        <div id="portal-target" />
        <Portal target="#portal-target">
          <span>Routed by selector</span>
        </Portal>
      </>,
    )
    expect(document.getElementById("portal-target")?.textContent).toContain("Routed by selector")
  })

  it("disabled renders children inline in place", () => {
    const { container } = render(
      <div>
        <Portal disabled>Inline content</Portal>
      </div>,
    )
    expect(container.textContent).toContain("Inline content")
    expect(container.querySelector('[data-slot="portal"]')).toBeTruthy()
  })

  it("interactive: toggle sets content and a button inside the portal works", () => {
    function Demo() {
      const [open, setOpen] = useState(false)
      const [count, setCount] = useState(0)
      return (
        <>
          <button type="button" onClick={() => setOpen((value) => !value)}>
            Toggle portal
          </button>
          {open ? (
            <Portal>
              <div>
                <span>Count {count}</span>
                <button type="button" onClick={() => setCount((value) => value + 1)}>
                  Increment in portal
                </button>
              </div>
            </Portal>
          ) : null}
        </>
      )
    }
    render(<Demo />)
    expect(screen.queryByText(/Count 0/)).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Toggle portal" }))
    expect(screen.getByText("Count 0")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Increment in portal" }))
    expect(screen.getByText("Count 1")).toBeTruthy()
  })
})
