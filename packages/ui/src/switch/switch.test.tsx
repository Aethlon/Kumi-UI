import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import * as React from "react"

import { Switch } from "./switch"

afterEach(cleanup)

describe("Switch", () => {
  it("renders role=switch and toggles aria-checked on click", () => {
    render(<Switch aria-label="Notifications" />)

    const control = screen.getByRole("switch", { name: "Notifications" })
    expect(control.getAttribute("aria-checked")).toBe("false")

    fireEvent.click(control)

    expect(control.getAttribute("aria-checked")).toBe("true")
  })

  it("does not toggle while disabled", () => {
    const onCheckedChange = vi.fn()
    render(
      <Switch
        aria-label="Notifications"
        disabled
        onCheckedChange={onCheckedChange}
      />
    )

    const control = screen.getByRole("switch", { name: "Notifications" })
    expect(control.getAttribute("aria-checked")).toBe("false")

    fireEvent.click(control)

    expect(control.getAttribute("aria-checked")).toBe("false")
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it("reports the next value via onCheckedChange for a controlled switch", () => {
    const onCheckedChange = vi.fn()
    render(
      <Switch
        aria-label="Notifications"
        checked={false}
        onCheckedChange={onCheckedChange}
      />
    )

    const control = screen.getByRole("switch", { name: "Notifications" })
    fireEvent.click(control)

    expect(onCheckedChange).toHaveBeenCalledTimes(1)
    expect(onCheckedChange.mock.calls[0]?.[0]).toBe(true)
    // Controlled: the prop, not internal state, owns the value.
    expect(control.getAttribute("aria-checked")).toBe("false")
  })

  it("reflects a controlled checked prop that the parent updates", () => {
    function Controlled() {
      const [checked, setChecked] = React.useState(false)
      return (
        <Switch
          aria-label="Notifications"
          checked={checked}
          onCheckedChange={(next) => setChecked(next)}
        />
      )
    }

    render(<Controlled />)
    const control = screen.getByRole("switch", { name: "Notifications" })
    expect(control.getAttribute("aria-checked")).toBe("false")

    fireEvent.click(control)

    expect(control.getAttribute("aria-checked")).toBe("true")
  })
})
