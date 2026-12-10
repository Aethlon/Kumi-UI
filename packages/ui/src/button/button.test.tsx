import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Button, buttonVariants } from "./button"
import Example from "./examples/button"

afterEach(cleanup)

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed states without touching wall-clock timers. */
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

describe("Button", () => {
  it("renders its children as an accessible button", () => {
    render(<Button>Save changes</Button>)

    const button = screen.getByRole("button", { name: "Save changes" })

    expect(button.tagName).toBe("BUTTON")
    expect(button.textContent).toBe("Save changes")
  })

  it("fires onClick when clicked", () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Run</Button>)

    fireEvent.click(screen.getByRole("button", { name: "Run" }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("blocks clicks while disabled", () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Run
      </Button>
    )

    const button = screen.getByRole("button", { name: "Run" }) as HTMLButtonElement
    expect(button.disabled).toBe(true)

    fireEvent.click(button)

    expect(button.disabled).toBe(true)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("buttonVariants({ variant: 'ghost', size: 'xs' }) returns ghost + scale-free classes", () => {
    const classes = buttonVariants({ variant: "ghost", size: "xs" })

    expect(typeof classes).toBe("string")
    for (const className of [
      "text-muted-foreground",
      "hover:bg-muted",
      "hover:scale-100",
      "active:scale-100",
      "h-6",
      "text-xs",
    ]) {
      expect(classes).toContain(className)
    }
  })

  it("carries press feedback, a focus ring, coarse-pointer sizing and reduced-motion safety", () => {
    const classes = buttonVariants()
    for (const name of [
      "hover:scale-[1.015]",
      "active:scale-[0.985]",
      "focus-visible:ring-3",
      "focus-visible:ring-ring/50",
      "pointer-coarse:min-h-11",
      "touch-manipulation",
      "motion-reduce:transition-none",
    ]) {
      expect(classes).toContain(name)
    }
    expect(buttonVariants({ size: "icon" })).toContain("pointer-coarse:min-w-11")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")

    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("living example pauses on hover when motion is allowed", () => {
    const spy = motionEnabled()
    const { container } = render(<Example />)
    spy.mockRestore()

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("on")

    fireEvent.pointerEnter(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("paused")

    fireEvent.pointerLeave(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("on")

    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("exposes loading semantics as disabled + aria-busy (no `loading` prop exists)", () => {
    // Kumi's Button wraps Base UI's Button, which has no `loading` prop.
    // Loading state is expressed by the consumer as `disabled` + `aria-busy`,
    // so assert that those attributes pass through without crashing.
    render(
      <Button disabled aria-busy="true">
        Saving...
      </Button>
    )

    const button = screen.getByRole("button", { name: "Saving..." })

    expect(button.getAttribute("aria-busy")).toBe("true")
    expect((button as HTMLButtonElement).disabled).toBe(true)
  })
})
