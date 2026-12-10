import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SplitView } from "./split-view"
import SplitViewExample from "./examples/split-view"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe("SplitView", () => {
  it("renders both panes with an accessible separator at the default ratio", () => {
    render(<SplitView first={<p>Left pane</p>} second={<p>Right pane</p>} />)
    expect(screen.getByText("Left pane")).toBeTruthy()
    expect(screen.getByText("Right pane")).toBeTruthy()
    const separator = screen.getByRole("separator", { name: "Resize panes" })
    expect(separator.getAttribute("aria-valuenow")).toBe("50")
    expect(separator.getAttribute("aria-valuemin")).toBe("10")
    expect(separator.getAttribute("aria-valuemax")).toBe("90")
    expect(separator.getAttribute("aria-orientation")).toBe("vertical")
    expect(separator.getAttribute("tabindex")).toBe("0")
    const first = document.querySelector('[data-slot="split-view-first"]') as HTMLElement
    expect(first.style.flexBasis).toBe("50%")
  })

  it("keyboard arrows resize by 1 (10 with Shift), Home/End jump to bounds", () => {
    const onRatioChange = vi.fn()
    render(
      <SplitView first="A" second="B" ratio={50} onRatioChange={onRatioChange} />,
    )
    const separator = screen.getByRole("separator")
    fireEvent.keyDown(separator, { key: "ArrowRight" })
    expect(onRatioChange).toHaveBeenLastCalledWith(51)
    fireEvent.keyDown(separator, { key: "ArrowRight", shiftKey: true })
    expect(onRatioChange).toHaveBeenLastCalledWith(60)
    fireEvent.keyDown(separator, { key: "ArrowLeft" })
    expect(onRatioChange).toHaveBeenLastCalledWith(49)
    fireEvent.keyDown(separator, { key: "Home" })
    expect(onRatioChange).toHaveBeenLastCalledWith(10)
    fireEvent.keyDown(separator, { key: "End" })
    expect(onRatioChange).toHaveBeenLastCalledWith(90)
    fireEvent.keyDown(separator, { key: "PageUp" })
    expect(onRatioChange).toHaveBeenLastCalledWith(40)
  })

  it("clamps keyboard resizing to min/max", () => {
    const onRatioChange = vi.fn()
    render(<SplitView first="A" second="B" ratio={88} min={20} max={90} onRatioChange={onRatioChange} />)
    fireEvent.keyDown(screen.getByRole("separator"), { key: "ArrowRight", shiftKey: true })
    expect(onRatioChange).toHaveBeenLastCalledWith(90)
  })

  it("uncontrolled ratio updates the first pane basis", () => {
    render(<SplitView first={<p>First</p>} second={<p>Second</p>} defaultRatio={30} />)
    fireEvent.keyDown(screen.getByRole("separator"), { key: "ArrowRight" })
    const first = document.querySelector('[data-slot="split-view-first"]') as HTMLElement
    expect(first.style.flexBasis).toBe("31%")
    expect(screen.getByRole("separator").getAttribute("aria-valuenow")).toBe("31")
  })

  it("pointer drag maps clientX across the container width", () => {
    const onRatioChange = vi.fn()
    const { container } = render(
      <SplitView first="A" second="B" ratio={50} onRatioChange={onRatioChange} />,
    )
    const root = container.querySelector('[data-slot="split-view"]') as HTMLElement
    vi.spyOn(root, "getBoundingClientRect").mockReturnValue({
      width: 400,
      height: 120,
      left: 0,
      top: 0,
      right: 400,
      bottom: 120,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect)
    // jsdom has no layout viewport match; treat as desktop (x axis).
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true,
      media: "(min-width: 640px)",
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    } as MediaQueryList)
    const separator = screen.getByRole("separator")
    fireEvent.pointerDown(separator, { clientX: 200, clientY: 10, pointerId: 1 })
    fireEvent.pointerMove(separator, { clientX: 300, clientY: 10, pointerId: 1 })
    expect(onRatioChange).toHaveBeenLastCalledWith(75)
    fireEvent.pointerUp(separator)
    fireEvent.pointerMove(separator, { clientX: 100, clientY: 10, pointerId: 1 })
    expect(onRatioChange).toHaveBeenLastCalledWith(75)
  })

  it("vertical orientation uses a horizontal separator", () => {
    render(<SplitView orientation="vertical" first="Top" second="Bottom" />)
    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe("horizontal")
    expect(document.querySelector('[data-slot="split-view"]')?.className).toContain("flex-col")
  })

  it("tweens the pane basis between values but not while dragging", () => {
    const { container } = render(<SplitView first="A" second="B" />)
    const first = container.querySelector('[data-slot="split-view-first"]') as HTMLElement
    const separator = screen.getByRole("separator")
    expect(first.className).toContain("transition-[flex-basis]")
    expect(separator.getAttribute("aria-valuetext")).toBe("50%")
    fireEvent.pointerDown(separator, { clientX: 10, clientY: 10, pointerId: 1 })
    expect(separator.getAttribute("data-dragging")).toBe("true")
    expect(first.className).toContain("[transition:none]")
    fireEvent.pointerUp(separator)
    expect(separator.getAttribute("data-dragging")).toBeNull()
    expect(first.className).toContain("transition-[flex-basis]")
  })

  it("expands the divider hit area on coarse pointers", () => {
    render(<SplitView first="A" second="B" />)
    const separator = screen.getByRole("separator")
    expect(separator.className).toContain("pointer-coarse:before:-inset-y-[18px]")
    expect(separator.className).toContain("active:bg-accent/80")
  })

  it("hands its living example over after interaction", () => {
    const { container } = render(<SplitViewExample />)
    const root = container.querySelector("[data-autoplay]")
    expect(root?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("separator", { name: "Resize preview panes" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("disabled removes the separator from tab order and ignores keys", () => {
    const onRatioChange = vi.fn()
    render(<SplitView first="A" second="B" disabled onRatioChange={onRatioChange} />)
    const separator = screen.getByRole("separator")
    expect(separator.getAttribute("tabindex")).toBe("-1")
    fireEvent.keyDown(separator, { key: "ArrowRight" })
    expect(onRatioChange).not.toHaveBeenCalled()
  })
})
