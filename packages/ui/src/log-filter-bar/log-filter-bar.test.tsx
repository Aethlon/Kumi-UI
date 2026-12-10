import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LogFilterBar } from "./log-filter-bar"
import { logFilterBarVariants } from "./log-filter-bar.variants"
import Example from "./examples/log-filter-bar"

describe("LogFilterBar", () => {
  it("toggles a level chip with aria-pressed", () => {
    const onSelectedLevelsChange = vi.fn()
    render(
      <LogFilterBar
        selectedLevels={["info", "warn"]}
        onSelectedLevelsChange={onSelectedLevelsChange}
        counts={{ warn: 5 }}
      />,
    )
    const warn = screen.getByRole("button", { name: /warn/i })
    expect(warn.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("5")).toBeTruthy()
    fireEvent.click(warn)
    expect(onSelectedLevelsChange).toHaveBeenCalledWith(["info"])
    fireEvent.click(screen.getByRole("button", { name: /error/i }))
    expect(onSelectedLevelsChange).toHaveBeenCalledWith(["info", "warn", "error"])
  })

  it("reports search text changes", () => {
    const onQueryChange = vi.fn()
    render(<LogFilterBar selectedLevels={["info"]} query="" onQueryChange={onQueryChange} />)
    fireEvent.change(screen.getByLabelText("Filter log lines by text"), { target: { value: "retry" } })
    expect(onQueryChange).toHaveBeenCalledWith("retry")
  })

  it("exposes token-only variants", () => {
    expect(logFilterBarVariants({ variant: "default" })).toContain("border-border/35")
    expect(logFilterBarVariants({ variant: "flush" })).toContain("bg-transparent")
  })
})

describe("LogFilterBarExample", () => {
  it("updates the showing readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /info/i }))
    expect(screen.getByText(/Showing: success/)).toBeTruthy()
  })
})
