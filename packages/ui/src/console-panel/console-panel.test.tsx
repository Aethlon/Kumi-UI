import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ConsolePanel } from "./console-panel"
import { consolePanelVariants } from "./console-panel.variants"
import Example from "./examples/console-panel"

describe("ConsolePanel", () => {
  it("renders the framed transcript with header and footer counts", () => {
    render(
      <ConsolePanel
        title="Dev console"
        lines={[
          { type: "command", text: "npm run dev" },
          { type: "output", text: "ready in 412ms" },
        ]}
      />,
    )
    expect(screen.getByRole("log", { name: "Dev console" })).toBeTruthy()
    expect(document.querySelector('[data-slot="console-panel-body"]')?.firstElementChild?.firstElementChild?.className).toContain("s02-overlay-in")
    expect(screen.getAllByText("2 LINES").length).toBeGreaterThan(0)
    expect(screen.getByText("REPL")).toBeTruthy()
  })

  it("submits input and clears the console via the header button", () => {
    const onSubmit = vi.fn()
    const onClear = vi.fn()
    const { container } = render(<ConsolePanel lines={[]} onSubmit={onSubmit} onClear={onClear} />)
    const input = screen.getByLabelText("Console input")
    fireEvent.change(input, { target: { value: "status" } })
    fireEvent.submit(container.querySelector("form") as HTMLFormElement)
    expect(onSubmit).toHaveBeenCalledWith("status")
    expect((input as HTMLInputElement).value).toBe("")
    expect(screen.getByRole("button", { name: "Clear console" }).className).toContain("min-h-11")
    fireEvent.click(screen.getByRole("button", { name: "Clear console" }))
    expect(onClear).toHaveBeenCalledTimes(1)
  })

  it("exposes token-only variants", () => {
    expect(consolePanelVariants({ variant: "default" })).toContain("rounded-2xl")
    expect(consolePanelVariants({ variant: "flush" })).toContain("bg-transparent")
  })
})

describe("ConsolePanelExample", () => {
  it("answers known commands and rejects unknown ones", () => {
    const { container } = render(<Example />)
    const input = screen.getByLabelText("Console input")
    fireEvent.change(input, { target: { value: "status" } })
    fireEvent.submit(container.querySelector("form") as HTMLFormElement)
    expect(screen.getByText("dev server running on :3000")).toBeTruthy()
    fireEvent.change(input, { target: { value: "nope" } })
    fireEvent.submit(container.querySelector("form") as HTMLFormElement)
    expect(screen.getByText("unknown command: nope")).toBeTruthy()
  })
})
