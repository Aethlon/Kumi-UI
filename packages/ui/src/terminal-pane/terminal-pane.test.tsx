import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TerminalPane } from "./terminal-pane"
import { terminalPaneVariants } from "./terminal-pane.variants"
import Example from "./examples/terminal-pane"

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed autoplay states. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

describe("TerminalPane", () => {
  it("renders command and output lines in a log region", () => {
    render(
      <TerminalPane
        lines={[
          { type: "command", text: "npm run dev" },
          { type: "output", text: "ready in 412ms" },
          { type: "error", text: "port taken" },
        ]}
        showInput={false}
      />,
    )
    const log = screen.getByRole("log", { name: "Terminal output" })
    expect(log).toBeTruthy()
    expect(log.className).toContain("s02-list-in")
    expect(screen.getByText("npm run dev")).toBeTruthy()
    expect(screen.getByText("ready in 412ms")).toBeTruthy()
    const error = screen.getByText("port taken")
    expect(error.className).toContain("text-rx-rose")
  })

  it("submits the trimmed command on Enter and clears the input", () => {
    const onSubmit = vi.fn()
    const { container } = render(<TerminalPane lines={[]} onSubmit={onSubmit} />)
    const input = screen.getByLabelText("Terminal input")
    expect(input.className).toContain("min-h-11")
    fireEvent.change(input, { target: { value: "  ls -la  " } })
    fireEvent.submit(container.querySelector("form") as HTMLFormElement)
    expect(onSubmit).toHaveBeenCalledWith("ls -la")
    expect((input as HTMLInputElement).value).toBe("")
  })

  it("exposes token-only variants", () => {
    expect(terminalPaneVariants({ variant: "default" })).toContain("border-border/35")
    expect(terminalPaneVariants({ variant: "flush" })).toContain("bg-transparent")
  })
})

describe("TerminalPaneExample", () => {
  it("echoes submitted commands into the scrollback", () => {
    const { container } = render(<Example />)
    const input = screen.getByLabelText("Terminal input")
    fireEvent.change(input, { target: { value: "whoami" } })
    fireEvent.submit(container.querySelector("form") as HTMLFormElement)
    expect(screen.getByText("ran: whoami")).toBeTruthy()
  })

  it("streams the next command pair on its autoplay loop", () => {
    vi.useFakeTimers()
    const spy = motionEnabled()
    try {
      render(<Example />)
      expect(screen.queryByText("42 passed in 1.8s")).toBeNull()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("npm test")).toBeTruthy()
      expect(screen.getByText("42 passed in 1.8s")).toBeTruthy()
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })
})
