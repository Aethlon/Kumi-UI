import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { JsonView } from "./json-view"
import Example from "./examples/json-view"

function mockMotionAllowed() {
  vi.spyOn(window, "matchMedia").mockImplementation(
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
      }) as MediaQueryList,
  )
}

const writeText = vi.fn(async (_text: string) => undefined)
const data = {
  id: "inv_1042",
  amount: 4200,
  customer: { email: "billing@acme.dev", region: "eu-west-1" },
}

describe("json-view", () => {
  it("renders the tree with nested values", () => {
    render(<JsonView data={data} />)
    expect(screen.getByText('"billing@acme.dev"')).toBeTruthy()
    expect(screen.getByText("4200")).toBeTruthy()
  })

  it("folds a subtree with a staged grid reveal when its caret is toggled", () => {
    const { container } = render(<JsonView data={data} />)
    const collapsedGroup = () =>
      [...container.querySelectorAll("div")].find((el) =>
        el.className.includes("[grid-template-rows:0fr]"),
      )
    fireEvent.click(screen.getByRole("button", { name: "Collapse customer" }))
    expect(collapsedGroup()).toBeTruthy()
    expect(screen.getByRole("button", { name: "Expand customer" }).getAttribute("aria-expanded")).toBe("false")
    fireEvent.click(screen.getByRole("button", { name: "Expand customer" }))
    expect(screen.getByText('"billing@acme.dev"')).toBeTruthy()
    expect(screen.getByRole("button", { name: "Collapse customer" }).getAttribute("aria-expanded")).toBe("true")
  })

  it("copies the pretty-printed JSON", () => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    writeText.mockClear()
    render(<JsonView data={data} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy JSON" }))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('"amount": 4200'))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('"billing@acme.dev"'))
  })

  it("switches to raw mode", () => {
    const { container } = render(<JsonView data={data} />)
    fireEvent.click(screen.getByRole("button", { name: "Raw" }))
    expect(container.textContent).toContain('"amount": 4200')
    expect(container.querySelector('[data-mode="raw"]')).toBeTruthy()
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    it("cycles the payload every 2.6s", () => {
      mockMotionAllowed()
      vi.useFakeTimers()
      render(<Example />)
      expect(screen.getByText('"inv_1042"')).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText('"upstream_timeout"')).toBeTruthy()
    })
  })
})
