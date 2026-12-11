import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { OutputPane } from "./output-pane"
import { outputPaneVariants } from "./output-pane.variants"
import Example from "./examples/output-pane"

describe("OutputPane", () => {
  it("renders toned lines with a count and clear action", () => {
    const onClear = vi.fn()
    render(
      <OutputPane
        title="stdout"
        onClear={onClear}
        lines={[
          { text: "compiled", tone: "success" },
          "plain line",
          { text: "boom", tone: "error" },
        ]}
      />,
    )
    expect(screen.getByRole("log", { name: "stdout" })).toBeTruthy()
    expect(screen.getByText("3 LINES")).toBeTruthy()
    expect(screen.getByText("compiled").className).toContain("text-rx-emerald")
    expect(screen.getByText("boom").className).toContain("text-rx-rose")
    fireEvent.click(screen.getByRole("button", { name: /Clear/ }))
    expect(onClear).toHaveBeenCalledTimes(1)
  })

  it("disables Clear when empty", () => {
    render(<OutputPane title="stdout" lines={[]} onClear={() => undefined} />)
    expect(screen.getByText("No output yet.")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Clear/ })).toHaveProperty("disabled", true)
  })

  it("exposes token-only variants", () => {
    expect(outputPaneVariants({ variant: "default" })).toContain("rounded-2xl")
    expect(outputPaneVariants({ variant: "flush" })).toContain("bg-transparent")
  })
})

describe("OutputPaneExample", () => {
  it("renders the seed lines and clears from its own chrome", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("compiled 128 modules in 1.2s")).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    fireEvent.click(screen.getByRole("button", { name: /Clear/ }))
    expect(screen.getByText("No output yet.")).toBeTruthy()
  })

  it("gives each arriving line a pop-in entrance class", () => {
    const { container } = render(<OutputPane lines={["one", "two"]} />)
    const lines = container.querySelectorAll('[data-slot="output-pane-body"] p')
    expect(lines[0]?.className).toContain("s02-pop-in")
    expect(lines[0]?.className).toContain("motion-reduce:animate-none")
  })
})
