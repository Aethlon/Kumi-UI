import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Menubar } from "./menu-bar"
import Example from "./examples/menu-bar"

describe("MenuBar", () => {
  it("renders the example triggers as menu buttons that wrap at 390px", () => {
    const { container } = render(<Example />)
    const bar = container.querySelector('[data-slot="menubar"]')
    expect(bar?.className).toContain("flex-wrap")
    for (const name of ["File", "Run", "View"]) {
      const trigger = screen.getByRole("menuitem", { name })
      expect(trigger.getAttribute("aria-haspopup")).toBe("menu")
    }
  })

  it("reports a File item selection in the readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("menuitem", { name: "File" }))
    fireEvent.click(screen.getByRole("menuitem", { name: "New relay" }))
    expect(screen.getByText(/LAST ACTION \/ NEW-RELAY/)).toBeTruthy()
  })

  it("toggles telemetry pause from the Run menu", () => {
    render(<Example />)
    expect(screen.getByText(/TELEMETRY RUNNING/)).toBeTruthy()
    fireEvent.click(screen.getByRole("menuitem", { name: "Run" }))
    fireEvent.click(screen.getByRole("menuitem", { name: "Pause telemetry" }))
    expect(screen.getByText(/TELEMETRY PAUSED/)).toBeTruthy()
    expect(screen.getByText(/LAST ACTION \/ PAUSE-TELEMETRY/)).toBeTruthy()
  })

  it("toggles the sidebar checkbox item from the View menu", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("menuitem", { name: "View" }))
    const item = screen.getByRole("menuitemcheckbox", { name: "Toggle sidebar" })
    expect(item.getAttribute("aria-checked")).toBe("true")
    fireEvent.click(item)
    expect(screen.getByText(/LAST ACTION \/ TOGGLE-SIDEBAR/)).toBeTruthy()
    // The same node reflects the flipped checked state whether the menu
    // stays open (checkbox items keep it open) or closes on select.
    expect(item.getAttribute("aria-checked")).toBe("false")
  })

  it("keeps aria references resolvable in the example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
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

  it("exposes the bare menubar primitive", () => {
    const { container } = render(<Menubar aria-label="Demo" />)
    expect(container.querySelector('[data-slot="menubar"]')).toBeTruthy()
  })
})
