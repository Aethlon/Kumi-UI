/* Smoke test over the canonical example plus interaction assertions on the
   printed terminal state (exit code, streaming lines) — never timing. */
import { act, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Terminal } from "./terminal"
import Example from "./examples/terminal"

const Story = () => <Example />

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

describe("terminal", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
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

  it("marks a nonzero exit code in rose beside the printed number", () => {
    const { container } = render(
      <Terminal
        title="kumi — zsh"
        lines={[
          { type: "command", text: "false" },
          { type: "error", text: "command failed" },
        ]}
      />,
    )
    const root = container.querySelector('[data-slot="terminal"]')
    expect(root?.getAttribute("data-exit-code")).toBe("1")
    const exit = screen.getByText("1")
    expect(exit.className).toContain("text-rx-rose")
    const error = screen.getByText("command failed")
    expect(error.className).toContain("text-rx-rose")
    expect(screen.getByRole("log", { name: "kumi — zsh" }).className).toContain("s02-list-in")
  })

  it("living example streams the next line on its autoplay loop", () => {
    vi.useFakeTimers()
    const spy = motionEnabled()
    try {
      render(<Story />)
      expect(screen.queryByText("kumi deploy --relay RELAY-0420")).toBeNull()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("kumi deploy --relay RELAY-0420")).toBeTruthy()
    } finally {
      spy.mockRestore()
      vi.useRealTimers()
    }
  })
})
